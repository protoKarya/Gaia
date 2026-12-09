"""Tests for --clean training switches, logging, retinotopic map, and RL e-prop."""
import argparse

import jax
import jax.numpy as jnp
import numpy as np
import pytest

import json
import pickle

from flydrone import snn
from flydrone.envs import DEPTH_RES, N_IMU_DEPTH, N_INPUTS, N_INPUTS_DEPTH, num_inputs
from flydrone.graph import RetinotopicMap, build_retinotopic_map, random_small_graph
from flydrone.scripts.rl_finetune import (
    compute_returns_and_advantages,
    make_rl_optimizer,
    rl_eprop_update,
)
from flydrone.train import (
    GPUEpropRunner,
    _gpu_name,
    apply_init_weights,
    compute_eval_key,
    compute_sensory_subspace,
    load_and_validate_init_ckpt,
    make_opt_step,
    make_optimizer,
    run_episode,
)


class _FakeDepthEnv:
    def __init__(self, n_envs=2, n_obs_vis=256, seed=0):
        self.n = n_envs
        self.n_actions = 4
        self.n_obs_vis = n_obs_vis
        self.max_steps = 6
        self.agl = np.full((n_envs,), 0.8, dtype=np.float32)  # below 1.3 to test loss mask
        self.rng = np.random.default_rng(seed)

    def reset(self):
        return self.observe()

    def observe(self):
        obs = np.zeros((self.n, 10 + self.n_obs_vis), dtype=np.float32)
        obs[:, :9] = self.rng.uniform(-0.4, 0.4, size=(self.n, 9)).astype(np.float32)
        obs[:, 9] = self.agl
        obs[:, 10:] = self.rng.uniform(0.0, 1.0, size=(self.n, self.n_obs_vis)).astype(np.float32)
        return obs

    def teacher(self):
        return self.rng.uniform(-0.5, 0.5, size=(self.n, self.n_actions)).astype(np.float32)

    def step(self, actions):
        return self.observe(), np.zeros(self.n, np.float32), np.zeros(self.n, bool), np.zeros(self.n, np.float32)

    def pop_finished(self):
        return []


class _FakeCrutchDepthEnv:
    def __init__(self, n_envs=2, agl_val=0.8, seed=0):
        self.n = n_envs
        self.n_actions = 4
        self.max_steps = 20
        self.agl = np.full((n_envs,), agl_val, dtype=np.float32)
        self.rng = np.random.default_rng(seed)
        self.teleport_calls = 0

        class _DummyP:
            def __init__(self, parent):
                self._parent = parent

            def resetBasePositionAndOrientation(self, *args, **kwargs):
                self._parent.teleport_calls += 1

            def resetBaseVelocity(self, *args, **kwargs):
                pass

        self._p = _DummyP(self)
        self.envs = [type('E', (), {'DRONE_IDS': [0], 'CLIENT': i, '_updateAndStoreKinematicInformation': lambda self: None})() for i in range(n_envs)]

    def reset(self):
        return self.observe()

    def observe(self):
        obs = np.zeros((self.n, 10 + 256), dtype=np.float32)
        obs[:, :9] = self.rng.uniform(-0.4, 0.4, size=(self.n, 9)).astype(np.float32)
        obs[:, 9] = self.agl
        obs[:, 10:] = self.rng.uniform(0.1, 1.0, size=(self.n, 256)).astype(np.float32)
        return obs

    def teacher(self):
        return self.rng.uniform(-0.5, 0.5, size=(self.n, self.n_actions)).astype(np.float32)

    def step(self, actions):
        return self.observe(), np.zeros(self.n, np.float32), np.zeros(self.n, bool), np.zeros(self.n, np.float32)

    def pop_finished(self):
        return []


def _cos_sim(a, b):
    a, b = np.ravel(a), np.ravel(b)
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-12))


