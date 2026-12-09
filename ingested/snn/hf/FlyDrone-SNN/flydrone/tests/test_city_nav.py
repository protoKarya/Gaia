"""Tests for pure Compound Eye city navigation and hover-to-city weight transfer."""
import argparse
import numpy as np
import jax
import jax.numpy as jnp
import pytest

from flydrone import snn
from flydrone.envs import (
    DroneBatch,
    N_INPUTS,
    N_INPUTS_DEPTH as N_INPUTS_CITY,
    N_RAYS,
    RAY_MAX,
    encode_obs,
    num_inputs,
)
from flydrone.graph import random_small_graph
from flydrone.train import (
    GPUEpropRunner,
    _gpu_name,
    compute_sensory_subspace,
    init_city_from_hover,
    make_opt_step,
    make_optimizer,
    run_episode,
)


class _FakeCityEnv:
    """Minimal 266-dim fake depth environment with the DroneBatch API for gradient-freeze tests."""

    def __init__(self, n_envs=2, seed=0):
        self.n = n_envs
        self.n_actions = 4
        self.max_steps = 6
        self.rng = np.random.default_rng(seed)

    def reset(self):
        return self.observe()

    def observe(self):
        obs = np.zeros((self.n, 10 + 256), dtype=np.float32)
        obs[:, :9] = self.rng.uniform(-0.4, 0.4, size=(self.n, 9)).astype(np.float32)
        obs[:, 9] = 2.0
        obs[:, 10:] = self.rng.uniform(0.1, 1.0, size=(self.n, 256)).astype(np.float32)
        return obs

    def teacher(self):
        return self.rng.uniform(-0.5, 0.5, size=(self.n, self.n_actions)).astype(np.float32)

    def step(self, actions):
        rew = np.zeros(self.n, dtype=np.float32)
        done = np.zeros(self.n, dtype=bool)
        dist = np.zeros(self.n, dtype=np.float32)
        return self.observe(), rew, done, dist

    def pop_finished(self):
        return []


def test_init_city_from_hover():
    g = random_small_graph(n=40, seed=0)
    cfg = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS_CITY, n_actions=4)
    params = snn.init_params(g, cfg, seed=0)

    rng = np.random.default_rng(42)
    S, D = len(g.in_idx), len(g.out_idx)
    init_w_in = rng.normal(0.0, 0.3, size=(S, N_INPUTS)).astype(np.float32)
    init_p = {
        'theta': rng.uniform(0.0, 1.0, size=params['theta'].shape).astype(np.float32),
        'w_in': init_w_in.copy(),
        'w_out': rng.normal(0.0, 0.2, size=(4, D)).astype(np.float32),
        'b_out': rng.normal(0.0, 0.1, size=(4,)).astype(np.float32),
    }

    out = init_city_from_hover(init_p, params, cfg)
    w_in = np.asarray(out['w_in'])

    np.testing.assert_allclose(np.asarray(out['theta']), init_p['theta'])
    np.testing.assert_allclose(np.asarray(out['w_out']), init_p['w_out'])
    np.testing.assert_allclose(np.asarray(out['b_out']), init_p['b_out'])

    # Horizontal GPS columns [1, 2, 13, 14] and Compound Eye ray columns [25:41] must be zero.
    np.testing.assert_array_equal(w_in[:, [1, 2, 13, 14]], 0.0)
    np.testing.assert_array_equal(w_in[:, N_INPUTS:], 0.0)

    # Bias channel 0 must remain untouched from hover checkpoint.
    np.testing.assert_array_equal(w_in[:, 0], init_w_in[:, 0])

    # All other hover columns (3..12, 15..24) must be preserved verbatim.
    keep_cols = [c for c in range(1, N_INPUTS) if c not in (1, 2, 13, 14)]
    np.testing.assert_allclose(w_in[:, keep_cols], init_w_in[:, keep_cols])


