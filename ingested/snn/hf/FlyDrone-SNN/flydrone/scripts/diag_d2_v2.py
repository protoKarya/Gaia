"""P2 Validation via D2-v2: Test Gaussian IMU + Efference Copy + Mixer + Fallback Ladder
(Ladder 0 = DN only, Ladder 1 = DN + premotor, Ladder 2 = + haltere reflex)
with Ridge regression + closed-loop hover flight on the full 138k connectome!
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
from flydrone.envs import DEPTH_RES, DroneBatch
from flydrone.graph import build_retinotopic_map, extract_subgraph, load_connectome, make_variant
from flydrone.interface import (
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
from flydrone.train import GPUEpropRunner, _gpu_name, _reset_slots


def _r2(y_true: np.ndarray, y_pred: np.ndarray) -> float:
    ss_res = float(np.sum((y_true - y_pred) ** 2))
    ss_tot = float(np.sum((y_true - np.mean(y_true, axis=0, keepdims=True)) ** 2))
    return 1.0 - ss_res / max(ss_tot, 1e-12)


def collect_v2(
    env: DroneBatch,
    n_episodes: int,
    n_sub: int,
    cfg: snn.SNNConfig,
    params,
    g,
    imap,
    use_gpu: bool,
    n_bins: int = 16,
    dart_coll_sigma: float = 0.03,
    dart_torque_sigma: float = 0.05,
    seed: int = 0,
):
    rng = np.random.default_rng(seed)
    env.rng = np.random.default_rng(seed + 500)
    runner = GPUEpropRunner(g, cfg, env.n, seed=seed, input_map=imap) if use_gpu else None
    if runner is not None:
        runner.sync_params(params)
    else:
        dg = snn.to_device(g, cfg.n_actions, seed=seed, input_map=imap)
        params_j = jax.tree_util.tree_map(jnp.asarray, params)
        st = snn.init_state(params_j, cfg, env.n)
        steps_arr = jnp.zeros((n_sub,), dtype=jnp.int32)

    zk_list, x_list, u_list, s_list = [], [], [], []
    total_nspk = 0.0
    total_snn_steps = 0
    completed = 0
    try:
        while completed < n_episodes:
            wave = min(env.n, n_episodes - completed)
            obs = env.reset()
            prev_u = np.zeros((env.n, 4), dtype=np.float32)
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
                x = encode_obs_v2(obs, prev_action=prev_u, sensor=env.sensor, n_bins=n_bins)
                u_teach = markov_pd_teacher(obs, env.v_des)

                if runner is not None:
                    runner.run_chunk(x, u_teach.T, lw, n_sub, learn=False)
                    zk_now = cp.asnumpy(runner.zk).T
                    _, stats = runner.take_grads()
                    total_nspk += stats['nspk']
                else:
                    st, _ = snn.eprop_run(
                        params_j, dg, cfg, st, jnp.asarray(x), jnp.asarray(u_teach.T),
                        jnp.asarray(lw), steps_arr,
                    )
                    zk_now = np.asarray(st['zk'], dtype=np.float32).T
                    total_nspk += float(st['nspk'])
                    st = dict(st, nspk=jnp.zeros((), jnp.float32))
                total_snn_steps += n_sub * env.n

                for i in range(wave):
                    if active[i]:
                        zk_list.append(zk_now[i].copy())
                        x_list.append(x[:num_imu_v2_channels(n_bins), i].copy())
                        u_list.append(u_teach[i].copy())
                        s_list.append(obs[i, :10].copy())

                noise = np.zeros((env.n, 4), dtype=np.float32)
                if dart_coll_sigma > 0.0:
                    noise[:, 0] = rng.normal(0.0, dart_coll_sigma, size=(env.n,)).astype(np.float32)
                if dart_torque_sigma > 0.0:
                    noise[:, 1:] = rng.normal(0.0, dart_torque_sigma, size=(env.n, 3)).astype(np.float32)
                a_exec_rpm = mixer_to_rpm(u_teach + noise, torque_scale=DEFAULT_TORQUE_SCALE, clip=True)
                obs, _, done, _ = env.step(a_exec_rpm)
                prev_u = rpm_to_mixer(a_exec_rpm, torque_scale=DEFAULT_TORQUE_SCALE, clip=True)
                for i in range(wave):
                    if active[i] and done[i]:
                        active[i] = False
            completed += wave
    finally:
        if runner is not None:
            del runner

    X = np.asarray(zk_list, dtype=np.float32)
    X_in = np.asarray(x_list, dtype=np.float32)
    Y_u = np.asarray(u_list, dtype=np.float32)
    Y_s = np.asarray(s_list, dtype=np.float32)
    rate_hz = total_nspk / max(1.0, cfg.n * total_snn_steps * cfg.dt * 1e-3)
    return X, X_in, Y_u, Y_s, {
        'n_samples': int(len(X)),
        'brain_rate_hz': float(rate_hz),
        'readout_dim': int(X.shape[1]),
        'readout_active_frac': float(np.mean(np.max(X, axis=0) > 1e-5)),
    }


def eval_closed_loop_v2(
    env: DroneBatch,
    n_episodes: int,
    n_sub: int,
    cfg: snn.SNNConfig,
    params,
    g,
    imap,
    use_gpu: bool,
    n_bins: int = 16,
    seed: int = 999,
) -> dict:
    env.rng = np.random.default_rng(seed)
    runner = GPUEpropRunner(g, cfg, env.n, seed=seed, input_map=imap) if use_gpu else None
    if runner is not None:
        runner.sync_params(params)
    else:
        dg = snn.to_device(g, cfg.n_actions, seed=seed, input_map=imap)
        params_j = jax.tree_util.tree_map(jnp.asarray, params)
        st = snn.init_state(params_j, cfg, env.n)
        steps_arr = jnp.zeros((n_sub,), dtype=jnp.int32)

    crashes = 0
    reasons: dict[str, int] = {}
    surv_steps, max_tilts, agl_rmses = [], [], []
    completed = 0
    try:
        while completed < n_episodes:
            wave = min(env.n, n_episodes - completed)
            obs = env.reset()
            prev_u = np.zeros((env.n, 4), dtype=np.float32)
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
                x = encode_obs_v2(obs, prev_action=prev_u, sensor=env.sensor, n_bins=n_bins)
                u_zero = np.zeros((4, env.n), dtype=np.float32)
                if runner is not None:
                    u_pred = runner.run_chunk(x, u_zero, lw, n_sub, learn=False)  # (B, 4)
                else:
                    st, y_j = snn.eprop_run(
                        params_j, dg, cfg, st, jnp.asarray(x), jnp.asarray(u_zero),
                        jnp.asarray(lw), steps_arr,
                    )
                    u_pred = np.asarray(y_j, dtype=np.float32).T
                a_exec_rpm = mixer_to_rpm(u_pred, torque_scale=DEFAULT_TORQUE_SCALE, clip=True)
                obs, _, done, _ = env.step(a_exec_rpm)
                prev_u = rpm_to_mixer(a_exec_rpm, torque_scale=DEFAULT_TORQUE_SCALE, clip=True)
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
    ap = argparse.ArgumentParser(description='D2-v2: Test P2 interface + fallback ladder 0/1/2')
    ap.add_argument('--data', default='fly-brain/data')
    ap.add_argument('--ann', default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--ladder', type=int, default=2, choices=[0, 1, 2])
    ap.add_argument('--n_extra_readout', type=int, default=1680)
    ap.add_argument('--n_bins', type=int, default=16)
    ap.add_argument('--w_scale_x', type=float, default=0.5)
    ap.add_argument('--in_scale', type=float, default=1.0)
    ap.add_argument('--reflex_scale', type=float, default=4.0)
    ap.add_argument('--tau_out', type=float, default=15.0)
    ap.add_argument('--n_train_ep', type=int, default=16)
    ap.add_argument('--n_val_ep', type=int, default=6)
    ap.add_argument('--n_eval_ep', type=int, default=20)
    ap.add_argument('--n_envs', type=int, default=8)
    ap.add_argument('--episode_sec', type=float, default=10.0)
    ap.add_argument('--init_rpy_noise', type=float, default=0.10)
    ap.add_argument('--subgraph', action='store_true')
    ap.add_argument('--cpu', action='store_true')
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--out', default='flydrone/results/d2_v2_ladder2.json')
    args = ap.parse_args()

    t0 = time.time()
    d = Path(args.data)
    g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', args.ann)
    g = make_variant(g, 'connectome', args.seed)
    if args.subgraph:
        g = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=args.seed)
    if args.ladder >= 1:
        g = expand_readout_dn_plus_pre(g, n_extra=args.n_extra_readout)
    print(f"[Ladder {args.ladder}] {g.summary()}", flush=True)

    n_imu = num_imu_v2_channels(args.n_bins)
    n_inputs = num_inputs_v2(True, 'depth', DEPTH_RES, n_bins=args.n_bins)
    imap = build_retinotopic_map(
        g, n_channels=n_inputs, n_imu_channels=n_imu, depth_res=DEPTH_RES,
        pool='sensory', fanout=40, imu_fanout=20, in_scale=args.in_scale,
        seed=args.seed, sensor='depth', retino_mode='spatial',
    )
    if args.ladder >= 2:
        imap = add_haltere_reflex_map(
            g, imap, n_imu_channels=n_imu,
            n_reflex_targets=args.n_extra_readout,
            reflex_fanout=10, reflex_scale=args.reflex_scale, seed=args.seed,
        )
        print(f"Added haltere reflex: {imap.diagnostics['haltere_reflex']}", flush=True)

    cfg = snn.SNNConfig(
        n=g.n, n_inputs=n_inputs, n_actions=4, dt=1.0, tau_out=args.tau_out,
        w_scale=0.275 / 7.0 * args.w_scale_x, in_scale=args.in_scale,
        input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = snn.init_params(g, cfg, args.seed)
    use_gpu = (not args.cpu) and (_gpu_name() is not None)
    n_sub = 20

    env = DroneBatch(
        n_envs=args.n_envs, act='rpm', ctrl_freq=50, episode_sec=args.episode_sec,
        city=True, sensor='depth', depth_renderer='raycast', camera_every=1,
        teacher_speed=0.0, spawn_height_range=(0.10, 0.20), spawn_yaw_random=True,
        init_rpy_noise=args.init_rpy_noise, auto_reset=False, seed=args.seed,
    )
    try:
        X_tr, Xin_tr, U_tr, S_tr, st_tr = collect_v2(
            env, args.n_train_ep, n_sub, cfg, params, g, imap, use_gpu,
            n_bins=args.n_bins, dart_coll_sigma=0.03, dart_torque_sigma=0.05, seed=args.seed,
        )
        X_va, Xin_va, U_va, S_va, st_va = collect_v2(
            env, args.n_val_ep, n_sub, cfg, params, g, imap, use_gpu,
            n_bins=args.n_bins, dart_coll_sigma=0.0, dart_torque_sigma=0.0, seed=args.seed + 77,
        )
        print(f"Train: {st_tr}", flush=True)
        print(f"Val  : {st_va}", flush=True)

        # Input oracle upper bound (Ridge directly on encoded IMU input x_imu -> U)
        ora = Ridge(alpha=1.0, fit_intercept=True).fit(Xin_tr, U_tr)
        ora_p = ora.predict(Xin_va)
        ora_torq_rpm_mse = float(np.mean(((U_va[:, 1:] - ora_p[:, 1:]) * DEFAULT_TORQUE_SCALE[1:] * 0.5) ** 2))
        print(
            f"[Input Oracle x_imu->U] R2_all={_r2(U_va, ora_p):.4f} "
            f"| coll_R2={_r2(U_va[:, :1], ora_p[:, :1]):.4f} "
            f"| torque_R2={_r2(U_va[:, 1:], ora_p[:, 1:]):.4f} "
            f"| torque_RPM_MSE={ora_torq_rpm_mse:.6f}",
            flush=True,
        )

        best_alpha, best_loss, best_reg = None, float('inf'), None
        sweep = []
        for alpha in [0.01, 0.1, 1.0, 10.0, 100.0]:
            reg = Ridge(alpha=alpha, fit_intercept=True).fit(X_tr, U_tr)
            pred = reg.predict(X_va)
            r2_all = _r2(U_va, pred)
            r2_coll = _r2(U_va[:, :1], pred[:, :1])
            r2_torq = _r2(U_va[:, 1:], pred[:, 1:])
            mse_rpm = float(np.mean((mixer_to_rpm(U_va, clip=False) - mixer_to_rpm(pred, clip=False)) ** 2))
            torq_rpm_mse = float(np.mean(((U_va[:, 1:] - pred[:, 1:]) * DEFAULT_TORQUE_SCALE[1:] * 0.5) ** 2))
            row = {
                'alpha': alpha, 'val_r2_all': r2_all, 'val_r2_coll': r2_coll,
                'val_r2_torque': r2_torq, 'val_mse_rpm': mse_rpm, 'val_torque_rpm_mse': torq_rpm_mse,
            }
            sweep.append(row)
            print(
                f"alpha={alpha:6g} | R2_all={r2_all:.4f} | coll_R2={r2_coll:.4f} "
                f"| torque_R2={r2_torq:.4f} | RPM_MSE={mse_rpm:.6f} | torq_RPM_MSE={torq_rpm_mse:.6f}",
                flush=True,
            )
            if mse_rpm < best_loss:
                best_loss, best_alpha, best_reg = mse_rpm, alpha, reg

        state_names = ['roll', 'pitch', 'yaw', 'vx', 'vy', 'vz', 'wx', 'wy', 'wz', 'agl']
        S_pred = Ridge(alpha=best_alpha, fit_intercept=True).fit(X_tr, S_tr).predict(X_va)
        state_r2 = {name: _r2(S_va[:, j:j + 1], S_pred[:, j:j + 1]) for j, name in enumerate(state_names)}
        print(f"State R^2: {json.dumps({k: round(v, 4) for k, v in state_r2.items()})}", flush=True)

        params_ridge = dict(params)
        params_ridge['w_out'] = jnp.asarray(best_reg.coef_.astype(np.float32))
        params_ridge['b_out'] = jnp.asarray(best_reg.intercept_.astype(np.float32))
        # Evaluate closed-loop without init_rpy_noise (standard Gate G1 hover)
        env.init_rpy_noise = 0.0
        cl = eval_closed_loop_v2(
            env, args.n_eval_ep, n_sub, cfg, params_ridge, g, imap, use_gpu,
            n_bins=args.n_bins, seed=args.seed + 999,
        )
        print(f"Closed-loop Ridge flight (Ladder {args.ladder}): {json.dumps(cl, indent=2)}", flush=True)

        out = {
            'args': vars(args), 'train_stats': st_tr, 'val_stats': st_va,
            'ridge_sweep': sweep, 'best_alpha': best_alpha, 'best_val_mse_rpm': best_loss,
            'state_r2': state_r2, 'closed_loop_flight': cl, 'elapsed_sec': time.time() - t0,
        }
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(out, indent=2))
        print(f"Saved -> {out_path}", flush=True)
    finally:
        env.close()


if __name__ == '__main__':
    main()
