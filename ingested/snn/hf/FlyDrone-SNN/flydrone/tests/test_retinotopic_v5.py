"""Tests for v5 retinotopic R1-6 alignment, spatial mapping, mirror symmetry, and checkpoints."""
import argparse
import json
import pickle
import warnings
from pathlib import Path

import jax
import numpy as np
import pandas as pd
import pytest

from flydrone import snn
from flydrone.envs import DEPTH_RES, N_IMU_DEPTH, num_inputs
from flydrone.graph import (
    HostGraph,
    RetinotopicMap,
    build_retinotopic_map,
    extract_subgraph,
    load_connectome,
    make_variant,
    random_small_graph,
)
from flydrone.train import build_model, load_and_validate_init_ckpt


def _has_connectome_files() -> bool:
    return (
        Path('fly-brain/data/2025_Completeness_783.csv').exists()
        and Path('fly-brain/data/2025_Connectivity_783.parquet').exists()
        and Path('data_ext/flywire_neuron_annotations.tsv').exists()
    )


def test_part_a_r16_alignment_synthetic_and_subgraph():
    g = random_small_graph(n=120, p=0.2, n_in=60, n_out=10, seed=42)
    g.flywire_ids = np.arange(10000, 10120, dtype=np.int64)
    g.vis_sensory_idx = np.arange(0, 40, dtype=np.int32)
    g.vis_sensory_side = np.array([-1] * 20 + [1] * 20, dtype=np.int8)
    g.mechano_idx = np.arange(40, 60, dtype=np.int32)
    g.wind_grav_idx = np.arange(40, 48, dtype=np.int32)
    # Subset of vis_sensory as eligible R1-6
    r16_idx = np.arange(0, 36, dtype=np.int32)
    r16_side = np.array([-1] * 18 + [1] * 18, dtype=np.int8)
    rng = np.random.default_rng(7)
    r16_xyz_nm = rng.normal(0.0, 1000.0, size=(len(r16_idx), 3))
    g.r16_idx = r16_idx
    g.r16_side = r16_side
    g.r16_xyz_nm = r16_xyz_nm

    id_to_meta = {
        int(g.flywire_ids[idx]): (int(side), coord.copy())
        for idx, side, coord in zip(g.r16_idx, g.r16_side, g.r16_xyz_nm)
    }

    for variant in ('shuffled', 'random'):
        gv = make_variant(g, variant, seed=3)
        np.testing.assert_array_equal(gv.r16_idx, g.r16_idx)
        np.testing.assert_array_equal(gv.r16_side, g.r16_side)
        np.testing.assert_array_equal(gv.r16_xyz_nm, g.r16_xyz_nm)
        for idx, side, coord in zip(gv.r16_idx, gv.r16_side, gv.r16_xyz_nm):
            exp_side, exp_coord = id_to_meta[int(gv.flywire_ids[idx])]
            assert int(side) == exp_side
            np.testing.assert_allclose(coord, exp_coord)

    sub = extract_subgraph(g, n_out=6, n_hidden=30, n_in=40, seed=5)
    assert sub.r16_idx is not None and len(sub.r16_idx) > 0
    assert len(sub.r16_idx) == len(sub.r16_side) == len(sub.r16_xyz_nm)
    for idx, side, coord in zip(sub.r16_idx, sub.r16_side, sub.r16_xyz_nm):
        fw_id = int(sub.flywire_ids[idx])
        assert fw_id in id_to_meta
        exp_side, exp_coord = id_to_meta[fw_id]
        assert int(side) == exp_side
        np.testing.assert_allclose(coord, exp_coord)


