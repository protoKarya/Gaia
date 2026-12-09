"""P1-D3 Diagnostic: Step-response DN latency & (w_scale_x, in_scale) firing regime sweep.

1. Measures millisecond-by-millisecond DN response to a step input injected into
   IMU channels (and separately into visual channels) over 100 ms. Reports
   10%-onset, 50%-rise, and peak latency in ms.
2. Sweeps (w_scale_x, in_scale) to map whole-brain and DN firing rates into
   regimes: silent (<1 Hz), healthy (2-40 Hz), or saturated/seizure (>80 Hz).
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
import json
from pathlib import Path
import time

import jax
import jax.numpy as jnp
import numpy as np

try:
    import cupy as cp
except ImportError:
    cp = None

from flydrone import snn
from flydrone.envs import DEPTH_RES, N_IMU_DEPTH, num_inputs
from flydrone.graph import build_retinotopic_map, extract_subgraph, load_connectome, make_variant
from flydrone.train import GPUEpropRunner, _gpu_name


def run_step_response(
    g,
    imap,
    n_inputs: int,
    w_scale_x: float,
    in_scale: float,
    input_map: str,
    use_gpu: bool,
    dt: float = 1.0,
    pre_ms: int = 40,
    step_ms: int = 100,
    seed: int = 0,
) -> dict:
    """Run a batch of 3 conditions: [baseline, IMU step, visual step]."""
    cfg = snn.SNNConfig(
        n=g.n, n_inputs=n_inputs, n_actions=4, dt=dt,
        w_scale=0.275 / 7.0 * w_scale_x, in_scale=in_scale,
        input_map=input_map, in_map_edges=len(imap.chan) if imap is not None else 0,
    )
    params = snn.init_params(g, cfg, seed)
    B = 3  # 0: baseline (bias only), 1: IMU step, 2: visual step

    x_base = np.zeros((n_inputs, B), dtype=np.float32)
    x_base[0, :] = 1.0  # bias channel

    x_step = x_base.copy()
    x_step[1:N_IMU_DEPTH, 1] = 1.5     # IMU step on batch 1
    x_step[N_IMU_DEPTH:, 2] = 0.8      # Visual step on batch 2

    T_pre = int(round(pre_ms / dt))
    T_step = int(round(step_ms / dt))
    T_tot = T_pre + T_step

    dn_zk_trace = np.zeros((T_tot, B, len(g.out_idx)), dtype=np.float32)
    brain_spk_trace = np.zeros((T_tot, B), dtype=np.float32)
    dn_spk_trace = np.zeros((T_tot, B), dtype=np.float32)

    if use_gpu:
        runner = GPUEpropRunner(g, cfg, B, seed=seed, input_map=imap)
        runner.sync_params(params)
        runner.reset_slots(np.ones((B,), dtype=bool))
        lw = np.zeros((B,), dtype=np.float32)
        ystar = np.zeros((4, B), dtype=np.float32)
        for t in range(T_tot):
            x_now = x_base if t < T_pre else x_step
            runner.run_chunk(x_now, ystar, lw, 1, learn=False)
            z_all = cp.asnumpy(runner.z)
            brain_spk_trace[t] = z_all.sum(axis=0)
            dn_spk_trace[t] = z_all[g.out_idx].sum(axis=0)
            dn_zk_trace[t] = cp.asnumpy(runner.zk).T
        del runner
    else:
        dg = snn.to_device(g, 4, seed=seed, input_map=imap)
        params_j = jax.tree_util.tree_map(jnp.asarray, params)
        st = snn.init_state(params_j, cfg, B)
        lw_j = jnp.zeros((B,), dtype=jnp.float32)
        ystar_j = jnp.zeros((4, B), dtype=jnp.float32)
        for t in range(T_tot):
            x_now = jnp.asarray(x_base if t < T_pre else x_step)
            st, _ = snn.eprop_step(params_j, dg, cfg, st, x_now, ystar_j, lw_j)
            z_all = np.asarray(st['z'], dtype=np.float32)
            brain_spk_trace[t] = z_all.sum(axis=0)
            dn_spk_trace[t] = z_all[g.out_idx].sum(axis=0)
            dn_zk_trace[t] = np.asarray(st['zk'], dtype=np.float32).T

    # Compute latency relative to baseline condition 0
    def _latency_metrics(cond_idx: int) -> dict:
        diff = np.linalg.norm(dn_zk_trace[T_pre:, cond_idx] - dn_zk_trace[T_pre:, 0], axis=1)
        peak = float(np.max(diff))
        if peak < 1e-5:
            return {'peak_l2': 0.0, 't10_ms': None, 't50_ms': None, 'tpeak_ms': None}
        t10 = int(np.argmax(diff >= 0.10 * peak)) * dt
        t50 = int(np.argmax(diff >= 0.50 * peak)) * dt
        tpeak = int(np.argmax(diff)) * dt
        return {'peak_l2': peak, 't10_ms': float(t10), 't50_ms': float(t50), 'tpeak_ms': float(tpeak)}

    # Firing rates (Hz) during step window
    sec_step = T_step * dt * 1e-3
    brain_hz = [float(brain_spk_trace[T_pre:, b].sum() / (g.n * sec_step)) for b in range(B)]
    dn_hz = [float(dn_spk_trace[T_pre:, b].sum() / (len(g.out_idx) * sec_step)) for b in range(B)]

    def _regime(hz: float) -> str:
        if hz < 1.0:
            return 'silent'
        if hz > 80.0:
            return 'seizure'
        if hz > 40.0:
            return 'high'
        return 'healthy'

    return {
        'w_scale_x': float(w_scale_x),
        'in_scale': float(in_scale),
        'brain_hz': {'base': brain_hz[0], 'imu': brain_hz[1], 'vis': brain_hz[2]},
        'dn_hz': {'base': dn_hz[0], 'imu': dn_hz[1], 'vis': dn_hz[2]},
        'regime_imu': _regime(brain_hz[1]),
        'imu_latency': _latency_metrics(1),
        'vis_latency': _latency_metrics(2),
    }


def main():
    ap = argparse.ArgumentParser(description='P1-D3: DN step-response latency & firing regime calibration')
    ap.add_argument('--data', default='fly-brain/data')
    ap.add_argument('--ann', default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--variant', default='connectome')
    ap.add_argument('--subgraph', action='store_true')
    ap.add_argument('--input_map', default='retinotopic', choices=['retinotopic', 'dense'])
    ap.add_argument('--cpu', action='store_true')
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--out', default='flydrone/results/d3_latency.json')
    args = ap.parse_args()

    t0 = time.time()
    d = Path(args.data)
    g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', args.ann)
    g = make_variant(g, args.variant, args.seed)
    if args.subgraph:
        g = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=args.seed)
    print(g.summary(), flush=True)

    n_inputs = num_inputs(True, 'depth', DEPTH_RES)
    use_gpu = (not args.cpu) and (_gpu_name() is not None)
    print(f"Device: {'GPU (' + str(_gpu_name()) + ')' if use_gpu else 'CPU/JAX'}", flush=True)

    w_grid = [0.25, 0.5, 1.0, 1.5, 2.0]
    in_grid = [0.25, 0.5, 1.0, 2.0]
    rows = []
    for in_s in in_grid:
        imap = None
        if args.input_map == 'retinotopic':
            imap = build_retinotopic_map(
                g, n_channels=n_inputs, n_imu_channels=N_IMU_DEPTH, depth_res=DEPTH_RES,
                pool='sensory', fanout=40, imu_fanout=60, in_scale=in_s,
                seed=args.seed, sensor='depth', retino_mode='spatial',
            )
        for ws in w_grid:
            r = run_step_response(g, imap, n_inputs, ws, in_s, args.input_map, use_gpu, seed=args.seed)
            rows.append(r)
            im = r['imu_latency']
            vi = r['vis_latency']
            print(
                f"w={ws:4.2f} in={in_s:4.2f} | brain_hz(imu)={r['brain_hz']['imu']:6.2f} "
                f"dn_hz(imu)={r['dn_hz']['imu']:6.2f} [{r['regime_imu']:7s}] "
                f"| IMU t10={im['t10_ms']} t50={im['t50_ms']} pk={im['peak_l2']:.3f} "
                f"| VIS t10={vi['t10_ms']} pk={vi['peak_l2']:.3f}",
                flush=True,
            )

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps({'args': vars(args), 'sweep': rows, 'elapsed_sec': time.time() - t0}, indent=2))
    print(f"Saved D3 results -> {out_path}", flush=True)


if __name__ == '__main__':
    main()
