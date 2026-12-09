"""Tests for depth camera, event contrast, honest task noise/wind, and crash parity."""
import numpy as np
import pybullet as p

from flydrone.envs import (
    DEPTH_RES,
    HELD_OUT_SPAWNS,
    N_IMU_DEPTH,
    N_INPUTS_CITY,
    N_INPUTS_DEPTH,
    RAY_MAX,
    STREET_SPAWNS,
    DroneBatch,
    _check_city_done,
    encode_obs,
    num_inputs,
)


def test_depth_image_shape_range_and_determinism():
    assert N_INPUTS_CITY == N_INPUTS_DEPTH == 276
    assert num_inputs(city=True, sensor='depth', depth_res=16) == 276
    assert num_inputs(city=True, sensor='event', depth_res=16) == 532
    assert num_inputs(city=True, sensor='depth_event', depth_res=16) == 788

    for renderer in ('tiny', 'raycast'):
        e1 = DroneBatch(n_envs=1, act='rpm', city=True, sensor='depth',
                        depth_renderer=renderer, seed=7)
        e2 = DroneBatch(n_envs=1, act='rpm', city=True, sensor='depth',
                        depth_renderer=renderer, seed=7)
        try:
            o1 = e1.reset()
            o2 = e2.reset()
            assert o1.shape == (1, 10 + DEPTH_RES * DEPTH_RES)
            assert np.all(o1[:, 10:] >= 0.0) and np.all(o1[:, 10:] <= 1.0)
            np.testing.assert_allclose(o1, o2, atol=1e-6)
            x1 = encode_obs(o1, sensor='depth')
            assert x1.shape == (N_INPUTS_DEPTH, 1)
            assert np.all(x1 >= 0.0)
        finally:
            e1.close()
            e2.close()


def test_depth_pixels_change_facing_wall():
    env = DroneBatch(n_envs=1, act='rpm', city=True, sensor='depth',
                     depth_renderer='raycast', seed=0)
    try:
        env.reset()
        e = env.envs[0]
        cid = e.CLIENT
        pos = env._state(0)[0:3].copy()
        pos[2] += 2.0
        # Place drone at flight height and find direction to closest obstacle vs opposite
        p.resetBasePositionAndOrientation(e.DRONE_IDS[0], pos.tolist(), [0, 0, 0, 1], physicsClientId=cid)
        e._updateAndStoreKinematicInformation()
        env._scan_city(0)
        min_idx = int(np.argmin(env.ray_dists[0]))
        wall_yaw = float(env._rel_angles[min_idx])
        open_yaw = float(wall_yaw + np.pi)

        p.resetBasePositionAndOrientation(
            e.DRONE_IDS[0], pos.tolist(), p.getQuaternionFromEuler([0.0, 0.0, wall_yaw]),
            physicsClientId=cid)
        e._updateAndStoreKinematicInformation()
        env._scan_city(0)
        obs_wall = env._obs(0).copy()

        p.resetBasePositionAndOrientation(
            e.DRONE_IDS[0], pos.tolist(), p.getQuaternionFromEuler([0.0, 0.0, open_yaw]),
            physicsClientId=cid)
        e._updateAndStoreKinematicInformation()
        env._scan_city(0)
        obs_open = env._obs(0).copy()

        pix_wall = obs_wall[10:]
        pix_open = obs_open[10:]
        assert float(np.mean(np.abs(pix_wall - pix_open))) > 0.05
        assert float(np.mean(pix_wall)) > float(np.mean(pix_open))
    finally:
        env.close()


def test_depth_no_privileged_leak():
    env = DroneBatch(n_envs=1, act='rpm', city=True, sensor='depth',
                     depth_renderer='raycast', seed=1)
    try:
        env.reset()
        obs_before = env._obs(0).copy()
        # Raw AGL at index 9 (not agl - 2.0)
        np.testing.assert_allclose(obs_before[9], env.agl[0], atol=1e-6)
        # Corrupt privileged lidar rays & teacher velocity target; obs must be untouched
        env.ray_dists[0] = 0.01
        env.v_des[0] = np.array([99.0, -99.0], dtype=np.float32)
        obs_after = env._obs(0).copy()
        np.testing.assert_array_equal(obs_before, obs_after)
    finally:
        env.close()


def test_tiny_vs_raycast_agreement():
    e_tiny = DroneBatch(n_envs=1, act='rpm', city=True, sensor='depth',
                        depth_renderer='tiny', depth_render_res=64, seed=0)
    e_ray = DroneBatch(n_envs=1, act='rpm', city=True, sensor='depth',
                       depth_renderer='raycast', seed=0)
    try:
        e_tiny.reset()
        e_ray.reset()
        for env in (e_tiny, e_ray):
            e = env.envs[0]
            pos = env._state(0)[0:3].copy()
            pos[2] += 2.0
            p.resetBasePositionAndOrientation(e.DRONE_IDS[0], pos.tolist(), [0, 0, 0, 1], physicsClientId=e.CLIENT)
            e._updateAndStoreKinematicInformation()
            env._scan_city(0)
        corr = float(np.corrcoef(e_tiny.depth_m[0].ravel(), e_ray.depth_m[0].ravel())[0, 1])
        assert corr > 0.95, f'Expected Tiny64->16 vs Raycast16 corr > 0.95, got {corr}'
    finally:
        e_tiny.close()
        e_ray.close()


