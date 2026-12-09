"""3D PyBullet GUI viewer for FlyDrone-SNN v2 checkpoints (P3 Hover / P4 Nav / P5 R-prop).

Example:
    python -m flydrone.scripts.fly_gui_v2 --ckpt flydrone/ckpt/p3_hover_v2
    python -m flydrone.scripts.fly_gui_v2 --ckpt flydrone/ckpt/p4_nav_full_v2 --episode_sec 20
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
from dataclasses import replace
import json
from pathlib import Path
import pickle
import time

import jax.numpy as jnp
import numpy as np

from flydrone import snn
from flydrone.envs import DroneBatch
from flydrone.graph import RetinotopicMap, load_connectome, make_variant
from flydrone.interface import (
    DEFAULT_ACTION_LOSS_WEIGHTS,
    DEFAULT_TORQUE_SCALE,
    encode_obs_v2,
    mixer_to_rpm,
    rpm_to_mixer,
)
from flydrone.train import GPUEpropRunner, _gpu_name


def main():
    ap = argparse.ArgumentParser(description='3D PyBullet GUI flight for v2 SNN checkpoints')
    ap.add_argument('--ckpt', type=str, default='flydrone/ckpt/p3_hover_v2')
    ap.add_argument('--use_last', action='store_true', help='load ckpt.pkl instead of best_ckpt.pkl')
    ap.add_argument('--data', type=str, default='fly-brain/data')
    ap.add_argument('--ann', type=str, default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--spawns', type=str, default='held_out', choices=['train', 'held_out', 'all'])
    ap.add_argument('--episode_sec', type=float, default=15.0)
    ap.add_argument('--n_episodes', type=int, default=5)
    ap.add_argument('--realtime', action='store_true', default=True)
    ap.add_argument('--seed', type=int, default=42)
    args = ap.parse_args()

    cd = Path(args.ckpt)
    targs = json.loads((cd / 'args.json').read_text()) if (cd / 'args.json').exists() else {}
    pkl = (cd / 'ckpt.pkl') if args.use_last else (cd / 'best_ckpt.pkl' if (cd / 'best_ckpt.pkl').exists() else cd / 'ckpt.pkl')
    with open(pkl, 'rb') as f:
        pl = pickle.load(f)

    d = Path(args.data)
    g = make_variant(
        load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', args.ann),
        targs.get('variant', 'connectome'),
        int(targs.get('seed', 0)),
    )
    if 'out_idx' in pl:
        g = replace(g, out_idx=np.asarray(pl['out_idx'], dtype=np.int32))
    imap = RetinotopicMap.from_dict(pl['input_map'])
    n_bins = int(targs.get('n_bins', 16))
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=imap.n_channels, n_actions=4, dt=1.0,
        tau_out=float(targs.get('tau_out', 15.0)),
        w_scale=0.275 / 7.0 * float(targs.get('w_scale_x', 0.5)),
        in_scale=float(targs.get('in_scale', 1.0)),
        action_weights=tuple(float(x) for x in DEFAULT_ACTION_LOSS_WEIGHTS),
        input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = {k: jnp.asarray(v, dtype=jnp.float32) for k, v in pl['params'].items()}

    print(f'Loaded {pkl} | {g.summary()} | GPU={_gpu_name()}', flush=True)
    runner = GPUEpropRunner(g, cfg, batch=1, seed=args.seed, input_map=imap)
    runner.sync_params(params)

    env = DroneBatch(
        n_envs=1, act='rpm', ctrl_freq=50, episode_sec=args.episode_sec,
        city=True, sensor='depth', depth_renderer='raycast', camera_every=1,
        teacher_speed=float(targs.get('teacher_speed', 0.0)),
        spawns=args.spawns, spawn_height_range=(0.10, 0.20),
        spawn_yaw_random=True, auto_reset=False, gui=True, seed=args.seed,
    )
    lw0 = np.zeros((1,), dtype=np.float32)
    y0 = np.zeros((4, 1), dtype=np.float32)
    try:
        for ep in range(1, args.n_episodes + 1):
            obs = env.reset()
            prev_u = np.zeros((1, 4), dtype=np.float32)
            runner.reset_slots(np.ones((1,), dtype=bool))
            for t in range(env.max_steps):
                t_step = time.perf_counter()
                x = encode_obs_v2(obs, prev_action=prev_u, sensor='depth', n_bins=n_bins)
                u_p = runner.run_chunk(x, y0, lw0, 20, learn=False)
                a_ex = mixer_to_rpm(u_p, DEFAULT_TORQUE_SCALE, clip=True)
                obs, _, done, _ = env.step(a_ex)
                prev_u = rpm_to_mixer(a_ex, DEFAULT_TORQUE_SCALE, clip=True)
                # Follow drone with PyBullet GUI camera
                pos = env._state(0)[0:3]
                env._p.resetDebugVisualizerCamera(
                    cameraDistance=2.8, cameraYaw=45, cameraPitch=-25,
                    cameraTargetPosition=pos.tolist(), physicsClientId=env.envs[0].CLIENT,
                )
                if args.realtime:
                    rem = env.ctrl_dt - (time.perf_counter() - t_step)
                    if rem > 0:
                        time.sleep(rem)
                if done[0]:
                    print(f'[EP {ep}/{args.n_episodes}] steps={t+1} ({(t+1)*env.ctrl_dt:.2f}s) reason={env.last_done_reason[0]} agl={env.agl[0]:.2f}m', flush=True)
                    break
    finally:
        env.close()
        del runner


if __name__ == '__main__':
    main()