def test_clean_training_updates_all_param_groups():
    g = random_small_graph(n=40, p=0.35, seed=0)
    cfg = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS_DEPTH, n_actions=4, in_scale=0.8, w_scale=0.25)
    params0 = snn.init_params(g, cfg, seed=0)
    init_ref = {k: np.asarray(v, dtype=np.float32).copy() for k, v in params0.items()}

    args = argparse.Namespace(
        city=True, sensor='depth', clean=True, lr=1e-2, lr_theta=1e-3, ctrl_steps=6, update_every=2,
    )
    opt = make_optimizer(args, params0)
    opt_state = opt.init(params0)
    opt_step = make_opt_step(opt)
    dg = snn.to_device(g, cfg.n_actions, seed=0)
    st = snn.init_state(params0, cfg, 2)
    env = _FakeDepthEnv(n_envs=2, seed=0)

    new_params, _, _, log = run_episode(
        args, cfg, params0, dg, st, env, opt, opt_state,
        beta=0.0, learn=True, n_sub=20, rng=np.random.default_rng(0),
        opt_step=opt_step, init_params_ref=init_ref,
    )
    assert log['updates'] > 0
    assert log['nspk'] > 0
    assert log['loss'] == log['loss_full']
    assert log['loss_full'] > 0.0 and log['loss_diff'] >= 0.0
    for k in ('theta', 'w_in', 'w_out', 'b_out'):
        assert log['update_norm'][k] > 0.0, f'{k} had zero update_norm'
        assert log['rel_change_from_init'][k] > 0.0, f'{k} had zero rel_change_from_init'
        assert not np.allclose(np.asarray(new_params[k]), init_ref[k])


def test_individual_crutch_switches():
    g = random_small_graph(n=40, p=0.35, seed=1)
    cfg = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS_DEPTH, n_actions=4, in_scale=0.8, w_scale=0.25)

    # 1. no_loss_mask: agl=0.8 < 1.3 gives loss=0 in legacy, loss>0 with no_loss_mask
    for flag, expect_nonzero in ((False, False), (True, True)):
        p = snn.init_params(g, cfg, seed=1)
        args = argparse.Namespace(
            city=True, sensor='depth', lr=1e-2, lr_theta=1e-3, ctrl_steps=6, update_every=2,
            no_diff_only=True, no_loss_mask=flag, no_teleports=True,
        )
        opt = make_optimizer(args, p)
        _, _, _, log = run_episode(
            args, cfg, p, snn.to_device(g, 4, 1), snn.init_state(p, cfg, 2),
            _FakeCrutchDepthEnv(n_envs=2, agl_val=0.8, seed=1), opt, opt.init(p),
            beta=0.0, learn=True, n_sub=4, rng=np.random.default_rng(1),
            opt_step=make_opt_step(opt),
        )
        if expect_nonzero:
            assert log['loss_full'] > 0.0
        else:
            assert log['loss_full'] == 0.0

    # 2. no_teleports suppresses mid-episode teleports even with beta=1.0 and k=10
    p = snn.init_params(g, cfg, seed=1)
    env_tp = _FakeCrutchDepthEnv(n_envs=2, agl_val=2.0, seed=1)
    args_tp = argparse.Namespace(
        city=True, sensor='depth', lr=1e-2, lr_theta=1e-3, ctrl_steps=15, update_every=5,
        no_teleports=True,
    )
    opt = make_optimizer(args_tp, p)
    run_episode(
        args_tp, cfg, p, snn.to_device(g, 4, 1), snn.init_state(p, cfg, 2),
        env_tp, opt, opt.init(p), beta=1.0, learn=True, n_sub=2, rng=np.random.default_rng(1),
        opt_step=make_opt_step(opt),
    )
    assert env_tp.teleport_calls == 0

    # 3. unfreeze_all + no_subspace allows Adam updates on w_in[:, 1:25], w_out, b_out
    p = snn.init_params(g, cfg, seed=2)
    p_hover = snn.init_params(g, snn.with_mode(cfg, n_inputs=N_INPUTS), seed=2)
    Q = compute_sensory_subspace(p_hover, g, cfg, init_seed=2, rank=6)
    args_uf = argparse.Namespace(
        city=True, sensor='depth', lr=1e-2, lr_theta=1e-3, ctrl_steps=6, update_every=2,
        no_diff_only=True, no_subspace=True, unfreeze_all=True, no_loss_mask=True, no_teleports=True,
    )
    opt = make_optimizer(args_uf, p)
    new_p, _, new_opt_state, _ = run_episode(
        args_uf, cfg, p, snn.to_device(g, 4, 2), snn.init_state(p, cfg, 2),
        _FakeCrutchDepthEnv(n_envs=2, agl_val=2.0, seed=2), opt, opt.init(p),
        beta=0.0, learn=True, n_sub=20, rng=np.random.default_rng(2),
        opt_step=make_opt_step(opt), sensory_basis=Q,
    )
    assert not np.allclose(np.asarray(new_p['w_in'])[:, 1:N_INPUTS], np.asarray(p['w_in'])[:, 1:N_INPUTS])
    assert not np.allclose(np.asarray(new_p['w_out']), np.asarray(p['w_out']))
    assert not np.allclose(np.asarray(new_p['b_out']), np.asarray(p['b_out']))
    adam_mu = new_opt_state[1].inner_states['other'].inner_state[0].mu
    assert float(jnp.linalg.norm(adam_mu['w_in'])) > 0.0


