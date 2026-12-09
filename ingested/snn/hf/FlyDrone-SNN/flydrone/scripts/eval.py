"""Unified held-out evaluation for any FlyDrone-SNN checkpoint or PID teacher.

Runs N independent episodes (default 50 episodes x 15 s) with no teleports,
crash = immediate episode termination, and reports comparable metrics:
crash rate, failure breakdown, mean distance, mean survival time, time-to-crash,
path length, net XY travel, full MSE loss, diff_only loss, and firing rate.

Example:
    python -m flydrone.scripts.eval \
        --ckpts flydrone/ckpt/city_eprop flydrone/ckpt/legacy_161126-1300 flydrone/ckpt/legacy_connectome_spatial_1d \
        --include_teacher --n_episodes 50 --episode_sec 15 --spawns held_out \
        --out_csv flydrone/results/eval_legacy_baselines.csv
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
import csv
import gc
import json
import pickle
import time
from pathlib import Path

import jax
import jax.numpy as jnp
import numpy as np

try:
    import cupy as cp
except ImportError:
    cp = None

from flydrone import snn
from flydrone.envs import DEPTH_RES, DroneBatch, encode_obs
from flydrone.graph import RetinotopicMap, extract_subgraph, load_connectome, make_variant
from flydrone.train import GPUEpropRunner, _gpu_name, _reset_slots


def _load_ckpt_meta(ckpt_dir: Path, use_best: bool = True):
    targs = json.loads((ckpt_dir / 'args.json').read_text())
    best_p = ckpt_dir / 'best_ckpt.pkl'
    last_p = ckpt_dir / 'ckpt.pkl'
    pkl_path = best_p if (use_best and best_p.exists()) else last_p
    with open(pkl_path, 'rb') as f:
        data = pickle.load(f)
    return targs, data, pkl_path.name


def _get_graph(cache: dict, targs: dict):
    key = (
        targs.get('data', 'fly-brain/data'),
        targs.get('ann', 'data_ext/flywire_neuron_annotations.tsv'),
        targs.get('variant', 'connectome'),
        int(targs.get('seed', 0)),
        bool(targs.get('subgraph', False)),
    )
    if key not in cache:
        data_dir, ann, variant, seed, subgraph = key
        d = Path(data_dir)
        g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', ann)
        g = make_variant(g, variant, seed)
        if subgraph:
            g = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=seed)
        cache[key] = g
    return cache[key]


def evaluate_policy(
    label: str,
    env: DroneBatch,
    n_episodes: int,
    n_sub: int = 20,
    seed: int = 100,
    params=None,
    g=None,
    cfg: snn.SNNConfig | None = None,
    imap: RetinotopicMap | None = None,
    use_gpu: bool = False,
) -> dict:
    """Evaluate an SNN (params != None) or PID teacher (params is None) over n_episodes."""
    is_teacher = params is None
    env.rng = np.random.default_rng(seed)

    runner = None
    dg = None
    params_j = None
    steps_arr = jnp.zeros((n_sub,), dtype=jnp.int32)
    if not is_teacher:
        if use_gpu:
            runner = GPUEpropRunner(g, cfg, env.n, seed=seed, input_map=imap)
            runner.sync_params(params)
        else:
            dg = snn.to_device(g, cfg.n_actions, seed=seed, input_map=imap)
            params_j = jax.tree_util.tree_map(jnp.asarray, params)

    ep_steps_all = []
    ep_dist_mean_all = []
    ep_path_all = []
    ep_net_xy_all = []
    ep_crashed_all = []
    reasons = {'wall_hit': 0, 'tilt': 0, 'ground': 0, 'too_high': 0, 'oob': 0, 'timeout': 0}

    total_loss_full = 0.0
    total_loss_diff = 0.0
    total_nspk = 0.0
    total_snn_steps_all = 0
    total_active_steps = 0

    t_start = time.time()
    completed = 0
    try:
        while completed < n_episodes:
            wave_n = min(env.n, n_episodes - completed)
            obs = env.reset()
            if not is_teacher:
                if runner is not None:
                    runner.reset_slots(np.ones((env.n,), dtype=bool))
                    runner.take_grads()
                else:
                    st = snn.init_state(params_j, cfg, env.n)

            active = np.zeros((env.n,), dtype=bool)
            active[:wave_n] = True
            ep_steps = np.zeros((env.n,), dtype=np.int32)
            ep_dist_sum = np.zeros((env.n,), dtype=np.float64)
            ep_path = np.zeros((env.n,), dtype=np.float64)
            start_xy = np.array([env._state(i)[0:2] for i in range(env.n)], dtype=np.float64)
            prev_pos = np.array([env._state(i)[0:3] for i in range(env.n)], dtype=np.float64)
            ep_net_xy = np.zeros((env.n,), dtype=np.float64)
            ep_crashed = np.zeros((env.n,), dtype=bool)
            ep_reason = ['timeout'] * env.n

            while active.any():
                target = env.teacher()
                if is_teacher:
                    action = target
                else:
                    x_np = encode_obs(obs, sensor=env.sensor)
                    lw_np = active.astype(np.float32)
                    if runner is not None:
                        action = runner.run_chunk(x_np, target.T, lw_np, n_sub, learn=False, diff_only=False)
                        _, stats = runner.take_grads()
                    else:
                        st = snn.eprop_chunk(
                            params_j, dg, cfg, st, jnp.asarray(x_np),
                            jnp.asarray(target.T), jnp.asarray(lw_np), steps_arr,
                        )
                        action = np.asarray(st['y']).T
                        _, st, stats = snn.take_grads(st)
                    total_loss_full += float(stats['loss_full'])
                    total_loss_diff += float(stats['loss_diff'])
                    total_nspk += float(stats['nspk'])
                    total_snn_steps_all += env.n * n_sub

                obs, _, done, dist = env.step(action)
                for i in np.where(active)[0]:
                    ep_steps[i] += 1
                    ep_dist_sum[i] += float(dist[i])
                    cur_pos = env._state(i)[0:3]
                    ep_path[i] += float(np.linalg.norm(cur_pos - prev_pos[i]))
                    prev_pos[i] = cur_pos
                    total_active_steps += 1
                    if done[i]:
                        active[i] = False
                        ep_crashed[i] = bool(env.last_crash[i])
                        ep_reason[i] = env.last_done_reason[i]
                        ep_net_xy[i] = float(np.linalg.norm(cur_pos[:2] - start_xy[i]))

            for i in range(wave_n):
                ep_steps_all.append(int(ep_steps[i]))
                ep_dist_mean_all.append(float(ep_dist_sum[i] / max(1, int(ep_steps[i]))))
                ep_path_all.append(float(ep_path[i]))
                ep_net_xy_all.append(float(ep_net_xy[i]))
                ep_crashed_all.append(bool(ep_crashed[i]))
                r_key = ep_reason[i]
                reasons[r_key] = reasons.get(r_key, 0) + 1
            completed += wave_n
    finally:
        if runner is not None:
            del runner
            gc.collect()
            if cp is not None:
                cp.get_default_memory_pool().free_all_blocks()

    steps_arr_np = np.asarray(ep_steps_all, dtype=np.float64)
    surv_s = steps_arr_np * env.ctrl_dt
    crashed_np = np.asarray(ep_crashed_all, dtype=bool)
    ttc_s = float(np.mean(surv_s[crashed_np])) if crashed_np.any() else float('nan')
    active_snn_steps = max(1, total_active_steps * n_sub)
    rate_hz = (
        total_nspk / (cfg.n * max(1, total_snn_steps_all) * cfg.dt * 1e-3)
        if (not is_teacher and total_snn_steps_all > 0)
        else 0.0
    )

    return {
        'name': label,
        'task': 'city' if env.city else 'hover',
        'sensor': env.sensor if env.city else 'hover',
        'act': env.act,
        'spawns': env.spawns if env.city else 'target',
        'n_episodes': int(n_episodes),
        'crash_rate': round(float(crashed_np.mean()), 4),
        'crashes': int(crashed_np.sum()),
        'mean_dist': round(float(np.mean(ep_dist_mean_all)), 4),
        'mean_survival_s': round(float(np.mean(surv_s)), 3),
        'mean_ttc_crashed_s': round(ttc_s, 3) if not np.isnan(ttc_s) else float('nan'),
        'mean_path_length_m': round(float(np.mean(ep_path_all)), 3),
        'mean_net_xy_m': round(float(np.mean(ep_net_xy_all)), 3),
        'loss_full': round(float(total_loss_full / active_snn_steps), 5) if not is_teacher else float('nan'),
        'loss_diff': round(float(total_loss_diff / active_snn_steps), 5) if not is_teacher else float('nan'),
        'rate_hz': round(float(rate_hz), 2),
        'wall_hit': int(reasons.get('wall_hit', 0)),
        'tilt': int(reasons.get('tilt', 0)),
        'ground': int(reasons.get('ground', 0)),
        'too_high': int(reasons.get('too_high', 0)),
        'oob': int(reasons.get('oob', 0)),
        'timeout': int(reasons.get('timeout', 0)),
        'sec': round(time.time() - t_start, 2),
    }


def _format_table(rows: list[dict]) -> str:
    cols = [
        'name', 'task', 'sensor', 'act', 'crash_rate', 'mean_dist',
        'mean_survival_s', 'mean_ttc_crashed_s', 'mean_path_length_m',
        'mean_net_xy_m', 'loss_full', 'loss_diff', 'rate_hz',
        'wall_hit', 'tilt', 'ground', 'too_high', 'oob',
    ]
    header = '| ' + ' | '.join(cols) + ' |'
    sep = '| ' + ' | '.join(['---'] * len(cols)) + ' |'
    lines = [header, sep]
    for r in rows:
        vals = []
        for c in cols:
            v = r.get(c, '')
            if isinstance(v, float) and np.isnan(v):
                vals.append('NaN')
            else:
                vals.append(str(v))
        lines.append('| ' + ' | '.join(vals) + ' |')
    return '\n'.join(lines)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ckpts', nargs='*', default=[], help='checkpoint directories to evaluate')
    ap.add_argument('--n_episodes', type=int, default=50)
    ap.add_argument('--episode_sec', type=float, default=15.0)
    ap.add_argument('--n_envs', type=int, default=16)
    ap.add_argument('--spawns', default='held_out', choices=['train', 'held_out', 'all'])
    ap.add_argument('--seed', type=int, default=100)
    ap.add_argument('--no_best', action='store_true', help='load ckpt.pkl instead of best_ckpt.pkl')
    ap.add_argument('--include_teacher', action='store_true')
    ap.add_argument('--depth_renderer', default='auto', choices=['auto', 'tiny', 'egl', 'raycast'])
    ap.add_argument('--depth_noise_std', type=float, default=0.0)
    ap.add_argument('--depth_dropout', type=float, default=0.0)
    ap.add_argument('--init_pos_noise', type=float, default=0.0)
    ap.add_argument('--init_rpy_noise', type=float, default=0.0)
    ap.add_argument('--wind_std', type=float, default=0.0)
    ap.add_argument('--cpu', action='store_true')
    ap.add_argument('--out_csv', default=None)
    a = ap.parse_args()

    gpu_name = None if a.cpu else _gpu_name()
    use_gpu = gpu_name is not None
    print(f"Eval device: {'GPU (' + gpu_name + ')' if use_gpu else jax.devices()[0]}", flush=True)

    graph_cache = {}
    rows = []

    if a.include_teacher:
        env = DroneBatch(
            n_envs=min(a.n_envs, a.n_episodes),
            act='rpm',
            ctrl_freq=50,
            episode_sec=a.episode_sec,
            seed=a.seed,
            city=True,
            sensor='depth',
            depth_renderer=a.depth_renderer,
            spawns=a.spawns,
            spawn_height_range=(0.10, 0.20),
            spawn_yaw_random=True,
            depth_noise_std=a.depth_noise_std,
            depth_dropout=a.depth_dropout,
            init_pos_noise=a.init_pos_noise,
            init_rpy_noise=a.init_rpy_noise,
            wind_std=a.wind_std,
            auto_reset=False,
        )
        try:
            res = evaluate_policy('teacher_depth', env, a.n_episodes, seed=a.seed)
            rows.append(res)
            print('DONE', res['name'], json.dumps(res), flush=True)
        finally:
            env.close()

    for ckpt_str in a.ckpts:
        ckpt_dir = Path(ckpt_str)
        targs, data, fname = _load_ckpt_meta(ckpt_dir, use_best=not a.no_best)
        params = data['params']
        is_city = bool(targs.get('city', False))
        sensor = targs.get('sensor', 'depth')
        act = targs.get('act', 'rpm')
        ctrl_freq = int(targs.get('ctrl_freq', 50))
        dt = float(targs.get('dt', 1.0))
        depth_res = int(targs.get('depth_res', DEPTH_RES))
        imap_dict = data.get('input_map')
        input_map_kind = 'retinotopic' if (imap_dict is not None or 'g_in' in params) else 'dense'
        if input_map_kind == 'retinotopic' and imap_dict is None:
            raise ValueError(f"Checkpoint {ckpt_dir / fname} is missing saved realized 'input_map'; cannot replay")
        if imap_dict is None:
            imap = None
        elif isinstance(imap_dict, RetinotopicMap):
            if 'retino_mode' not in imap_dict.__dict__:
                imap_dict.__setstate__(imap_dict.__dict__)
            imap = imap_dict
        else:
            imap = RetinotopicMap.from_dict(imap_dict)
        n_inputs = int(params['g_in'].shape[0]) if 'g_in' in params else int(params['w_in'].shape[1])

        g = _get_graph(graph_cache, targs)
        cfg = snn.SNNConfig(
            n=g.n,
            n_inputs=n_inputs,
            n_actions=(4 if act == 'rpm' else 1),
            dt=dt,
            learning_signal=targs.get('mode', 'spatial'),
            spatial_hops=int(targs.get('spatial_hops', 3)),
            spatial_gain=float(targs.get('spatial_gain', 2.0)),
            filter_eligibility=False,
            w_scale=0.275 / 7 * float(targs.get('w_scale_x', 1.0)),
            in_scale=float(targs.get('in_scale', 0.3)),
            input_map=input_map_kind,
            in_map_edges=len(imap.chan) if imap is not None else 0,
        )
        n_sub = max(1, int(round(1000.0 / ctrl_freq / dt)))
        spawn_yaw_rand = bool(is_city)

        env = DroneBatch(
            n_envs=min(a.n_envs, a.n_episodes),
            act=act,
            ctrl_freq=ctrl_freq,
            episode_sec=a.episode_sec,
            seed=a.seed,
            city=is_city,
            sensor=sensor,
            depth_res=depth_res,
            depth_renderer=a.depth_renderer,
            spawns=a.spawns,
            spawn_yaw_random=spawn_yaw_rand,
            teacher_speed=float(targs.get('teacher_speed', 1.0)),
            depth_noise_std=a.depth_noise_std,
            depth_dropout=a.depth_dropout,
            init_pos_noise=a.init_pos_noise,
            init_rpy_noise=a.init_rpy_noise,
            wind_std=a.wind_std,
            auto_reset=False,
        )
        try:
            label = f'{ckpt_dir.name} ({fname})'
            res = evaluate_policy(
                label, env, a.n_episodes, n_sub=n_sub, seed=a.seed,
                params=params, g=g, cfg=cfg, imap=imap, use_gpu=use_gpu,
            )
            rows.append(res)
            print('DONE', res['name'], json.dumps(res), flush=True)
        finally:
            env.close()

    if rows:
        print('\n' + _format_table(rows), flush=True)
        if a.out_csv:
            out_p = Path(a.out_csv)
            out_p.parent.mkdir(parents=True, exist_ok=True)
            with open(out_p, 'w', newline='', encoding='utf-8') as f:
                w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
                w.writeheader()
                w.writerows(rows)
            print(f'Saved CSV -> {out_p}', flush=True)


if __name__ == '__main__':
    main()