def test_camera_every_frame_hold():
    env = DroneBatch(n_envs=1, act='rpm', city=True, sensor='depth',
                     depth_renderer='raycast', camera_every=2, seed=2)
    try:
        o0 = env.reset()
        f0 = o0[0, 10:].copy()
        a = np.array([[0.3, -0.3, 0.2, -0.2]], dtype=np.float32)
        o1, _, _, _ = env.step(a)  # t == 1 -> held frame
        np.testing.assert_array_equal(o1[0, 10:], f0)
        o2, _, _, _ = env.step(a)  # t == 2 -> newly rendered frame
        assert not np.array_equal(o2[0, 10:], f0)
    finally:
        env.close()


def test_event_contrast_channels():
    for sensor, n_planes in (('event', 2), ('depth_event', 3)):
        env = DroneBatch(n_envs=1, act='rpm', city=True, sensor=sensor,
                         depth_renderer='raycast', seed=3)
        try:
            o0 = env.reset()
            assert o0.shape == (1, 10 + n_planes * 256)
            np.testing.assert_array_equal(env.event_on[0], 0.0)
            np.testing.assert_array_equal(env.event_off[0], 0.0)
            for _ in range(4):
                o1, _, _, _ = env.step(np.array([[0.35, -0.25, 0.2, -0.3]], dtype=np.float32))
            x1 = encode_obs(o1, sensor=sensor)
            assert x1.shape == (N_IMU_DEPTH + n_planes * 256, 1)
            assert np.all(x1 >= 0.0)
            assert float(np.sum(env.event_on[0]) + np.sum(env.event_off[0])) > 0.0
        finally:
            env.close()


def test_honest_task_noise_and_wind():
    for hx, hy, _ in HELD_OUT_SPAWNS:
        min_d = min(float(np.hypot(hx - tx, hy - ty)) for tx, ty, _ in STREET_SPAWNS)
        assert min_d >= 18.0

    e1 = DroneBatch(
        n_envs=2, act='rpm', city=True, sensor='depth', depth_renderer='raycast',
        spawns='held_out', spawn_height_range=(0.5, 2.0), spawn_yaw_random=True,
        depth_noise_std=0.2, depth_dropout=0.1, init_pos_noise=0.3, init_rpy_noise=0.15,
        wind_std=0.5, seed=11,
    )
    e2 = DroneBatch(
        n_envs=2, act='rpm', city=True, sensor='depth', depth_renderer='raycast',
        spawns='held_out', spawn_height_range=(0.5, 2.0), spawn_yaw_random=True,
        depth_noise_std=0.2, depth_dropout=0.1, init_pos_noise=0.3, init_rpy_noise=0.15,
        wind_std=0.5, seed=11,
    )
    try:
        o1 = e1.reset()
        o2 = e2.reset()
        np.testing.assert_allclose(o1, o2, atol=1e-6)
        assert np.any(np.abs(o1[:, 0:3]) > 1e-3)
        a = e1.teacher()
        s1, _, _, _ = e1.step(a)
        s2, _, _, _ = e2.step(a)
        np.testing.assert_allclose(s1, s2, atol=1e-6)
        assert float(np.linalg.norm(e1.wind_acc)) > 0.0
    finally:
        e1.close()
        e2.close()


def test_gui_crash_termination_parity():
    assert _check_city_done(30, 750, np.zeros(3), 2.0, 0.1) == (True, True, 'wall_hit')
    assert _check_city_done(5, 750, np.zeros(3), 0.01, 5.0) == (True, True, 'ground')
    assert _check_city_done(5, 750, np.zeros(3), 6.5, 5.0) == (True, True, 'too_high')
    assert _check_city_done(5, 750, np.array([0.7, 0.0, 0.0]), 2.0, 5.0) == (True, True, 'tilt')
    assert _check_city_done(750, 750, np.zeros(3), 2.0, 5.0) == (True, False, 'timeout')

    env = DroneBatch(n_envs=1, act='rpm', city=True, sensor='depth',
                     depth_renderer='raycast', auto_reset=False, seed=0)
    try:
        env.reset()
        env.gui = True
        e = env.envs[0]
        pos = env._state(0)[0:3].copy()
        pos[2] += 2.0
        # Tilt beyond 0.65 rad must terminate immediately even when env.gui is True
        p.resetBasePositionAndOrientation(
            e.DRONE_IDS[0], pos.tolist(), p.getQuaternionFromEuler([0.9, 0.0, 0.0]),
            physicsClientId=e.CLIENT)
        e._updateAndStoreKinematicInformation()
        _, _, done, _ = env.step(np.zeros((1, 4), dtype=np.float32))
        assert bool(done[0]) is True
        assert bool(env.last_crash[0]) is True
        assert env.last_done_reason[0] == 'tilt'
    finally:
        env.close()