def _attach_synthetic_r16(g, n_left=20, n_right=20, seed=0):
    """Attach bilateral synthetic R1-6 coordinates on a tilted 2D sheet for spatial mapping tests."""
    n_vis = n_left + n_right
    g.vis_sensory_idx = np.arange(0, n_vis, dtype=np.int32)
    g.vis_sensory_side = np.array([-1] * n_left + [1] * n_right, dtype=np.int8)
    g.r16_idx = g.vis_sensory_idx.copy()
    g.r16_side = g.vis_sensory_side.copy()
    rng = np.random.default_rng(seed)

    def _sheet(n_pts, x_sign):
        k = int(np.ceil(np.sqrt(n_pts)))
        u = np.linspace(0.0, 1.0, k)
        uu, vv = np.meshgrid(u, u, indexing='ij')
        uv = np.stack([uu.ravel(), vv.ravel()], axis=1)[:n_pts]
        if len(uv) < n_pts:
            uv = np.vstack([uv, rng.uniform(0.0, 1.0, size=(n_pts - len(uv), 2))])
        xyz = np.column_stack([
            x_sign * (1000.0 + 1000.0 * uv[:, 1]),
            2000.0 * uv[:, 0],
            200.0 * uv[:, 1],
        ])
        return xyz

    g.r16_xyz_nm = np.vstack([_sheet(n_left, -1.0), _sheet(n_right, 1.0)])
    return g


def test_retinotopic_map_reproducible_and_disjoint_pools():
    g = random_small_graph(n=120, n_in=60, n_out=10, seed=0)
    _attach_synthetic_r16(g, n_left=20, n_right=20, seed=0)
    g.mechano_idx = np.arange(40, 60, dtype=np.int32)
    g.wind_grav_idx = np.arange(40, 48, dtype=np.int32)
    g.optic_idx = np.arange(60, 90, dtype=np.int32)
    g.optic_side = np.array([-1] * 15 + [1] * 15, dtype=np.int8)
    g.vproj_idx = np.arange(90, 110, dtype=np.int32)
    g.vproj_side = np.array([-1] * 10 + [1] * 10, dtype=np.int8)

    n_ch = num_inputs(city=True, sensor='depth', depth_res=DEPTH_RES)
    m1 = build_retinotopic_map(g, n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=16, pool='sensory', fanout=6, imu_fanout=5, seed=42)
    m2 = build_retinotopic_map(g, n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=16, pool='sensory', fanout=6, imu_fanout=5, seed=42)

    assert m1.retino_mode == 'spatial'
    np.testing.assert_array_equal(m1.chan, m2.chan)
    np.testing.assert_array_equal(m1.post, m2.post)
    np.testing.assert_allclose(m1.weight, m2.weight)

    # Roundtrip serialization
    m_rt = RetinotopicMap.from_dict(m1.to_dict())
    assert m_rt.retino_mode == 'spatial'
    np.testing.assert_array_equal(m1.post, m_rt.post)

    # IMU and visual channels map to disjoint neuron pools
    imu_posts = set(m1.post[m1.chan < N_IMU_DEPTH].tolist())
    vis_posts = set(m1.post[m1.chan >= N_IMU_DEPTH].tolist())
    assert imu_posts.isdisjoint(vis_posts)
    assert imu_posts.issubset(set(g.mechano_idx.tolist()))
    assert vis_posts.issubset(set(g.r16_idx.tolist()))

    # Removed camera pools and modes are rejected
    for pool_name in ('optic', 'visual_projection'):
        with pytest.raises(ValueError):
            build_retinotopic_map(g, n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=16, pool=pool_name, fanout=4, imu_fanout=4, seed=0)
    for bad_mode in ('random', 'random_r16'):
        with pytest.raises(ValueError):
            build_retinotopic_map(g, n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=16, pool='sensory', fanout=4, imu_fanout=4, seed=0, retino_mode=bad_mode)