def test_city_freezes_inner_hover_columns():
    g = random_small_graph(n=40, seed=1)
    cfg = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS_CITY, n_actions=4, in_scale=0.5)
    params = snn.init_params(g, cfg, seed=1)
    w_in_ref = np.asarray(params['w_in']).copy()
    w_out_ref = np.asarray(params['w_out']).copy()
    b_out_ref = np.asarray(params['b_out']).copy()

    args = argparse.Namespace(
        city=True, lr=1e-2, lr_theta=1e-3, ctrl_steps=6, update_every=2
    )
    opt = make_optimizer(args)
    opt_state = opt.init(params)
    opt_step = make_opt_step(opt)
    dg = snn.to_device(g, cfg.n_actions, seed=1)
    st = snn.init_state(params, cfg, 2)
    env = _FakeCityEnv(n_envs=2, seed=1)

    new_params, _, new_opt_state, log = run_episode(
        args, cfg, params, dg, st, env, opt, opt_state,
        beta=0.0, learn=True, n_sub=4, rng=np.random.default_rng(1),
        runner=None, opt_step=opt_step,
    )
    assert log['updates'] > 0
    new_w_in = np.asarray(new_params['w_in'])
    np.testing.assert_array_equal(new_w_in[:, 1:N_INPUTS], w_in_ref[:, 1:N_INPUTS])
    np.testing.assert_array_equal(np.asarray(new_params['w_out']), w_out_ref)
    np.testing.assert_array_equal(np.asarray(new_params['b_out']), b_out_ref)
    assert not np.allclose(new_w_in[:, 0], w_in_ref[:, 0])
    assert not np.allclose(new_w_in[:, N_INPUTS:], w_in_ref[:, N_INPUTS:])

    # Verify optimizer state moments on w_in[:, 1:25], w_out, and b_out stayed zero.
    adam_state = new_opt_state[1].inner_states['other'].inner_state[0]
    np.testing.assert_array_equal(np.asarray(adam_state.mu['w_in'])[:, 1:N_INPUTS], 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.nu['w_in'])[:, 1:N_INPUTS], 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.mu['w_out']), 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.nu['w_out']), 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.mu['b_out']), 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.nu['b_out']), 0.0)


def test_sensory_subspace_and_city_eprop():
    g = random_small_graph(n=40, p=0.25, seed=2)
    cfg_hover = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS, n_actions=4, in_scale=0.8, w_scale=0.1)
    cfg_city = snn.with_mode(cfg_hover, n_inputs=N_INPUTS_CITY)

    rng = np.random.default_rng(7)
    init_p = snn.init_params(g, cfg_hover, seed=0)
    init_w_in = np.asarray(init_p['w_in'], dtype=np.float32).copy()
    init_w_in[:, 1:] += rng.normal(0.0, 0.25, size=init_w_in[:, 1:].shape).astype(np.float32)
    init_p = dict(init_p)
    init_p['w_in'] = jnp.asarray(init_w_in, dtype=np.float32)

    Q = compute_sensory_subspace(init_p, g, cfg_city, init_seed=0, rank=6)
    assert Q.shape == (len(g.in_idx), 6)
    np.testing.assert_allclose(Q.T @ Q, np.eye(6, dtype=np.float32), rtol=1e-5, atol=1e-5)

    params = init_city_from_hover(init_p, snn.init_params(g, cfg_city, seed=2), cfg_city)
    np.testing.assert_array_equal(np.asarray(params['w_in'])[:, N_INPUTS:], 0.0)
    w_in_ref = np.asarray(params['w_in']).copy()
    w_out_ref = np.asarray(params['w_out']).copy()
    b_out_ref = np.asarray(params['b_out']).copy()

    args = argparse.Namespace(
        city=True, lr=1e-2, lr_theta=1e-4, ctrl_steps=8, update_every=2
    )
    opt = make_optimizer(args)
    opt_state = opt.init(params)
    opt_step = make_opt_step(opt)
    dg = snn.to_device(g, cfg_city.n_actions, seed=2)
    st = snn.init_state(params, cfg_city, 2)
    env = _FakeCityEnv(n_envs=2, seed=2)
    city_mom = {
        'r': np.zeros((len(g.in_idx), N_INPUTS_CITY - N_INPUTS), np.float32),
        'b': np.zeros((len(g.in_idx),), np.float32),
    }

    new_params, _, new_opt_state, log = run_episode(
        args, cfg_city, params, dg, st, env, opt, opt_state,
        beta=0.5, learn=True, n_sub=8, rng=np.random.default_rng(2),
        runner=None, opt_step=opt_step, sensory_basis=Q, city_mom=city_mom,
    )
    assert log['updates'] > 0
    new_w_in = np.asarray(new_params['w_in'])
    np.testing.assert_array_equal(new_w_in[:, 1:N_INPUTS], w_in_ref[:, 1:N_INPUTS])
    np.testing.assert_array_equal(np.asarray(new_params['w_out']), w_out_ref)
    np.testing.assert_array_equal(np.asarray(new_params['b_out']), b_out_ref)
    assert not np.allclose(new_w_in[:, 0], w_in_ref[:, 0])
    assert np.linalg.norm(new_w_in[:, N_INPUTS:]) > 0.0
    np.testing.assert_allclose(new_w_in[:, N_INPUTS:].mean(axis=1), 0.0, atol=1e-6)
    np.testing.assert_allclose(Q @ (Q.T @ new_w_in[:, N_INPUTS:]), new_w_in[:, N_INPUTS:], atol=1e-5)
    assert not np.allclose(np.asarray(new_params['theta']), np.asarray(params['theta']))

    adam_state = new_opt_state[1].inner_states['other'].inner_state[0]
    np.testing.assert_array_equal(np.asarray(adam_state.mu['w_in']), 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.nu['w_in']), 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.mu['w_out']), 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.nu['w_out']), 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.mu['b_out']), 0.0)
    np.testing.assert_array_equal(np.asarray(adam_state.nu['b_out']), 0.0)