@pytest.mark.skipif(not _has_connectome_files(), reason='FlyWire connectome data not present')
def test_part_a_r16_alignment_real_connectome_and_subgraph():
    g = load_connectome(
        'fly-brain/data/2025_Completeness_783.csv',
        'fly-brain/data/2025_Connectivity_783.parquet',
        'data_ext/flywire_neuron_annotations.tsv',
    )
    assert g.r16_idx is not None
    assert len(g.r16_idx) == len(g.r16_side) == len(g.r16_xyz_nm)
    assert len(g.r16_idx) > 0
    assert np.all(np.isfinite(g.r16_xyz_nm))
    assert set(np.unique(g.r16_side).tolist()) == {-1, 1}

    ann = pd.read_csv(
        'data_ext/flywire_neuron_annotations.tsv',
        sep='\t',
        low_memory=False,
        usecols=[
            'root_id', 'super_class', 'cell_class', 'cell_sub_class',
            'cell_type', 'side', 'pos_x', 'pos_y', 'pos_z',
        ],
    ).drop_duplicates('root_id').set_index('root_id')

    fw_ids = g.flywire_ids[g.r16_idx]
    sub_ann = ann.reindex(fw_ids)
    assert (sub_ann['super_class'] == 'sensory').all()
    assert (sub_ann['cell_class'] == 'visual').all()
    assert (sub_ann['cell_type'] == 'R1-6').all()
    assert (~sub_ann['cell_sub_class'].isin(['ocellar', 'DRA'])).all()
    expected_side = np.where(sub_ann['side'] == 'left', -1, 1).astype(np.int8)
    np.testing.assert_array_equal(g.r16_side, expected_side)
    expected_nm = sub_ann[['pos_x', 'pos_y', 'pos_z']].to_numpy(np.float64) * np.array([4.0, 4.0, 40.0])
    np.testing.assert_allclose(g.r16_xyz_nm, expected_nm, rtol=1e-12, atol=1e-9)

    sub = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=0)
    assert sub.r16_idx is not None
    assert len(sub.r16_idx) == len(sub.r16_side) == len(sub.r16_xyz_nm)

    # Also verify extract_subgraph remapping with real FlyWire R1-6 neurons retained
    # (R1-6 synapse onto optic LA>ME neurons rather than central premotor neurons).
    g_optic_out = HostGraph(
        n=g.n, pre=g.pre, post=g.post, sign=g.sign, count=g.count,
        in_idx=g.in_idx, out_idx=g.optic_idx[:50], flywire_ids=g.flywire_ids,
        vis_sensory_idx=g.vis_sensory_idx, vis_sensory_side=g.vis_sensory_side,
        mechano_idx=g.mechano_idx, wind_grav_idx=g.wind_grav_idx,
        optic_idx=g.optic_idx, optic_side=g.optic_side,
        vproj_idx=g.vproj_idx, vproj_side=g.vproj_side,
        r16_idx=g.r16_idx, r16_side=g.r16_side, r16_xyz_nm=g.r16_xyz_nm,
    )
    sub_r16 = extract_subgraph(g_optic_out, n_out=20, n_hidden=200, n_in=300, seed=0)
    assert sub_r16.r16_idx is not None and len(sub_r16.r16_idx) > 0
    sub_fw = sub_r16.flywire_ids[sub_r16.r16_idx]
    sub_ann_s = ann.reindex(sub_fw)
    assert (sub_ann_s['cell_type'] == 'R1-6').all()
    expected_sub_side = np.where(sub_ann_s['side'] == 'left', -1, 1).astype(np.int8)
    np.testing.assert_array_equal(sub_r16.r16_side, expected_sub_side)
    expected_sub_nm = sub_ann_s[['pos_x', 'pos_y', 'pos_z']].to_numpy(np.float64) * np.array([4.0, 4.0, 40.0])
    np.testing.assert_allclose(sub_r16.r16_xyz_nm, expected_sub_nm, rtol=1e-12, atol=1e-9)


def _make_synthetic_r16_graph(
    n_per_eye: int = 200,
    seed: int = 0,
    x_tilt: float = 0.8,
    z_tilt: float = 0.2,
    y_scale: float = 2000.0,
    uv_scale: float = 1000.0,
    mirror_x: bool = True,
):
    """Build a synthetic bilateral R1-6 graph with independent (row_u, eye_v) labels."""
    rng = np.random.default_rng(seed)
    n_vis = 2 * n_per_eye
    n_mech = 40
    n_out = 8
    n = n_vis + n_mech + n_out
    g = random_small_graph(n=n, p=0.05, n_in=n_vis + n_mech, n_out=n_out, seed=seed)
    g.flywire_ids = np.arange(500000, 500000 + n, dtype=np.int64)
    g.vis_sensory_idx = np.arange(0, n_vis, dtype=np.int32)
    g.vis_sensory_side = np.array([-1] * n_per_eye + [1] * n_per_eye, dtype=np.int8)
    g.mechano_idx = np.arange(n_vis, n_vis + n_mech, dtype=np.int32)
    g.wind_grav_idx = np.arange(n_vis, n_vis + 12, dtype=np.int32)

    # Independent intrinsic retinal sheet coords: u in [0, 1] (row), v in [0, 1] (0=outer, 1=inner)
    side_u = np.linspace(0.0, 1.0, int(np.ceil(np.sqrt(n_per_eye))))
    uu, vv = np.meshgrid(side_u, side_u, indexing='ij')
    grid_uv = np.stack([uu.ravel(), vv.ravel()], axis=1)[:n_per_eye]
    if len(grid_uv) < n_per_eye:
        extra = rng.uniform(0.0, 1.0, size=(n_per_eye - len(grid_uv), 2))
        grid_uv = np.vstack([grid_uv, extra])

    u = grid_uv[:, 0]
    v = grid_uv[:, 1]
    # Left eye: increasing u -> +y; increasing v (outer->inner) -> +x_tilt * x + z_tilt * z
    axis2 = np.array([x_tilt, 0.0, z_tilt], dtype=np.float64)
    axis2 /= np.linalg.norm(axis2)
    xyz_left = (
        (u - 0.5)[:, None] * np.array([0.0, y_scale, 0.0])
        + (v - 0.5)[:, None] * (uv_scale * axis2)
    )
    xyz_left += np.array([-200000.0, 100000.0, 50000.0])

    if mirror_x:
        xyz_right = xyz_left * np.array([-1.0, 1.0, 1.0])
    else:
        xyz_right = xyz_left.copy()
        xyz_right[:, 0] += 400000.0

    g.r16_idx = np.arange(0, n_vis, dtype=np.int32)
    g.r16_side = g.vis_sensory_side.copy()
    g.r16_xyz_nm = np.vstack([xyz_left, xyz_right])
    labels_uv = np.vstack([grid_uv, grid_uv])
    return g, labels_uv


