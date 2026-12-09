"""P1-D2 Diagnostic: Connectome representational capacity & closed-loop Ridge readout flight.

1. Flies the PID teacher (optionally with small DART noise) while driving the
   connectome SNN forward with the drone's depth+IMU observations.
2. Records leaky descending-neuron (DN) activity `zk` (exact feature vector of
   the SNN's leaky readout `y = W_out @ zk + b_out`), teacher actions, and
   physical state (rpy, vel, angv, agl).
3. Fits Ridge regression on train episodes and evaluates held-out R^2 and MSE
   for: (a) 4 RPM actions, (b) [collective, roll/pitch/yaw torque], (c) IMU/AGL state.
4. Plugs the best Ridge `(W_out, b_out)` directly into the SNN and runs closed-loop
   hover evaluation to test whether the connectome's current DN representation can
   actually fly!
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
import json
from pathlib import Path
import time

import jax
import jax.numpy as jnp
import numpy as np
from sklearn.linear_model import Ridge

try:
    import cupy as cp
except ImportError:
    cp = None

from flydrone import snn
from flydrone.envs import DEPTH_RES, DroneBatch, N_IMU_DEPTH, encode_obs, num_inputs
from flydrone.graph import build_retinotopic_map, extract_subgraph, load_connectome, make_variant
from flydrone.train import GPUEpropRunner, _gpu_name, _reset_slots


MIXER_MAT = 0.5 * np.array(
    [
        [1.0, -1.0, -1.0, -1.0],
        [1.0, -1.0,  1.0,  1.0],
        [1.0,  1.0,  1.0, -1.0],
        [1.0,  1.0, -1.0,  1.0],
    ],
    dtype=np.float32,
)
MIXER_INV = MIXER_MAT.T  # orthonormal


def _r2(y_true: np.ndarray, y_pred: np.ndarray) -> float:
    ss_res = float(np.sum((y_true - y_pred) ** 2))
    ss_tot = float(np.sum((y_true - np.mean(y_true, axis=0, keepdims=True)) ** 2))
    return 1.0 - ss_res / max(ss_tot, 1e-12)


def collect_dn_dataset(
    env: DroneBatch,
    n_episodes: int,
    n_sub: int,
    cfg: snn.SNNConfig,
    params,
    g,
    imap,
    use_gpu: bool,
    dart_sigma: float = 0.0,
    seed: int = 0,
):
    """Run teacher-driven episodes and record (zk, a_teach, state_10)."""
    rng = np.random.default_rng(seed)
    env.rng = np.random.default_rng(seed + 500)

    runner = None
    dg = None
    st = None
    params_j = None
    steps_arr = jnp.zeros((n_sub,), dtype=jnp.int32)
    if use_gpu:
        runner = GPUEpropRunner(g, cfg, env.n, seed=seed, input_map=imap)
        runner.sync_params(params)
    else:
        dg = snn.to_device(g, cfg.n_actions, seed=seed, input_map=imap)
        params_j = jax.tree_util.tree_map(jnp.asarray, params)
        st = snn.init_state(params_j, cfg, env.n)

    zk_list, act_list, state_list, ep_id_list = [], [], [], []
    total_nspk = 0.0
    total_snn_steps = 0
    completed = 0

    try:
        while completed < n_episodes:
            wave = min(env.n, n_episodes - completed)
            obs = env.reset()
            if runner is not None:
                runner.reset_slots(np.ones((env.n,), dtype=bool))
            else:
                st = _reset_slots(st, jnp.ones((env.n,), dtype=bool))

            active = np.zeros(env.n, dtype=bool)
            active[:wave] = True
            lw = np.zeros((env.n,), dtype=np.float32)

            for _ in range(env.max_steps):
                if not np.any(active):
                    break
                x = encode_obs(obs, env.sensor)
                a_teach = env.teacher()  # (B, 4)

                if runner is not None:
                    runner.run_chunk(x, a_teach.T, lw, n_sub, learn=False)
                    zk_now = cp.asnumpy(runner.zk).T  # (B, D)
                    _, stats = runner.take_grads()
                    total_nspk += stats['nspk']
                else:
                    st, _ = snn.eprop_run(
                        params_j, dg, cfg, st, jnp.asarray(x), jnp.asarray(a_teach.T),
                        jnp.asarray(lw), steps_arr,
                    )
                    zk_now = np.asarray(st['zk'], dtype=np.float32).T
                    total_nspk += float(st['nspk'])
                    st = dict(st, nspk=jnp.zeros((), jnp.float32))
                total_snn_steps += n_sub * env.n

                for i in range(wave):
                    if active[i]:
                        zk_list.append(zk_now[i].copy())
                        act_list.append(a_teach[i].copy())
                        state_list.append(obs[i, :10].copy())  # rpy(3), vel(3), angv(3), agl(1)
                        ep_id_list.append(completed + i)

                if dart_sigma > 0.0:
                    a_exec = np.clip(
                        a_teach + rng.normal(0.0, dart_sigma, size=a_teach.shape).astype(np.float32),
                        -1.0, 1.0,
                    )
                else:
                    a_exec = a_teach

                obs, _, done, _ = env.step(a_exec)
                for i in range(wave):
                    if active[i] and done[i]:
                        active[i] = False
            completed += wave
    finally:
        if runner is not None:
            del runner

    X = np.asarray(zk_list, dtype=np.float32)
    Y_act = np.asarray(act_list, dtype=np.float32)
    Y_state = np.asarray(state_list, dtype=np.float32)
    ep_ids = np.asarray(ep_id_list, dtype=np.int32)
    rate_hz = total_nspk / max(1.0, cfg.n * total_snn_steps * cfg.dt * 1e-3)
    dn_active_frac = float(np.mean(np.max(X, axis=0) > 1e-5))
    dn_mean_zk = float(np.mean(X))
    return X, Y_act, Y_state, ep_ids, {
        'n_samples': int(len(X)),
        'brain_rate_hz': float(rate_hz),
        'dn_active_frac': dn_active_frac,
        'dn_mean_zk': dn_mean_zk,
    }


def eval_closed_loop(
    env: DroneBatch,
    n_episodes: int,
    n_sub: int,
    cfg: snn.SNNConfig,
    params,
    g,
    imap,
    use_gpu: bool,
    seed: int = 999,
) -> dict:
    """Fly the SNN closed-loop with the Ridge readout weights."""
    env.rng = np.random.default_rng(seed)
    runner = None
    dg = None
    st = None
    params_j = None
    steps_arr = jnp.zeros((n_sub,), dtype=jnp.int32)
    if use_gpu:
        runner = GPUEpropRunner(g, cfg, env.n, seed=seed, input_map=imap)
        runner.sync_params(params)
    else:
        dg = snn.to_device(g, cfg.n_actions, seed=seed, input_map=imap)
        params_j = jax.tree_util.tree_map(jnp.asarray, params)
        st = snn.init_state(params_j, cfg, env.n)

    crashes = 0
    reasons: dict[str, int] = {}
    surv_steps = []
    max_tilts = []
    agl_rmses = []
    completed = 0
    try:
        while completed < n_episodes:
            wave = min(env.n, n_episodes - completed)
            obs = env.reset()
            if runner is not None:
                runner.reset_slots(np.ones((env.n,), dtype=bool))
            else:
                st = _reset_slots(st, jnp.ones((env.n,), dtype=bool))
            active = np.zeros(env.n, dtype=bool)
            active[:wave] = True
            ep_steps = np.zeros(env.n, dtype=int)
            ep_crashed = np.zeros(env.n, dtype=bool)
            ep_reason = ['timeout'] * env.n
            ep_max_tilt = np.zeros(env.n, dtype=np.float32)
            ep_agl_sq = [[] for _ in range(env.n)]
            lw = np.zeros((env.n,), dtype=np.float32)

            for t in range(env.max_steps):
                if not np.any(active):
                    break
                x = encode_obs(obs, env.sensor)
                a_teach = env.teacher()
                if runner is not None:
                    y_act = runner.run_chunk(x, a_teach.T, lw, n_sub, learn=False)  # (B, A)
                    a_exec = np.clip(y_act, -1.0, 1.0)
                else:
                    st, y_j = snn.eprop_run(
                        params_j, dg, cfg, st, jnp.asarray(x), jnp.asarray(a_teach.T),
                        jnp.asarray(lw), steps_arr,
                    )
                    a_exec = np.clip(np.asarray(y_j, dtype=np.float32).T, -1.0, 1.0)
                obs, _, done, _ = env.step(a_exec)
                for i in range(wave):
                    if not active[i]:
                        continue
                    ep_steps[i] += 1
                    s = env._state(i)
                    tilt = max(abs(float(s[7])), abs(float(s[8])))
                    if tilt > ep_max_tilt[i]:
                        ep_max_tilt[i] = tilt
                    if t >= int(2.0 / env.ctrl_dt):
                        ep_agl_sq[i].append((float(env.agl[i]) - 2.0) ** 2)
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
                if ep_agl_sq[i]:
                    agl_rmses.append(float(np.sqrt(np.mean(ep_agl_sq[i]))))
            completed += wave
    finally:
        if runner is not None:
            del runner

    return {
        'n_episodes': int(n_episodes),
        'crash_free_rate': float(1.0 - crashes / max(1, n_episodes)),
        'crashes': int(crashes),
        'mean_survival_s': float(np.mean(surv_steps) * env.ctrl_dt),
        'agl_rmse_m': float(np.mean(agl_rmses)) if agl_rmses else float('nan'),
        'max_tilt_max_rad': float(np.max(max_tilts)),
        'reasons': reasons,
    }


def main():
    ap = argparse.ArgumentParser(description='P1-D2: DN representational capacity + Ridge closed-loop flight')
    ap.add_argument('--data', default='fly-brain/data')
    ap.add_argument('--ann', default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--variant', default='connectome')
    ap.add_argument('--subgraph', action='store_true')
    ap.add_argument('--input_map', default='retinotopic', choices=['retinotopic', 'dense'])
    ap.add_argument('--w_scale_x', type=float, default=1.0)
    ap.add_argument('--in_scale', type=float, default=0.5)
    ap.add_argument('--n_train_ep', type=int, default=16)
    ap.add_argument('--n_val_ep', type=int, default=8)
    ap.add_argument('--n_eval_ep', type=int, default=20)
    ap.add_argument('--n_envs', type=int, default=8)
    ap.add_argument('--episode_sec', type=float, default=10.0)
    ap.add_argument('--dart_sigma', type=float, default=0.02)
    ap.add_argument('--ctrl_freq', type=int, default=50)
    ap.add_argument('--dt', type=float, default=1.0)
    ap.add_argument('--cpu', action='store_true')
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--out', default='flydrone/results/d2_capacity.json')
    args = ap.parse_args()

    t0 = time.time()
    d = Path(args.data)
    g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', args.ann)
    g = make_variant(g, args.variant, args.seed)
    if args.subgraph:
        g = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=args.seed)
    print(g.summary(), flush=True)

    n_inputs = num_inputs(True, 'depth', DEPTH_RES)
    imap = None
    if args.input_map == 'retinotopic':
        imap = build_retinotopic_map(
            g, n_channels=n_inputs, n_imu_channels=N_IMU_DEPTH, depth_res=DEPTH_RES,
            pool='sensory', fanout=40, imu_fanout=60, in_scale=args.in_scale,
            seed=args.seed, sensor='depth', retino_mode='spatial',
        )
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=n_inputs, n_actions=4, dt=args.dt,
        w_scale=0.275 / 7.0 * args.w_scale_x, in_scale=args.in_scale,
        input_map=args.input_map, in_map_edges=len(imap.chan) if imap is not None else 0,
    )
    params = snn.init_params(g, cfg, args.seed)
    use_gpu = (not args.cpu) and (_gpu_name() is not None)
    n_sub = max(1, int(round(1000.0 / args.ctrl_freq / args.dt)))
    print(f"Device: {'GPU (' + str(_gpu_name()) + ')' if use_gpu else 'CPU/JAX'} | n_sub={n_sub}", flush=True)

    env = DroneBatch(
        n_envs=args.n_envs, act='rpm', ctrl_freq=args.ctrl_freq, episode_sec=args.episode_sec,
        city=True, sensor='depth', depth_renderer='raycast', camera_every=1,
        teacher_speed=0.0, spawn_height_range=(0.10, 0.20), spawn_yaw_random=True,
        auto_reset=False, seed=args.seed,
    )
    try:
        print(f"Collecting train ({args.n_train_ep} ep) and val ({args.n_val_ep} ep) DN activity...", flush=True)
        X_tr, Y_tr, S_tr, _, stats_tr = collect_dn_dataset(
            env, args.n_train_ep, n_sub, cfg, params, g, imap, use_gpu,
            dart_sigma=args.dart_sigma, seed=args.seed,
        )
        X_va, Y_va, S_va, _, stats_va = collect_dn_dataset(
            env, args.n_val_ep, n_sub, cfg, params, g, imap, use_gpu,
            dart_sigma=0.0, seed=args.seed + 77,
        )
        print(f"Train stats: {stats_tr}", flush=True)
        print(f"Val   stats: {stats_va}", flush=True)

        # Ridge sweep for actions
        alphas = [1e-3, 1e-2, 1e-1, 1.0, 10.0, 100.0, 1000.0]
        best_alpha, best_mse, best_reg = None, float('inf'), None
        alpha_table = []
        for alpha in alphas:
            reg = Ridge(alpha=alpha, fit_intercept=True)
            reg.fit(X_tr, Y_tr)
            pred_va = reg.predict(X_va)
            mse_va = float(np.mean((Y_va - pred_va) ** 2))
            r2_va = _r2(Y_va, pred_va)
            # Collective vs torque decomposition
            yt_va = Y_va @ MIXER_INV.T
            pt_va = pred_va @ MIXER_INV.T
            r2_coll = _r2(yt_va[:, :1], pt_va[:, :1])
            r2_torq = _r2(yt_va[:, 1:], pt_va[:, 1:])
            mse_torq = float(np.mean((yt_va[:, 1:] - pt_va[:, 1:]) ** 2))
            row = {
                'alpha': alpha, 'val_mse': mse_va, 'val_r2': r2_va,
                'val_r2_collective': r2_coll, 'val_r2_torque': r2_torq, 'val_mse_torque': mse_torq,
            }
            alpha_table.append(row)
            print(
                f"alpha={alpha:7g} | val_mse={mse_va:.5f} | R2={r2_va:.4f} "
                f"| coll_R2={r2_coll:.4f} | torque_R2={r2_torq:.4f} (mse={mse_torq:.5f})",
                flush=True,
            )
            if mse_va < best_mse:
                best_mse, best_alpha, best_reg = mse_va, alpha, reg

        # State decoding R^2 (rpy, vel, angv, agl)
        state_names = ['roll', 'pitch', 'yaw', 'vx', 'vy', 'vz', 'wx', 'wy', 'wz', 'agl']
        s_reg = Ridge(alpha=best_alpha, fit_intercept=True).fit(X_tr, S_tr)
        S_pred = s_reg.predict(X_va)
        state_r2 = {name: _r2(S_va[:, j:j + 1], S_pred[:, j:j + 1]) for j, name in enumerate(state_names)}
        print(f"Held-out State R^2: {json.dumps({k: round(v, 4) for k, v in state_r2.items()})}", flush=True)

        # Plug Ridge readout into SNN and fly closed-loop!
        params_ridge = dict(params)
        params_ridge['w_out'] = jnp.asarray(best_reg.coef_.astype(np.float32))
        params_ridge['b_out'] = jnp.asarray(best_reg.intercept_.astype(np.float32))
        print(f"\nFlying closed-loop with Ridge readout (alpha={best_alpha}, {args.n_eval_ep} ep)...", flush=True)
        cl = eval_closed_loop(env, args.n_eval_ep, n_sub, cfg, params_ridge, g, imap, use_gpu, seed=args.seed + 999)
        print(f"Closed-loop Ridge flight: {json.dumps(cl, indent=2)}", flush=True)

        out = {
            'args': vars(args),
            'train_stats': stats_tr,
            'val_stats': stats_va,
            'ridge_sweep': alpha_table,
            'best_alpha': best_alpha,
            'best_val_mse': best_mse,
            'state_r2': state_r2,
            'closed_loop_flight': cl,
            'elapsed_sec': time.time() - t0,
        }
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(out, indent=2))
        print(f"Saved D2 results -> {out_path}", flush=True)
    finally:
        env.close()


if __name__ == '__main__':
    main()
