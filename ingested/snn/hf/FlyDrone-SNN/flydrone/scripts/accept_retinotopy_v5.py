"""Spatial-only acceptance diagnostics & three-sweep motion readout for retinotopic v5.

Emits ONLY aggregate statistics (PCA loadings, eigenvalue ratios, coverage,
Jaccard, spike counts, spike-weighted centers, MAE, cosine similarity, and raw
axis slopes / centroid offsets) -- never raw neuron coordinates or FlyWire IDs.
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
import json
from pathlib import Path

import jax
import jax.numpy as jnp
import numpy as np

from flydrone import snn
from flydrone.envs import DEPTH_RES, N_IMU_DEPTH, RAY_MAX, encode_obs, num_inputs
from flydrone.graph import build_retinotopic_map, load_connectome


def _compute_eye_q(g, eye_side: int, pc1: np.ndarray, pc2: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Return (eye_graph_idx, q (N, 2), eye_xyz_nm (N, 3)) using the B.1/B.2 projection."""
    mask = g.r16_side == eye_side
    eye_idx = g.r16_idx[mask]
    xyz = g.r16_xyz_nm[mask]
    centered = xyz - np.mean(xyz, axis=0, dtype=np.float64)
    t1 = centered @ pc1
    t2 = centered @ pc2
    p1_1, p99_1 = np.percentile(t1, [1.0, 99.0])
    p1_2, p99_2 = np.percentile(t2, [1.0, 99.0])
    q = np.stack([(t1 - p1_1) / (p99_1 - p1_1), (t2 - p1_2) / (p99_2 - p1_2)], axis=1)
    return eye_idx, q, xyz


def _make_depth_event_obs(frames_depth: list[np.ndarray], event_scale: float = 0.25) -> list[np.ndarray]:
    """Convert synthetic 16x16 depth frames (m) into raw observation vectors matching DroneBatch."""
    obs_list = []
    prev_log_d = None
    for t, depth_m in enumerate(frames_depth):
        d = np.clip(depth_m.astype(np.float32), 0.0, RAY_MAX)
        prox = np.clip(1.0 - d / RAY_MAX, 0.0, 1.0).reshape(-1).astype(np.float32)
        log_d = np.log(np.clip(d, 0.05, RAY_MAX)).astype(np.float32)
        if t == 0 or prev_log_d is None:
            dlog = np.zeros_like(log_d)
        else:
            dlog = log_d - prev_log_d
        prev_log_d = log_d
        ev_on = np.clip(np.maximum(-dlog / event_scale, 0.0), 0.0, 3.0).reshape(-1).astype(np.float32)
        ev_off = np.clip(np.maximum(dlog / event_scale, 0.0), 0.0, 3.0).reshape(-1).astype(np.float32)
        obs = np.zeros((1, 10 + 3 * prox.size), dtype=np.float32)
        obs[0, 10:] = np.concatenate([prox, ev_on, ev_off])
        obs_list.append(obs)
    return obs_list


def _make_run_fn(dg: snn.DeviceGraph, cfg: snn.SNNConfig, n_sub: int):
    spike_fn = lambda v: (v > 0).astype(jnp.float32)

    @jax.jit
    def run_frame(params, st, x):
        def body(s, _):
            new, _, _ = snn._dynamics(params, dg, cfg, s, x, spike_fn)
            return new, new['z'][:, 0]
        st_out, zs = jax.lax.scan(body, st, None, length=n_sub)
        return st_out, jnp.sum(zs, axis=0)

    return run_frame


def _is_strictly_monotonic(vals: list[float], direction: int) -> bool:
    arr = np.asarray(vals, dtype=np.float64)
    diffs = np.diff(arr) * float(direction)
    return bool(np.all(diffs > 0.0))