def test_part_b_three_sensors_eyes_polarity_order_and_sums():
    g, _ = _make_synthetic_r16_graph(n_per_eye=160, seed=1)
    left_set = set(g.r16_idx[g.r16_side == -1].tolist())
    right_set = set(g.r16_idx[g.r16_side == 1].tolist())
    fanout = 10
    in_scale = 0.5
    W = 8
    n_pix = W * W

    for sensor, n_planes in (('depth', 1), ('event', 2), ('depth_event', 3)):
        n_ch = num_inputs(city=True, sensor=sensor, depth_res=W)
        m = build_retinotopic_map(
            g, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=W,
            pool='sensory', fanout=fanout, imu_fanout=10, in_scale=in_scale,
            seed=42, sensor=sensor, retino_mode='spatial',
        )
        # Lexicographic sort order: (chan, post) and no duplicate targets within a channel.
        expected_order = np.lexsort((m.post, m.chan))
        np.testing.assert_array_equal(m.chan, m.chan[expected_order])
        np.testing.assert_array_equal(m.post, m.post[expected_order])
        np.testing.assert_array_equal(m.weight, m.weight[expected_order])

        for c in range(N_IMU_DEPTH, n_ch):
            mask = m.chan == c
            posts = m.post[mask]
            ws = m.weight[mask]
            assert len(posts) == len(set(posts.tolist())), f'Duplicate target in channel {c}'
            assert len(posts) == fanout
            np.testing.assert_allclose(float(ws.sum()), len(posts) * in_scale, rtol=1e-5, atol=1e-5)
            pix = (c - N_IMU_DEPTH) % n_pix
            col = pix % W
            if col < W // 2:
                assert set(posts.tolist()).issubset(left_set)
            else:
                assert set(posts.tolist()).issubset(right_set)

        if sensor == 'event':
            for pix in range(n_pix):
                c_on = N_IMU_DEPTH + pix
                c_off = N_IMU_DEPTH + n_pix + pix
                s_on = set(m.post[m.chan == c_on].tolist())
                s_off = set(m.post[m.chan == c_off].tolist())
                assert s_on.isdisjoint(s_off)
        elif sensor == 'depth_event':
            for pix in range(n_pix):
                c_d = N_IMU_DEPTH + pix
                c_on = N_IMU_DEPTH + n_pix + pix
                c_off = N_IMU_DEPTH + 2 * n_pix + pix
                s_d = set(m.post[m.chan == c_d].tolist())
                s_on = set(m.post[m.chan == c_on].tolist())
                s_off = set(m.post[m.chan == c_off].tolist())
                assert s_on.isdisjoint(s_off)
                assert len(s_d & s_on) > 0 and len(s_d & s_off) > 0


