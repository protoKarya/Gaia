"""P2 Data Engine: Multiprocess Vectorized DroneBatch, DART Trajectory Collector,
and Offline Sequence Dataset for GPU e-prop / RLS pretraining.
"""
from __future__ import annotations

import multiprocessing as mp
from pathlib import Path
import time

import numpy as np

from flydrone.envs import DroneBatch
from flydrone.interface import (
    DEFAULT_TORQUE_SCALE,
    mixer_to_rpm,
    rpm_to_mixer,
)


# ---------------------------------------------------------------------------
# 1. Multiprocess Vectorized Environment (ParallelDroneBatch)
# ---------------------------------------------------------------------------

def _worker_loop(conn, env_kwargs: dict):
    env = DroneBatch(**env_kwargs)
    try:
        while True:
            cmd, payload = conn.recv()
            if cmd == 'reset':
                obs = env.reset()
                conn.send((obs, env.last_crash.copy(), list(env.last_done_reason),
                           env.agl.copy() if env.city else None))
            elif cmd == 'observe':
                conn.send(env.observe())
            elif cmd == 'teacher':
                conn.send(env.teacher())
            elif cmd == 'step':
                obs, rew, done, dist = env.step(payload)
                conn.send((
                    obs, rew, done, dist,
                    env.last_crash.copy(),
                    list(env.last_done_reason),
                    env.agl.copy() if env.city else None,
                    env.v_des.copy() if env.city else None,
                    env.ray_dists.copy() if env.city else None,
                ))
            elif cmd == 'pop_finished':
                conn.send(env.pop_finished())
            elif cmd == 'set_seed':
                env.rng = np.random.default_rng(int(payload))
                conn.send(True)
            elif cmd == 'get_states':
                conn.send(np.stack([env._state(i) for i in range(env.n)]))
            elif cmd == 'close':
                break
    finally:
        env.close()
        conn.close()


class ParallelDroneBatch:
    """Drop-in multiprocess replacement for DroneBatch for fast CPU physics."""

    def __init__(self, n_envs: int = 16, n_workers: int = 4, seed: int = 0, **env_kwargs):
        n_workers = max(1, min(int(n_workers), int(n_envs)))
        self.n = int(n_envs)
        self.n_workers = n_workers
        self.city = bool(env_kwargs.get('city', False))
        self.sensor = str(env_kwargs.get('sensor', 'depth')) if self.city else 'hover'
        self.ctrl_freq = int(env_kwargs.get('ctrl_freq', 50))
        self.ctrl_dt = 1.0 / self.ctrl_freq
        self.max_steps = int(float(env_kwargs.get('episode_sec', 8)) * self.ctrl_freq)
        self.act = str(env_kwargs.get('act', 'rpm'))
        self.n_actions = 4 if self.act == 'rpm' else 1

        # Partition n_envs across workers
        base = n_envs // n_workers
        rem = n_envs % n_workers
        self._slices: list[tuple[int, int]] = []
        self._conns = []
        self._procs = []

        ctx = mp.get_context('spawn')
        offset = 0
        for w in range(n_workers):
            cnt = base + (1 if w < rem else 0)
            self._slices.append((offset, offset + cnt))
            offset += cnt
            parent_conn, child_conn = ctx.Pipe()
            kw = dict(env_kwargs, n_envs=cnt, seed=int(seed) + w * 1009, gui=False)
            p = ctx.Process(target=_worker_loop, args=(child_conn, kw), daemon=True)
            p.start()
            child_conn.close()
            self._conns.append(parent_conn)
            self._procs.append(p)

        self.last_crash = np.zeros(self.n, dtype=bool)
        self.last_done_reason = ['ok'] * self.n
        self.agl = np.zeros(self.n, dtype=np.float32)
        self.v_des = np.zeros((self.n, 2), dtype=np.float32)
        self.ray_dists = np.full((self.n, 16), 25.0, dtype=np.float32)

    def set_seed(self, seed: int):
        for w, c in enumerate(self._conns):
            c.send(('set_seed', int(seed) + w * 1009))
        for c in self._conns:
            c.recv()

    def reset(self) -> np.ndarray:
        for c in self._conns:
            c.send(('reset', None))
        obs_list = []
        for w, c in enumerate(self._conns):
            obs_w, cr_w, rsn_w, agl_w = c.recv()
            s, e = self._slices[w]
            obs_list.append(obs_w)
            self.last_crash[s:e] = cr_w
            self.last_done_reason[s:e] = rsn_w
            if agl_w is not None:
                self.agl[s:e] = agl_w
        return np.concatenate(obs_list, axis=0)

    def observe(self) -> np.ndarray:
        for c in self._conns:
            c.send(('observe', None))
        return np.concatenate([c.recv() for c in self._conns], axis=0)

    def teacher(self) -> np.ndarray:
        for c in self._conns:
            c.send(('teacher', None))
        return np.concatenate([c.recv() for c in self._conns], axis=0)

    def get_states(self) -> np.ndarray:
        for c in self._conns:
            c.send(('get_states', None))
        return np.concatenate([c.recv() for c in self._conns], axis=0)

    def step(self, actions: np.ndarray):
        actions = np.asarray(actions, dtype=np.float32)
        for w, c in enumerate(self._conns):
            s, e = self._slices[w]
            c.send(('step', actions[s:e]))
        obs_l, rew_l, done_l, dist_l = [], [], [], []
        for w, c in enumerate(self._conns):
            obs_w, rew_w, done_w, dist_w, cr_w, rsn_w, agl_w, vdes_w, rays_w = c.recv()
            s, e = self._slices[w]
            obs_l.append(obs_w)
            rew_l.append(rew_w)
            done_l.append(done_w)
            dist_l.append(dist_w)
            self.last_crash[s:e] = cr_w
            self.last_done_reason[s:e] = rsn_w
            if agl_w is not None:
                self.agl[s:e] = agl_w
            if vdes_w is not None:
                self.v_des[s:e] = vdes_w
            if rays_w is not None:
                self.ray_dists[s:e] = rays_w
        return (
            np.concatenate(obs_l, axis=0),
            np.concatenate(rew_l, axis=0),
            np.concatenate(done_l, axis=0),
            np.concatenate(dist_l, axis=0),
        )

    def pop_finished(self) -> list[int]:
        for c in self._conns:
            c.send(('pop_finished', None))
        out = []
        for c in self._conns:
            out.extend(c.recv())
        return out

    def close(self):
        for c in self._conns:
            try:
                c.send(('close', None))
            except Exception:
                pass
        for p in self._procs:
            p.join(timeout=5)
            if p.is_alive():
                p.terminate()


