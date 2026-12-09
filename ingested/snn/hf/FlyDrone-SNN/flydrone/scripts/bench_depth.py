"""Benchmark depth camera rendering throughput across renderers and resolutions.

    python -m flydrone.scripts.bench_depth --n_envs 16 --steps 10 --out_csv flydrone/results/depth_render_bench.csv
"""
from __future__ import annotations

import argparse
import csv
import time
from pathlib import Path

import numpy as np

from flydrone.envs import DroneBatch


def _bench_config(renderer: str, render_res: int, depth_res: int, camera_every: int,
                  n_envs: int, steps: int, seed: int) -> dict | None:
    try:
        env = DroneBatch(
            n_envs=n_envs,
            act='rpm',
            ctrl_freq=50,
            episode_sec=max(4, steps // 10 + 2),
            seed=seed,
            city=True,
            sensor='depth',
            depth_res=depth_res,
            depth_render_res=render_res,
            depth_renderer=renderer,
            camera_every=camera_every,
        )
    except RuntimeError as e:
        print(f'SKIP {renderer} {render_res}->{depth_res} every={camera_every}: {e}', flush=True)
        return None

    try:
        env.reset()
        actions = np.zeros((n_envs, 4), dtype=np.float32)
        # Warmup
        env.step(actions)
        t0 = time.perf_counter()
        for _ in range(steps):
            env.step(actions)
        elapsed_ms = (time.perf_counter() - t0) * 1000.0
        step_ms = elapsed_ms / steps
        ms_per_env = step_ms / n_envs
        realtime_ratio = 20.0 / step_ms  # 50 Hz control step budget = 20 ms
        return {
            'renderer': env.active_depth_renderer,
            'render_res': render_res,
            'depth_res': depth_res,
            'camera_every': camera_every,
            'n_envs': n_envs,
            'ms_per_env_step': round(ms_per_env, 3),
            'env16_step_ms': round(step_ms, 2),
            'realtime_ratio_50hz': round(realtime_ratio, 3),
        }
    finally:
        env.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--n_envs', type=int, default=16)
    ap.add_argument('--steps', type=int, default=10)
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--out_csv', default='flydrone/results/depth_render_bench.csv')
    a = ap.parse_args()

    configs = [
        ('tiny', 64, 16, 1),
        ('tiny', 64, 16, 2),
        ('tiny', 32, 16, 1),
        ('tiny', 32, 16, 2),
        ('egl', 64, 16, 1),
        ('raycast', 16, 16, 1),
        ('raycast', 16, 16, 2),
        ('raycast', 32, 32, 1),
    ]

    rows = []
    for renderer, r_res, d_res, every in configs:
        row = _bench_config(renderer, r_res, d_res, every, a.n_envs, a.steps, a.seed)
        if row is not None:
            rows.append(row)
            print(row, flush=True)

    if rows:
        cols = list(rows[0].keys())
        print('\n| ' + ' | '.join(cols) + ' |')
        print('| ' + ' | '.join(['---'] * len(cols)) + ' |')
        for r in rows:
            print('| ' + ' | '.join(str(r[c]) for c in cols) + ' |')
        if a.out_csv:
            out_p = Path(a.out_csv)
            out_p.parent.mkdir(parents=True, exist_ok=True)
            with open(out_p, 'w', newline='', encoding='utf-8') as f:
                w = csv.DictWriter(f, fieldnames=cols)
                w.writeheader()
                w.writerows(rows)
            print(f'Saved CSV -> {out_p}', flush=True)


if __name__ == '__main__':
    main()