def test_part_b_small_pools_odd_width_and_error_conditions():
    # Small pool: 3 neurons per eye with fanout=40 -> depth=3, on=2, off=1
    g_small, _ = _make_synthetic_r16_graph(n_per_eye=3, seed=2)
    # Replace coordinates with non-collinear 3 points per eye with non-zero P99-P1 span
    g_small.r16_xyz_nm = np.array([
        [-100.0, 0.0, 0.0], [20.0, 100.0, 10.0], [-40.0, 200.0, 20.0],
        [100.0, 0.0, 0.0], [-20.0, 100.0, 10.0], [40.0, 200.0, 20.0],
    ])
    W = 5  # Odd width test: left cols (0,1), right cols (2,3,4)
    n_ch = num_inputs(city=True, sensor='depth_event', depth_res=W)
    ms = build_retinotopic_map(
        g_small, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=W,
        fanout=40, imu_fanout=10, in_scale=0.5, seed=7, sensor='depth_event', retino_mode='spatial',
    )
    n_pix = W * W
    for pix in range(n_pix):
        for p_idx, exp_k in ((0, 3), (1, 2), (2, 1)):
            c = N_IMU_DEPTH + p_idx * n_pix + pix
            s_posts = ms.post[ms.chan == c]
            assert len(s_posts) == exp_k
            np.testing.assert_allclose(float(ms.weight[ms.chan == c].sum()), exp_k * 0.5, rtol=1e-5)

    # Removed camera modes and pools must raise ValueError
    for bad_mode in ('random', 'random_r16'):
        with pytest.raises(ValueError, match='Unsupported retino_mode'):
            build_retinotopic_map(
                g_small, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=W,
                fanout=40, sensor='depth_event', retino_mode=bad_mode,
            )
    for bad_pool in ('optic', 'visual_projection'):
        with pytest.raises(ValueError, match='Unsupported retinotopic pool'):
            build_retinotopic_map(
                g_small, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=W,
                fanout=40, pool=bad_pool, sensor='depth_event',
            )

    # Empty event channel / under-populated eye (1 neuron per eye -> cannot fit 2D PCA or OFF channel) raises ValueError
    g_tiny, _ = _make_synthetic_r16_graph(n_per_eye=2, seed=3)
    g_one = HostGraph(
        n=g_tiny.n, pre=g_tiny.pre, post=g_tiny.post, sign=g_tiny.sign, count=g_tiny.count,
        in_idx=g_tiny.in_idx, out_idx=g_tiny.out_idx, flywire_ids=g_tiny.flywire_ids,
        vis_sensory_idx=g_tiny.vis_sensory_idx, vis_sensory_side=g_tiny.vis_sensory_side,
        mechano_idx=g_tiny.mechano_idx, wind_grav_idx=g_tiny.wind_grav_idx,
        r16_idx=np.array([0, 2], dtype=np.int32),
        r16_side=np.array([-1, 1], dtype=np.int8),
        r16_xyz_nm=np.array([[-10.0, 0.0, 0.0], [10.0, 0.0, 0.0]]),
    )
    with pytest.raises(ValueError):
        build_retinotopic_map(
            g_one, n_channels=num_inputs(True, 'event', 4), n_imu_channels=N_IMU_DEPTH,
            depth_res=4, fanout=4, sensor='event', retino_mode='spatial',
        )

    # Missing eye raises ValueError
    g_no_right, _ = _make_synthetic_r16_graph(n_per_eye=10, seed=4)
    keep_l = g_no_right.r16_side == -1
    g_no_right.r16_idx = g_no_right.r16_idx[keep_l]
    g_no_right.r16_side = g_no_right.r16_side[keep_l]
    g_no_right.r16_xyz_nm = g_no_right.r16_xyz_nm[keep_l]
    with pytest.raises(ValueError, match='Missing eye'):
        build_retinotopic_map(
            g_no_right, n_channels=num_inputs(True, 'depth', 4), n_imu_channels=N_IMU_DEPTH,
            depth_res=4, fanout=4, sensor='depth', retino_mode='spatial',
        )

    # Zero percentile span raises ValueError (201 points, 200 at x=0 and 1 at x=-10 at exact y=mean=0)
    g_deg, _ = _make_synthetic_r16_graph(n_per_eye=201, seed=5)
    coords = np.zeros((402, 3), dtype=np.float64)
    y_vals = np.linspace(-100.0, 100.0, 201)
    coords[:201, 1] = y_vals
    coords[201:, 1] = y_vals
    coords[100, 0] = -10.0  # y_vals[100] == 0.0 == mean(y_vals)
    coords[301, 0] = 10.0
    g_deg.r16_xyz_nm = coords
    with pytest.raises(ValueError, match='Zero percentile span'):
        build_retinotopic_map(
            g_deg, n_channels=num_inputs(True, 'depth', 4), n_imu_channels=N_IMU_DEPTH,
            depth_res=4, fanout=4, sensor='depth', retino_mode='spatial',
        )


