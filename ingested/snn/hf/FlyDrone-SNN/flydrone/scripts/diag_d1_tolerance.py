"""P1-D1 Diagnostic: PID teacher noise (sigma) and latency (delay ms) tolerance.

Measures the maximum action noise std (sigma) and control latency (d ms) under
which the PID teacher still achieves >= 99% crash-free 15 s hover. This gives
the concrete target MSE (sigma^2) and latency budget (d ms) that the SNN student
must satisfy to pass Gate G1.

Also compares isotropic RPM noise vs collective-only vs differential-torque-only
noise to quantify action-space conditioning (Diagnosis #3).
"""
from __future__ import annotations

import argparse
from collections import deque
import json
from pathlib import Path
import time

import numpy as np

from flydrone.envs import DroneBatch


# Crazyflie CF2X X-configuration orthonormal mixer:
# [collective, roll_torque, pitch_torque, yaw_torque] <-> 4 motor RPM commands
MIXER_MAT = 0.5 * np.array(
    [
        [1.0, -1.0, -1.0, -1.0],
        [1.0, -1.0,  1.0,  1.0],
        [1.0,  1.0,  1.0, -1.0],
        [1.0,  1.0, -1.0,  1.0],
    ],
    dtype=np.float32,
)


def run_condition(
    env: DroneBatch,
    n_episodes: int,
    sigma: float = 0.0,
    delay_steps: int = 0,
    noise_mode: str = 'rpm',
    seed: int = 0,
) -> dict:
    """Evaluate PID teacher with Gaussian action noise and/or delay buffer."""
    rng = np.random.default_rng(seed)
    env.rng = np.random.default_rng(seed + 1000)

    crashes = 0
    reasons: dict[str, int] = {}
    agl_sq_errs = []
    max_tilts = []
    surv_steps = []
    completed = 0

    while completed < n_episodes:
        wave = min(env.n, n_episodes - completed)
        env.reset()
        active = np.zeros(env.n, dtype=bool)
        active[:wave] = True
        ep_crashed = np.zeros(env.n, dtype=bool)
        ep_reason = ['timeout'] * env.n
        ep_steps = np.zeros(env.n, dtype=int)
        ep_max_tilt = np.zeros(env.n, dtype=np.float32)
        ep_agl_sq = [[] for _ in range(env.n)]

        # FIFO delay queue per env
        q_len = max(1, delay_steps + 1)
        queues = [deque([np.zeros(4, dtype=np.float32)] * q_len, maxlen=q_len) for _ in range(env.n)]

        for t in range(env.max_steps):
            if not np.any(active):
                break
            a_teach = env.teacher()  # (B, 4)
            if sigma > 0.0:
                if noise_mode == 'rpm':
                    noise = rng.normal(0.0, sigma, size=a_teach.shape).astype(np.float32)
                elif noise_mode == 'collective':
                    z = np.zeros_like(a_teach)
                    z[:, 0] = rng.normal(0.0, sigma, size=(env.n,)).astype(np.float32)
                    noise = z @ MIXER_MAT.T
                elif noise_mode == 'torque':
                    z = np.zeros_like(a_teach)
                    z[:, 1:] = rng.normal(0.0, sigma, size=(env.n, 3)).astype(np.float32)
                    noise = z @ MIXER_MAT.T
                else:
                    raise ValueError(noise_mode)
                a_cmd_now = np.clip(a_teach + noise, -1.0, 1.0)
            else:
                a_cmd_now = a_teach

            a_exec = np.zeros_like(a_cmd_now)
            for i in range(env.n):
                if t == 0:
                    # Fill buffer with initial command to avoid artificial zero-thrust drop at t=0
                    for _ in range(q_len):
                        queues[i].append(a_cmd_now[i])
                else:
                    queues[i].append(a_cmd_now[i])
                a_exec[i] = queues[i][0]

            _, _, done, _ = env.step(a_exec)
            for i in range(wave):
                if not active[i]:
                    continue
                ep_steps[i] += 1
                s = env._state(i)
                tilt = max(abs(float(s[7])), abs(float(s[8])))
                if tilt > ep_max_tilt[i]:
                    ep_max_tilt[i] = tilt
                if t >= int(2.0 / env.ctrl_dt):  # after 2 s takeoff
                    ep_agl_sq[i].append((float(env.agl[i]) - 2.0) ** 2)
                if done[i]:
                    active[i] = False
                    ep_crashed[i] = bool(env.last_crash[i])
                    ep_reason[i] = str(env.last_done_reason[i])

        for i in range(wave):
            if ep_crashed[i]:
                crashes += 1
            reasons[ep_reason[i]] = reasons.get(ep_reason[i], 0) + 1
            max_tilts.append(float(ep_max_tilt[i]))
            surv_steps.append(int(ep_steps[i]))
            if ep_agl_sq[i]:
                agl_sq_errs.append(float(np.sqrt(np.mean(ep_agl_sq[i]))))
        completed += wave

    crash_free = 1.0 - crashes / max(1, n_episodes)
    return {
        'noise_mode': noise_mode,
        'sigma': float(sigma),
        'equiv_mse': float(sigma * sigma),
        'delay_steps': int(delay_steps),
        'delay_ms': float(delay_steps * env.ctrl_dt * 1000.0),
        'n_episodes': int(n_episodes),
        'crash_free_rate': float(crash_free),
        'crashes': int(crashes),
        'agl_rmse_m': float(np.mean(agl_sq_errs)) if agl_sq_errs else float('nan'),
        'max_tilt_p95_rad': float(np.percentile(max_tilts, 95)),
        'max_tilt_max_rad': float(np.max(max_tilts)),
        'mean_survival_s': float(np.mean(surv_steps) * env.ctrl_dt),
        'reasons': reasons,
    }