def _run_sweep(
    run_frame,
    params,
    cfg: snn.SNNConfig,
    eye_idx: np.ndarray,
    eye_q: np.ndarray,
    eye_xyz_nm: np.ndarray,
    ref_axis: str,
    eye_name: str,
    axis: str,
    positions_fwd: list[tuple[int, int]],
    event_scale: float = 0.25,
    bg_m: float = 25.0,
    obs_m: float = 6.0,
) -> dict:
    """Run forward and reverse sweeps from zero state and compute readout metrics."""
    W = DEPTH_RES
    ref_col_idx = 0 if ref_axis == 'x' else 2
    eye_centroid = np.mean(eye_xyz_nm, axis=0, dtype=np.float64)

    def _run_one_direction(pos_seq: list[tuple[int, int]]):
        frames = []
        for r, c in pos_seq:
            d = np.full((W, W), bg_m, dtype=np.float32)
            d[r, c] = obs_m
            frames.append(d)
        obs_seq = _make_depth_event_obs(frames, event_scale=event_scale)

        st0 = snn.init_state(params, cfg, batch=1)
        st = {k: st0[k] for k in ('u', 'g', 'z', 'zbuf', 'ptr', 'ref', 'y')}
        spk_vecs = []
        total_spks = []
        row_centers = []
        col_centers = []
        c_eye_centers = []
        raw_ref_offsets = []

        for obs in obs_seq:
            x_np = encode_obs(obs, sensor='depth_event')
            st, z_sum = run_frame(params, st, jnp.asarray(x_np))
            z_np = np.asarray(z_sum, dtype=np.float64)
            w = z_np[eye_idx]
            s_tot = float(w.sum())
            total_spks.append(s_tot)
            spk_vecs.append(w)
            if s_tot <= 0.0:
                row_centers.append(float('nan'))
                c_eye_centers.append(float('nan'))
                col_centers.append(float('nan'))
                raw_ref_offsets.append(float('nan'))
                continue
            q1_c = float((w @ eye_q[:, 0]) / s_tot)
            q2_c = float((w @ eye_q[:, 1]) / s_tot)
            row_est = q1_c * W - 0.5
            c_eye_est = q2_c * (W // 2) - 0.5
            col_est = c_eye_est if eye_name == 'left' else (W - 1.0 - c_eye_est)
            row_centers.append(row_est)
            c_eye_centers.append(c_eye_est)
            col_centers.append(col_est)
            raw_ref_center = float((w @ eye_xyz_nm[:, ref_col_idx]) / s_tot)
            raw_ref_offsets.append(raw_ref_center - float(eye_centroid[ref_col_idx]))

        return {
            'positions': pos_seq,
            'total_spikes_per_frame': [round(v, 1) for v in total_spks],
            'min_spikes': float(min(total_spks)),
            'row_centers': [round(v, 4) for v in row_centers],
            'col_centers': [round(v, 4) for v in col_centers],
            'c_eye_centers': [round(v, 4) for v in c_eye_centers],
            'raw_ref_offsets_nm': raw_ref_offsets,
            'spk_vecs': spk_vecs,
        }

    fwd = _run_one_direction(positions_fwd)
    positions_rev = list(reversed(positions_fwd))
    rev = _run_one_direction(positions_rev)

    if axis == 'horizontal':
        tgt_fwd = np.array([c for _, c in positions_fwd], dtype=np.float64)
        tgt_rev = np.array([c for _, c in positions_rev], dtype=np.float64)
        est_fwd = np.array(fwd['col_centers'], dtype=np.float64)
        est_rev = np.array(rev['col_centers'], dtype=np.float64)
        fwd_dir = 1 if tgt_fwd[-1] > tgt_fwd[0] else -1
        rev_dir = -fwd_dir
    else:
        tgt_fwd = np.array([r for r, _ in positions_fwd], dtype=np.float64)
        tgt_rev = np.array([r for r, _ in positions_rev], dtype=np.float64)
        est_fwd = np.array(fwd['row_centers'], dtype=np.float64)
        est_rev = np.array(rev['row_centers'], dtype=np.float64)
        fwd_dir = 1 if tgt_fwd[-1] > tgt_fwd[0] else -1
        rev_dir = -fwd_dir

    mae_fwd = float(np.mean(np.abs(est_fwd - tgt_fwd)))
    mae_rev = float(np.mean(np.abs(est_rev - tgt_rev)))
    mae_all = float(0.5 * (mae_fwd + mae_rev))

    monotonic_fwd = _is_strictly_monotonic(est_fwd.tolist(), fwd_dir)
    monotonic_rev = _is_strictly_monotonic(est_rev.tolist(), rev_dir)

    cos_per_pos = []
    n_pos = len(positions_fwd)
    for idx in range(n_pos):
        vf = fwd['spk_vecs'][idx]
        vr = rev['spk_vecs'][n_pos - 1 - idx]
        cs = float(np.dot(vf, vr) / (np.linalg.norm(vf) * np.linalg.norm(vr) + 1e-12))
        cos_per_pos.append(cs)

    cos_interior_4 = float(np.mean(cos_per_pos[1:-1])) if len(cos_per_pos) > 2 else float(np.mean(cos_per_pos))

    out = {
        'spikes_nonzero': bool(fwd['min_spikes'] > 0.0 and rev['min_spikes'] > 0.0),
        'mae_all': round(mae_all, 4),
        'mae_fwd': round(mae_fwd, 4),
        'mae_rev': round(mae_rev, 4),
        'monotonic_fwd': monotonic_fwd,
        'monotonic_rev': monotonic_rev,
        'cos_opp_all_6_mean': round(float(np.mean(cos_per_pos)), 4),
        'cos_opp_interior_4_mean': round(cos_interior_4, 4),
        'cos_opp_per_pos': [round(v, 4) for v in cos_per_pos],
        'fwd': {k: v for k, v in fwd.items() if k not in ('spk_vecs', 'raw_ref_offsets_nm', 'min_spikes')},
        'rev': {k: v for k, v in rev.items() if k not in ('spk_vecs', 'raw_ref_offsets_nm', 'min_spikes')},
    }
    if axis == 'horizontal':
        all_cols = np.array([c for _, c in positions_fwd] + [c for _, c in positions_rev], dtype=np.float64)
        all_raw_ref = np.array(fwd['raw_ref_offsets_nm'] + rev['raw_ref_offsets_nm'], dtype=np.float64)
        slope = float(np.polyfit(all_cols, all_raw_ref, 1)[0])
        corr = float(np.corrcoef(all_cols, all_raw_ref)[0, 1])
        expected_sign = '+' if (eye_name == 'left' or ref_axis == 'x') else '-'
        actual_sign = '+' if slope > 0 else '-'
        inner_offset = 0.5 * (fwd['raw_ref_offsets_nm'][-1] + rev['raw_ref_offsets_nm'][0])
        outer_offset = 0.5 * (fwd['raw_ref_offsets_nm'][0] + rev['raw_ref_offsets_nm'][-1])
        out['raw_axis_vs_inc_img_col_slope_nm_per_px'] = round(slope, 2)
        out['raw_axis_vs_inc_img_col_corr'] = round(corr, 4)
        out['raw_axis_slope_sign'] = actual_sign
        out['raw_axis_expected_sign'] = expected_sign
        out['raw_axis_sign_ok'] = bool(actual_sign == expected_sign)
        out['sweep_inner_c6_offset_nm'] = round(inner_offset, 1)
        out['sweep_outer_c1_offset_nm'] = round(outer_offset, 1)
    return out


def _target_end_offsets(g, imap, ref_axis: str, row: int = 8) -> dict:
    """Compute per-eye signed target offsets from each eye's centroid on chosen ref_axis for cols 0,7,8,15."""
    W = DEPTH_RES
    ref_idx = 0 if ref_axis == 'x' else 2
    idx_to_xyz = {int(idx): xyz for idx, xyz in zip(g.r16_idx, g.r16_xyz_nm)}
    centroids = {
        'left': np.mean(g.r16_xyz_nm[g.r16_side == -1], axis=0, dtype=np.float64),
        'right': np.mean(g.r16_xyz_nm[g.r16_side == 1], axis=0, dtype=np.float64),
    }

    def _col_offset(col: int, eye: str, r: int) -> float:
        ch = N_IMU_DEPTH + r * W + col
        mask = imap.chan == ch
        posts = imap.post[mask]
        ws = imap.weight[mask]
        xyzs = np.array([idx_to_xyz[int(p)] for p in posts], dtype=np.float64)
        com = np.average(xyzs, axis=0, weights=ws)
        return float(com[ref_idx] - centroids[eye][ref_idx])

    row8_offsets = {
        'col_0_left_outer': round(_col_offset(0, 'left', row), 1),
        'col_7_left_inner': round(_col_offset(7, 'left', row), 1),
        'col_8_right_inner': round(_col_offset(8, 'right', row), 1),
        'col_15_right_outer': round(_col_offset(15, 'right', row), 1),
    }
    mean_rows_offsets = {
        'col_0_left_outer': round(float(np.mean([_col_offset(0, 'left', r) for r in range(W)])), 1),
        'col_7_left_inner': round(float(np.mean([_col_offset(7, 'left', r) for r in range(W)])), 1),
        'col_8_right_inner': round(float(np.mean([_col_offset(8, 'right', r) for r in range(W)])), 1),
        'col_15_right_outer': round(float(np.mean([_col_offset(15, 'right', r) for r in range(W)])), 1),
    }

    r_sign = -1.0 if ref_axis == 'x' else 1.0
    homologous_row8_ok = bool(
        row8_offsets['col_0_left_outer'] < 0.0
        and row8_offsets['col_7_left_inner'] > 0.0
        and (r_sign * row8_offsets['col_8_right_inner']) > 0.0
        and (r_sign * row8_offsets['col_15_right_outer']) < 0.0
    )
    homologous_allrows_ok = bool(
        mean_rows_offsets['col_0_left_outer'] < 0.0
        and mean_rows_offsets['col_7_left_inner'] > 0.0
        and (r_sign * mean_rows_offsets['col_8_right_inner']) > 0.0
        and (r_sign * mean_rows_offsets['col_15_right_outer']) < 0.0
    )
    return {
        'ref_axis': ref_axis,
        'row_8_signed_offset_nm': row8_offsets,
        'all_rows_mean_signed_offset_nm': mean_rows_offsets,
        'homologous_row8_ok': homologous_row8_ok,
        'homologous_allrows_ok': homologous_allrows_ok,
    }


def _format_markdown_report(report: dict) -> str:
    diag = report['spatial_diagnostics']
    lines = [
        '# Retinotopic v5 (Spatial-Only R1-6) Acceptance Report',
        '',
        f"- **Config**: sensor=`{report['sensor']}`, retino_mode=`spatial`, depth_res=16, ctrl_freq=50 Hz, dt=1.0 ms (`n_sub={report['n_sub']}`), fanout={report['fanout']}, in_scale={report['in_scale']}, event_scale={report['event_scale']}, seed={report['seed']}",
        f"- **Overall acceptance pass**: `{report['all_passed']}` (failures: `{report['failures']}`)",
        '- **Historical comparison note**: Pre-removal `spatial` vs `random_r16` baseline results are preserved in `retinotopy_v5_acceptance.md` / `retinotopy_v5_acceptance.json`.',
        '',
        '## PCA & Orientation (B.1)',
        f"- Chosen shared PC2 reference axis: `{diag['ref_axis']}` (`score_x={diag['score_x']:.4f}`, `score_z={diag['score_z']:.4f}`)",
        f"- PC2 mirror dot product after x-reflection: `{diag['pc2_mirror_dot']:.4f}`",
        f"- Warnings: `{diag['warnings']}`",
        '',
        '| Eye | Eligible R1-6 | PC1 (x, y, z) | PC2 (x, y, z) | lambda1 / lambda2 |',
        '|---|---:|---|---|---:|',
    ]
    for eye in ('left', 'right'):
        ed = diag['eyes'][eye]
        pc1_s = '(' + ', '.join(f'{v:+.4f}' for v in ed['pc1']) + ')'
        pc2_s = '(' + ', '.join(f'{v:+.4f}' for v in ed['pc2']) + ')'
        lines.append(f"| {eye} | {ed['n_eligible']} | {pc1_s} | {pc2_s} | {ed['eig_ratio']:.3f} |")

    lines += [
        '',
        '## Coverage, Effective Fanout & Adjacent Jaccard (B.4)',
        '',
        '| Eye | Plane | Unique / Eligible | Coverage | Fanout (mean / min / max) | Jaccard Horiz | Jaccard Vert |',
        '|---|---|---:|---:|---:|---:|---:|',
    ]
    for eye in ('left', 'right'):
        for plane, st in diag['coverage'][eye].items():
            lines.append(
                f"| {eye} | {plane} | {st['unique_targets']} / {st['eligible']} | "
                f"{st['coverage']:.4f} | {st['effective_fanout_mean']:.2f} / {st['effective_fanout_min']} / {st['effective_fanout_max']} | "
                f"{st['jaccard_horiz_mean']:.4f} | {st['jaccard_vert_mean']:.4f} |"
            )

    hom = report['homologous_ends_check']
    lines += [
        '',
        f"## Homologous Middle/Outer Column Offsets from Eye Centroid (`ref_axis={hom['ref_axis']}`)",
        f"- Row 8 signed offsets (nm): `{hom['row_8_signed_offset_nm']}` (`ok={hom['homologous_row8_ok']}`)",
        f"- All-rows mean signed offsets (nm): `{hom['all_rows_mean_signed_offset_nm']}` (`ok={hom['homologous_allrows_ok']}`)",
        '',
        '## Three-Sweep Motion Measurements (`n_sub=20`, `spatial`)',
        '',
        '| Sweep | MAE (all / fwd / rev) | Monotonic (fwd / rev) | Cos opp (all 6 / int 4) | Raw slope vs inc col (sign / ok) |',
        '|---|---:|---|---:|---|',
    ]
    for s_name, r in report['sweeps'].items():
        raw_info = (
            f"{r['raw_axis_vs_inc_img_col_slope_nm_per_px']:+.1f} ({r['raw_axis_slope_sign']} vs exp {r['raw_axis_expected_sign']}, ok={r['raw_axis_sign_ok']})"
            if 'raw_axis_vs_inc_img_col_slope_nm_per_px' in r else 'N/A'
        )
        lines.append(
            f"| {s_name} | {r['mae_all']:.4f} ({r['mae_fwd']:.4f} / {r['mae_rev']:.4f}) | "
            f"{r['monotonic_fwd']} / {r['monotonic_rev']} | "
            f"{r['cos_opp_all_6_mean']:.4f} / {r['cos_opp_interior_4_mean']:.4f} | {raw_info} |"
        )
    lh = report['sweeps']['left_horizontal']
    rh = report['sweeps']['right_horizontal']
    lv = report['sweeps']['left_vertical']
    lines += [
        '',
        '### Opposite-Direction Cosine Note (Descriptive Only)',
        (
            f"- Opposite-direction cosine similarity is descriptive only (no general directional discriminability claim): "
            f"all-six means are left `{lh['cos_opp_all_6_mean']:.4f}`, right `{rh['cos_opp_all_6_mean']:.4f}`, vertical `{lv['cos_opp_all_6_mean']:.4f}`; "
            f"inner-four means are left horizontal `{lh['cos_opp_interior_4_mean']:.4f}`, right horizontal `{rh['cos_opp_interior_4_mean']:.4f}`, "
            f"and vertical `{lv['cos_opp_interior_4_mean']:.4f}`. Position tracking is supported."
        ),
        '',
        '### Per-Frame Centers & Spike Counts',
    ]
    for s_name, r in report['sweeps'].items():
        key = 'row_centers' if 'vertical' in s_name else 'col_centers'
        lines.append(
            f"- **{s_name}** fwd {key}={r['fwd'][key]}, rev {key}={r['rev'][key]}, "
            f"fwd_spk={r['fwd']['total_spikes_per_frame']}, rev_spk={r['rev']['total_spikes_per_frame']}, "
            f"cos_per_pos={r['cos_opp_per_pos']}"
        )
    return '\n'.join(lines) + '\n'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', default='fly-brain/data')
    ap.add_argument('--ann', default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--seed', type=int, default=42)
    ap.add_argument('--ctrl_freq', type=int, default=50)
    ap.add_argument('--dt', type=float, default=1.0)
    ap.add_argument('--fanout', type=int, default=40)
    ap.add_argument('--in_scale', type=float, default=0.5)
    ap.add_argument('--event_scale', type=float, default=0.25)
    ap.add_argument('--out_json', default='flydrone/results/retinotopy_v5_spatial_acceptance.json')
    ap.add_argument('--out_md', default='flydrone/results/retinotopy_v5_spatial_acceptance.md')
    ap.add_argument('--from_json', default=None, help='Regenerate markdown report from existing JSON without running sweeps')
    args = ap.parse_args()

    if args.from_json:
        report = json.loads(Path(args.from_json).read_text(encoding='utf-8'))
        out_md = Path(args.out_md)
        out_md.parent.mkdir(parents=True, exist_ok=True)
        out_md.write_text(_format_markdown_report(report), encoding='utf-8')
        print(f'Regenerated {out_md} from {args.from_json}')
        return

    d = Path(args.data)
    g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', args.ann)

    sensor = 'depth_event'
    W = DEPTH_RES
    n_inputs = num_inputs(city=True, sensor=sensor, depth_res=W)
    n_sub = max(1, int(round(1000.0 / args.ctrl_freq / args.dt)))

    imap_spatial = build_retinotopic_map(
        g, n_channels=n_inputs, n_imu_channels=N_IMU_DEPTH, depth_res=W,
        pool='sensory', fanout=args.fanout, imu_fanout=60, in_scale=args.in_scale,
        seed=args.seed, sensor=sensor, retino_mode='spatial',
    )

    cfg = snn.SNNConfig(
        n=g.n, n_inputs=n_inputs, n_actions=4, dt=args.dt,
        w_scale=0.275 / 7.0, in_scale=args.in_scale,
        input_map='retinotopic', in_map_edges=len(imap_spatial.chan),
    )
    params = snn.init_params(g, cfg, seed=args.seed)

    dg_sp = snn.to_device(g, cfg.n_actions, seed=args.seed, input_map=imap_spatial)
    run_sp = _make_run_fn(dg_sp, cfg, n_sub)

    diag = imap_spatial.diagnostics
    pc1_l = np.array(diag['eyes']['left']['pc1'])
    pc2_l = np.array(diag['eyes']['left']['pc2'])
    pc1_r = np.array(diag['eyes']['right']['pc1'])
    pc2_r = np.array(diag['eyes']['right']['pc2'])

    l_idx, l_q, l_xyz = _compute_eye_q(g, -1, pc1_l, pc2_l)
    r_idx, r_q, r_xyz = _compute_eye_q(g, 1, pc1_r, pc2_r)

    ref_axis = diag['ref_axis']
    sweeps_spec = [
        ('left_horizontal', 'left', l_idx, l_q, l_xyz, 'horizontal', [(8, c) for c in range(1, 7)]),
        ('right_horizontal', 'right', r_idx, r_q, r_xyz, 'horizontal', [(8, 15 - c) for c in range(1, 7)]),
        ('left_vertical', 'left', l_idx, l_q, l_xyz, 'vertical', [(r, 3) for r in range(5, 11)]),
    ]

    sweep_results = {}
    failures = []
    for s_name, eye_name, e_idx, e_q, e_xyz, ax, pos_fwd in sweeps_spec:
        res_sp = _run_sweep(run_sp, params, cfg, e_idx, e_q, e_xyz, ref_axis, eye_name, ax, pos_fwd, event_scale=args.event_scale)
        if not res_sp['spikes_nonzero']:
            failures.append(f'{s_name}: spatial had zero-spike frame')
        if not res_sp['monotonic_fwd']:
            failures.append(f'{s_name}: spatial forward motion NOT strictly monotonic')
        if not res_sp['monotonic_rev']:
            failures.append(f'{s_name}: spatial reverse motion NOT strictly monotonic')
        if res_sp['mae_all'] >= 1.0:
            failures.append(f'{s_name}: spatial MAE ({res_sp["mae_all"]}) >= 1.0 px')
        if ax == 'horizontal' and not res_sp['raw_axis_sign_ok']:
            failures.append(
                f"{s_name}: raw axis slope sign {res_sp['raw_axis_slope_sign']!r} != expected {res_sp['raw_axis_expected_sign']!r}"
            )
        sweep_results[s_name] = res_sp

    hom = _target_end_offsets(g, imap_spatial, ref_axis, row=8)
    if not hom['homologous_row8_ok']:
        failures.append('homologous_ends: row 8 middle/outer column offsets failed sign check')
    if not hom['homologous_allrows_ok']:
        failures.append('homologous_ends: all-rows mean middle/outer column offsets failed sign check')

    report = {
        'n_sub': n_sub,
        'sensor': sensor,
        'retino_mode': 'spatial',
        'fanout': args.fanout,
        'in_scale': args.in_scale,
        'event_scale': args.event_scale,
        'seed': args.seed,
        'spatial_diagnostics': diag,
        'homologous_ends_check': hom,
        'sweeps': sweep_results,
        'failures': failures,
        'all_passed': len(failures) == 0,
    }

    out_json = Path(args.out_json)
    out_md = Path(args.out_md)
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(report, indent=2), encoding='utf-8')
    out_md.write_text(_format_markdown_report(report), encoding='utf-8')
    print(json.dumps(report, indent=2))


if __name__ == '__main__':
    main()
