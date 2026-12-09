"""Connectome topology loading, control graphs, retinotopic maps, and subgraphs.

Only the *topology* of the FlyWire v783 connectome is used: who connects to
whom, the sign of each connection (excitatory / inhibitory, a property of the
presynaptic neuron) and the synapse count (used only for weight
initialisation). All weights are trained afterwards.

Input layer  = neurons with FlyWire super_class == 'sensory' (plus optional
               visual/mechanosensory/optic/visual_projection pools for
               retinotopic input mapping)
Output layer = neurons with FlyWire super_class == 'descending'
"""
from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
import urllib.request
import warnings

import numpy as np
import pandas as pd

ANNOTATION_URL = (
    'https://raw.githubusercontent.com/flyconnectome/flywire_annotations/'
    'main/supplemental_files/Supplemental_file1_neuron_annotations.tsv'
)


@dataclass
class HostGraph:
    """Graph on the host (numpy). Edges are sorted by postsynaptic index."""
    n: int
    pre: np.ndarray        # int32 (E,)
    post: np.ndarray       # int32 (E,)
    sign: np.ndarray       # float32 (E,)  +1 / -1
    count: np.ndarray      # float32 (E,)  synapse count (init only)
    in_idx: np.ndarray     # int32 (S,)  sensory neurons
    out_idx: np.ndarray    # int32 (D,)  descending neurons
    flywire_ids: np.ndarray  # int64 (n,)
    name: str = 'connectome'
    vis_sensory_idx: np.ndarray | None = None
    vis_sensory_side: np.ndarray | None = None
    mechano_idx: np.ndarray | None = None
    wind_grav_idx: np.ndarray | None = None
    optic_idx: np.ndarray | None = None
    optic_side: np.ndarray | None = None
    vproj_idx: np.ndarray | None = None
    vproj_side: np.ndarray | None = None
    r16_idx: np.ndarray | None = None
    r16_side: np.ndarray | None = None
    r16_xyz_nm: np.ndarray | None = None

    @property
    def n_edges(self):
        return int(len(self.pre))

    def summary(self):
        return (f'{self.name}: {self.n} neurons, {self.n_edges} edges, '
                f'{len(self.in_idx)} input (sensory), '
                f'{len(self.out_idx)} output (descending), '
                f'{(self.sign > 0).mean():.1%} excitatory edges')


@dataclass
class RetinotopicMap:
    """Seeded sparse channel -> neuron projection map with trainable channel gain."""
    n_channels: int
    chan: np.ndarray       # int32 (K,) sorted ascending
    post: np.ndarray       # int32 (K,) target neuron indices
    weight: np.ndarray     # float32 (K,) fixed base weights
    pool: str
    fanout: int
    imu_fanout: int
    seed: int
    n_imu_channels: int
    depth_res: int
    in_scale: float
    retino_mode: str = 'spatial'
    sensor: str = 'depth'
    diagnostics: dict | None = None

    def to_dict(self) -> dict:
        out = {
            'n_channels': int(self.n_channels),
            'chan': np.asarray(self.chan, dtype=np.int32),
            'post': np.asarray(self.post, dtype=np.int32),
            'weight': np.asarray(self.weight, dtype=np.float32),
            'pool': str(self.pool),
            'fanout': int(self.fanout),
            'imu_fanout': int(self.imu_fanout),
            'seed': int(self.seed),
            'n_imu_channels': int(self.n_imu_channels),
            'depth_res': int(self.depth_res),
            'in_scale': float(self.in_scale),
            'retino_mode': str(self.retino_mode),
            'sensor': str(self.sensor),
        }
        if self.diagnostics is not None:
            out['diagnostics'] = self.diagnostics
        return out

    @classmethod
    def from_dict(cls, d: dict) -> 'RetinotopicMap':
        return cls(
            n_channels=int(d['n_channels']),
            chan=np.asarray(d['chan'], dtype=np.int32),
            post=np.asarray(d['post'], dtype=np.int32),
            weight=np.asarray(d['weight'], dtype=np.float32),
            pool=str(d['pool']),
            fanout=int(d['fanout']),
            imu_fanout=int(d['imu_fanout']),
            seed=int(d['seed']),
            n_imu_channels=int(d['n_imu_channels']),
            depth_res=int(d['depth_res']),
            in_scale=float(d['in_scale']),
            retino_mode=str(d.get('retino_mode', 'random')),
            sensor=str(d.get('sensor', 'depth')),
            diagnostics=d.get('diagnostics'),
        )

    def __setstate__(self, state: dict) -> None:
        self.__dict__.update(state)
        # Preserve truthful provenance when unpickling legacy instances created before retino_mode existed.
        if 'retino_mode' not in self.__dict__:
            self.__dict__['retino_mode'] = 'random'
        if 'sensor' not in self.__dict__:
            self.__dict__['sensor'] = 'depth'
        if 'diagnostics' not in self.__dict__:
            self.__dict__['diagnostics'] = None


