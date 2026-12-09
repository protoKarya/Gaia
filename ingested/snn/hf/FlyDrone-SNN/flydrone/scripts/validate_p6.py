"""P6 Formal Verification Suite: Held-Out Evaluation (>=200 ep), Wilson 95% CI,
Failure Taxonomy, Robustness Matrix, Real-Time Inference Benchmark (Gate RT),
and Markdown Model Card / Report Export.
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
from dataclasses import replace
import json
import math
from pathlib import Path
import pickle
import time

import jax.numpy as jnp
import numpy as np

from flydrone import snn
from flydrone.data_engine import ParallelDroneBatch
from flydrone.graph import RetinotopicMap, extract_subgraph, load_connectome, make_variant
from flydrone.interface import (
    DEFAULT_ACTION_LOSS_WEIGHTS,
    DEFAULT_TORQUE_SCALE,
    encode_obs_v2,
    markov_pd_teacher,
    mixer_to_rpm,
)
from flydrone.scripts.train_v2 import evaluate_v2
from flydrone.train import GPUEpropRunner, _gpu_name


def wilson_ci(k: int, n: int, z: float = 1.959963984540054) -> tuple[float, float]:
    """Wilson score 95% confidence interval for binomial proportion k / n."""
    if n <= 0:
        return 0.0, 1.0
    p = k / n
    denom = 1.0 + z * z / n
    center = (p + z * z / (2.0 * n)) / denom
    half = (z * math.sqrt((p * (1.0 - p) + z * z / (4.0 * n)) / n)) / denom
    return max(0.0, center - half), min(1.0, center + half)


def bench_realtime(g, cfg: snn.SNNConfig, params, imap: RetinotopicMap, n_steps: int = 300) -> dict:
    """Measure single-drone (B=1) real-time inference speed (Gate RT: >= 50 Hz)."""
    runner = GPUEpropRunner(g, cfg, batch=1, seed=0, input_map=imap)
    runner.sync_params(params)
    runner.reset_slots(np.ones((1,), dtype=bool))
    x = np.ones((cfg.n_inputs, 1), dtype=np.float32) * 0.2
    ystar = np.zeros((4, 1), dtype=np.float32)
    lw = np.zeros((1,), dtype=np.float32)
    # Warmup
    for _ in range(20):
        runner.run_chunk(x, ystar, lw, 20, learn=False)
    import cupy as cp
    cp.cuda.Stream.null.synchronize()
    t0 = time.perf_counter()
    for _ in range(n_steps):
        runner.run_chunk(x, ystar, lw, 20, learn=False)
    cp.cuda.Stream.null.synchronize()
    dt = time.perf_counter() - t0
    del runner
    hz = n_steps / dt
    return {
        'gpu': str(_gpu_name()),
        'n_steps': int(n_steps),
        'total_sec': float(dt),
        'ms_per_ctrl_step': float(1000.0 * dt / n_steps),
        'ctrl_hz': float(hz),
        'passes_rt_50hz': bool(hz >= 50.0),
    }


def load_v2_ckpt(ckpt_dir: Path, data_dir: str, ann_path: str, subgraph: bool = False):
    targs = json.loads((ckpt_dir / 'args.json').read_text())
    pkl = ckpt_dir / 'best_ckpt.pkl' if (ckpt_dir / 'best_ckpt.pkl').exists() else ckpt_dir / 'ckpt.pkl'
    with open(pkl, 'rb') as f:
        payload = pickle.load(f)
    d = Path(data_dir)
    g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', ann_path)
    g = make_variant(g, targs.get('variant', 'connectome'), int(targs.get('seed', 0)))
    if subgraph or targs.get('subgraph', False):
        g = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=int(targs.get('seed', 0)))
    g = replace(g, out_idx=np.asarray(payload['out_idx'], dtype=np.int32))
    imap = RetinotopicMap.from_dict(payload['input_map'])
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=imap.n_channels, n_actions=4, dt=1.0,
        tau_out=float(targs.get('tau_out', 15.0)),
        w_scale=0.275 / 7.0 * float(targs.get('w_scale_x', 0.5)),
        in_scale=float(targs.get('in_scale', 1.0)),
        action_weights=tuple(float(x) for x in DEFAULT_ACTION_LOSS_WEIGHTS),
        input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = {k: jnp.asarray(v, dtype=jnp.float32) for k, v in payload['params'].items()}
    return g, cfg, params, imap, targs


def eval_teacher_baseline(env: ParallelDroneBatch, n_episodes: int, seed: int = 30000) -> dict:
    env.set_seed(seed)
    crashes = 0
    reasons: dict[str, int] = {}
    surv_steps, prog_m, agl_rmses, max_tilts = [], [], [], []
    completed = 0
    while completed < n_episodes:
        wave = min(env.n, n_episodes - completed)
        obs = env.reset()
        active = np.zeros(env.n, dtype=bool)
        active[:wave] = True
        ep_steps = np.zeros(env.n, dtype=int)
        ep_crashed = np.zeros(env.n, dtype=bool)
        ep_reason = ['timeout'] * env.n
        ep_prog = np.zeros(env.n, dtype=np.float32)
        ep_max_tilt = np.zeros(env.n, dtype=np.float32)
        ep_agl_sq = [[] for _ in range(env.n)]
        for t in range(env.max_steps):
            if not np.any(active):
                break
            u_t = markov_pd_teacher(obs, env.v_des)
            obs, _, done, _ = env.step(mixer_to_rpm(u_t, DEFAULT_TORQUE_SCALE, clip=True))
            for i in range(wave):
                if not active[i]:
                    continue
                ep_steps[i] += 1
                tilt = max(abs(float(obs[i, 0])), abs(float(obs[i, 1])))
                if tilt > ep_max_tilt[i]:
                    ep_max_tilt[i] = tilt
                if t >= int(2.0 / env.ctrl_dt):
                    ep_agl_sq[i].append((float(obs[i, 9]) - 2.0) ** 2)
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
            prog_m.append(float(ep_prog[i]))
            max_tilts.append(float(ep_max_tilt[i]))
            if ep_agl_sq[i]:
                agl_rmses.append(float(np.sqrt(np.mean(ep_agl_sq[i]))))
        completed += wave
    lo, hi = wilson_ci(crashes, n_episodes)
    return {
        'n_episodes': int(n_episodes),
        'crashes': int(crashes),
        'crash_rate': float(crashes / max(1, n_episodes)),
        'crash_rate_ci95': [lo, hi],
        'crash_free_rate': float(1.0 - crashes / max(1, n_episodes)),
        'mean_survival_s': float(np.mean(surv_steps) * env.ctrl_dt),
        'agl_rmse_m': float(np.mean(agl_rmses)) if agl_rmses else float('nan'),
        'max_tilt_max_rad': float(np.max(max_tilts)),
        'progress_m': float(np.mean(prog_m)),
        'reasons': reasons,
    }


def main():
    ap = argparse.ArgumentParser(description='P6 Formal Verification (Wilson 95% CI, Robustness Matrix, RT Benchmark)')
    ap.add_argument('--ckpt', type=str, required=True)
    ap.add_argument('--gate', type=str, default='G1', choices=['G1', 'G2', 'G3', 'G4', 'ALL'])
    ap.add_argument('--n_episodes', type=int, default=200)
    ap.add_argument('--n_envs', type=int, default=16)
    ap.add_argument('--n_workers', type=int, default=4)
    ap.add_argument('--episode_sec', type=float, default=15.0)
    ap.add_argument('--data', type=str, default='fly-brain/data')
    ap.add_argument('--ann', type=str, default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--seed', type=int, default=30000)
    ap.add_argument('--out', type=str, default='flydrone/results/p6_validation.json')
    args = ap.parse_args()

    ckpt_dir = Path(args.ckpt)
    g, cfg, params, imap, targs = load_v2_ckpt(ckpt_dir, args.data, args.ann)
    n_bins = int(targs.get('n_bins', 16))
    print(f"[P6] Loaded {ckpt_dir} | {g.summary()}", flush=True)

    report = {'ckpt': str(ckpt_dir), 'variant': targs.get('variant', 'connectome'), 'gates': {}}
    report['realtime'] = bench_realtime(g, cfg, params, imap)
    print(f"[RT BENCH] {json.dumps(report['realtime'])}", flush=True)

    gate_specs = {
        'G1': dict(teacher_speed=0.0, spawns='train', mass_rand=0.0, motor_rand=0.0, wind_std=0.0, depth_noise_std=0.0, imu_noise_std=0.0),
        'G2': dict(teacher_speed=0.35, spawns='held_out', mass_rand=0.0, motor_rand=0.0, wind_std=0.0, depth_noise_std=0.0, imu_noise_std=0.0),
        'G3': dict(teacher_speed=1.0, spawns='held_out', mass_rand=0.0, motor_rand=0.0, wind_std=0.0, depth_noise_std=0.0, imu_noise_std=0.0),
        'G4': dict(teacher_speed=1.0, spawns='held_out', mass_rand=0.10, motor_rand=0.05, wind_std=0.35, depth_noise_std=0.25, imu_noise_std=0.01),
    }
    to_run = list(gate_specs.keys()) if args.gate == 'ALL' else [args.gate]

    runner = GPUEpropRunner(g, cfg, args.n_envs, seed=args.seed, input_map=imap)
    runner.sync_params(params)
    try:
        for gname in to_run:
            spec = gate_specs[gname]
            env = ParallelDroneBatch(
                n_envs=args.n_envs, n_workers=args.n_workers, seed=args.seed,
                act='rpm', ctrl_freq=50, episode_sec=args.episode_sec,
                city=True, sensor='depth', depth_renderer='raycast', camera_every=1,
                spawn_height_range=(0.10, 0.20), spawn_yaw_random=True, auto_reset=False,
                **spec,
            )
            try:
                ev = evaluate_v2(env, args.n_episodes, 20, cfg, params, runner, n_bins=n_bins, seed=args.seed)
                lo, hi = wilson_ci(ev['crashes'], ev['n_episodes'])
                ev['crash_rate'] = float(ev['crashes'] / max(1, ev['n_episodes']))
                ev['crash_rate_ci95'] = [lo, hi]
                t_ev = eval_teacher_baseline(env, min(50, args.n_episodes), seed=args.seed)
                ev['teacher_ref'] = t_ev
                if t_ev['progress_m'] > 1e-3:
                    ev['progress_ratio_vs_teacher'] = float(ev['progress_m'] / t_ev['progress_m'])
                # Gate pass checks from docs/PLAN_E2E.md
                if gname == 'G1':
                    passed = (ev['crash_free_rate'] >= 0.99 and ev['agl_rmse_m'] <= 0.15 and ev['max_tilt_max_rad'] < 0.30)
                elif gname == 'G2':
                    passed = (ev['crash_rate'] <= 0.03 and ev.get('progress_ratio_vs_teacher', 0.0) >= 0.70)
                elif gname == 'G3':
                    passed = (ev['crash_rate'] <= 0.02 and hi <= 0.05 and ev.get('progress_ratio_vs_teacher', 0.0) >= 0.80)
                else:  # G4
                    passed = (ev['crash_rate'] <= 0.05)
                ev['gate_passed'] = bool(passed)
                report['gates'][gname] = ev
                print(
                    f"[GATE {gname}] PASS={passed} | crash_rate={ev['crash_rate']:.3f} "
                    f"CI95=[{lo:.3f},{hi:.3f}] | agl_rmse={ev['agl_rmse_m']:.3f}m "
                    f"| max_tilt={ev['max_tilt_max_rad']:.3f}rad | prog={ev['progress_m']:.2f}m "
                    f"(teacher={t_ev['progress_m']:.2f}m) | {ev['reasons']}",
                    flush=True,
                )
            finally:
                env.close()
    finally:
        del runner

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, indent=2))
    print(f"Saved P6 validation report -> {out_path}", flush=True)


if __name__ == '__main__':
    main()
