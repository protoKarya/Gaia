"""REINFORCE policy-gradient fine-tuning with e-prop (Phase 4.3).

Starts from an imitation checkpoint (--init_ckpt) and fine-tunes directly on
task rewards (no teacher) using rollout + e-prop policy-gradient replay.

Example:
    python -m flydrone.scripts.rl_finetune \
        --init_ckpt flydrone/ckpt/city_depth_retino_sensory \
        --ckpt flydrone/ckpt/city_depth_rl \
        --episodes 30 --ctrl_steps 400 --n_envs 16 --sigma 0.15 --lr 3e-4 --lr_theta 3e-5
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
import json
import pickle
import time
from pathlib import Path

import jax
import jax.numpy as jnp
import numpy as np
import optax

from flydrone import snn
from flydrone.envs import DEPTH_RES, DroneBatch, encode_obs
from flydrone.graph import RetinotopicMap
from flydrone.train import (
    GPUEpropRunner,
    _format_log_line,
    _gpu_name,
    _reset_slots,
    build_model,
    make_opt_step,
    save_ckpt,
)


def compute_returns_and_advantages(
    rewards: np.ndarray,
    dones: np.ndarray,
    gamma: float = 0.99,
) -> tuple[np.ndarray, np.ndarray]:
    """Compute discounted return-to-go and clipped normalized advantages for (T, B)."""
    rewards = np.asarray(rewards, dtype=np.float32)
    dones = np.asarray(dones, dtype=bool)
    T, B = rewards.shape
    returns = np.zeros((T, B), dtype=np.float32)
    running = np.zeros((B,), dtype=np.float32)
    for t in range(T - 1, -1, -1):
        not_done = (~dones[t]).astype(np.float32)
        running = rewards[t] + float(gamma) * running * not_done
        returns[t] = running
    mean = float(np.mean(returns))
    std = float(np.std(returns))
    adv = np.clip((returns - mean) / (std + 1e-6), -3.0, 3.0).astype(np.float32)
    return returns, adv


def make_rl_optimizer(args, params):
    keys = tuple(params.keys())
    labels = {k: ('theta' if k == 'theta' else 'other') for k in keys}
    return optax.chain(
        optax.clip_by_global_norm(float(getattr(args, 'grad_clip', 1.0))),
        optax.multi_transform(
            {'theta': optax.adam(args.lr_theta), 'other': optax.adam(args.lr)},
            labels,
        ),
    )


def rl_eprop_update(
    cfg: snn.SNNConfig,
    params,
    dg,
    runner: GPUEpropRunner | None,
    opt,
    opt_state,
    opt_step,
    x_seq: np.ndarray,
    a_seq: np.ndarray,
    done_seq: np.ndarray,
    adv_seq: np.ndarray,
    n_sub: int,
    sigma: float,
    update_every: int = 10,
):
    """Replay rollout trajectory with learn=True and weight lw = A / sigma^2 to update params."""
    T, _, B = x_seq.shape
    steps_arr = jnp.zeros((n_sub,), dtype=jnp.int32)
    cfg_clean = snn.with_mode(cfg, diff_only=False)
    inv_var = np.float32(1.0 / max(1e-8, float(sigma) ** 2))

    if runner is not None:
        runner.reset_slots(np.ones((B,), dtype=bool))
        runner.take_grads()
        st = None
    else:
        st = snn.init_state(params, cfg_clean, B)

    nspk_total = 0.0
    updates = 0
    chunk_steps = 0
    for k in range(T):
        lw_np = (adv_seq[k] * inv_var).astype(np.float32)
        if runner is not None:
            runner.run_chunk(x_seq[k], a_seq[k].T, lw_np, n_sub, learn=True, diff_only=False)
        else:
            st = snn.eprop_chunk(
                params, dg, cfg_clean, st,
                jnp.asarray(x_seq[k]), jnp.asarray(a_seq[k].T), jnp.asarray(lw_np), steps_arr,
            )
        chunk_steps += 1
        if done_seq[k].any():
            if runner is not None:
                runner.reset_slots(done_seq[k])
            else:
                st = _reset_slots(st, jnp.asarray(done_seq[k]))
        if (k + 1) % update_every == 0 or k == T - 1:
            if runner is not None:
                G, stats = runner.take_grads()
            else:
                G, st, stats = snn.take_grads(st)
            nspk_total += float(stats['nspk'])
            norm = np.float32(1.0 / (B * n_sub * chunk_steps))
            params, opt_state = opt_step(G, opt_state, params, norm)
            if runner is not None:
                runner.sync_params(params)
            updates += 1
            chunk_steps = 0

    return params, opt_state, {'nspk': nspk_total, 'updates': updates}


def parse():
    ap = argparse.ArgumentParser()
    ap.add_argument('--init_ckpt', required=True, help='imitation checkpoint directory to fine-tune')
    ap.add_argument('--ckpt', required=True, help='output RL checkpoint directory')
    ap.add_argument('--episodes', type=int, default=30)
    ap.add_argument('--ctrl_steps', type=int, default=400)
    ap.add_argument('--n_envs', type=int, default=16)
    ap.add_argument('--sigma', type=float, default=0.15)
    ap.add_argument('--gamma', type=float, default=0.99)
    ap.add_argument('--lr', type=float, default=3e-4)
    ap.add_argument('--lr_theta', type=float, default=3e-5)
    ap.add_argument('--grad_clip', type=float, default=1.0)
    ap.add_argument('--update_every', type=int, default=20)
    ap.add_argument('--eval_every', type=int, default=5)
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--subgraph', action='store_true')
    ap.add_argument('--cpu', action='store_true')
    ap.add_argument('--depth_renderer', default=None)
    ap.add_argument('--teacher_speed', type=float, default=None)
    ap.add_argument('--spawns', default=None, choices=[None, 'train', 'held_out', 'all'])
    return ap.parse_args()


def main():
    a = parse()
    init_dir = Path(a.init_ckpt)
    targs_dict = json.loads((init_dir / 'args.json').read_text())
    pkl_file = init_dir / 'best_ckpt.pkl' if (init_dir / 'best_ckpt.pkl').exists() else init_dir / 'ckpt.pkl'
    with open(pkl_file, 'rb') as f:
        init_data = pickle.load(f)

    # Inherit architecture/task args from init_ckpt while allowing overrides
    if a.subgraph:
        targs_dict['subgraph'] = True
    if a.depth_renderer is not None:
        targs_dict['depth_renderer'] = a.depth_renderer
    if a.spawns is not None:
        targs_dict['spawns'] = a.spawns
    targs = argparse.Namespace(**targs_dict)

    saved_imap = init_data.get('input_map')
    if (targs_dict.get('input_map', 'dense') == 'retinotopic' or 'g_in' in init_data.get('params', {})) and saved_imap is None:
        raise ValueError(f"init_ckpt {init_dir} is missing saved realized 'input_map'; cannot replay")
    g, cfg, imap = build_model(targs, saved_imap=saved_imap)
    params = jax.tree_util.tree_map(jnp.asarray, init_data['params'])
    init_params_ref = {k: np.asarray(v, dtype=np.float32).copy() for k, v in params.items()}

    opt = make_rl_optimizer(a, params)
    opt_state = opt.init(params)
    opt_step = make_opt_step(opt)

    is_city = bool(targs_dict.get('city', False))
    sensor = targs_dict.get('sensor', 'depth')
    teacher_speed = float(a.teacher_speed if a.teacher_speed is not None else targs_dict.get('teacher_speed', 1.0))
    act = targs_dict.get('act', 'rpm')
    ctrl_freq = int(targs_dict.get('ctrl_freq', 50))
    dt = float(targs_dict.get('dt', 1.0))
    n_sub = max(1, int(round(1000.0 / ctrl_freq / dt)))

    env_kw = dict(
        n_envs=a.n_envs,
        act=act,
        ctrl_freq=ctrl_freq,
        seed=a.seed,
        city=is_city,
        sensor=sensor,
        depth_res=int(targs_dict.get('depth_res', DEPTH_RES)),
        depth_render_res=int(targs_dict.get('depth_render_res', 64)),
        depth_renderer=targs_dict.get('depth_renderer', 'auto'),
        camera_every=int(targs_dict.get('camera_every', 1)),
        spawns=targs_dict.get('spawns', 'train'),
        depth_noise_std=float(targs_dict.get('depth_noise_std', 0.0)),
        depth_dropout=float(targs_dict.get('depth_dropout', 0.0)),
        init_pos_noise=float(targs_dict.get('init_pos_noise', 0.0)),
        init_rpy_noise=float(targs_dict.get('init_rpy_noise', 0.0)),
        wind_std=float(targs_dict.get('wind_std', 0.0)),
        teacher_speed=teacher_speed,
    )
    if is_city:
        if teacher_speed == 0.0:
            env_kw['spawn_height_range'] = (0.10, 0.20)
            env_kw['spawn_yaw_random'] = True
        elif targs_dict.get('no_teleports', False) or targs_dict.get('clean', False):
            env_kw['spawn_height_range'] = (0.15, 2.5)
            env_kw['spawn_yaw_random'] = True

    env = DroneBatch(**env_kw)
    rng = np.random.default_rng(a.seed)
    gpu_name = None if a.cpu else _gpu_name()
    if gpu_name is not None:
        runner = GPUEpropRunner(g, cfg, env.n, seed=a.seed, input_map=imap)
        runner.sync_params(params)
        dg = None
        print(f'RL fine-tuning on GPU ({gpu_name})', flush=True)
    else:
        runner = None
        dg = snn.to_device(g, cfg.n_actions, a.seed, input_map=imap)
        print(f'RL fine-tuning on {jax.devices()[0]}', flush=True)

    ckpt = Path(a.ckpt)
    ckpt.mkdir(parents=True, exist_ok=True)
    out_args = dict(targs_dict)
    out_args.update({
        'ckpt': str(a.ckpt),
        'rl_init_ckpt': str(a.init_ckpt),
        'rl_sigma': a.sigma,
        'rl_gamma': a.gamma,
        'lr': a.lr,
        'lr_theta': a.lr_theta,
    })
    (ckpt / 'args.json').write_text(json.dumps(out_args, indent=1))

    T = int(a.ctrl_steps)
    steps_arr = jnp.zeros((n_sub,), dtype=jnp.int32)
    dummy_y_T = np.zeros((cfg.n_actions, env.n), dtype=np.float32)
    dummy_lw = np.ones((env.n,), dtype=np.float32)
    dummy_y_j = jnp.asarray(dummy_y_T)
    dummy_lw_j = jnp.asarray(dummy_lw)

    history = []
    best_eval_key = None
    try:
        for ep in range(a.episodes):
            t0 = time.time()
            params_start = {k: np.asarray(v, dtype=np.float32).copy() for k, v in params.items()}

            obs = env.reset()
            if runner is not None:
                runner.reset_slots(np.ones((env.n,), dtype=bool))
                runner.take_grads()
                st = None
            else:
                st = snn.init_state(params, cfg, env.n)

            x_buf = np.empty((T, cfg.n_inputs, env.n), dtype=np.float32)
            a_buf = np.empty((T, env.n, cfg.n_actions), dtype=np.float32)
            r_buf = np.empty((T, env.n), dtype=np.float32)
            d_buf = np.empty((T, env.n), dtype=bool)
            dists = []

            for k in range(T):
                x_np = encode_obs(obs, sensor=env.sensor)
                if runner is not None:
                    mean_a = runner.run_chunk(x_np, dummy_y_T, dummy_lw, n_sub, learn=False)
                    runner.take_grads()
                else:
                    st = snn.eprop_chunk(params, dg, cfg, st, jnp.asarray(x_np), dummy_y_j, dummy_lw_j, steps_arr)
                    mean_a = np.asarray(st['y']).T
                    _, st, _ = snn.take_grads(st)
                noisy_a = mean_a + rng.normal(0.0, a.sigma, size=mean_a.shape).astype(np.float32)
                obs, rew, done, dist = env.step(np.clip(noisy_a, -1.0, 1.0))
                x_buf[k] = x_np
                a_buf[k] = noisy_a
                r_buf[k] = rew
                d_buf[k] = done
                dists.append(float(dist.mean()))
                if done.any():
                    if runner is not None:
                        runner.reset_slots(done)
                    else:
                        st = _reset_slots(st, jnp.asarray(done))

            lengths = env.pop_finished()
            crashes = len([l for l in lengths if l < env.max_steps - 1])
            returns, adv = compute_returns_and_advantages(r_buf, d_buf, gamma=a.gamma)

            params, opt_state, upd_stats = rl_eprop_update(
                cfg, params, dg, runner, opt, opt_state, opt_step,
                x_buf, a_buf, d_buf, adv, n_sub, a.sigma, update_every=a.update_every,
            )

            update_norm = {
                k: float(np.linalg.norm(np.asarray(params[k], dtype=np.float32) - params_start[k]))
                for k in params
            }
            rel_change = {
                k: (
                    float(np.linalg.norm(np.asarray(params[k], dtype=np.float32) - init_params_ref[k]))
                    / max(float(np.linalg.norm(init_params_ref[k])), 1e-8)
                )
                for k in params
            }
            log = {
                'episode': ep,
                'phase': 'rl_train',
                'reward_mean': float(np.mean(r_buf)),
                'return_mean': float(np.mean(returns)),
                'dist': float(np.mean(dists)),
                'crashes': int(crashes),
                'rate_hz': float(upd_stats['nspk'] / (cfg.n * T * n_sub * env.n * cfg.dt * 1e-3)),
                'updates': int(upd_stats['updates']),
                'update_norm': update_norm,
                'rel_change_from_init': rel_change,
                'sec': time.time() - t0,
            }
            history.append(log)
            print(_format_log_line(log), flush=True)

            if (ep + 1) % a.eval_every == 0 or ep == a.episodes - 1:
                obs = env.reset()
                if runner is not None:
                    runner.reset_slots(np.ones((env.n,), dtype=bool))
                    runner.take_grads()
                else:
                    st = snn.init_state(params, cfg, env.n)
                ev_r, ev_d = [], []
                ev_nspk = 0.0
                for _ in range(T):
                    x_np = encode_obs(obs, sensor=env.sensor)
                    if runner is not None:
                        act_ev = runner.run_chunk(x_np, dummy_y_T, dummy_lw, n_sub, learn=False)
                        _, st_ev = runner.take_grads()
                    else:
                        st = snn.eprop_chunk(params, dg, cfg, st, jnp.asarray(x_np), dummy_y_j, dummy_lw_j, steps_arr)
                        act_ev = np.asarray(st['y']).T
                        _, st, st_ev = snn.take_grads(st)
                    ev_nspk += float(st_ev['nspk'])
                    obs, rew, done, dist = env.step(np.clip(act_ev, -1.0, 1.0))
                    ev_r.append(float(rew.mean()))
                    ev_d.append(float(dist.mean()))
                    if done.any():
                        if runner is not None:
                            runner.reset_slots(done)
                        else:
                            st = _reset_slots(st, jnp.asarray(done))
                ev_lens = env.pop_finished()
                ev_crashes = len([l for l in ev_lens if l < env.max_steps - 1])
                ev_log = {
                    'episode': ep,
                    'phase': 'rl_eval',
                    'reward_mean': float(np.mean(ev_r)),
                    'dist': float(np.mean(ev_d)),
                    'crashes': int(ev_crashes),
                    'rate_hz': float(ev_nspk / (cfg.n * T * n_sub * env.n * cfg.dt * 1e-3)),
                }
                history.append(ev_log)
                print('RL_EVAL', _format_log_line(ev_log), flush=True)
                save_ckpt(ckpt, params, opt_state, ep, history, input_map=imap)
                ev_key = (ev_crashes, -ev_log['reward_mean'])
                if best_eval_key is None or ev_key < best_eval_key:
                    best_eval_key = ev_key
                    best_payload = {
                        'params': jax.device_get(params),
                        'opt_state': jax.device_get(opt_state),
                        'episode': ep,
                    }
                    if imap is not None:
                        best_payload['input_map'] = imap.to_dict()
                    with open(ckpt / 'best_ckpt.pkl', 'wb') as f:
                        pickle.dump(best_payload, f)
                    print(f'NEW_BEST_RL episode={ep} crashes={ev_crashes} reward={ev_log["reward_mean"]:.4f}', flush=True)
    finally:
        env.close()


if __name__ == '__main__':
    main()