# ---------------------------------------------------------------------------
# 2. DART Offline Sequence Dataset Collector & Loader
# ---------------------------------------------------------------------------

def collect_dart_dataset(
    out_path: str | Path,
    n_episodes: int = 128,
    n_envs: int = 16,
    n_workers: int = 4,
    episode_sec: float = 10.0,
    teacher_speed: float = 0.0,
    dart_coll_sigma: float = 0.03,
    dart_torque_sigma: float = 0.04,
    init_rpy_noise: float = 0.12,
    torque_scale: np.ndarray = DEFAULT_TORQUE_SCALE,
    seed: int = 0,
    spawns: str = 'train',
) -> dict:
    """Collect DART-perturbed teacher episodes and save as compressed `.npz`.

    DART (Laskey et al., CoRL 2017) injects noise into the executed teacher
    action in mixer space so the dataset contains off-nominal tilted states
    paired with the exact optimal teacher recovery action.
    """
    t0 = time.time()
    rng = np.random.default_rng(seed)
    env = ParallelDroneBatch(
        n_envs=n_envs,
        n_workers=n_workers,
        seed=seed,
        act='rpm',
        ctrl_freq=50,
        episode_sec=episode_sec,
        city=True,
        sensor='depth',
        depth_renderer='raycast',
        camera_every=1,
        teacher_speed=teacher_speed,
        spawns=spawns,
        spawn_height_range=(0.10, 0.25) if teacher_speed == 0.0 else (0.15, 2.5),
        spawn_yaw_random=True,
        init_rpy_noise=init_rpy_noise,
        auto_reset=False,
    )

    T = env.max_steps
    ep_obs, ep_prev_u, ep_teach_u, ep_teach_rpm, ep_mask = [], [], [], [], []
    crashes = 0
    completed = 0

    try:
        while completed < n_episodes:
            wave = min(n_envs, n_episodes - completed)
            obs = env.reset()
            prev_u = np.zeros((n_envs, 4), dtype=np.float32)
            active = np.zeros(n_envs, dtype=bool)
            active[:wave] = True

            w_obs = np.zeros((T, wave, obs.shape[1]), dtype=np.float32)
            w_prev = np.zeros((T, wave, 4), dtype=np.float32)
            w_tu = np.zeros((T, wave, 4), dtype=np.float32)
            w_trpm = np.zeros((T, wave, 4), dtype=np.float32)
            w_mask = np.zeros((T, wave), dtype=np.float32)

            for t in range(T):
                if not np.any(active):
                    break
                a_teach_rpm = env.teacher()  # (B, 4)
                u_teach = rpm_to_mixer(a_teach_rpm, torque_scale=torque_scale, clip=False)

                w_obs[t] = obs[:wave]
                w_prev[t] = prev_u[:wave]
                w_tu[t] = u_teach[:wave]
                w_trpm[t] = a_teach_rpm[:wave]
                w_mask[t] = active[:wave].astype(np.float32)

                # DART perturbation in mixer space (executed, NOT recorded as target!)
                noise = np.zeros((n_envs, 4), dtype=np.float32)
                if dart_coll_sigma > 0.0:
                    noise[:, 0] = rng.normal(0.0, dart_coll_sigma, size=(n_envs,)).astype(np.float32)
                if dart_torque_sigma > 0.0:
                    noise[:, 1:] = rng.normal(0.0, dart_torque_sigma, size=(n_envs, 3)).astype(np.float32)
                u_exec = u_teach + noise
                a_exec_rpm = mixer_to_rpm(u_exec, torque_scale=torque_scale, clip=True)

                obs, _, done, _ = env.step(a_exec_rpm)
                prev_u = rpm_to_mixer(a_exec_rpm, torque_scale=torque_scale, clip=True)
                for i in range(wave):
                    if active[i] and done[i]:
                        active[i] = False
                        if env.last_crash[i]:
                            crashes += 1

            # Transpose to (wave, T, ...)
            ep_obs.append(np.transpose(w_obs, (1, 0, 2)))
            ep_prev_u.append(np.transpose(w_prev, (1, 0, 2)))
            ep_teach_u.append(np.transpose(w_tu, (1, 0, 2)))
            ep_teach_rpm.append(np.transpose(w_trpm, (1, 0, 2)))
            ep_mask.append(np.transpose(w_mask, (1, 0)))
            completed += wave
    finally:
        env.close()

    obs_all = np.concatenate(ep_obs, axis=0)          # (N, T, D)
    prev_all = np.concatenate(ep_prev_u, axis=0)      # (N, T, 4)
    tu_all = np.concatenate(ep_teach_u, axis=0)       # (N, T, 4)
    trpm_all = np.concatenate(ep_teach_rpm, axis=0)   # (N, T, 4)
    mask_all = np.concatenate(ep_mask, axis=0)        # (N, T)

    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    np.savez_compressed(
        out_path,
        obs=obs_all,
        prev_u=prev_all,
        teach_u=tu_all,
        teach_rpm=trpm_all,
        mask=mask_all,
        torque_scale=np.asarray(torque_scale, dtype=np.float32),
    )
    stats = {
        'path': str(out_path),
        'n_episodes': int(obs_all.shape[0]),
        'T': int(T),
        'valid_steps': int(mask_all.sum()),
        'crash_rate': float(crashes / max(1, completed)),
        'elapsed_sec': float(time.time() - t0),
    }
    return stats