def test_lidar_rejected():
    with pytest.raises(ValueError, match='Unknown sensor'):
        num_inputs(city=True, sensor='lidar')
    with pytest.raises(ValueError, match='Unknown sensor'):
        encode_obs(np.zeros((1, 28), dtype=np.float32), sensor='lidar')
    with pytest.raises(ValueError, match='Unknown sensor'):
        DroneBatch(n_envs=1, act='rpm', city=True, sensor='lidar')


def test_city_env_pure_depth_and_teacher_speed():
    env = DroneBatch(
        n_envs=1, act='rpm', city=True, sensor='depth', depth_renderer='raycast',
        teacher_speed=0.35, seed=0,
    )
    try:
        assert not hasattr(env, 'headings')
        obs = env.reset()
        assert obs.shape == (1, 266)
        assert 0.10 <= float(env.agl[0]) <= 0.25

        for _ in range(5):
            a = env.teacher()
            assert np.all(env.ctrls[0].integral_pos_e[:2] == 0.0)
            obs, _, _, _ = env.step(a)

        # Verify v_des is purely memoryless from current ray proximities, AGL, and teacher_speed.
        s = env._state(0)
        yaw = float(s[9])
        angles = yaw + env._rel_angles
        u = np.stack([np.cos(angles), np.sin(angles)], axis=1)
        t_vec = np.stack([-u[:, 1], u[:, 0]], axis=1)
        prox = np.clip((1.0 - env.ray_dists[0] / RAY_MAX) * 3.0, 0.0, 3.0)
        d0 = env.teacher_speed * 0.28 * np.array([np.cos(yaw), np.sin(yaw)], dtype=np.float32)
        d_rep = env.teacher_speed * (prox[:, None] * (-0.075 * u - 0.025 * t_vec)).sum(axis=0)
        ramp = float(np.clip((env.agl[0] - 1.0) / 0.8, 0.0, 1.0))
        expected_v_des = 2.0 * np.clip(ramp * (d0 + d_rep), -0.25, 0.25)
        np.testing.assert_allclose(env.v_des[0], expected_v_des, rtol=1e-5, atol=1e-5)
    finally:
        env.close()


def test_stage1_zero_teacher_speed_and_ground_spawn():
    import pybullet as p
    env = DroneBatch(
        n_envs=1, act='rpm', city=True, sensor='depth', depth_renderer='raycast',
        spawn_height_range=(0.10, 0.20), spawn_yaw_random=True, teacher_speed=0.0, seed=3,
    )
    try:
        env.reset()
        assert 0.10 <= float(env.agl[0]) <= 0.20
        np.testing.assert_array_equal(env.v_des[0], 0.0)
        e = env.envs[0]
        pos = env._state(0)[0:3].copy()
        pos[2] += 1.5
        for yaw in (0.0, 1.2, -2.1):
            p.resetBasePositionAndOrientation(
                e.DRONE_IDS[0], pos.tolist(), p.getQuaternionFromEuler([0.0, 0.0, yaw]),
                physicsClientId=e.CLIENT,
            )
            e._updateAndStoreKinematicInformation()
            env._scan_city(0)
            np.testing.assert_array_equal(env.v_des[0], 0.0)
    finally:
        env.close()


def _cos_sim(a, b):
    a, b = np.ravel(a), np.ravel(b)
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-12))


