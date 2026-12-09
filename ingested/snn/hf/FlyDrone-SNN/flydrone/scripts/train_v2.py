"""P3 & P4 End-to-End Trainer: DART Offline Dataset + Online FORCE/RLS Readout Fast-Start
+ Offline e-prop Pretraining + Closed-Loop DAgger Online e-prop.

Supports:
  - P3 Hover (`--teacher_speed 0.0`) -> Gate G1
  - P4 Slow Nav (`--teacher_speed 0.35 --init_ckpt ...`) -> Gate G2
  - P4 Full Nav (`--teacher_speed 1.0  --init_ckpt ...`) -> Gate G3
  - P6 Graph Controls (`--variant connectome|shuffled|random`)

Every checkpoint writes: ckpt.pkl, best_ckpt.pkl, history.json, args.json,
meta.json (git hash + data hash), metrics.jsonl, and optional --sync_dir mirror.
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
import json
from pathlib import Path
import pickle
import time

import jax
import jax.numpy as jnp
import numpy as np
import optax

try:
    import cupy as cp
except ImportError:
    cp = None

from flydrone import snn
from flydrone.config import parse_with_yaml_config
from flydrone.data_engine import OfflineSequenceDataset, ParallelDroneBatch
from flydrone.envs import DEPTH_RES, DroneBatch
from flydrone.graph import (
    RetinotopicMap,
    build_retinotopic_map,
    extract_subgraph,
    load_connectome,
    make_variant,
)
from flydrone.interface import (
    DEFAULT_ACTION_LOSS_WEIGHTS,
    DEFAULT_TORQUE_SCALE,
    add_haltere_reflex_map,
    encode_obs_v2,
    expand_readout_dn_plus_pre,
    markov_pd_teacher,
    mixer_to_rpm,
    num_imu_v2_channels,
    num_inputs_v2,
    rpm_to_mixer,
)
from flydrone.tracking import ExperimentTracker, write_meta
from flydrone.train import GPUEpropRunner, _gpu_name, make_opt_step


# ---------------------------------------------------------------------------
# Online FORCE / RLS Readout Fast-Start (Sussillo & Abbott, Neuron 2009)
# ---------------------------------------------------------------------------

class OnlineRLSReadout:
    """Online Recursive Least Squares (FORCE) for leaky readout y = W_out @ zk + b_out.

    Accumulates exact normal equations (A += R^T R, B += R^T Y) online via BLAS
    (mathematically identical to Sherman-Morrison rank-1 RLS by the Woodbury
    identity, and >500x faster for D ~ 3000 readout neurons).
    """

    def __init__(self, d_in: int, d_out: int = 4, reg: float = 1.0):
        self.d_in = int(d_in)
        self.d_out = int(d_out)
        self.reg = float(reg)
        p = self.d_in + 1
        self.A = np.eye(p, dtype=np.float64) * self.reg
        self.A[-1, -1] = 1e-6  # unregularized bias
        self.B = np.zeros((p, self.d_out), dtype=np.float64)

    def update_batch(self, zk_batch: np.ndarray, y_batch: np.ndarray, mask: np.ndarray | None = None):
        if mask is not None:
            keep = mask > 0.0
            if not np.any(keep):
                return
            zk_batch = zk_batch[keep]
            y_batch = y_batch[keep]
        n_b = zk_batch.shape[0]
        R = np.empty((n_b, self.d_in + 1), dtype=np.float64)
        R[:, :self.d_in] = zk_batch
        R[:, self.d_in] = 1.0
        self.A += R.T @ R
        self.B += R.T @ y_batch.astype(np.float64)

    def get_params(self) -> tuple[np.ndarray, np.ndarray]:
        W_T = np.linalg.solve(self.A, self.B)  # (p, d_out)
        W = W_T.T
        w_out = W[:, :self.d_in].astype(np.float32)
        b_out = W[:, self.d_in].astype(np.float32)
        return w_out, b_out


# ---------------------------------------------------------------------------
# Data Collection (DART with Markovian PD Teacher)
# ---------------------------------------------------------------------------

def collect_dart_markov(
    out_path: Path,
    n_episodes: int,
    n_envs: int,
    n_workers: int,
    episode_sec: float,
    teacher_speed: float,
    dart_coll_sigma: float,
    dart_torque_sigma: float,
    init_rpy_noise: float,
    spawns: str = 'train',
    seed: int = 0,
) -> dict:
    """Collect DART trajectories using the 50 Hz Markovian PD teacher.

    For hover (teacher_speed == 0.0), spans spawn_height_range=(0.10, 3.20)
    so the student sees both climb-to-2m and descend-to-2m regimes!
    """
    t0 = time.time()
    rng = np.random.default_rng(seed)
    spawn_h = (0.10, 3.20) if float(teacher_speed) == 0.0 else (0.15, 2.80)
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
        spawn_height_range=spawn_h,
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
                u_teach = markov_pd_teacher(obs, env.v_des)
                a_teach_rpm = mixer_to_rpm(u_teach, DEFAULT_TORQUE_SCALE, clip=True)

                w_obs[t] = obs[:wave]
                w_prev[t] = prev_u[:wave]
                w_tu[t] = u_teach[:wave]
                w_trpm[t] = a_teach_rpm[:wave]
                w_mask[t] = active[:wave].astype(np.float32)

                noise = np.zeros((n_envs, 4), dtype=np.float32)
                if dart_coll_sigma > 0.0:
                    noise[:, 0] = rng.normal(0.0, dart_coll_sigma, size=(n_envs,)).astype(np.float32)
                if dart_torque_sigma > 0.0:
                    noise[:, 1:] = rng.normal(0.0, dart_torque_sigma, size=(n_envs, 3)).astype(np.float32)
                a_exec_rpm = mixer_to_rpm(u_teach + noise, DEFAULT_TORQUE_SCALE, clip=True)
                obs, _, done, _ = env.step(a_exec_rpm)
                prev_u = rpm_to_mixer(a_exec_rpm, DEFAULT_TORQUE_SCALE, clip=True)
                for i in range(wave):
                    if active[i] and done[i]:
                        active[i] = False
                        if env.last_crash[i]:
                            crashes += 1

            ep_obs.append(np.transpose(w_obs, (1, 0, 2)))
            ep_prev_u.append(np.transpose(w_prev, (1, 0, 2)))
            ep_teach_u.append(np.transpose(w_tu, (1, 0, 2)))
            ep_teach_rpm.append(np.transpose(w_trpm, (1, 0, 2)))
            ep_mask.append(np.transpose(w_mask, (1, 0)))
            completed += wave
    finally:
        env.close()

    out_path.parent.mkdir(parents=True, exist_ok=True)
    np.savez_compressed(
        out_path,
        obs=np.concatenate(ep_obs, axis=0),
        prev_u=np.concatenate(ep_prev_u, axis=0),
        teach_u=np.concatenate(ep_teach_u, axis=0),
        teach_rpm=np.concatenate(ep_teach_rpm, axis=0),
        mask=np.concatenate(ep_mask, axis=0),
        torque_scale=DEFAULT_TORQUE_SCALE,
    )
    return {
        'path': str(out_path),
        'n_episodes': int(completed),
        'T': int(T),
        'crash_rate': float(crashes / max(1, completed)),
        'elapsed_sec': float(time.time() - t0),
    }


# ---------------------------------------------------------------------------
# Evaluation (Gate G1 / G2 / G3 metrics)
# ---------------------------------------------------------------------------

def evaluate_v2(
    env: ParallelDroneBatch | DroneBatch,
    n_episodes: int,
    n_sub: int,
    cfg: snn.SNNConfig,
    params,
    runner: GPUEpropRunner,
    n_bins: int = 16,
    seed: int = 10000,
) -> dict:
    """Closed-loop evaluation returning Gate G1/G2/G3 metrics."""
    if hasattr(env, 'set_seed'):
        env.set_seed(seed)
    else:
        env.rng = np.random.default_rng(seed)

    runner.sync_params(params)
    crashes = 0
    reasons: dict[str, int] = {}
    surv_steps, max_tilts, agl_rmses, prog_m = [], [], [], []
    total_mse_u, total_steps_eval, total_nspk = 0.0, 0, 0.0
    completed = 0

    while completed < n_episodes:
        wave = min(env.n, n_episodes - completed)
        obs = env.reset()
        prev_u = np.zeros((env.n, 4), dtype=np.float32)
        runner.reset_slots(np.ones((env.n,), dtype=bool))
        active = np.zeros(env.n, dtype=bool)
        active[:wave] = True
        ep_steps = np.zeros(env.n, dtype=int)
        ep_crashed = np.zeros(env.n, dtype=bool)
        ep_reason = ['timeout'] * env.n
        ep_max_tilt = np.zeros(env.n, dtype=np.float32)
        ep_agl_sq = [[] for _ in range(env.n)]
        ep_prog = np.zeros(env.n, dtype=np.float32)
        lw = np.zeros((env.n,), dtype=np.float32)

        for t in range(env.max_steps):
            if not np.any(active):
                break
            x = encode_obs_v2(obs, prev_action=prev_u, sensor=env.sensor, n_bins=n_bins)
            u_teach = markov_pd_teacher(obs, env.v_des)
            u_pred = runner.run_chunk(x, u_teach.T, lw, n_sub, learn=False)
            _, st = runner.take_grads()
            total_nspk += st['nspk']

            a_exec_rpm = mixer_to_rpm(u_pred, DEFAULT_TORQUE_SCALE, clip=True)
            obs, _, done, _ = env.step(a_exec_rpm)
            prev_u = rpm_to_mixer(a_exec_rpm, DEFAULT_TORQUE_SCALE, clip=True)

            for i in range(wave):
                if not active[i]:
                    continue
                ep_steps[i] += 1
                total_mse_u += float(np.mean((u_pred[i] - u_teach[i]) ** 2))
                total_steps_eval += 1
                tilt = max(abs(float(obs[i, 0])), abs(float(obs[i, 1])))
                if tilt > ep_max_tilt[i]:
                    ep_max_tilt[i] = tilt
                if t >= int(2.0 / env.ctrl_dt):
                    ep_agl_sq[i].append((float(obs[i, 9]) - 2.0) ** 2)
                # Progress along teacher desired velocity
                vd = env.v_des[i]
                vn = float(np.linalg.norm(vd))
                if vn > 1e-4:
                    ep_prog[i] += float(np.dot(obs[i, 3:5], vd / vn)) * env.ctrl_dt
                if done[i]:
                    active[i] = False
                    ep_crashed[i] = bool(env.last_crash[i])
                    ep_reason[i] = str(env.last_done_reason[i])

        for i in range(wave):
            if ep_crashed[i]:
                crashes += 1
            reasons[ep_reason[i]] = reasons.get(ep_reason[i], 0) + 1
            surv_steps.append(int(ep_steps[i]))
            max_tilts.append(float(ep_max_tilt[i]))
            prog_m.append(float(ep_prog[i]))
            if ep_agl_sq[i]:
                agl_rmses.append(float(np.sqrt(np.mean(ep_agl_sq[i]))))
        completed += wave

    return {
        'n_episodes': int(n_episodes),
        'crash_free_rate': float(1.0 - crashes / max(1, n_episodes)),
        'crashes': int(crashes),
        'mean_survival_steps': float(np.mean(surv_steps)),
        'mean_survival_s': float(np.mean(surv_steps) * env.ctrl_dt),
        'agl_rmse_m': float(np.mean(agl_rmses)) if agl_rmses else float('nan'),
        'max_tilt_p95_rad': float(np.percentile(max_tilts, 95)),
        'max_tilt_max_rad': float(np.max(max_tilts)),
        'progress_m': float(np.mean(prog_m)),
        'loss_full': float(total_mse_u / max(1, total_steps_eval)),
        'rate_hz': float(total_nspk / max(1.0, cfg.n * max(1, total_steps_eval) * n_sub * cfg.dt * 1e-3)),
        'reasons': reasons,
    }


def save_v2_ckpt(
    ckpt_dir: Path,
    params,
    opt_state,
    episode: int,
    history: list[dict],
    imap: RetinotopicMap,
    out_idx: np.ndarray,
    is_best: bool = False,
):
    ckpt_dir.mkdir(parents=True, exist_ok=True)
    payload = {
        'params': jax.device_get(params),
        'opt_state': jax.device_get(opt_state),
        'episode': int(episode),
        'input_map': imap.to_dict(),
        'out_idx': np.asarray(out_idx, dtype=np.int32),
        'interface': 'v2_mixer_gaussian_haltere',
        'torque_scale': DEFAULT_TORQUE_SCALE.tolist(),
    }
    with open(ckpt_dir / 'ckpt.pkl', 'wb') as f:
        pickle.dump(payload, f)
    if is_best or not (ckpt_dir / 'best_ckpt.pkl').exists():
        with open(ckpt_dir / 'best_ckpt.pkl', 'wb') as f:
            pickle.dump(payload, f)
    (ckpt_dir / 'history.json').write_text(json.dumps(history, indent=1))


def main():
    ap = argparse.ArgumentParser(description='P3/P4 V2 SNN Trainer (DART + RLS + Offline/Online e-prop DAgger)')
    ap.add_argument('--config', type=str, default=None)
    ap.add_argument('--ckpt', type=str, default='flydrone/ckpt/p3_hover_v2')
    ap.add_argument('--init_ckpt', type=str, default=None)
    ap.add_argument('--sync_dir', type=str, default=None)
    ap.add_argument('--data', type=str, default='fly-brain/data')
    ap.add_argument('--ann', type=str, default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--variant', type=str, default='connectome', choices=['connectome', 'shuffled', 'random'])
    ap.add_argument('--subgraph', action='store_true')

    # Architecture (P2)
    ap.add_argument('--n_extra_readout', type=int, default=1680)
    ap.add_argument('--n_bins', type=int, default=16)
    ap.add_argument('--w_scale_x', type=float, default=0.5)
    ap.add_argument('--in_scale', type=float, default=1.0)
    ap.add_argument('--reflex_scale', type=float, default=4.0)
    ap.add_argument('--tau_out', type=float, default=15.0)
    ap.add_argument('--spatial_hops', type=int, default=3)
    ap.add_argument('--spatial_gain', type=float, default=2.0)

    # Task & DART data
    ap.add_argument('--teacher_speed', type=float, default=0.0)
    ap.add_argument('--dart_path', type=str, default=None)
    ap.add_argument('--dart_episodes', type=int, default=48)
    ap.add_argument('--dart_coll_sigma', type=float, default=0.05)
    ap.add_argument('--dart_torque_sigma', type=float, default=0.08)
    ap.add_argument('--init_rpy_noise', type=float, default=0.18)
    ap.add_argument('--episode_sec', type=float, default=15.0)
    ap.add_argument('--n_envs', type=int, default=8)
    ap.add_argument('--n_workers', type=int, default=4)

    # Training stages
    ap.add_argument('--rls_reg', type=float, default=1.0)
    ap.add_argument('--rls_passes', type=int, default=1)
    ap.add_argument('--offline_epochs', type=int, default=3)
    ap.add_argument('--dagger_episodes', type=int, default=20)
    ap.add_argument('--eval_every', type=int, default=4)
    ap.add_argument('--eval_episodes', type=int, default=20)
    ap.add_argument('--update_every', type=int, default=10)
    ap.add_argument('--lr', type=float, default=5e-4)
    ap.add_argument('--lr_theta', type=float, default=1e-4)
    ap.add_argument('--grad_clip', type=float, default=1.0)
    ap.add_argument('--seed', type=int, default=0)
    args = parse_with_yaml_config(ap)

    ckpt_dir = Path(args.ckpt)
    ckpt_dir.mkdir(parents=True, exist_ok=True)
    (ckpt_dir / 'args.json').write_text(json.dumps(vars(args), indent=2))

    # Build connectome + P2 Ladder 2
    d = Path(args.data)
    g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', args.ann)
    g = make_variant(g, args.variant, args.seed)
    if args.subgraph:
        g = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=args.seed)

    init_payload = None
    if args.init_ckpt:
        ic = Path(args.init_ckpt)
        pkl = ic / 'best_ckpt.pkl' if (ic / 'best_ckpt.pkl').exists() else ic / 'ckpt.pkl'
        with open(pkl, 'rb') as f:
            init_payload = pickle.load(f)
        if 'out_idx' in init_payload:
            from dataclasses import replace
            g = replace(g, out_idx=np.asarray(init_payload['out_idx'], dtype=np.int32))
        else:
            g = expand_readout_dn_plus_pre(g, n_extra=args.n_extra_readout)
        imap = RetinotopicMap.from_dict(init_payload['input_map'])
    else:
        g = expand_readout_dn_plus_pre(g, n_extra=args.n_extra_readout)
        n_imu = num_imu_v2_channels(args.n_bins)
        n_inputs = num_inputs_v2(True, 'depth', DEPTH_RES, n_bins=args.n_bins)
        imap = build_retinotopic_map(
            g, n_channels=n_inputs, n_imu_channels=n_imu, depth_res=DEPTH_RES,
            pool='sensory', fanout=40, imu_fanout=20, in_scale=args.in_scale,
            seed=args.seed, sensor='depth', retino_mode='spatial',
        )
        imap = add_haltere_reflex_map(
            g, imap, n_imu_channels=n_imu,
            n_reflex_targets=args.n_extra_readout,
            reflex_fanout=10, reflex_scale=args.reflex_scale, seed=args.seed,
        )

    print(f"[P3/P4 V2] {g.summary()} | edges_in={len(imap.chan)}", flush=True)
    n_inputs = imap.n_channels
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=n_inputs, n_actions=4, dt=1.0, tau_out=args.tau_out,
        learning_signal='spatial', spatial_hops=args.spatial_hops, spatial_gain=args.spatial_gain,
        w_scale=0.275 / 7.0 * args.w_scale_x, in_scale=args.in_scale,
        action_weights=tuple(float(x) for x in DEFAULT_ACTION_LOSS_WEIGHTS),
        input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = snn.init_params(g, cfg, args.seed)
    if init_payload is not None:
        params = {k: jnp.asarray(v, dtype=jnp.float32) for k, v in init_payload['params'].items()}
        print(f"Loaded initial weights from {args.init_ckpt}", flush=True)

    write_meta(
        ckpt_dir,
        vars(args),
        data_paths=[d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', Path(args.ann)],
        config_path=args.config,
    )
    tracker = ExperimentTracker(ckpt_dir, sync_dir=args.sync_dir)

    # Optimizer (separate lr for theta vs readout/input gains)
    labels = {k: ('theta' if k == 'theta' else 'other') for k in params.keys()}
    opt = optax.chain(
        optax.clip_by_global_norm(args.grad_clip),
        optax.multi_transform({'theta': optax.adam(args.lr_theta), 'other': optax.adam(args.lr)}, labels),
    )
    opt_state = opt.init(params)
    opt_step = make_opt_step(opt)

    gpu_name = _gpu_name()
    if gpu_name is None:
        raise RuntimeError('train_v2.py requires a CUDA GPU (CuPy GPUEpropRunner)')
    print(f"GPU: {gpu_name}", flush=True)
    runner = GPUEpropRunner(g, cfg, args.n_envs, seed=args.seed, input_map=imap)
    runner.sync_params(params)
    n_sub = 20

    # Step 1: Collect or load DART offline dataset
    dart_path = Path(args.dart_path) if args.dart_path else (ckpt_dir / 'dart_dataset.npz')
    if not dart_path.exists():
        print(f"Collecting {args.dart_episodes} DART episodes (speed={args.teacher_speed}) -> {dart_path}...", flush=True)
        dstats = collect_dart_markov(
            dart_path,
            n_episodes=args.dart_episodes,
            n_envs=args.n_envs,
            n_workers=args.n_workers,
            episode_sec=min(10.0, args.episode_sec),
            teacher_speed=args.teacher_speed,
            dart_coll_sigma=args.dart_coll_sigma,
            dart_torque_sigma=args.dart_torque_sigma,
            init_rpy_noise=args.init_rpy_noise,
            seed=args.seed,
        )
        print(f"DART dataset ready: {dstats}", flush=True)
    ds = OfflineSequenceDataset(dart_path)
    rng = np.random.default_rng(args.seed)

    # Evaluation environment (strict Gate G1/G2/G3 conditions: ground takeoff for hover, no init noise)
    eval_env = ParallelDroneBatch(
        n_envs=args.n_envs,
        n_workers=args.n_workers,
        seed=args.seed + 10000,
        act='rpm',
        ctrl_freq=50,
        episode_sec=args.episode_sec,
        city=True,
        sensor='depth',
        depth_renderer='raycast',
        camera_every=1,
        teacher_speed=args.teacher_speed,
        spawns='train' if float(args.teacher_speed) == 0.0 else 'held_out',
        spawn_height_range=(0.10, 0.20),
        spawn_yaw_random=True,
        init_rpy_noise=0.0,
        auto_reset=False,
    )

    history: list[dict] = []
    best_key = None

    def _eval_and_save(tag: str, ep_num: int):
        nonlocal best_key
        ev = evaluate_v2(eval_env, args.eval_episodes, n_sub, cfg, params, runner, n_bins=args.n_bins, seed=args.seed + 10000)
        ev.update(phase='eval', tag=tag, episode=ep_num)
        history.append(ev)
        tracker.log(ev)
        task_metric = -ev['agl_rmse_m'] if float(args.teacher_speed) == 0.0 else ev['progress_m']
        if np.isnan(task_metric):
            task_metric = -999.0
        key = (-ev['crash_free_rate'], -ev['mean_survival_s'], -task_metric, ev['loss_full'])
        is_best = best_key is None or key < best_key
        if is_best:
            best_key = key
        save_v2_ckpt(ckpt_dir, params, opt_state, ep_num, history, imap, g.out_idx, is_best=is_best)
        tracker.sync()
        print(
            f"[EVAL {tag} ep={ep_num}] crash_free={ev['crash_free_rate']:.3f} "
            f"surv={ev['mean_survival_s']:.2f}s agl_rmse={ev['agl_rmse_m']:.3f}m "
            f"max_tilt={ev['max_tilt_max_rad']:.3f}rad prog={ev['progress_m']:.2f}m "
            f"mse_u={ev['loss_full']:.5f} rate={ev['rate_hz']:.1f}Hz {'*BEST*' if is_best else ''} {ev['reasons']}",
            flush=True,
        )
        return ev

    try:
        # Step 2: Online FORCE / RLS Readout Fast-Start
        if args.rls_passes > 0:
            t_rls = time.time()
            rls = OnlineRLSReadout(d_in=len(g.out_idx), d_out=4, reg=args.rls_reg)
            lw_zero = np.zeros((args.n_envs,), dtype=np.float32)
            for p_idx in range(args.rls_passes):
                for obs_b, prev_b, tu_b, m_b in ds.iter_batches(args.n_envs, rng, shuffle=True):
                    runner.reset_slots(np.ones((args.n_envs,), dtype=bool))
                    T_b = obs_b.shape[0]
                    for t in range(T_b):
                        x = encode_obs_v2(obs_b[t], prev_action=prev_b[t], sensor='depth', n_bins=args.n_bins)
                        runner.run_chunk(x, tu_b[t].T, lw_zero, n_sub, learn=False)
                        zk_now = cp.asnumpy(runner.zk).T  # (B, D)
                        rls.update_batch(zk_now, tu_b[t], mask=m_b[t])
                    runner.take_grads()
            w_rls, b_rls = rls.get_params()
            params = dict(params)
            params['w_out'] = jnp.asarray(w_rls, dtype=jnp.float32)
            params['b_out'] = jnp.asarray(b_rls, dtype=jnp.float32)
            opt_state = opt.init(params)
            runner.sync_params(params)
            print(f"FORCE/RLS fast-start done in {time.time() - t_rls:.1f}s", flush=True)
            _eval_and_save('post_rls', 0)

        # Step 3: Offline e-prop Pretraining on DART sequences
        for epoch in range(1, args.offline_epochs + 1):
            t_ep = time.time()
            ep_loss, ep_steps, ep_upd = 0.0, 0, 0
            for obs_b, prev_b, tu_b, m_b in ds.iter_batches(args.n_envs, rng, shuffle=True):
                runner.reset_slots(np.ones((args.n_envs,), dtype=bool))
                T_b = obs_b.shape[0]
                for t in range(T_b):
                    x = encode_obs_v2(obs_b[t], prev_action=prev_b[t], sensor='depth', n_bins=args.n_bins)
                    runner.run_chunk(x, tu_b[t].T, m_b[t], n_sub, learn=True)
                    if (t + 1) % args.update_every == 0 or t == T_b - 1:
                        G, st = runner.take_grads()
                        ep_loss += st['loss_full']
                        ep_steps += args.update_every * n_sub * args.n_envs
                        norm = np.float32(1.0 / max(1, args.update_every * n_sub * args.n_envs))
                        params, opt_state = opt_step(G, opt_state, params, norm)
                        runner.sync_params(params)
                        ep_upd += 1
            rec = {
                'phase': 'offline_eprop', 'episode': epoch,
                'loss_full': float(ep_loss / max(1, ep_steps)),
                'updates': int(ep_upd), 'sec': float(time.time() - t_ep),
            }
            history.append(rec)
            tracker.log(rec)
            print(f"[OFFLINE e-prop epoch={epoch}/{args.offline_epochs}] loss={rec['loss_full']:.5f} upd={ep_upd} sec={rec['sec']:.1f}", flush=True)
            _eval_and_save(f'offline_ep{epoch}', epoch)

        # Step 4: Closed-loop DAgger + Online e-prop
        if args.dagger_episodes > 0:
            train_env = ParallelDroneBatch(
                n_envs=args.n_envs,
                n_workers=args.n_workers,
                seed=args.seed + 500,
                act='rpm',
                ctrl_freq=50,
                episode_sec=min(12.0, args.episode_sec),
                city=True,
                sensor='depth',
                depth_renderer='raycast',
                camera_every=1,
                teacher_speed=args.teacher_speed,
                spawns='train',
                spawn_height_range=(0.10, 3.00) if float(args.teacher_speed) == 0.0 else (0.15, 2.50),
                spawn_yaw_random=True,
                init_rpy_noise=0.10,
                auto_reset=True,
            )
            try:
                base_ep = args.offline_epochs
                for dep in range(1, args.dagger_episodes + 1):
                    t_ep = time.time()
                    beta = max(0.0, 0.5 * (1.0 - (dep - 1) / max(1, args.dagger_episodes // 2)))
                    obs = train_env.reset()
                    prev_u = np.zeros((args.n_envs, 4), dtype=np.float32)
                    runner.reset_slots(np.ones((args.n_envs,), dtype=bool))
                    T_d = train_env.max_steps
                    lw = np.ones((args.n_envs,), dtype=np.float32)
                    ep_loss, ep_nspk, ep_upd = 0.0, 0.0, 0
                    for t in range(T_d):
                        x = encode_obs_v2(obs, prev_action=prev_u, sensor='depth', n_bins=args.n_bins)
                        u_teach = markov_pd_teacher(obs, train_env.v_des)
                        u_pred = runner.run_chunk(x, u_teach.T, lw, n_sub, learn=True)
                        use_t = rng.random(args.n_envs) < beta
                        u_exec = np.where(use_t[:, None], u_teach, u_pred)
                        a_exec_rpm = mixer_to_rpm(u_exec, DEFAULT_TORQUE_SCALE, clip=True)
                        obs, _, done, _ = train_env.step(a_exec_rpm)
                        prev_u = np.where(done[:, None], 0.0, rpm_to_mixer(a_exec_rpm, DEFAULT_TORQUE_SCALE, clip=True))
                        if np.any(done):
                            runner.reset_slots(done)
                        if (t + 1) % args.update_every == 0 or t == T_d - 1:
                            G, st = runner.take_grads()
                            ep_loss += st['loss_full']
                            ep_nspk += st['nspk']
                            norm = np.float32(1.0 / max(1, args.update_every * n_sub * args.n_envs))
                            params, opt_state = opt_step(G, opt_state, params, norm)
                            runner.sync_params(params)
                            ep_upd += 1
                    tot = T_d * n_sub * args.n_envs
                    rec = {
                        'phase': 'dagger_eprop', 'episode': base_ep + dep, 'beta': float(beta),
                        'loss_full': float(ep_loss / tot),
                        'rate_hz': float(ep_nspk / (cfg.n * tot * cfg.dt * 1e-3)),
                        'updates': int(ep_upd), 'sec': float(time.time() - t_ep),
                    }
                    history.append(rec)
                    tracker.log(rec)
                    print(
                        f"[DAGGER ep={dep}/{args.dagger_episodes} beta={beta:.2f}] "
                        f"loss={rec['loss_full']:.5f} rate={rec['rate_hz']:.1f}Hz sec={rec['sec']:.1f}",
                        flush=True,
                    )
                    if dep % args.eval_every == 0 or dep == args.dagger_episodes:
                        _eval_and_save(f'dagger_ep{dep}', base_ep + dep)
            finally:
                train_env.close()
    finally:
        eval_env.close()
        del runner


if __name__ == '__main__':
    main()