class OfflineSequenceDataset:
    """In-memory offline sequence dataset yielding `(T, B, ...)` batches for GPU e-prop."""

    def __init__(self, npz_path: str | Path):
        data = np.load(npz_path)
        self.obs = data['obs'].astype(np.float32)              # (N, T, D)
        self.prev_u = data['prev_u'].astype(np.float32)        # (N, T, 4)
        self.teach_u = data['teach_u'].astype(np.float32)      # (N, T, 4)
        self.teach_rpm = data['teach_rpm'].astype(np.float32)  # (N, T, 4)
        self.mask = data['mask'].astype(np.float32)            # (N, T)
        self.torque_scale = data['torque_scale'].astype(np.float32)
        self.n_episodes, self.T = self.mask.shape

    def iter_batches(self, batch_size: int, rng: np.random.Generator, shuffle: bool = True):
        idx = np.arange(self.n_episodes)
        if shuffle:
            rng.shuffle(idx)
        for start in range(0, self.n_episodes - batch_size + 1, batch_size):
            b = idx[start:start + batch_size]
            yield (
                np.transpose(self.obs[b], (1, 0, 2)),        # (T, B, D)
                np.transpose(self.prev_u[b], (1, 0, 2)),     # (T, B, 4)
                np.transpose(self.teach_u[b], (1, 0, 2)),    # (T, B, 4)
                np.transpose(self.mask[b], (1, 0)),          # (T, B)
            )