def test_diff_only_zeroes_collective_thrust_grad():
    g = random_small_graph(n=40, p=0.25, seed=3)
    cfg = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS_CITY, n_actions=4, in_scale=0.5)
    params = dict(snn.init_params(g, cfg, seed=3))
    params['w_out'] = jnp.repeat(params['w_out'][:1], 4, axis=0)
    params['b_out'] = jnp.full((4,), 0.1, dtype=jnp.float32)

    dg = snn.to_device(g, cfg.n_actions, seed=3)
    B, n_sub = 2, 20
    x = jnp.ones((N_INPUTS_CITY, B), dtype=jnp.float32) * 0.5
    ystar = jnp.full((4, B), 0.7, dtype=jnp.float32)
    lw = jnp.ones((B,), dtype=jnp.float32)
    steps_arr = jnp.zeros((n_sub,), dtype=jnp.int32)

    st_off = snn.eprop_chunk(params, dg, cfg, snn.init_state(params, cfg, B), x, ystar, lw, steps_arr)
    assert float(st_off['loss']) > 0.0
    assert float(jnp.linalg.norm(st_off['G']['w_in'])) > 0.0
    assert float(jnp.linalg.norm(st_off['G']['theta'])) > 0.0

    cfg_diff = snn.with_mode(cfg, diff_only=True)
    st_on = snn.eprop_chunk(params, dg, cfg_diff, snn.init_state(params, cfg_diff, B), x, ystar, lw, steps_arr)
    assert float(st_on['loss']) == 0.0
    for k in ('w_in', 'theta', 'w_out', 'b_out'):
        np.testing.assert_array_equal(np.asarray(st_on['G'][k]), 0.0)

    # Verify diff_only e-prop gradients match BPTT exactly without recurrence.
    g_ff = random_small_graph(n=30, seed=4)
    g_ff.in_idx = np.arange(g_ff.n, dtype=np.int32)
    g_ff.out_idx = np.arange(g_ff.n, dtype=np.int32)
    cfg_ff = snn.SNNConfig(
        n=g_ff.n, n_inputs=N_INPUTS_CITY, n_actions=4, learning_signal='eprop',
        in_scale=0.6, w_scale=0.15, diff_only=True,
    )
    p_ff = dict(snn.init_params(g_ff, cfg_ff, seed=4))
    p_ff['theta'] = jnp.zeros_like(p_ff['theta'])
    dg_ff = snn.to_device(g_ff, cfg_ff.n_actions, seed=4)

    rng = np.random.default_rng(4)
    T, B_ff = 60, 3
    xs = np.abs(np.tanh(np.cumsum(rng.normal(0, 0.3, (T, cfg_ff.n_inputs, B_ff)), 0))) + 0.3
    ys = np.sin(np.linspace(0, 6, T))[:, None, None] * rng.normal(0, 1, (1, cfg_ff.n_actions, B_ff))
    lws = np.ones((T, B_ff), dtype=np.float32)
    xs_j, ys_j, lws_j = jnp.asarray(xs, jnp.float32), jnp.asarray(ys, jnp.float32), jnp.asarray(lws, jnp.float32)

    st_seq = snn.eprop_run_sequence(p_ff, dg_ff, cfg_ff, snn.init_state(p_ff, cfg_ff, B_ff), xs_j, ys_j, lws_j)
    assert float(st_seq['nspk']) > 0.0
    _, gb = jax.value_and_grad(snn.bptt_loss)(p_ff, dg_ff, cfg_ff, snn.init_state(p_ff, cfg_ff, B_ff), xs_j, ys_j, lws_j)
    for k in ('w_in', 'w_out', 'b_out'):
        ge = np.asarray(st_seq['G'][k])
        gt = np.asarray(gb[k])
        assert _cos_sim(ge, gt) > 0.9999, (k, _cos_sim(ge, gt))
        np.testing.assert_allclose(ge, gt, rtol=5e-3, atol=1e-3)


def test_gpu_diff_only_matches_jax():
    if _gpu_name() is None:
        pytest.skip('CUDA GPU not available')

    g = random_small_graph(n=40, p=0.25, seed=5)
    cfg = snn.SNNConfig(n=g.n, n_inputs=N_INPUTS_CITY, n_actions=4, in_scale=0.6, diff_only=True)
    params = snn.init_params(g, cfg, seed=5)
    dg = snn.to_device(g, cfg.n_actions, seed=5)

    B, n_sub = 3, 20
    rng = np.random.default_rng(5)
    x_np = rng.uniform(0.1, 1.0, size=(N_INPUTS_CITY, B)).astype(np.float32)
    ystar_T_np = rng.normal(0.0, 0.5, size=(4, B)).astype(np.float32)
    lw_np = np.array([1.0, 0.0, 1.0], dtype=np.float32)

    runner = GPUEpropRunner(g, cfg, B, seed=5)
    runner.sync_params(params)
    y_gpu = runner.run_chunk(x_np, ystar_T_np, lw_np, n_sub, learn=True, diff_only=True)
    G_gpu, stats_gpu = runner.take_grads()

    st = snn.init_state(params, cfg, B)
    st = snn.eprop_chunk(
        params, dg, cfg, st, jnp.asarray(x_np), jnp.asarray(ystar_T_np),
        jnp.asarray(lw_np), jnp.zeros((n_sub,), dtype=jnp.int32),
    )
    y_jax = np.asarray(st['y']).T
    G_jax, _, stats_jax = snn.take_grads(st)

    np.testing.assert_allclose(y_gpu, y_jax, rtol=1e-4, atol=1e-5)
    np.testing.assert_allclose(stats_gpu['loss'], float(stats_jax['loss']), rtol=1e-4, atol=1e-5)
    for k in ('w_in', 'w_out', 'b_out'):
        gg, gj = np.asarray(G_gpu[k]), np.asarray(G_jax[k])
        if np.linalg.norm(gj) > 0:
            assert _cos_sim(gg, gj) > 0.9999, (k, _cos_sim(gg, gj))
        np.testing.assert_allclose(gg, gj, rtol=5e-3, atol=1e-4)