def test_retinotopic_eprop_matches_bptt_exact():
    g = random_small_graph(n=30, seed=5)
    g.in_idx = np.arange(g.n, dtype=np.int32)
    g.out_idx = np.arange(g.n, dtype=np.int32)
    _attach_synthetic_r16(g, n_left=12, n_right=12, seed=5)
    g.mechano_idx = np.arange(24, 30, dtype=np.int32)
    n_ch = 8 + 4 * 4
    imap = build_retinotopic_map(g, n_channels=n_ch, n_imu_channels=8, depth_res=4, fanout=4, imu_fanout=4, in_scale=0.6, seed=5)
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=n_ch, n_actions=2, learning_signal='eprop',
        w_scale=0.15, in_scale=0.6, input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = dict(snn.init_params(g, cfg, seed=5))
    params['theta'] = jnp.zeros_like(params['theta'])
    dg = snn.to_device(g, cfg.n_actions, seed=5, input_map=imap)

    rng = np.random.default_rng(5)
    T, B = 80, 3
    xs = jnp.asarray(np.abs(np.tanh(np.cumsum(rng.normal(0, 0.3, (T, n_ch, B)), 0))) + 0.4, jnp.float32)
    ys = jnp.asarray(np.sin(np.linspace(0, 6, T))[:, None, None] * rng.normal(0, 1, (1, 2, B)), jnp.float32)
    lws = jnp.ones((T, B), jnp.float32)

    st = snn.eprop_run_sequence(params, dg, cfg, snn.init_state(params, cfg, B), xs, ys, lws)
    assert float(st['nspk']) > 0
    loss_bptt, gb = jax.value_and_grad(snn.bptt_loss)(params, dg, cfg, snn.init_state(params, cfg, B), xs, ys, lws)
    np.testing.assert_allclose(float(st['loss']), float(loss_bptt), rtol=1e-4)
    for k in ('g_in', 'w_out', 'b_out'):
        ge = np.asarray(st['G'][k])
        gt = np.asarray(gb[k])
        assert _cos_sim(ge, gt) > 0.9999, (k, _cos_sim(ge, gt))
        np.testing.assert_allclose(ge, gt, rtol=5e-3, atol=1e-3)