def saved_retino_mode(saved_imap: dict | RetinotopicMap) -> str:
    """Return truthful retino_mode provenance from a saved dict or RetinotopicMap object."""
    if isinstance(saved_imap, dict):
        return str(saved_imap.get('retino_mode', 'random'))
    return str(saved_imap.__dict__.get('retino_mode', 'random'))


def _sort_by_post(g: HostGraph) -> HostGraph:
    order = np.lexsort((g.pre, g.post))
    g.pre, g.post = g.pre[order], g.post[order]
    g.sign, g.count = g.sign[order], g.count[order]
    return g


def _copy_pool_fields(g: HostGraph) -> dict:
    keys = (
        'vis_sensory_idx', 'vis_sensory_side', 'mechano_idx', 'wind_grav_idx',
        'optic_idx', 'optic_side', 'vproj_idx', 'vproj_side',
        'r16_idx', 'r16_side', 'r16_xyz_nm',
    )
    out = {}
    for k in keys:
        v = getattr(g, k)
        out[k] = None if v is None else v.copy()
    return out


def ensure_annotations(path: Path) -> Path:
    path = Path(path)
    if not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        print(f'Downloading FlyWire annotations -> {path}')
        urllib.request.urlretrieve(ANNOTATION_URL, path)
    return path


def load_connectome(comp_path, conn_path, ann_path) -> HostGraph:
    comp = pd.read_csv(comp_path, index_col=0)
    n = len(comp)
    ann_file = ensure_annotations(ann_path)
    req_cols = ['root_id', 'super_class', 'cell_class', 'cell_sub_class', 'side']
    opt_cols = ['cell_type', 'pos_x', 'pos_y', 'pos_z']
    header_cols = set(pd.read_csv(ann_file, sep='\t', nrows=0).columns.tolist())
    use_cols = req_cols + [c for c in opt_cols if c in header_cols]
    ann = pd.read_csv(ann_file, sep='\t', low_memory=False, usecols=use_cols)
    ann = ann.drop_duplicates('root_id').set_index('root_id').reindex(comp.index)
    sc = ann['super_class'].fillna('unannotated').to_numpy()
    cc = ann['cell_class'].fillna('').to_numpy()
    csc = ann['cell_sub_class'].fillna('').to_numpy()
    side_raw = ann['side'].fillna('').to_numpy()
    side_code = np.where(side_raw == 'left', -1, np.where(side_raw == 'right', 1, 0)).astype(np.int8)

    if all(c in ann.columns for c in opt_cols):
        ct = ann['cell_type'].fillna('').to_numpy()
        # Convert voxel coordinates once to nm using FlyWire v783 resolution (4, 4, 40) nm.
        xyz_nm = ann[['pos_x', 'pos_y', 'pos_z']].to_numpy(np.float64) * np.array([4.0, 4.0, 40.0], dtype=np.float64)
        r16_mask = (
            (sc == 'sensory')
            & (cc == 'visual')
            & (ct == 'R1-6')
            & ~np.isin(csc, ['ocellar', 'DRA'])
            & (side_code != 0)
            & np.isfinite(xyz_nm).all(axis=1)
        )
        r16_idx = np.where(r16_mask)[0].astype(np.int32)
        r16_side = side_code[r16_idx]
        r16_xyz_nm = xyz_nm[r16_idx].copy()
    else:
        r16_idx = None
        r16_side = None
        r16_xyz_nm = None

    vis_s_idx = np.where((sc == 'sensory') & (cc == 'visual'))[0].astype(np.int32)
    mech_idx = np.where((sc == 'sensory') & (cc == 'mechanosensory'))[0].astype(np.int32)
    wg_idx = np.where((sc == 'sensory') & (csc == 'wind_gravity'))[0].astype(np.int32)
    optic_idx = np.where((sc == 'optic') & (cc == 'LA>ME'))[0].astype(np.int32)
    vproj_idx = np.where(sc == 'visual_projection')[0].astype(np.int32)

    con = pd.read_parquet(conn_path, columns=[
        'Presynaptic_Index', 'Postsynaptic_Index', 'Connectivity', 'Excitatory'])
    g = HostGraph(
        n=n,
        pre=con['Presynaptic_Index'].to_numpy(np.int32),
        post=con['Postsynaptic_Index'].to_numpy(np.int32),
        sign=np.where(con['Excitatory'].to_numpy() > 0, 1.0, -1.0).astype(np.float32),
        count=con['Connectivity'].to_numpy(np.float32),
        in_idx=np.where(sc == 'sensory')[0].astype(np.int32),
        out_idx=np.where(sc == 'descending')[0].astype(np.int32),
        flywire_ids=comp.index.to_numpy(np.int64),
        vis_sensory_idx=vis_s_idx,
        vis_sensory_side=side_code[vis_s_idx],
        mechano_idx=mech_idx,
        wind_grav_idx=wg_idx,
        optic_idx=optic_idx,
        optic_side=side_code[optic_idx],
        vproj_idx=vproj_idx,
        vproj_side=side_code[vproj_idx],
        r16_idx=r16_idx,
        r16_side=r16_side,
        r16_xyz_nm=r16_xyz_nm,
    )
    return _sort_by_post(g)