def main():
    ap = argparse.ArgumentParser(description='P1-D1: PID teacher noise & delay tolerance sweep')
    ap.add_argument('--n_episodes', type=int, default=100)
    ap.add_argument('--n_envs', type=int, default=10)
    ap.add_argument('--episode_sec', type=float, default=15.0)
    ap.add_argument('--ctrl_freq', type=int, default=50)
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--out', type=str, default='flydrone/results/d1_tolerance.json')
    args = ap.parse_args()

    t0 = time.time()
    env = DroneBatch(
        n_envs=args.n_envs,
        act='rpm',
        ctrl_freq=args.ctrl_freq,
        episode_sec=args.episode_sec,
        city=True,
        sensor='depth',
        depth_renderer='raycast',
        camera_every=1000,  # D1 does not use camera; skip rendering for speed
        teacher_speed=0.0,
        spawn_height_range=(0.10, 0.20),
        spawn_yaw_random=True,
        auto_reset=False,
        seed=args.seed,
    )

    results = {'rpm_noise': [], 'delay': [], 'collective_noise': [], 'torque_noise': [], 'combined': []}
    try:
        print('=== 1. Isotropic RPM action noise sweep (delay=0 ms) ===', flush=True)
        for sigma in [0.0, 0.002, 0.004, 0.006, 0.008, 0.010, 0.015, 0.020, 0.040]:
            r = run_condition(env, args.n_episodes, sigma=sigma, delay_steps=0, noise_mode='rpm', seed=args.seed)
            results['rpm_noise'].append(r)
            print(
                f"sigma={sigma:5.3f} (MSE={r['equiv_mse']:.6f}) | crash_free={r['crash_free_rate']:.3f} "
                f"| agl_rmse={r['agl_rmse_m']:.3f}m | max_tilt={r['max_tilt_max_rad']:.3f}rad | {r['reasons']}",
                flush=True,
            )
            if r['crash_free_rate'] < 0.20:
                break

        print('\n=== 2. Pure latency sweep (sigma=0) ===', flush=True)
        for d in [0, 1, 2, 3, 4, 5]:
            r = run_condition(env, args.n_episodes, sigma=0.0, delay_steps=d, noise_mode='rpm', seed=args.seed)
            results['delay'].append(r)
            print(
                f"delay={r['delay_ms']:5.1f}ms ({d} steps) | crash_free={r['crash_free_rate']:.3f} "
                f"| agl_rmse={r['agl_rmse_m']:.3f}m | max_tilt={r['max_tilt_max_rad']:.3f}rad | {r['reasons']}",
                flush=True,
            )
            if r['crash_free_rate'] < 0.20:
                break

        print('\n=== 3. Collective vs Torque noise conditioning ===', flush=True)
        for sigma in [0.005, 0.01, 0.02, 0.05, 0.10, 0.20]:
            rc = run_condition(env, min(50, args.n_episodes), sigma=sigma, delay_steps=0, noise_mode='collective', seed=args.seed)
            rt = run_condition(env, min(50, args.n_episodes), sigma=sigma, delay_steps=0, noise_mode='torque', seed=args.seed)
            results['collective_noise'].append(rc)
            results['torque_noise'].append(rt)
            print(
                f"sigma={sigma:5.3f} | collective crash_free={rc['crash_free_rate']:.3f} (agl={rc['agl_rmse_m']:.3f}m) "
                f"| torque crash_free={rt['crash_free_rate']:.3f} (tilt={rt['max_tilt_max_rad']:.3f}rad)",
                flush=True,
            )

        # Find thresholds for >=99% crash-free
        max_sigma_99 = max((r['sigma'] for r in results['rpm_noise'] if r['crash_free_rate'] >= 0.99), default=0.0)
        max_delay_99 = max((r['delay_ms'] for r in results['delay'] if r['crash_free_rate'] >= 0.99), default=0.0)
        print('\n=== 4. Combined (sigma, delay) boundary check ===', flush=True)
        for d in [1, 2]:
            for sigma in [0.004, 0.008, 0.012]:
                r = run_condition(env, min(50, args.n_episodes), sigma=sigma, delay_steps=d, noise_mode='rpm', seed=args.seed)
                results['combined'].append(r)
                print(
                    f"delay={r['delay_ms']:4.0f}ms sigma={sigma:5.3f} | crash_free={r['crash_free_rate']:.3f} "
                    f"| agl_rmse={r['agl_rmse_m']:.3f}m | max_tilt={r['max_tilt_max_rad']:.3f}rad",
                    flush=True,
                )

        summary = {
            'max_sigma_ge_99pct': max_sigma_99,
            'target_mse_budget': max_sigma_99 ** 2,
            'max_delay_ms_ge_99pct': max_delay_99,
            'elapsed_sec': time.time() - t0,
        }
        results['summary'] = summary
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(results, indent=2))
        print(f"\nSUMMARY: {json.dumps(summary, indent=2)}", flush=True)
        print(f"Saved D1 results -> {out_path}", flush=True)
    finally:
        env.close()


if __name__ == '__main__':
    main()
