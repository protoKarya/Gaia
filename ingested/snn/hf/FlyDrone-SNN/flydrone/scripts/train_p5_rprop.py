"""P5: Reward-based e-prop (Bellec et al., Nat. Commun. 2020, actor-critic)
with Domain Randomization (mass +/-10%, motor +/-5%, wind, sensor noise, delay).

Starts from a P4 navigation checkpoint (--init_ckpt) and fine-tunes with
online TD(0) actor-critic reward-based e-prop so the SNN achieves Gate G4
robustness beyond the nominal teacher.
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
from collections import deque
from dataclasses import replace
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
from flydrone.data_engine import ParallelDroneBatch
from flydrone.graph import RetinotopicMap, extract_subgraph, load_connectome, make_variant
from flydrone.interface import (
    DEFAULT_ACTION_LOSS_WEIGHTS,
    DEFAULT_TORQUE_SCALE,
    encode_obs_v2,
    markov_pd_teacher,
    mixer_to_rpm,
    rpm_to_mixer,
)
from flydrone.scripts.train_v2 import evaluate_v2, save_v2_ckpt
from flydrone.tracking import ExperimentTracker, write_meta
from flydrone.train import GPUEpropRunner, _gpu_name, make_opt_step


def eval_g4_teacher(env: ParallelDroneBatch, n_episodes: int, seed: int = 20000) -> dict:
    """Evaluate the Markovian PD teacher under the exact same Gate G4 domain randomization."""
    env.set_seed(seed)
    crashes = 0
    reasons: dict[str, int] = {}
    surv_steps, prog_m = [], []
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
        for _ in range(env.max_steps):
            if not np.any(active):
                break
            u_t = markov_pd_teacher(obs, env.v_des)
            a_rpm = mixer_to_rpm(u_t, DEFAULT_TORQUE_SCALE, clip=True)
            obs, _, done, _ = env.step(a_rpm)
            for i in range(wave):
                if not active[i]:
                    continue
                ep_steps[i] += 1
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
        completed += wave
    return {
        'crash_rate': float(crashes / max(1, n_episodes)),
        'crash_free_rate': float(1.0 - crashes / max(1, n_episodes)),
        'mean_survival_s': float(np.mean(surv_steps) * env.ctrl_dt),
        'progress_m': float(np.mean(prog_m)),
        'reasons': reasons,
    }


def main():
    ap = argparse.ArgumentParser(description='P5: Reward-based e-prop (Bellec 2020) with Domain Randomization')
    ap.add_argument('--config', type=str, default=None)
    ap.add_argument('--init_ckpt', type=str, required=True)
    ap.add_argument('--ckpt', type=str, default='flydrone/ckpt/p5_rprop_v2')
    ap.add_argument('--sync_dir', type=str, default=None)
    ap.add_argument('--data', type=str, default='fly-brain/data')
    ap.add_argument('--ann', type=str, default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--variant', type=str, default='connectome')
    ap.add_argument('--subgraph', action='store_true')

    # Domain randomization (Gate G4)
    ap.add_argument('--teacher_speed', type=float, default=1.0)
    ap.add_argument('--mass_rand', type=float, default=0.10)
    ap.add_argument('--motor_rand', type=float, default=0.05)
    ap.add_argument('--wind_std', type=float, default=0.35)
    ap.add_argument('--depth_noise_std', type=float, default=0.25)
    ap.add_argument('--depth_dropout', type=float, default=0.05)
    ap.add_argument('--imu_noise_std', type=float, default=0.01)
    ap.add_argument('--action_delay_steps', type=int, default=0)

    # Reward-based e-prop actor-critic hyperparameters
    ap.add_argument('--episodes', type=int, default=20)
    ap.add_argument('--episode_sec', type=float, default=15.0)
    ap.add_argument('--n_envs', type=int, default=8)
    ap.add_argument('--n_workers', type=int, default=4)
    ap.add_argument('--eval_every', type=int, default=4)
    ap.add_argument('--eval_episodes', type=int, default=20)
    ap.add_argument('--sigma', type=float, default=0.06, help='exploration std in mixer space')
    ap.add_argument('--gamma_rl', type=float, default=0.98)
    ap.add_argument('--lr', type=float, default=1e-4)
    ap.add_argument('--lr_theta', type=float, default=2e-5)
    ap.add_argument('--lr_critic', type=float, default=2e-3)
    ap.add_argument('--bc_anchor', type=float, default=0.15, help='optional small behavior-cloning regularizer')
    ap.add_argument('--grad_clip', type=float, default=0.5)
    ap.add_argument('--seed', type=int, default=0)
    args = parse_with_yaml_config(ap)

    ic = Path(args.init_ckpt)
    init_args = json.loads((ic / 'args.json').read_text()) if (ic / 'args.json').exists() else {}
    pkl = ic / 'best_ckpt.pkl' if (ic / 'best_ckpt.pkl').exists() else ic / 'ckpt.pkl'
    with open(pkl, 'rb') as f:
        init_payload = pickle.load(f)

    d = Path(args.data)
    g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', args.ann)
    g = make_variant(g, args.variant, args.seed)
    if args.subgraph:
        g = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=args.seed)
    g = replace(g, out_idx=np.asarray(init_payload['out_idx'], dtype=np.int32))
    imap = RetinotopicMap.from_dict(init_payload['input_map'])

    n_bins = int(init_args.get('n_bins', 16))
    tau_out = float(init_args.get('tau_out', 15.0))
    w_scale_x = float(init_args.get('w_scale_x', 0.5))
    in_scale = float(init_args.get('in_scale', 1.0))

    cfg = snn.SNNConfig(
        n=g.n, n_inputs=imap.n_channels, n_actions=4, dt=1.0, tau_out=tau_out,
        learning_signal='spatial', spatial_hops=3, spatial_gain=2.0,
        w_scale=0.275 / 7.0 * w_scale_x, in_scale=in_scale,
        action_weights=tuple(float(x) for x in DEFAULT_ACTION_LOSS_WEIGHTS),
        input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = {k: jnp.asarray(v, dtype=jnp.float32) for k, v in init_payload['params'].items()}

    ckpt_dir = Path(args.ckpt)
    ckpt_dir.mkdir(parents=True, exist_ok=True)
    (ckpt_dir / 'args.json').write_text(json.dumps({**init_args, **vars(args)}, indent=2))
    write_meta(
        ckpt_dir, vars(args),
        data_paths=[d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', Path(args.ann)],
        config_path=args.config,
    )
    tracker = ExperimentTracker(ckpt_dir, sync_dir=args.sync_dir)

    labels = {k: ('theta' if k == 'theta' else 'other') for k in params.keys()}
    opt = optax.chain(
        optax.clip_by_global_norm(args.grad_clip),
        optax.multi_transform({'theta': optax.adam(args.lr_theta), 'other': optax.adam(args.lr)}, labels),
    )
    opt_state = opt.init(params)
    opt_step = make_opt_step(opt)

    runner = GPUEpropRunner(g, cfg, args.n_envs, seed=args.seed, input_map=imap)
    runner.sync_params(params)
    n_sub = 20

    # Linear value critic V(zk) = w_v @ zk + b_v (Bellec et al. 2020)
    D = len(g.out_idx)
    w_v = np.zeros((D,), dtype=np.float32)
    b_v = np.float32(0.0)

    dr_kw = dict(
        n_envs=args.n_envs, n_workers=args.n_workers, act='rpm', ctrl_freq=50,
        episode_sec=args.episode_sec, city=True, sensor='depth', depth_renderer='raycast',
        camera_every=1, teacher_speed=args.teacher_speed, spawn_height_range=(0.10, 0.20),
        spawn_yaw_random=True, mass_rand=args.mass_rand, motor_rand=args.motor_rand,
        wind_std=args.wind_std, depth_noise_std=args.depth_noise_std,
        depth_dropout=args.depth_dropout, imu_noise_std=args.imu_noise_std,
    )
    train_env = ParallelDroneBatch(seed=args.seed + 100, spawns='train', auto_reset=True, **dr_kw)
    eval_env = ParallelDroneBatch(seed=args.seed + 20000, spawns='held_out', auto_reset=False, **dr_kw)

    rng = np.random.default_rng(args.seed)
    history: list[dict] = []
    best_key = None

    try:
        t_ref = eval_g4_teacher(eval_env, args.eval_episodes, seed=args.seed + 20000)
        print(f"[G4 TEACHER REF] {json.dumps(t_ref)}", flush=True)

        def _eval(tag: str, ep: int):
            nonlocal best_key
            ev = evaluate_v2(eval_env, args.eval_episodes, n_sub, cfg, params, runner, n_bins=n_bins, seed=args.seed + 20000)
            ev.update(phase='eval', tag=tag, episode=ep, teacher_crash_rate=t_ref['crash_rate'])
            history.append(ev)
            tracker.log(ev)
            key = (-ev['crash_free_rate'], -ev['mean_survival_s'], -ev['progress_m'])
            is_best = best_key is None or key < best_key
            if is_best:
                best_key = key
            save_v2_ckpt(ckpt_dir, params, opt_state, ep, history, imap, g.out_idx, is_best=is_best)
            tracker.sync()
            print(
                f"[G4 EVAL {tag} ep={ep}] crash_free={ev['crash_free_rate']:.3f} "
                f"(teacher={t_ref['crash_free_rate']:.3f}) surv={ev['mean_survival_s']:.2f}s "
                f"prog={ev['progress_m']:.2f}m {'*BEST*' if is_best else ''} {ev['reasons']}",
                flush=True,
            )

        _eval('init_g4', 0)

        for ep in range(1, args.episodes + 1):
            t0 = time.time()
            obs = train_env.reset()
            prev_u = np.zeros((args.n_envs, 4), dtype=np.float32)
            runner.reset_slots(np.ones((args.n_envs,), dtype=bool))
            T = train_env.max_steps
            ep_rew, ep_td = 0.0, 0.0
            q_len = max(1, args.action_delay_steps + 1)
            delay_q = [deque([np.zeros(4, dtype=np.float32)] * q_len, maxlen=q_len) for _ in range(args.n_envs)]

            # Step 0 feature
            x = encode_obs_v2(obs, prev_action=prev_u, sensor='depth', n_bins=n_bins)
            u_mean = runner.run_chunk(x, np.zeros((4, args.n_envs), dtype=np.float32),
                                      np.zeros((args.n_envs,), dtype=np.float32), n_sub, learn=False)
            runner.take_grads()
            zk_prev = cp.asnumpy(runner.zk).T  # (B, D)

            for t in range(T):
                eps = rng.normal(0.0, args.sigma, size=u_mean.shape).astype(np.float32)
                u_exec = u_mean + eps
                a_cmd = mixer_to_rpm(u_exec, DEFAULT_TORQUE_SCALE, clip=True)
                a_del = np.zeros_like(a_cmd)
                for i in range(args.n_envs):
                    delay_q[i].append(a_cmd[i])
                    a_del[i] = delay_q[i][0]
                obs_next, rew, done, _ = train_env.step(a_del)
                ep_rew += float(np.mean(rew))

                prev_u_next = np.where(done[:, None], 0.0, rpm_to_mixer(a_del, DEFAULT_TORQUE_SCALE, clip=True))
                if np.any(done):
                    runner.reset_slots(done)
                    for i in np.where(done)[0]:
                        delay_q[i].clear()
                        delay_q[i].extend([np.zeros(4, dtype=np.float32)] * q_len)

                x_next = encode_obs_v2(obs_next, prev_action=prev_u_next, sensor='depth', n_bins=n_bins)
                v_prev = zk_prev @ w_v + b_v
                # Forward next step to get V(s') and next mean action
                # Compute TD(0) advantage using reward from previous transition
                u_mean_next = runner.run_chunk(x_next, np.zeros((4, args.n_envs), dtype=np.float32),
                                               np.zeros((args.n_envs,), dtype=np.float32), n_sub, learn=False)
                runner.take_grads()
                zk_next = cp.asnumpy(runner.zk).T
                v_next = np.where(done, 0.0, zk_next @ w_v + b_v)
                td_err = np.clip(rew + args.gamma_rl * v_next - v_prev, -5.0, 5.0).astype(np.float32)
                ep_td += float(np.mean(np.abs(td_err)))

                # Online TD(0) critic update
                w_v += (args.lr_critic / args.n_envs) * (td_err @ zk_prev) - 1e-5 * w_v
                b_v += np.float32((args.lr_critic / args.n_envs) * float(np.sum(td_err)))

                # Reward-modulated e-prop surrogate target:
                # y_star = u_mean + clip(td_err / sigma^2 * eps) (+ optional small BC anchor)
                pg_step = np.clip((td_err[:, None] / max(args.sigma ** 2, 1e-4)) * eps, -0.5, 0.5)
                y_star = u_mean + pg_step
                if args.bc_anchor > 0.0:
                    u_t = markov_pd_teacher(obs, train_env.v_des)
                    y_star = (1.0 - args.bc_anchor) * y_star + args.bc_anchor * u_t

                # Single online e-prop learning pass on current step
                runner.run_chunk(x, y_star.T, np.ones((args.n_envs,), dtype=np.float32), n_sub, learn=True)
                if (t + 1) % 10 == 0 or t == T - 1:
                    G, _ = runner.take_grads()
                    norm = np.float32(1.0 / (10 * n_sub * args.n_envs))
                    params, opt_state = opt_step(G, opt_state, params, norm)
                    runner.sync_params(params)

                obs, prev_u, x, u_mean, zk_prev = obs_next, prev_u_next, x_next, u_mean_next, zk_next

            rec = {
                'phase': 'rprop', 'episode': ep,
                'mean_rew': float(ep_rew / T), 'mean_abs_td': float(ep_td / T),
                'sec': float(time.time() - t0),
            }
            history.append(rec)
            tracker.log(rec)
            print(f"[R-PROP ep={ep}/{args.episodes}] rew={rec['mean_rew']:.3f} |td|={rec['mean_abs_td']:.3f} sec={rec['sec']:.1f}", flush=True)
            if ep % args.eval_every == 0 or ep == args.episodes:
                _eval(f'rprop_ep{ep}', ep)
    finally:
        train_env.close()
        eval_env.close()
        del runner


if __name__ == '__main__':
    main()