def _sensor_planes(sensor: str) -> tuple[str, ...]:
    if sensor == 'depth':
        return ('depth',)
    if sensor == 'event':
        return ('on', 'off')
    if sensor == 'depth_event':
        return ('depth', 'on', 'off')
    raise ValueError(f'Unknown sensor {sensor!r}; expected depth, event, or depth_event')


def _fit_eye_pca(xyz_nm: np.ndarray, eye_name: str) -> dict:
    """Fit 2D PCA on centered nm coordinates for one eye (PC1 -> row, PC2 -> col)."""
    if len(xyz_nm) < 2:
        raise ValueError(f'Eye {eye_name!r} has only {len(xyz_nm)} eligible R1-6 neurons; need >= 2 for PCA')
    centered = xyz_nm.astype(np.float64) - np.mean(xyz_nm, axis=0, dtype=np.float64)
    _, s, vt = np.linalg.svd(centered, full_matrices=False)
    if vt.shape[0] < 2 or s[1] <= 0.0:
        raise ValueError(f'Degenerate R1-6 coordinate rank in {eye_name!r} eye')
    pc1 = vt[0].copy()
    pc2 = vt[1].copy()
    eig_ratio = float((s[0] ** 2) / (s[1] ** 2))

    eye_warnings = []
    if abs(float(pc1[1])) < 0.20:
        msg = f'Weakly determined row axis in {eye_name} eye: |PC1_y|={abs(float(pc1[1])):.4f} < 0.20'
        warnings.warn(msg, UserWarning, stacklevel=3)
        eye_warnings.append(msg)
    if abs(float(pc2[1])) > abs(float(pc1[1])):
        msg = (
            f'Possible swapped PCA component roles in {eye_name} eye: '
            f'|PC2_y|={abs(float(pc2[1])):.4f} > |PC1_y|={abs(float(pc1[1])):.4f}'
        )
        warnings.warn(msg, UserWarning, stacklevel=3)
        eye_warnings.append(msg)

    # Fixed axis assignment: PC1 -> image row with increasing y.
    if pc1[1] < 0.0:
        pc1 = -pc1

    return {
        'centered': centered,
        'pc1': pc1,
        'pc2': pc2,
        'eig_ratio': eig_ratio,
        'warnings': eye_warnings,
    }