def test_gpu_retinotopic_matches_jax():
    if _gpu_name() is None:
        pytest.skip('CUDA GPU not available')

    g = random_small_graph(n=50, p=0.25, n_in=30, n_out=8, seed=6)
    _attach_synthetic_r16(g, n_left=10, n_right=10, seed=6)
    g.mechano_idx = np.arange(20, 30, dtype=np.int32)
    n_ch = 10 + 4 * 4
    imap = build_retinotopic_map(g, n_channels=n_ch, n_imu_channels=10, depth_res=4, fanout=5, imu_fanout=5, in_scale=0.6, seed=6)
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=n_ch, n_actions=4, in_scale=0.6, w_scale=0.15,
        input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = snn.init_params(g, cfg, seed=6)
    dg = snn.to_device(g, cfg.n_actions, seed=6, input_map=imap)

    B, n_sub = 3, 20
    rng = np.random.default_rng(6)
    x_np = rng.uniform(0.2, 1.0, size=(n_ch, B)).astype(np.float32)
    ystar_T_np = rng.normal(0.0, 0.5, size=(4, B)).astype(np.float32)
    lw_np = np.array([1.0, 0.0, 1.0], dtype=np.float32)

    runner = GPUEpropRunner(g, cfg, B, seed=6, input_map=imap)
    runner.sync_params(params)
    y_gpu = runner.run_chunk(x_np, ystar_T_np, lw_np, n_sub, learn=True, diff_only=False)
    G_gpu, stats_gpu = runner.take_grads()

    st = snn.init_state(params, cfg, B)
    st = snn.eprop_chunk(
        params, dg, cfg, st, jnp.asarray(x_np), jnp.asarray(ystar_T_np),
        jnp.asarray(lw_np), jnp.zeros((n_sub,), dtype=jnp.int32),
    )
    y_jax = np.asarray(st['y']).T
    G_jax, _, stats_jax = snn.take_grads(st)

    np.testing.assert_allclose(y_gpu, y_jax, rtol=1e-4, atol=1e-5)
    np.testing.assert_allclose(stats_gpu['loss_full'], float(stats_jax['loss_full']), rtol=1e-4, atol=1e-5)
    np.testing.assert_allclose(stats_gpu['loss_diff'], float(stats_jax['loss_diff']), rtol=1e-4, atol=1e-5)
    for k in ('g_in', 'w_out', 'b_out', 'theta'):
        gg, gj = np.asarray(G_gpu[k]), np.asarray(G_jax[k])
        if np.linalg.norm(gj) > 0:
            assert _cos_sim(gg, gj) > 0.9999, (k, _cos_sim(gg, gj))
        np.testing.assert_allclose(gg, gj, rtol=5e-3, atol=1e-4)


def test_freeze_w_out_ablation():
    g = random_small_graph(n=50, p=0.25, n_in=30, n_out=8, seed=7)
    _attach_synthetic_r16(g, n_left=10, n_right=10, seed=7)
    g.mechano_idx = np.arange(20, 30, dtype=np.int32)
    imap = build_retinotopic_map(g, n_channels=N_INPUTS_DEPTH, n_imu_channels=N_IMU_DEPTH, depth_res=16, fanout=5, imu_fanout=5, in_scale=0.5, seed=7)
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=N_INPUTS_DEPTH, n_actions=4, in_scale=0.5, w_scale=0.15,
        input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = snn.init_params(g, cfg, seed=7)
    w_out_ref = np.asarray(params['w_out']).copy()
    b_out_ref = np.asarray(params['b_out']).copy()

    args = argparse.Namespace(
        city=True, sensor='depth', clean=True, freeze_w_out=True,
        lr=1e-2, lr_theta=1e-3, ctrl_steps=6, update_every=2,
    )
    opt = make_optimizer(args, params)
    new_p, _, _, log = run_episode(
        args, cfg, params, snn.to_device(g, 4, 7, input_map=imap), snn.init_state(params, cfg, 2),
        _FakeDepthEnv(n_envs=2, seed=7), opt, opt.init(params),
        beta=0.0, learn=True, n_sub=6, rng=np.random.default_rng(7),
        opt_step=make_opt_step(opt),
    )
    np.testing.assert_array_equal(np.asarray(new_p['w_out']), w_out_ref)
    np.testing.assert_array_equal(np.asarray(new_p['b_out']), b_out_ref)
    assert log['update_norm']['g_in'] > 0.0
    assert log['update_norm']['theta'] > 0.0