def test_part_b_outliers_beyond_percentiles_tie_breaking_and_z_fallback():
    # 1. Two outlier neurons beyond P99 must remain at distinct distances (unclipped q).
    g, _ = _make_synthetic_r16_graph(n_per_eye=200, seed=10, x_tilt=1.0, z_tilt=0.0, y_scale=2000.0, uv_scale=1000.0)
    # Place the last two left-eye neurons well beyond P99 along +x at the same y=mean.
    left_mask = g.r16_side == -1
    left_idx = np.where(left_mask)[0]
    y_mid = float(g.r16_xyz_nm[left_idx[:-2], 1].mean())
    x_max = float(g.r16_xyz_nm[left_idx[:-2], 0].max())
    z_mid = float(g.r16_xyz_nm[left_idx[:-2], 2].mean())
    g.r16_xyz_nm[left_idx[-2]] = [x_max + 200.0, y_mid, z_mid]
    g.r16_xyz_nm[left_idx[-1]] = [x_max + 800.0, y_mid, z_mid]

    n_ch = num_inputs(True, 'depth', 4)
    m = build_retinotopic_map(
        g, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=4,
        fanout=200, in_scale=0.5, seed=0, sensor='depth', retino_mode='spatial',
    )
    # Both outliers are > 1 in q_2, so for the inner left pixel (row=1, col=1) both are selected
    # and the closer outlier (-2) must receive strictly larger Gaussian weight than the farther outlier (-1),
    # proving they were not clipped to identical q=1.0!
    inner_pix_ch = N_IMU_DEPTH + 1 * 4 + 1
    mask = m.chan == inner_pix_ch
    posts = m.post[mask]
    ws = m.weight[mask]
    w_map = {int(p): float(w) for p, w in zip(posts, ws)}
    idx_near = int(g.r16_idx[left_idx[-2]])
    idx_far = int(g.r16_idx[left_idx[-1]])
    assert idx_near in w_map and idx_far in w_map
    assert w_map[idx_near] > w_map[idx_far]

    # 2. Boundary distance ties broken by FlyWire ID ascending + zero distance equal weights
    g_tie, _ = _make_synthetic_r16_graph(n_per_eye=20, seed=11)
    # Give left eye two exact coincident points at the pixel center and reverse their FlyWire IDs
    g_tie.r16_xyz_nm = np.zeros((40, 3), dtype=np.float64)
    # Left eye: grid so P99-P1 > 0, with two exact coincident neurons at index 0 and 1
    for i in range(20):
        g_tie.r16_xyz_nm[i] = [float(i // 2), float((i % 5) * 100.0), 0.0]
        g_tie.r16_xyz_nm[20 + i] = [-float(i // 2), float((i % 5) * 100.0), 0.0]
    g_tie.flywire_ids[0] = 999999
    g_tie.flywire_ids[1] = 111111
    m_tie = build_retinotopic_map(
        g_tie, n_channels=num_inputs(True, 'depth', 2), n_imu_channels=N_IMU_DEPTH,
        depth_res=2, fanout=1, in_scale=0.5, seed=0, sensor='depth', retino_mode='spatial',
    )
    # When all distances are 0 (single target or coincident targets at pixel center), equal weight 0.5
    for c in range(N_IMU_DEPTH, m_tie.n_channels):
        np.testing.assert_allclose(float(m_tie.weight[m_tie.chan == c].sum()), 0.5, rtol=1e-5)

    # 3. Weak |PC2_x| (<0.20) falls back to shared z reference with warning
    g_z, _ = _make_synthetic_r16_graph(n_per_eye=100, seed=12, x_tilt=0.05, z_tilt=0.99, y_scale=2000.0, uv_scale=1000.0)
    with warnings.catch_warnings(record=True) as wrec:
        warnings.simplefilter('always')
        m_z = build_retinotopic_map(
            g_z, n_channels=num_inputs(True, 'depth', 4), n_imu_channels=N_IMU_DEPTH,
            depth_res=4, fanout=5, in_scale=0.5, seed=0, sensor='depth', retino_mode='spatial',
        )
    assert m_z.diagnostics['ref_axis'] == 'z'
    assert any('Weak |PC2_x|' in str(w.message) for w in wrec)

    # 4. Ambiguous orientation (both x and z below 0.20 in min across eyes) raises ValueError
    # e.g., left eye tilted along x, right eye tilted along z -> min_x < 0.20 and min_z < 0.20!
    g_amb, _ = _make_synthetic_r16_graph(n_per_eye=100, seed=13, x_tilt=1.0, z_tilt=0.0, y_scale=2000.0, uv_scale=1000.0)
    # Rotate right eye PC2 from x to z
    r_mask = g_amb.r16_side == 1
    r_xyz = g_amb.r16_xyz_nm[r_mask].copy()
    r_mean = r_xyz.mean(axis=0)
    r_c = r_xyz - r_mean
    r_c[:, [0, 2]] = r_c[:, [2, 0]]
    g_amb.r16_xyz_nm[r_mask] = r_c + r_mean
    with pytest.raises(ValueError, match='Ambiguous PC2 orientation'):
        build_retinotopic_map(
            g_amb, n_channels=num_inputs(True, 'depth', 4), n_imu_channels=N_IMU_DEPTH,
            depth_res=4, fanout=5, in_scale=0.5, seed=0, sensor='depth', retino_mode='spatial',
        )


@pytest.mark.parametrize('x_tilt,z_tilt,expected_ref', [
    (0.85, 0.30, 'x'),
    (0.08, 0.99, 'z'),
])
def test_part_b_synthetic_mirror_regression(x_tilt, z_tilt, expected_ref):
    # W=16 -> H=8; inner columns are 7 (left) and 8 (right); outer columns are 0 (left) and 15 (right).
    g, labels_uv = _make_synthetic_r16_graph(
        n_per_eye=400, seed=20, x_tilt=x_tilt, z_tilt=z_tilt,
        y_scale=4000.0, uv_scale=2000.0, mirror_x=True,
    )
    W = 16
    n_ch = num_inputs(True, 'depth', W)
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        m = build_retinotopic_map(
            g, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=W,
            fanout=8, in_scale=0.5, seed=0, sensor='depth', retino_mode='spatial',
        )
    assert m.diagnostics['ref_axis'] == expected_ref
    assert np.isclose(m.diagnostics['pc2_mirror_dot'], 1.0, atol=1e-6)

    # Map graph_idx -> r16 coordinate & independent end label v_true
    idx_to_xyz = {int(idx): xyz for idx, xyz in zip(g.r16_idx, g.r16_xyz_nm)}
    idx_to_uv = {int(idx): uv for idx, uv in zip(g.r16_idx, labels_uv)}

    for row in range(W):
        # Inner columns 7 (left) and 8 (right) must both pick the inner end (v_true > 0.85)
        for col in (7, 8):
            ch = N_IMU_DEPTH + row * W + col
            posts = m.post[m.chan == ch]
            v_mean = float(np.mean([idx_to_uv[int(p)][1] for p in posts]))
            assert v_mean > 0.85, f'row={row} col={col} expected inner end, got v_mean={v_mean:.3f}'

        # Outer columns 0 (left) and 15 (right) must both pick the outer end (v_true < 0.15)
        for col in (0, 15):
            ch = N_IMU_DEPTH + row * W + col
            posts = m.post[m.chan == ch]
            v_mean = float(np.mean([idx_to_uv[int(p)][1] for p in posts]))
            assert v_mean < 0.15, f'row={row} col={col} expected outer end, got v_mean={v_mean:.3f}'

        # Reflected right target center must match left target center for every homologous pair (col, W-1-col)
        for col in range(W // 2):
            ch_l = N_IMU_DEPTH + row * W + col
            ch_r = N_IMU_DEPTH + row * W + (W - 1 - col)
            p_l = m.post[m.chan == ch_l]
            w_l = m.weight[m.chan == ch_l]
            p_r = m.post[m.chan == ch_r]
            w_r = m.weight[m.chan == ch_r]
            xyz_l = np.array([idx_to_xyz[int(p)] for p in p_l])
            xyz_r = np.array([idx_to_xyz[int(p)] for p in p_r])
            com_l = np.average(xyz_l, axis=0, weights=w_l)
            com_r_reflected = np.average(xyz_r, axis=0, weights=w_r) * np.array([-1.0, 1.0, 1.0])
            np.testing.assert_allclose(com_r_reflected, com_l, atol=1e-5, rtol=1e-6)


def test_part_b_spatial_default_noncamera_and_truthful_checkpoint_replay(tmp_path):
    g, _ = _make_synthetic_r16_graph(n_per_eye=60, seed=30)
    n_ch = num_inputs(True, 'depth', 8)
    m_default = build_retinotopic_map(
        g, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=8,
        pool='sensory', fanout=8, imu_fanout=10, in_scale=0.5, seed=99,
    )
    m_explicit = build_retinotopic_map(
        g, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=8,
        pool='sensory', fanout=8, imu_fanout=10, in_scale=0.5, seed=99,
        sensor='depth', retino_mode='spatial',
    )
    assert m_default.retino_mode == 'spatial'
    np.testing.assert_array_equal(m_default.chan, m_explicit.chan)
    np.testing.assert_array_equal(m_default.post, m_explicit.post)
    np.testing.assert_array_equal(m_default.weight, m_explicit.weight)

    # Non-camera hover mode (n_channels <= n_imu_channels) works without R1-6 annotations and preserves IMU/bias
    g_no_ann = random_small_graph(n=50, p=0.2, n_in=20, n_out=6, seed=7)
    n_hover = num_inputs(city=False)
    m_hover = build_retinotopic_map(
        g_no_ann, n_channels=n_hover, n_imu_channels=n_hover, depth_res=8,
        pool='sensory', fanout=4, imu_fanout=5, in_scale=0.5, seed=11,
    )
    assert m_hover.retino_mode == 'spatial'
    assert int(m_hover.chan.max()) < n_hover
    assert set(m_hover.post.tolist()).issubset(set(g_no_ann.in_idx.tolist()))

    # Camera mapping on annotation-free graph fails explicitly (no silent random fallback)
    with pytest.raises(ValueError, match='R1-6'):
        build_retinotopic_map(
            g_no_ann, n_channels=n_ch, n_imu_channels=N_IMU_DEPTH, depth_res=8,
            pool='sensory', fanout=4, imu_fanout=5, in_scale=0.5, seed=11,
        )

    # Legacy TSV lacking optional cell_type/pos columns still loads for noncamera/dense/hover,
    # and rejects spatial camera mapping explicitly
    comp_df = pd.DataFrame({'Completeness': [1.0, 1.0, 1.0, 1.0]}, index=[101, 102, 103, 104])
    comp_p = tmp_path / 'comp.csv'
    comp_df.to_csv(comp_p)
    conn_df = pd.DataFrame({
        'Presynaptic_Index': [0, 1, 2],
        'Postsynaptic_Index': [3, 3, 3],
        'Connectivity': [5, 5, 5],
        'Excitatory': [1, 1, 1],
    })
    conn_p = tmp_path / 'conn.parquet'
    conn_df.to_parquet(conn_p)
    ann_df = pd.DataFrame({
        'root_id': [101, 102, 103, 104],
        'super_class': ['sensory', 'sensory', 'sensory', 'descending'],
        'cell_class': ['visual', 'visual', 'mechanosensory', ''],
        'cell_sub_class': ['', '', 'wind_gravity', ''],
        'side': ['left', 'right', 'left', 'left'],
    })
    ann_p = tmp_path / 'legacy_ann.tsv'
    ann_df.to_csv(ann_p, sep='\t', index=False)
    g_legacy = load_connectome(comp_p, conn_p, ann_p)
    assert g_legacy.r16_idx is None
    m_leg_hover = build_retinotopic_map(
        g_legacy, n_channels=n_hover, n_imu_channels=n_hover,
        depth_res=4, fanout=1, imu_fanout=1, in_scale=0.5, seed=0,
    )
    assert len(m_leg_hover.chan) > 0
    with pytest.raises(ValueError, match='R1-6'):
        build_retinotopic_map(
            g_legacy, n_channels=num_inputs(True, 'depth', 4), n_imu_channels=N_IMU_DEPTH,
            depth_res=4, fanout=1, imu_fanout=1, in_scale=0.5, seed=0, retino_mode='spatial',
        )

    # Older checkpoints with realized edges replay via saved arrays with truthful provenance (no resampling)
    legacy_chan = np.array([0, 20, 21], dtype=np.int32)
    legacy_post = np.array([15, 2, 18], dtype=np.int32)
    legacy_weight = np.array([0.12, 0.44, 0.61], dtype=np.float32)
    legacy_dict_missing_mode = {
        'n_channels': n_ch, 'chan': legacy_chan, 'post': legacy_post, 'weight': legacy_weight,
        'pool': 'optic', 'fanout': 8, 'imu_fanout': 10, 'seed': 99,
        'n_imu_channels': N_IMU_DEPTH, 'depth_res': 8, 'in_scale': 0.5,
    }
    restored_legacy = RetinotopicMap.from_dict(legacy_dict_missing_mode)
    assert restored_legacy.retino_mode == 'random'
    assert restored_legacy.pool == 'optic'
    np.testing.assert_array_equal(restored_legacy.chan, legacy_chan)
    np.testing.assert_array_equal(restored_legacy.post, legacy_post)
    np.testing.assert_array_equal(restored_legacy.weight, legacy_weight)

    legacy_r16_dict = dict(legacy_dict_missing_mode, retino_mode='random_r16', pool='sensory')
    restored_r16 = RetinotopicMap.from_dict(legacy_r16_dict)
    assert restored_r16.retino_mode == 'random_r16'
    np.testing.assert_array_equal(restored_r16.post, legacy_post)

    # Checkpoint validation accepts matching 'spatial' (dict and object) and rejects legacy random init_ckpt
    m_sp = m_default
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=n_ch, n_actions=4, in_scale=0.5,
        input_map='retinotopic', in_map_edges=len(m_sp.chan),
    )
    params = snn.init_params(g, cfg, seed=99)

    ckpt_dir = tmp_path / 'spatial_ckpt'
    ckpt_dir.mkdir()
    (ckpt_dir / 'args.json').write_text(json.dumps({
        'city': True, 'sensor': 'depth', 'depth_res': 8, 'act': 'rpm',
        'input_map': 'retinotopic', 'retino_mode': 'spatial',
    }))
    with open(ckpt_dir / 'best_ckpt.pkl', 'wb') as f:
        pickle.dump({'params': jax.device_get(params), 'input_map': m_sp.to_dict(), 'episode': 0}, f)

    ok_args = argparse.Namespace(
        init_ckpt=str(ckpt_dir), city=True, sensor='depth', depth_res=8,
        act='rpm', input_map='retinotopic', retino_mode='spatial',
    )
    _, saved_imap = load_and_validate_init_ckpt(ok_args)
    loaded = RetinotopicMap.from_dict(saved_imap)
    assert loaded.retino_mode == 'spatial'
    np.testing.assert_array_equal(loaded.chan, m_sp.chan)
    np.testing.assert_array_equal(loaded.post, m_sp.post)
    np.testing.assert_array_equal(loaded.weight, m_sp.weight)

    # Legacy checkpoint with realized edges CAN replay through init_ckpt with truthful 'random' provenance
    legacy_ckpt_dir = tmp_path / 'legacy_ckpt'
    legacy_ckpt_dir.mkdir()
    (legacy_ckpt_dir / 'args.json').write_text(json.dumps({
        'city': True, 'sensor': 'depth', 'depth_res': 8, 'act': 'rpm',
        'input_map': 'retinotopic',
    }))
    legacy_params = dict(params)
    legacy_params['g_in'] = np.ones((n_ch,), dtype=np.float32)
    with open(legacy_ckpt_dir / 'best_ckpt.pkl', 'wb') as f:
        pickle.dump({'params': jax.device_get(legacy_params), 'input_map': legacy_dict_missing_mode, 'episode': 0}, f)

    _, leg_saved_imap = load_and_validate_init_ckpt(argparse.Namespace(
        init_ckpt=str(legacy_ckpt_dir), city=True, sensor='depth', depth_res=8,
        act='rpm', input_map='retinotopic', retino_mode='spatial',
    ))
    leg_loaded = RetinotopicMap.from_dict(leg_saved_imap)
    assert leg_loaded.retino_mode == 'random'
    np.testing.assert_array_equal(leg_loaded.chan, legacy_chan)
    np.testing.assert_array_equal(leg_loaded.post, legacy_post)
    np.testing.assert_array_equal(leg_loaded.weight, legacy_weight)

    # Also validate when checkpoint stores an old RetinotopicMap object lacking instance 'retino_mode'
    obj_dir = tmp_path / 'spatial_obj_ckpt'
    obj_dir.mkdir()
    (obj_dir / 'args.json').write_text(json.dumps({
        'city': True, 'sensor': 'depth', 'depth_res': 8, 'act': 'rpm',
        'input_map': 'retinotopic', 'retino_mode': 'spatial',
    }))
    with open(obj_dir / 'best_ckpt.pkl', 'wb') as f:
        pickle.dump({'params': jax.device_get(params), 'input_map': m_sp, 'episode': 0}, f)
    _, obj_imap = load_and_validate_init_ckpt(argparse.Namespace(
        init_ckpt=str(obj_dir), city=True, sensor='depth', depth_res=8,
        act='rpm', input_map='retinotopic', retino_mode='spatial',
    ))
    assert isinstance(obj_imap, RetinotopicMap) and obj_imap.retino_mode == 'spatial'

    legacy_obj_dir = tmp_path / 'legacy_obj_ckpt'
    legacy_obj_dir.mkdir()
    legacy_obj = RetinotopicMap.from_dict(legacy_dict_missing_mode)
    # Simulate an old pickled object created before retino_mode/sensor/diagnostics existed
    for attr in ('retino_mode', 'sensor', 'diagnostics'):
        legacy_obj.__dict__.pop(attr, None)
    (legacy_obj_dir / 'args.json').write_text(json.dumps({
        'city': True, 'sensor': 'depth', 'depth_res': 8, 'act': 'rpm',
        'input_map': 'retinotopic',
    }))
    with open(legacy_obj_dir / 'best_ckpt.pkl', 'wb') as f:
        pickle.dump({'params': jax.device_get(legacy_params), 'input_map': legacy_obj, 'episode': 0}, f)
    _, unpickled_leg_obj = load_and_validate_init_ckpt(argparse.Namespace(
        init_ckpt=str(legacy_obj_dir), city=True, sensor='depth', depth_res=8,
        act='rpm', input_map='retinotopic', retino_mode='spatial',
    ))
    assert isinstance(unpickled_leg_obj, RetinotopicMap)
    assert unpickled_leg_obj.retino_mode == 'random'
    np.testing.assert_array_equal(unpickled_leg_obj.post, legacy_post)

    # Missing realized 'input_map' in a retinotopic checkpoint must be rejected (no silent rebuild)
    missing_imap_dir = tmp_path / 'missing_imap_ckpt'
    missing_imap_dir.mkdir()
    (missing_imap_dir / 'args.json').write_text(json.dumps({
        'city': True, 'sensor': 'depth', 'depth_res': 8, 'act': 'rpm',
        'input_map': 'retinotopic',
    }))
    with open(missing_imap_dir / 'best_ckpt.pkl', 'wb') as f:
        pickle.dump({'params': jax.device_get(legacy_params), 'episode': 0}, f)
    with pytest.raises(ValueError, match="missing saved realized 'input_map'"):
        load_and_validate_init_ckpt(argparse.Namespace(
            init_ckpt=str(missing_imap_dir), city=True, sensor='depth', depth_res=8,
            act='rpm', input_map='retinotopic', retino_mode='spatial',
        ))

    # Replay via build_model(args, saved_imap=...) preserves realized legacy arrays without resampling
    replay_dir = tmp_path / 'replay_data'
    replay_dir.mkdir()
    comp_p.replace(replay_dir / '2025_Completeness_783.csv')
    conn_p.replace(replay_dir / '2025_Connectivity_783.parquet')
    replay_args = argparse.Namespace(
        data=str(replay_dir), ann=str(ann_p), variant='connectome', seed=0,
        subgraph=False, city=True, sensor='depth', depth_res=8, act='rpm',
        dt=1.0, mode='spatial', spatial_hops=3, spatial_gain=2.0,
        no_filter_elig=False, w_scale_x=1.0, in_scale=0.5,
        input_map='retinotopic', input_pool='sensory', retino_mode='spatial',
    )
    _, replay_cfg, replay_imap = build_model(replay_args, saved_imap=legacy_dict_missing_mode)
    assert replay_imap.retino_mode == 'random'
    assert replay_cfg.in_map_edges == len(legacy_chan)
    np.testing.assert_array_equal(replay_imap.chan, legacy_chan)
    np.testing.assert_array_equal(replay_imap.post, legacy_post)
    np.testing.assert_array_equal(replay_imap.weight, legacy_weight)

    # Even an old object passed directly without unpickling preserves truthful 'random' provenance
    raw_old_obj = RetinotopicMap.from_dict(legacy_dict_missing_mode)
    raw_old_obj.__dict__.pop('retino_mode', None)
    _, _, replay_obj_imap = build_model(replay_args, saved_imap=raw_old_obj)
    assert replay_obj_imap.retino_mode == 'random'
    np.testing.assert_array_equal(replay_obj_imap.post, legacy_post)
