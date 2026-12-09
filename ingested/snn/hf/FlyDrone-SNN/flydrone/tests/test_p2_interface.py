"""Unit tests for P2 interface redesign: mixer, Gaussian IMU, efference copy,
biological fallback ladder, ParallelDroneBatch, and OfflineSequenceDataset.
"""
from __future__ import annotations

from pathlib import Path
import numpy as np

from flydrone.interface import (
    DEFAULT_TORQUE_SCALE,
    MIXER_TO_RPM,
    RPM_TO_MIXER,
    add_haltere_reflex_map,
    encode_obs_v2,
    expand_readout_dn_plus_pre,
    mixer_to_rpm,
    num_imu_v2_channels,
    num_inputs_v2,
    rpm_to_mixer,
)
from flydrone.graph import HostGraph, build_retinotopic_map
from flydrone.data_engine import OfflineSequenceDataset, ParallelDroneBatch


def test_mixer_exact_inverse():
    eye = MIXER_TO_RPM @ RPM_TO_MIXER
    assert np.allclose(eye, np.eye(4), atol=1e-6)
    rng = np.random.default_rng(0)
    u = rng.uniform(-0.5, 0.5, size=(16, 4)).astype(np.float32)
    a = mixer_to_rpm(u, torque_scale=DEFAULT_TORQUE_SCALE, clip=False)
    u_rec = rpm_to_mixer(a, torque_scale=DEFAULT_TORQUE_SCALE, clip=False)
    assert np.allclose(u, u_rec, atol=1e-5)


def test_encode_obs_v2_gaussian_and_efference():
    B = 4
    obs = np.zeros((B, 10 + 16 * 16), dtype=np.float32)
    obs[:, 9] = 2.0  # AGL = 2.0 m -> agl_err = 0
    obs[1, 0] = 0.05  # small roll perturbation
    prev_a = np.array([[0.1, -0.2, 0.3, -0.4]] * B, dtype=np.float32)

    x = encode_obs_v2(obs, prev_action=prev_a, sensor='depth', n_bins=16)
    assert x.shape == (num_inputs_v2(True, 'depth', 16, n_bins=16), B)
    assert np.all(x >= 0.0)
    # Bias is 1
    assert np.allclose(x[0], 1.0)
    # Small roll=0.05 rad produces strong difference in roll Gaussian population channels [1:17]
    diff_roll = float(np.linalg.norm(x[1:17, 1] - x[1:17, 0]))
    assert diff_roll > 0.3, f'Expected strong Gaussian sensitivity to 0.05 rad roll, got {diff_roll}'
    # Efference copy carries prev_a cleanly
    n_imu = num_imu_v2_channels(16)
    eff = x[n_imu - 8:n_imu, 0]
    assert np.allclose(eff[:4], np.maximum(prev_a[0], 0.0))
    assert np.allclose(eff[4:], np.maximum(-prev_a[0], 0.0))


def test_fallback_ladder_dn_plus_pre_and_haltere():
    # Synthetic tiny connectome
    n = 300
    rng = np.random.default_rng(1)
    pre = rng.integers(0, n, size=3000, dtype=np.int32)
    post = rng.integers(0, n, size=3000, dtype=np.int32)
    order = np.lexsort((pre, post))
    g = HostGraph(
        n=n,
        pre=pre[order],
        post=post[order],
        sign=np.ones(3000, dtype=np.float32),
        count=rng.integers(1, 20, size=3000).astype(np.float32),
        in_idx=np.arange(0, 100, dtype=np.int32),
        out_idx=np.arange(270, 300, dtype=np.int32),
        flywire_ids=np.arange(n, dtype=np.int64),
    )
    g1 = expand_readout_dn_plus_pre(g, n_extra=50)
    assert len(g1.out_idx) == 80
    assert set(g.out_idx).issubset(set(g1.out_idx))

    n_imu = num_imu_v2_channels(16)
    n_ch = num_inputs_v2(True, 'depth', 8, n_bins=16)
    from flydrone.graph import RetinotopicMap
    base_imap = RetinotopicMap(
        n_channels=n_ch,
        chan=np.arange(n_ch, dtype=np.int32),
        post=(np.arange(n_ch, dtype=np.int32) % 100),
        weight=np.ones(n_ch, dtype=np.float32),
        pool='sensory',
        fanout=1,
        imu_fanout=1,
        seed=0,
        n_imu_channels=n_imu,
        depth_res=8,
        in_scale=1.0,
    )
    h_imap = add_haltere_reflex_map(g, base_imap, n_imu_channels=n_imu, n_reflex_targets=50, reflex_fanout=4)
    assert len(h_imap.chan) > len(base_imap.chan)
    assert 'haltere_reflex' in (h_imap.diagnostics or {})


def test_offline_sequence_dataset_roundtrip(tmp_path: Path):
    npz = tmp_path / 'dart.npz'
    N, T, D = 8, 20, 266
    np.savez_compressed(
        npz,
        obs=np.zeros((N, T, D), dtype=np.float32),
        prev_u=np.zeros((N, T, 4), dtype=np.float32),
        teach_u=np.ones((N, T, 4), dtype=np.float32),
        teach_rpm=np.ones((N, T, 4), dtype=np.float32),
        mask=np.ones((N, T), dtype=np.float32),
        torque_scale=DEFAULT_TORQUE_SCALE,
    )
    ds = OfflineSequenceDataset(npz)
    batches = list(ds.iter_batches(batch_size=4, rng=np.random.default_rng(0)))
    assert len(batches) == 2
    obs_b, prev_b, tu_b, m_b = batches[0]
    assert obs_b.shape == (T, 4, D)
    assert prev_b.shape == (T, 4, 4)
    assert tu_b.shape == (T, 4, 4)
    assert m_b.shape == (T, 4)