def test_rl_finetune_policy_gradient_sign():
    rewards = np.array([[1.0, 1.0], [2.0, 2.0], [4.0, 4.0]], dtype=np.float32)
    dones = np.array([[False, False], [True, False], [False, False]], dtype=bool)
    ret, _ = compute_returns_and_advantages(rewards, dones, gamma=0.5)
    # Slot 0 has done=True at t=1 -> t=1 return ignores t=2; t=0 gets 1 + 0.5*2 = 2.0
    np.testing.assert_allclose(ret[:, 0], [2.0, 2.0, 4.0], atol=1e-6)
    # Slot 1 has no dones -> t=1 gets 2 + 0.5*4 = 4.0; t=0 gets 1 + 0.5*4 = 3.0
    np.testing.assert_allclose(ret[:, 1], [3.0, 4.0, 4.0], atol=1e-6)

    g = random_small_graph(n=30, p=0.2, n_in=15, n_out=6, seed=8)
    cfg = snn.SNNConfig(n=g.n, n_inputs=10, n_actions=2, in_scale=0.6, w_scale=0.1)
    params = snn.init_params(g, cfg, seed=8)
    dg = snn.to_device(g, cfg.n_actions, seed=8)
    B, n_sub = 2, 10
    x_seq = np.ones((1, cfg.n_inputs, B), dtype=np.float32) * 0.8
    st0 = snn.eprop_chunk(
        params, dg, cfg, snn.init_state(params, cfg, B),
        jnp.asarray(x_seq[0]), jnp.zeros((2, B), jnp.float32), jnp.ones((B,), jnp.float32),
        jnp.zeros((n_sub,), jnp.int32),
    )
    y0 = np.asarray(st0['y']).T
    a_seq = (y0 + 0.5)[None, :, :]
    done_seq = np.zeros((1, B), dtype=bool)

    rl_args = argparse.Namespace(lr=1e-2, lr_theta=1e-3, grad_clip=1.0)
    opt = make_rl_optimizer(rl_args, params)
    opt_step = make_opt_step(opt)

    p_pos, _, _ = rl_eprop_update(
        cfg, params, dg, None, opt, opt.init(params), opt_step,
        x_seq, a_seq, done_seq, np.ones((1, B), dtype=np.float32), n_sub, sigma=0.2,
    )
    st_pos = snn.eprop_chunk(
        p_pos, dg, cfg, snn.init_state(p_pos, cfg, B),
        jnp.asarray(x_seq[0]), jnp.zeros((2, B), jnp.float32), jnp.ones((B,), jnp.float32),
        jnp.zeros((n_sub,), jnp.int32),
    )
    y_pos = np.asarray(st_pos['y']).T
    assert np.all(y_pos > y0)

    p_neg, _, _ = rl_eprop_update(
        cfg, params, dg, None, opt, opt.init(params), opt_step,
        x_seq, a_seq, done_seq, -np.ones((1, B), dtype=np.float32), n_sub, sigma=0.2,
    )
    st_neg = snn.eprop_chunk(
        p_neg, dg, cfg, snn.init_state(p_neg, cfg, B),
        jnp.asarray(x_seq[0]), jnp.zeros((2, B), jnp.float32), jnp.ones((B,), jnp.float32),
        jnp.zeros((n_sub,), jnp.int32),
    )
    y_neg = np.asarray(st_neg['y']).T
    assert np.all(y_neg < y0)


def test_retinotopic_pixel_sides_and_imu_agl_layout():
    g = random_small_graph(n=120, n_in=60, n_out=10, seed=10)
    _attach_synthetic_r16(g, n_left=20, n_right=20, seed=10)
    g.mechano_idx = np.arange(40, 60, dtype=np.int32)
    g.wind_grav_idx = np.arange(40, 48, dtype=np.int32)

    n_ch = num_inputs(city=True, sensor='depth', depth_res=DEPTH_RES)
    imap = build_retinotopic_map(
        g, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=DEPTH_RES,
        pool='sensory', fanout=6, imu_fanout=5, seed=10,
    )
    left_vis = set(g.vis_sensory_idx[g.vis_sensory_side == -1].tolist())
    right_vis = set(g.vis_sensory_idx[g.vis_sensory_side == 1].tolist())
    mechano = set(g.mechano_idx.tolist())

    # IMU + AGL channels (0..19) go strictly to mechanosensory neurons
    imu_mask = imap.chan < N_IMU_DEPTH
    assert set(imap.post[imu_mask].tolist()).issubset(mechano)

    # Visual pixels (20..275) go strictly to matching left/right visual sensory neurons
    for row in range(DEPTH_RES):
        for col in range(DEPTH_RES):
            ch = N_IMU_DEPTH + row * DEPTH_RES + col
            posts = set(imap.post[imap.chan == ch].tolist())
            assert len(posts) > 0
            if col < DEPTH_RES // 2:
                assert posts.issubset(left_vis), f'Left pixel col={col} targeted non-left neurons'
            else:
                assert posts.issubset(right_vis), f'Right pixel col={col} targeted non-right neurons'