def _compute_plane_eye_stats(
    chan_arr: np.ndarray,
    post_arr: np.ndarray,
    n_imu_channels: int,
    depth_res: int,
    planes: tuple[str, ...],
    n_left_eligible: int,
    n_right_eligible: int,
) -> dict:
    """Compute per-eye, per-plane coverage, effective fanout, and neighbor Jaccard."""
    W = int(depth_res)
    n_pix = W * W
    H_left = W // 2
    eye_cols = {
        'left': list(range(0, H_left)),
        'right': list(range(H_left, W)),
    }
    eligible_counts = {'left': int(n_left_eligible), 'right': int(n_right_eligible)}

    # Build channel -> target set lookup in one pass.
    pix_sets: dict[int, set[int]] = {}
    vis_mask = chan_arr >= n_imu_channels
    if np.any(vis_mask):
        vc = chan_arr[vis_mask]
        vp = post_arr[vis_mask]
        # chan_arr is sorted ascending
        uniq_c, starts, counts = np.unique(vc, return_index=True, return_counts=True)
        for uc, st, cnt in zip(uniq_c.tolist(), starts.tolist(), counts.tolist()):
            pix_sets[uc] = set(vp[st:st + cnt].tolist())

    def _jaccard(a: set[int], b: set[int]) -> float:
        u = len(a | b)
        return (len(a & b) / u) if u > 0 else 0.0

    stats: dict[str, dict] = {'left': {}, 'right': {}}
    for eye_name, cols in eye_cols.items():
        if not cols:
            continue
        n_elig = eligible_counts[eye_name]
        for p_idx, p_name in enumerate(planes):
            base = n_imu_channels + p_idx * n_pix
            unique_targets = set()
            fanouts = []
            h_jaccards = []
            v_jaccards = []
            for r in range(W):
                for idx_c, col in enumerate(cols):
                    ch = base + r * W + col
                    s_cur = pix_sets.get(ch, set())
                    unique_targets.update(s_cur)
                    fanouts.append(len(s_cur))
                    if idx_c + 1 < len(cols):
                        ch_right = base + r * W + cols[idx_c + 1]
                        h_jaccards.append(_jaccard(s_cur, pix_sets.get(ch_right, set())))
                    if r + 1 < W:
                        ch_down = base + (r + 1) * W + col
                        v_jaccards.append(_jaccard(s_cur, pix_sets.get(ch_down, set())))
            stats[eye_name][p_name] = {
                'unique_targets': len(unique_targets),
                'eligible': n_elig,
                'coverage': (len(unique_targets) / n_elig) if n_elig > 0 else 0.0,
                'effective_fanout_mean': float(np.mean(fanouts)) if fanouts else 0.0,
                'effective_fanout_min': int(min(fanouts)) if fanouts else 0,
                'effective_fanout_max': int(max(fanouts)) if fanouts else 0,
                'jaccard_horiz_mean': float(np.mean(h_jaccards)) if h_jaccards else float('nan'),
                'jaccard_vert_mean': float(np.mean(v_jaccards)) if v_jaccards else float('nan'),
            }
    return stats