def test_motor_readout_uses_only_dn_activity():
    g = random_small_graph(n=50, p=0.25, n_in=20, n_out=8, seed=11)
    cfg = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS_DEPTH, n_actions=4, in_scale=0.5, w_scale=0.0)
    params = dict(snn.init_params(g, cfg, seed=11))
    params['theta'] = jnp.zeros_like(params['theta'])
    dg = snn.to_device(g, cfg.n_actions, seed=11)

    st1 = snn.init_state(params, cfg, 2)
    st2 = snn.init_state(params, cfg, 2)

    # Perturb all non-DN neurons heavily in st2 while keeping DN (out_idx) identical
    non_dn = np.ones((g.n,), dtype=bool)
    non_dn[g.out_idx] = False
    z_mod = np.asarray(st2['z']).copy()
    u_mod = np.asarray(st2['u']).copy()
    z_mod[non_dn] = 1.0
    u_mod[non_dn] = 0.95
    st2 = dict(st2)
    st2['z'] = jnp.asarray(z_mod)
    st2['u'] = jnp.asarray(u_mod)

    x_zero = jnp.zeros((N_INPUTS_DEPTH, 2), dtype=jnp.float32)
    ystar = jnp.zeros((4, 2), dtype=jnp.float32)
    lw = jnp.ones((2,), dtype=jnp.float32)
    steps_arr = jnp.zeros((1,), dtype=jnp.int32)

    out1 = snn.eprop_chunk(params, dg, cfg, st1, x_zero, ystar, lw, steps_arr)
    out2 = snn.eprop_chunk(params, dg, cfg, st2, x_zero, ystar, lw, steps_arr)
    np.testing.assert_array_equal(np.asarray(out1['y']), np.asarray(out2['y']))


def test_grad_clip_and_eval_metrics():
    g = random_small_graph(n=40, p=0.35, seed=12)
    cfg = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS_DEPTH, n_actions=4, in_scale=0.8, w_scale=0.25)
    params = snn.init_params(g, cfg, seed=12)
    args = argparse.Namespace(
        city=True, sensor='depth', clean=True, lr=1e-2, lr_theta=3e-4, grad_clip=0.5,
        ctrl_steps=6, update_every=2, agl_tol=0.35,
    )
    opt = make_optimizer(args, params)
    opt_state = opt.init(params)
    assert len(opt_state) == 2  # (clip_by_global_norm, multi_transform)

    env = _FakeCrutchDepthEnv(n_envs=2, agl_val=2.0, seed=12)
    _, _, _, ev = run_episode(
        args, cfg, params, snn.to_device(g, 4, 12), snn.init_state(params, cfg, 2),
        env, opt, opt_state, beta=0.0, learn=False, n_sub=4,
        rng=np.random.default_rng(12), opt_step=make_opt_step(opt),
    )
    for k in ('mean_survival_steps', 'crash_free_rate', 'hover_dwell_steps', 'teacher_progress_m', 'agl_tol'):
        assert k in ev
    assert ev['mean_survival_steps'] == 6.0
    assert ev['crash_free_rate'] == 1.0
    assert ev['hover_dwell_steps'] == 6.0
    assert ev['agl_tol'] == 0.35


def test_compute_eval_key_stage_ranking():
    # Stage 1 (teacher_speed=0.0): crash_free_rate -> hover_dwell_steps -> mean_survival_steps -> loss_full
    e1 = {'crash_free_rate': 1.0, 'hover_dwell_steps': 200.0, 'teacher_progress_m': 0.0, 'mean_survival_steps': 300.0, 'loss_full': 0.05}
    e2 = {'crash_free_rate': 1.0, 'hover_dwell_steps': 250.0, 'teacher_progress_m': 0.0, 'mean_survival_steps': 300.0, 'loss_full': 0.08}
    e3 = {'crash_free_rate': 0.9, 'hover_dwell_steps': 300.0, 'teacher_progress_m': 0.0, 'mean_survival_steps': 300.0, 'loss_full': 0.01}
    assert compute_eval_key(e2, teacher_speed=0.0) < compute_eval_key(e1, teacher_speed=0.0)
    assert compute_eval_key(e1, teacher_speed=0.0) < compute_eval_key(e3, teacher_speed=0.0)

    # Stage 2/3 (teacher_speed > 0): crash_free_rate -> teacher_progress_m -> mean_survival_steps -> loss_full
    f1 = {'crash_free_rate': 1.0, 'hover_dwell_steps': 100.0, 'teacher_progress_m': 5.0, 'mean_survival_steps': 300.0, 'loss_full': 0.05}
    f2 = {'crash_free_rate': 1.0, 'hover_dwell_steps': 50.0, 'teacher_progress_m': 8.0, 'mean_survival_steps': 300.0, 'loss_full': 0.08}
    assert compute_eval_key(f2, teacher_speed=0.35) < compute_eval_key(f1, teacher_speed=0.35)


def test_init_ckpt_inherits_input_map_and_rejects_mismatch(tmp_path):
    g = random_small_graph(n=60, p=0.25, n_in=30, n_out=8, seed=13)
    _attach_synthetic_r16(g, n_left=10, n_right=10, seed=13)
    g.mechano_idx = np.arange(20, 30, dtype=np.int32)
    imap = build_retinotopic_map(
        g, n_channels=N_INPUTS_DEPTH, n_imu_channels=N_IMU_DEPTH,
        depth_res=DEPTH_RES, fanout=4, imu_fanout=4, in_scale=0.5, seed=13,
    )
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=N_INPUTS_DEPTH, n_actions=4, in_scale=0.5,
        input_map='retinotopic', in_map_edges=len(imap.chan),
    )
    params = snn.init_params(g, cfg, seed=13)

    ckpt_dir = tmp_path / 'stage1'
    ckpt_dir.mkdir()
    (ckpt_dir / 'args.json').write_text(json.dumps({
        'city': True, 'sensor': 'depth', 'depth_res': DEPTH_RES, 'act': 'rpm',
        'input_map': 'retinotopic', 'retino_mode': 'spatial',
    }))
    with open(ckpt_dir / 'best_ckpt.pkl', 'wb') as f:
        pickle.dump({'params': jax.device_get(params), 'input_map': imap.to_dict(), 'episode': 0}, f)

    good_args = argparse.Namespace(
        init_ckpt=str(ckpt_dir), city=True, sensor='depth', depth_res=DEPTH_RES,
        act='rpm', input_map='retinotopic', retino_mode='spatial',
    )
    init_data, saved_imap = load_and_validate_init_ckpt(good_args)
    assert saved_imap is not None
    loaded_imap = RetinotopicMap.from_dict(saved_imap)
    np.testing.assert_array_equal(loaded_imap.post, imap.post)
    restored = apply_init_weights(init_data['params'], snn.init_params(g, cfg, seed=99), cfg, imap=loaded_imap)
    np.testing.assert_allclose(np.asarray(restored['g_in']), np.asarray(params['g_in']))

    # Sensor mismatch must be rejected
    bad_sensor = argparse.Namespace(
        init_ckpt=str(ckpt_dir), city=True, sensor='event', depth_res=DEPTH_RES, act='rpm', input_map='retinotopic',
    )
    with pytest.raises(ValueError, match='sensor mismatch'):
        load_and_validate_init_ckpt(bad_sensor)

    # Resolution mismatch must be rejected
    bad_res = argparse.Namespace(
        init_ckpt=str(ckpt_dir), city=True, sensor='depth', depth_res=8, act='rpm', input_map='retinotopic',
    )
    with pytest.raises(ValueError, match='depth_res mismatch'):
        load_and_validate_init_ckpt(bad_res)

    # Input map kind mismatch must be rejected
    bad_imap = argparse.Namespace(
        init_ckpt=str(ckpt_dir), city=True, sensor='depth', depth_res=DEPTH_RES, act='rpm', input_map='dense',
    )
    with pytest.raises(ValueError, match='input_map mismatch'):
        load_and_validate_init_ckpt(bad_imap)