def build_retinotopic_map(
    g: HostGraph,
    n_channels: int,
    n_imu_channels: int = 20,
    depth_res: int = 16,
    pool: str = 'sensory',
    fanout: int = 40,
    imu_fanout: int = 60,
    in_scale: float = 0.5,
    seed: int = 0,
    sensor: str = 'depth',
    retino_mode: str = 'spatial',
) -> RetinotopicMap:
    """Build a seeded sparse channel -> neuron projection map (spatial R1-6 for camera channels)."""
    if retino_mode != 'spatial':
        raise ValueError(f"Unsupported retino_mode {retino_mode!r}; only 'spatial' is supported")
    if pool != 'sensory':
        raise ValueError(f"Unsupported retinotopic pool {pool!r}; only 'sensory' (spatial R1-6) is supported")

    rng = np.random.default_rng(int(seed) + 7777)

    fallback_split = max(1, (3 * len(g.in_idx)) // 4)
    imu_pool = g.mechano_idx
    if imu_pool is None or len(imu_pool) == 0:
        rem = g.in_idx[fallback_split:].astype(np.int32)
        imu_pool = rem if len(rem) > 0 else g.in_idx.astype(np.int32)

    wg_pool = g.wind_grav_idx
    if wg_pool is not None and len(wg_pool) > 0:
        wg_set = set(wg_pool.tolist())
        imu_other = np.array([i for i in imu_pool.tolist() if i not in wg_set], dtype=np.int32)
    else:
        wg_pool = np.zeros((0,), dtype=np.int32)
        imu_other = imu_pool

    has_camera = int(n_channels) > int(n_imu_channels)
    n_pix = max(1, int(depth_res) * int(depth_res))

    if has_camera:
        if int(depth_res) <= 0 or int(fanout) <= 0:
            raise ValueError(f'depth_res ({depth_res}) and fanout ({fanout}) must be positive')
        planes = _sensor_planes(sensor)
        expected_channels = int(n_imu_channels) + len(planes) * n_pix
        if int(n_channels) != expected_channels:
            raise ValueError(
                f'Channel count mismatch for sensor={sensor!r} (depth_res={depth_res}, '
                f'n_imu_channels={n_imu_channels}): got {n_channels}, expected {expected_channels}'
            )
        if g.r16_idx is None or g.r16_side is None or len(g.r16_idx) == 0:
            raise ValueError("retino_mode='spatial' requires eligible R1-6 neurons on HostGraph")
        if g.r16_xyz_nm is None or len(g.r16_xyz_nm) != len(g.r16_idx):
            raise ValueError("retino_mode='spatial' requires r16_xyz_nm aligned with r16_idx")

        left_r16_mask = g.r16_side == -1
        right_r16_mask = g.r16_side == 1
        left_r16_idx = g.r16_idx[left_r16_mask].astype(np.int32)
        right_r16_idx = g.r16_idx[right_r16_mask].astype(np.int32)
        if len(left_r16_idx) == 0 or len(right_r16_idx) == 0:
            raise ValueError(
                f"Missing eye in R1-6 pool for retino_mode='spatial': "
                f'left={len(left_r16_idx)}, right={len(right_r16_idx)}'
            )

    chans, posts, weights = [], [], []
    # IMU and bias channels
    for c in range(min(int(n_channels), int(n_imu_channels))):
        if c == 0:
            k = min(len(imu_pool), imu_fanout * 3)
            sel = rng.choice(imu_pool, size=k, replace=False).astype(np.int32)
            w = (rng.uniform(0.5, 1.5, k) * (0.3 * in_scale)).astype(np.float32)
        else:
            k = min(len(imu_pool), imu_fanout)
            if len(wg_pool) > 0:
                k_wg = min(len(wg_pool), k // 2)
                k_rest = k - k_wg
                p1 = rng.choice(wg_pool, size=k_wg, replace=False)
                p2 = rng.choice(imu_other, size=min(k_rest, len(imu_other)), replace=False) if k_rest > 0 and len(imu_other) > 0 else np.zeros((0,), dtype=np.int32)
                sel = np.concatenate([p1, p2]).astype(np.int32)
            else:
                sel = rng.choice(imu_pool, size=k, replace=False).astype(np.int32)
            w = (rng.uniform(0.5, 1.5, len(sel)) * in_scale).astype(np.float32)
        chans.append(np.full(len(sel), c, dtype=np.int32))
        posts.append(sel)
        weights.append(w)

    if not has_camera:
        chan_arr = np.concatenate(chans).astype(np.int32) if chans else np.zeros((0,), dtype=np.int32)
        post_arr = np.concatenate(posts).astype(np.int32) if posts else np.zeros((0,), dtype=np.int32)
        w_arr = np.concatenate(weights).astype(np.float32) if weights else np.zeros((0,), dtype=np.float32)
        order = np.lexsort((post_arr, chan_arr))
        return RetinotopicMap(
            n_channels=int(n_channels),
            chan=chan_arr[order],
            post=post_arr[order],
            weight=w_arr[order],
            pool=str(pool),
            fanout=int(fanout),
            imu_fanout=int(imu_fanout),
            seed=int(seed),
            n_imu_channels=int(n_imu_channels),
            depth_res=int(depth_res),
            in_scale=float(in_scale),
            retino_mode='spatial',
            sensor=str(sensor),
            diagnostics=None,
        )

    W = int(depth_res)
    H_left = W // 2
    H_right = W - H_left

    left_pca = _fit_eye_pca(g.r16_xyz_nm[left_r16_mask], 'left')
    right_pca = _fit_eye_pca(g.r16_xyz_nm[right_r16_mask], 'right')

    pc2_l = left_pca['pc2']
    pc2_r = right_pca['pc2']
    score_x = min(abs(float(pc2_l[0])), abs(float(pc2_r[0])))
    score_z = min(abs(float(pc2_l[2])), abs(float(pc2_r[2])))
    if score_x < 0.20 and score_z < 0.20:
        raise ValueError(
            f'Ambiguous PC2 orientation across eyes: min|PC2_x|={score_x:.4f} < 0.20 '
            f'and min|PC2_z|={score_z:.4f} < 0.20; spatial map cannot be produced'
        )

    ref_axis = 'x' if score_x >= score_z else 'z'
    diag_warnings = list(left_pca['warnings']) + list(right_pca['warnings'])
    if abs(float(pc2_l[0])) < 0.20 or abs(float(pc2_r[0])) < 0.20:
        msg = (
            f'Weak |PC2_x| (<0.20): left={abs(float(pc2_l[0])):.4f}, '
            f'right={abs(float(pc2_r[0])):.4f}; using reference axis {ref_axis!r}'
        )
        warnings.warn(msg, UserWarning, stacklevel=2)
        diag_warnings.append(msg)

    ref_idx = 0 if ref_axis == 'x' else 2
    if pc2_l[ref_idx] < 0.0:
        pc2_l = -pc2_l
    if ref_axis == 'x':
        if pc2_r[0] > 0.0:
            pc2_r = -pc2_r
    else:
        if pc2_r[2] < 0.0:
            pc2_r = -pc2_r

    pc2_r_reflected = pc2_r * np.array([-1.0, 1.0, 1.0], dtype=np.float64)
    pc2_mirror_dot = float(np.dot(pc2_l, pc2_r_reflected))

    eye_data = {}
    for eye_name, eye_pca, pc2_vec, eye_idx in (
        ('left', left_pca, pc2_l, left_r16_idx),
        ('right', right_pca, pc2_r, right_r16_idx),
    ):
        t1 = eye_pca['centered'] @ eye_pca['pc1']
        t2 = eye_pca['centered'] @ pc2_vec
        p1_1, p99_1 = np.percentile(t1, [1.0, 99.0])
        p1_2, p99_2 = np.percentile(t2, [1.0, 99.0])
        span_1 = float(p99_1 - p1_1)
        span_2 = float(p99_2 - p1_2)
        if span_1 <= 1e-12 or span_2 <= 1e-12:
            raise ValueError(
                f'Zero percentile span in {eye_name} eye: span_pc1={span_1}, span_pc2={span_2}'
            )
        q = np.stack([(t1 - p1_1) / span_1, (t2 - p1_2) / span_2], axis=1)
        eye_data[eye_name] = {
            'q': q,
            'graph_idx': eye_idx,
            'fw_ids': g.flywire_ids[eye_idx],
        }

    for pix in range(n_pix):
        row = pix // W
        col = pix % W
        if col < H_left:
            eye_name = 'left'
            c_eye = col
            eye_width = H_left
        else:
            eye_name = 'right'
            c_eye = W - 1 - col
            eye_width = H_right

        ed = eye_data[eye_name]
        # Single depth_res currently means a square W x W image; future rectangular grids use actual row count.
        px_center = np.array([(row + 0.5) / W, (c_eye + 0.5) / eye_width], dtype=np.float64)
        dists = np.linalg.norm(ed['q'] - px_center[None, :], axis=1)
        order = np.lexsort((ed['fw_ids'], dists))
        cand = order[:min(len(order), 2 * int(fanout))]

        for p_idx, p_name in enumerate(planes):
            c = int(n_imu_channels) + p_idx * n_pix + pix
            if p_name == 'depth':
                sel_local = cand[:min(len(cand), int(fanout))]
            elif p_name == 'on':
                sel_local = cand[0::2]
            else:
                sel_local = cand[1::2]
            if len(sel_local) == 0:
                raise ValueError(
                    f'Empty {p_name} channel at pixel ({row}, {col}) in {eye_name} eye '
                    f'(pool size {len(ed["graph_idx"])})'
                )
            sel = ed['graph_idx'][sel_local].astype(np.int32)
            d_sel = dists[sel_local]
            d_max = float(np.max(d_sel))
            if d_max <= 0.0:
                raw_w = np.ones(len(d_sel), dtype=np.float64)
            else:
                sigma = 0.5 * d_max
                raw_w = np.exp(-0.5 * (d_sel / sigma) ** 2)
            w = (raw_w * ((len(d_sel) * float(in_scale)) / float(raw_w.sum()))).astype(np.float32)

            chans.append(np.full(len(sel), c, dtype=np.int32))
            posts.append(sel)
            weights.append(w)

    chan_arr = np.concatenate(chans).astype(np.int32)
    post_arr = np.concatenate(posts).astype(np.int32)
    w_arr = np.concatenate(weights).astype(np.float32)
    order = np.lexsort((post_arr, chan_arr))
    chan_sorted = chan_arr[order]
    post_sorted = post_arr[order]
    w_sorted = w_arr[order]

    eye_plane_stats = _compute_plane_eye_stats(
        chan_sorted, post_sorted, int(n_imu_channels), W, planes,
        len(left_r16_idx), len(right_r16_idx),
    )
    diagnostics = {
        'ref_axis': ref_axis,
        'score_x': float(score_x),
        'score_z': float(score_z),
        'pc2_mirror_dot': pc2_mirror_dot,
        'warnings': diag_warnings,
        'eyes': {
            'left': {
                'n_eligible': int(len(left_r16_idx)),
                'pc1': [float(v) for v in left_pca['pc1']],
                'pc2': [float(v) for v in pc2_l],
                'eig_ratio': float(left_pca['eig_ratio']),
            },
            'right': {
                'n_eligible': int(len(right_r16_idx)),
                'pc1': [float(v) for v in right_pca['pc1']],
                'pc2': [float(v) for v in pc2_r],
                'eig_ratio': float(right_pca['eig_ratio']),
            },
        },
        'coverage': eye_plane_stats,
    }

    return RetinotopicMap(
        n_channels=int(n_channels),
        chan=chan_sorted,
        post=post_sorted,
        weight=w_sorted,
        pool=str(pool),
        fanout=int(fanout),
        imu_fanout=int(imu_fanout),
        seed=int(seed),
        n_imu_channels=int(n_imu_channels),
        depth_res=int(depth_res),
        in_scale=float(in_scale),
        retino_mode='spatial',
        sensor=str(sensor),
        diagnostics=diagnostics,
    )


# ---------------------------------------------------------------------------
# Control graphs
# ---------------------------------------------------------------------------

def degree_preserving_shuffle(g: HostGraph, seed=0) -> HostGraph:
    """Configuration-model shuffle.

    Postsynaptic endpoints are randomly re-matched to presynaptic endpoints, so
    every neuron keeps exactly its in-degree and out-degree. Sign and synapse
    count stay attached to the presynaptic side (sign is a property of the
    presynaptic neuron). Self-loops / multi-edges may appear; they are kept so
    that the edge count is identical.
    """
    rng = np.random.default_rng(seed)
    perm = rng.permutation(g.n_edges)
    out = HostGraph(n=g.n, pre=g.pre.copy(), post=g.post[perm].copy(),
                    sign=g.sign.copy(), count=g.count.copy(),
                    in_idx=g.in_idx.copy(), out_idx=g.out_idx.copy(),
                    flywire_ids=g.flywire_ids, name='shuffled', **_copy_pool_fields(g))
    return _sort_by_post(out)


def random_graph(g: HostGraph, seed=0) -> HostGraph:
    """Erdos-Renyi graph with the same N and E; signs follow the real
    presynaptic neuron's sign; counts are resampled from the real distribution."""
    rng = np.random.default_rng(seed)
    neuron_sign = np.ones(g.n, np.float32)
    neuron_sign[g.pre] = g.sign
    pre = rng.integers(0, g.n, g.n_edges).astype(np.int32)
    post = rng.integers(0, g.n, g.n_edges).astype(np.int32)
    out = HostGraph(n=g.n, pre=pre, post=post, sign=neuron_sign[pre],
                    count=rng.choice(g.count, g.n_edges).astype(np.float32),
                    in_idx=g.in_idx.copy(), out_idx=g.out_idx.copy(),
                    flywire_ids=g.flywire_ids, name='random', **_copy_pool_fields(g))
    return _sort_by_post(out)


def make_variant(g: HostGraph, variant: str, seed=0) -> HostGraph:
    if variant == 'connectome':
        return g
    if variant == 'shuffled':
        return degree_preserving_shuffle(g, seed)
    if variant == 'random':
        return random_graph(g, seed)
    raise ValueError(f'unknown graph variant {variant!r}')


# ---------------------------------------------------------------------------
# Small subgraph (for e-prop vs BPTT gradient tests)
# ---------------------------------------------------------------------------

def extract_subgraph(g: HostGraph, n_out=10, n_hidden=150, n_in=60, seed=0) -> HostGraph:
    """Induced subgraph keeping the sensory -> ... -> descending structure.

    Picks n_out descending neurons, their strongest presynaptic non-sensory
    partners (hidden), and sensory neurons presynaptic to that set.
    """
    rng = np.random.default_rng(seed)
    is_in = np.zeros(g.n, bool); is_in[g.in_idx] = True
    is_out = np.zeros(g.n, bool); is_out[g.out_idx] = True

    # descending neurons that receive at least some sensory input
    cand = g.out_idx[np.isin(g.out_idx, g.post[is_in[g.pre]])]
    outs = rng.choice(cand, size=min(n_out, len(cand)), replace=False)

    m = np.isin(g.post, outs) & ~is_in[g.pre] & ~is_out[g.pre]
    w = pd.Series(g.count[m]).groupby(g.pre[m]).sum().sort_values(ascending=False)
    hidden = w.index.to_numpy()[:n_hidden]

    tgt = np.concatenate([outs, hidden])
    m = np.isin(g.post, tgt) & is_in[g.pre]
    w = pd.Series(g.count[m]).groupby(g.pre[m]).sum().sort_values(ascending=False)
    ranked_inputs = w.index.to_numpy()
    ins = ranked_inputs[:n_in]
    if g.vis_sensory_side is not None and n_in >= 3:
        # Strongest direct DN partners can be entirely mechanosensory. Reserve
        # bilateral retinal input slots for the camera when sampling a debug graph.
        reserve = min(40, n_in // 3)
        visual = []
        for side in (-1, 1):
            pool = g.vis_sensory_idx[g.vis_sensory_side == side]
            connected = ranked_inputs[np.isin(ranked_inputs, pool)]
            remaining = np.setdiff1d(pool, connected)
            visual.extend(np.concatenate((connected, rng.permutation(remaining)))[:reserve])
        ins = np.concatenate((visual, ranked_inputs[~np.isin(ranked_inputs, visual)]))[:n_in].astype(np.int64)


    keep = np.concatenate([ins, hidden, outs]).astype(np.int64)
    remap = -np.ones(g.n, np.int64); remap[keep] = np.arange(len(keep))
    e = (remap[g.pre] >= 0) & (remap[g.post] >= 0)
    sub = HostGraph(
        n=len(keep),
        pre=remap[g.pre[e]].astype(np.int32), post=remap[g.post[e]].astype(np.int32),
        sign=g.sign[e].copy(), count=g.count[e].copy(),
        in_idx=np.arange(len(ins), dtype=np.int32),
        out_idx=np.arange(len(ins) + len(hidden), len(keep), dtype=np.int32),
        flywire_ids=g.flywire_ids[keep], name=f'{g.name}_sub')
    for index_name, side_name in (
        ('vis_sensory_idx', 'vis_sensory_side'),
        ('optic_idx', 'optic_side'),
        ('vproj_idx', 'vproj_side'),
        ('mechano_idx', None),
        ('wind_grav_idx', None),
        ('r16_idx', 'r16_side'),
    ):
        indices = getattr(g, index_name)
        if indices is None:
            continue
        local = remap[indices]
        retained = local >= 0
        setattr(sub, index_name, local[retained].astype(np.int32))
        if side_name and getattr(g, side_name) is not None:
            setattr(sub, side_name, getattr(g, side_name)[retained])
        if index_name == 'r16_idx' and g.r16_xyz_nm is not None:
            sub.r16_xyz_nm = g.r16_xyz_nm[retained].copy()
    return _sort_by_post(sub)


def random_small_graph(n=40, p=0.15, n_in=10, n_out=8, seed=0) -> HostGraph:
    rng = np.random.default_rng(seed)
    a = rng.random((n, n)) < p
    pre, post = np.nonzero(a)
    neuron_sign = np.where(rng.random(n) < 0.7, 1.0, -1.0).astype(np.float32)
    g = HostGraph(n=n, pre=pre.astype(np.int32), post=post.astype(np.int32),
                  sign=neuron_sign[pre], count=rng.integers(1, 10, len(pre)).astype(np.float32),
                  in_idx=np.arange(n_in, dtype=np.int32),
                  out_idx=np.arange(n - n_out, n, dtype=np.int32),
                  flywire_ids=np.arange(n, dtype=np.int64), name='random_small')
    return _sort_by_post(g)
