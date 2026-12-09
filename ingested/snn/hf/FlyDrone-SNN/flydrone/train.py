"""Train the connectome-topology SNN with e-prop to fly a drone (imitation of PID).

Example (Colab, A100/L4, clean depth + retinotopic sensory):
    cd /content/drive/MyDrive/FlyDrone-SNN
    python -m flydrone.train --data fly-brain/data \
        --ann data_ext/flywire_neuron_annotations.tsv \
        --ckpt flydrone/ckpt/city_depth_retino_sensory \
        --city --sensor depth --clean --input_map retinotopic --input_pool sensory \
        --act rpm --n_envs 16 --episodes 40 --ctrl_steps 400 --dagger_episodes 20

Quick smoke test on a small subgraph (CPU OK):
    python -m flydrone.train --subgraph --episodes 2 --ctrl_steps 20 --n_envs 2
"""
from __future__ import annotations

import os
os.environ.setdefault('XLA_PYTHON_CLIENT_PREALLOCATE', 'false')

import argparse
import json
import pickle
import time
from pathlib import Path

import numpy as np
import jax
import jax.numpy as jnp
import optax

try:
    import cupy as cp
except ImportError:
    cp = None

from flydrone.graph import (
    RetinotopicMap,
    build_retinotopic_map,
    extract_subgraph,
    load_connectome,
    make_variant,
    saved_retino_mode,
)
from flydrone import snn
from flydrone.config import parse_with_yaml_config
from flydrone.tracking import ExperimentTracker, sync_directory, write_meta
from flydrone.envs import (
    DEPTH_RENDER_RES,
    DEPTH_RES,
    DroneBatch,
    FakeDroneBatch,
    N_IMU_DEPTH,
    N_INPUTS,
    STREET_SPAWNS,
    VALID_SENSORS,
    encode_obs,
    num_inputs,
)


_SCATTER_BATCH_CUDA = r"""
extern "C" __global__ void scatter_spikes_batch(
    const float* __restrict__ z_del,
    const int* __restrict__ pre_ptr,
    const int* __restrict__ post_csc,
    const float* __restrict__ w_csc,
    float* __restrict__ syn,
    int n,
    int B) {
    int tid = blockIdx.x * blockDim.x + threadIdx.x;
    int i = tid >> 5;
    if (i >= n) return;
    int lane = threadIdx.x & 31;
    const float* zi = z_del + (long long)i * B;
    bool any = false;
    for (int b = 0; b < B; b++) {
        if (zi[b] > 0.0f) {
            any = true;
            break;
        }
    }
    if (!any) return;
    int start = pre_ptr[i];
    int end = pre_ptr[i + 1];
    for (int e = start + lane; e < end; e += 32) {
        float w = w_csc[e];
        int p = post_csc[e];
        float* syn_p = syn + (long long)p * B;
        for (int b = 0; b < B; b++) {
            if (zi[b] > 0.0f) {
                atomicAdd(&syn_p[b], w * zi[b]);
            }
        }
    }
}
"""

_LIF_EPROP_CUDA = r"""
extern "C" __global__ void lif_eprop_step(
    float* __restrict__ u,
    float* __restrict__ g,
    float* __restrict__ z,
    float* __restrict__ zbuf_slot,
    int* __restrict__ ref,
    float* __restrict__ syn,
    const float* __restrict__ inp,
    float* __restrict__ zs,
    float* __restrict__ zm,
    float* __restrict__ psi_out,
    float alpha,
    float beta,
    float gamma,
    int refrac_steps,
    int nB) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx >= nB) return;
    float z_prev = z[idx];
    float z_del = zbuf_slot[idx];
    int r_prev = ref[idx];
    float not_ref = (r_prev == 0) ? 1.0f : 0.0f;

    float gi = alpha * g[idx] + syn[idx] + inp[idx];
    float ui = beta * u[idx] + (1.0f - beta) * gi - z_prev;
    float zi = (ui > 1.0f && r_prev == 0) ? 1.0f : 0.0f;
    ref[idx] = (zi > 0.0f) ? refrac_steps : (r_prev > 0 ? r_prev - 1 : 0);

    float psi_i = gamma * fmaxf(0.0f, 1.0f - fabsf(ui - 1.0f)) * not_ref;
    float zsi = alpha * zs[idx] + z_del;
    float zmi = beta * zm[idx] + (1.0f - beta) * zsi;

    g[idx] = gi;
    u[idx] = ui;
    z[idx] = zi;
    zbuf_slot[idx] = zi;
    syn[idx] = 0.0f;
    zs[idx] = zsi;
    zm[idx] = zmi;
    psi_out[idx] = psi_i;
}
"""

_SPATIAL_BACKPROP_CUDA = r"""
extern "C" __global__ void spatial_backprop(
    const int* __restrict__ post_ptr,
    const int* __restrict__ pre_csr,
    const float* __restrict__ w_csr,
    const float* __restrict__ m_back,
    float* __restrict__ L_out,
    float gain,
    int n,
    int B) {
    int tid = blockIdx.x * blockDim.x + threadIdx.x;
    int j = tid >> 5;
    if (j >= n) return;
    int lane = threadIdx.x & 31;
    const float* mj = m_back + (long long)j * B;
    bool any = false;
    for (int b = 0; b < B; b++) {
        if (mj[b] != 0.0f) {
            any = true;
            break;
        }
    }
    if (!any) return;
    int start = post_ptr[j];
    int end = post_ptr[j + 1];
    for (int e = start + lane; e < end; e += 32) {
        float gw = gain * w_csr[e];
        float* out_p = L_out + (long long)pre_csr[e] * B;
        for (int b = 0; b < B; b++) {
            float mval = mj[b];
            if (mval != 0.0f) {
                atomicAdd(&out_p[b], gw * mval);
            }
        }
    }
}
"""

_ACCUM_THETA_GRAD_CUDA = r"""
extern "C" __global__ void accum_theta_grad(
    const int* __restrict__ pre_csr,
    const int* __restrict__ post_csr,
    const float* __restrict__ sign_csr,
    const signed char* __restrict__ m_nonzero,
    const float* __restrict__ M_T,
    const float* __restrict__ Z_T,
    float* __restrict__ g_theta,
    int E,
    int TB) {
    int e = blockIdx.x * blockDim.x + threadIdx.x;
    if (e >= E) return;
    int post = post_csr[e];
    if (!m_nonzero[post]) return;
    const float* m_row = M_T + (long long)post * TB;
    const float* z_row = Z_T + (long long)pre_csr[e] * TB;
    float acc = 0.0f;
    if ((TB & 3) == 0) {
        const float4* m4 = reinterpret_cast<const float4*>(m_row);
        const float4* z4 = reinterpret_cast<const float4*>(z_row);
        int TB4 = TB >> 2;
        for (int k = 0; k < TB4; k++) {
            float4 mv = m4[k];
            float4 zv = z4[k];
            acc += mv.x * zv.x + mv.y * zv.y + mv.z * zv.z + mv.w * zv.w;
        }
    } else {
        for (int k = 0; k < TB; k++) {
            acc += m_row[k] * z_row[k];
        }
    }
    g_theta[e] += sign_csr[e] * acc;
}
"""

_ACCUM_THETA_GRAD_FILTERED_CUDA = r"""
extern "C" __global__ void accum_theta_grad_filtered(
    const int* __restrict__ pre_csr,
    const int* __restrict__ post_csr,
    const float* __restrict__ sign_csr,
    const signed char* __restrict__ p_nonzero,
    const float* __restrict__ L_carry,
    const float* __restrict__ M_T,
    const float* __restrict__ P_T,
    const float* __restrict__ Z_T,
    float* __restrict__ e_th,
    float* __restrict__ g_theta,
    float kappa_T,
    int E,
    int n_sub,
    int B) {
    int e = blockIdx.x * blockDim.x + threadIdx.x;
    if (e >= E) return;
    int post = post_csr[e];
    int pre = pre_csr[e];
    int TB = n_sub * B;
    float* eth_row = e_th + (long long)e * B;
    const float* lc_row = L_carry + (long long)post * B;

    float grad_acc = 0.0f;
    for (int b = 0; b < B; b++) {
        grad_acc += lc_row[b] * eth_row[b];
    }

    if (!p_nonzero[post]) {
        for (int b = 0; b < B; b++) {
            eth_row[b] *= kappa_T;
        }
        g_theta[e] += sign_csr[e] * grad_acc;
        return;
    }

    const float* m_row = M_T + (long long)post * TB;
    const float* p_row = P_T + (long long)post * TB;
    const float* z_row = Z_T + (long long)pre * TB;

    if (B <= 16) {
        float eb[16];
        for (int b = 0; b < B; b++) {
            eb[b] = kappa_T * eth_row[b];
        }
        for (int s = 0; s < n_sub; s++) {
            int off = s * B;
            for (int b = 0; b < B; b++) {
                float zv = z_row[off + b];
                grad_acc += m_row[off + b] * zv;
                eb[b] += p_row[off + b] * zv;
            }
        }
        for (int b = 0; b < B; b++) {
            eth_row[b] = eb[b];
        }
    } else {
        for (int b = 0; b < B; b++) {
            float eb = kappa_T * eth_row[b];
            for (int s = 0; s < n_sub; s++) {
                int idx = s * B + b;
                float zv = z_row[idx];
                grad_acc += m_row[idx] * zv;
                eb += p_row[idx] * zv;
            }
            eth_row[b] = eb;
        }
    }
    g_theta[e] += sign_csr[e] * grad_acc;
}
"""


class GPUEpropRunner:
    """CuPy CUDA e-prop trainer for the connectome SNN."""

    def __init__(self, g, cfg: snn.SNNConfig, batch: int, seed: int = 0,
                 input_map: RetinotopicMap | None = None):
        self.cfg = cfg
        self.n = int(cfg.n)
        self.B = int(batch)
        self.C = int(cfg.n_inputs)
        self.A = int(cfg.n_actions)
        self.S = len(g.in_idx)
        self.D = len(g.out_idx)
        self.E = int(g.n_edges)
        self.delay_steps = int(cfg.delay_steps)
        self.refrac_steps = int(cfg.refrac_steps)
        self.alpha = np.float32(cfg.alpha)
        self.beta = np.float32(cfg.beta)
        self.kappa = np.float32(cfg.kappa)
        self.gamma = np.float32(cfg.gamma)
        self.spatial_gain = np.float32(cfg.spatial_gain)
        self.is_retinotopic = (cfg.input_map == 'retinotopic')
        self.action_weights = (
            cp.asarray(cfg.action_weights, dtype=cp.float32)[:, None]
            if cfg.action_weights is not None else None
        )

        perm = np.argsort(g.pre, kind='stable').astype(np.int32)
        pre_ptr = np.searchsorted(g.pre[perm], np.arange(self.n + 1)).astype(np.int32)
        self.pre_ptr = cp.asarray(pre_ptr)
        self.post_csc = cp.asarray(g.post[perm].astype(np.int32))
        self.edge_csc = cp.asarray(perm)

        post_ptr = np.searchsorted(g.post, np.arange(self.n + 1)).astype(np.int32)
        self.post_ptr = cp.asarray(post_ptr)
        self.pre_csr = cp.asarray(g.pre.astype(np.int32))
        self.post_csr = cp.asarray(g.post.astype(np.int32))
        self.sign_csr = cp.asarray(g.sign.astype(np.float32))

        self.in_idx = cp.asarray(g.in_idx.astype(np.int32))
        self.out_idx = cp.asarray(g.out_idx.astype(np.int32))
        if self.is_retinotopic:
            if input_map is None:
                raise ValueError('input_map is required for retinotopic GPUEpropRunner')
            self.K = int(len(input_map.chan))
            self.in_map_chan = cp.asarray(input_map.chan, dtype=cp.int32)
            self.in_map_post = cp.asarray(input_map.post, dtype=cp.int32)
            self.in_map_w = cp.asarray(input_map.weight, dtype=cp.float32)

        if cfg.learning_signal == 'random':
            rng = np.random.default_rng(seed + 12345)
            b = rng.normal(0, 1 / np.sqrt(self.D), (self.A, self.n)).astype(np.float32)
            self.b_rand = cp.asarray(b)
            is_out = np.zeros((self.n, 1), dtype=np.float32)
            is_out[g.out_idx] = 1.0
            self.non_out_mask = cp.asarray(1.0 - is_out)

        self.u = cp.zeros((self.n, self.B), cp.float32)
        self.g = cp.zeros((self.n, self.B), cp.float32)
        self.z = cp.zeros((self.n, self.B), cp.float32)
        self.zs = cp.zeros((self.n, self.B), cp.float32)
        self.zm = cp.zeros((self.n, self.B), cp.float32)
        self.zbuf = cp.zeros((self.delay_steps, self.n, self.B), cp.float32)
        self.ptr = 0
        self.ref = cp.zeros((self.n, self.B), cp.int32)
        self.y = cp.zeros((self.A, self.B), cp.float32)
        self.xs = cp.zeros((self.C, self.B), cp.float32)
        self.xm = cp.zeros((self.C, self.B), cp.float32)
        self.zk = cp.zeros((self.D, self.B), cp.float32)
        self.tb = cp.zeros((self.B,), cp.float32)
        if self.is_retinotopic:
            self.e_in = cp.zeros((self.K, self.B), cp.float32)
        else:
            self.e_in = cp.zeros((self.S, self.C, self.B), cp.float32)
        self.e_th = cp.zeros((self.E if cfg.filter_eligibility else 1, self.B), cp.float32)

        self.syn = cp.zeros((self.n, self.B), cp.float32)
        self.inp = cp.zeros((self.n, self.B), cp.float32)
        self.psi = cp.zeros((self.n, self.B), cp.float32)
        self.L0 = cp.zeros((self.n, self.B), cp.float32)
        self.L = cp.zeros((self.n, self.B), cp.float32)
        self.L_new = cp.zeros((self.n, self.B), cp.float32)
        self.m_back = cp.zeros((self.n, self.B), cp.float32)

        self.G = {
            'theta': cp.zeros((self.E,), cp.float32),
            'w_out': cp.zeros((self.A, self.D), cp.float32),
            'b_out': cp.zeros((self.A,), cp.float32),
        }
        if self.is_retinotopic:
            self.G['g_in'] = cp.zeros((self.C,), cp.float32)
        else:
            self.G['w_in'] = cp.zeros((self.S, self.C), cp.float32)

        self.loss = cp.zeros((), cp.float32)
        self.loss_full = cp.zeros((), cp.float32)
        self.loss_diff = cp.zeros((), cp.float32)
        self.nspk = cp.zeros((), cp.float32)
        self._hist_steps = 0

        self.scatter_kernel = cp.RawKernel(_SCATTER_BATCH_CUDA, 'scatter_spikes_batch')
        self.lif_kernel = cp.RawKernel(_LIF_EPROP_CUDA, 'lif_eprop_step')
        self.spatial_kernel = cp.RawKernel(_SPATIAL_BACKPROP_CUDA, 'spatial_backprop')
        self.accum_kernel = cp.RawKernel(_ACCUM_THETA_GRAD_CUDA, 'accum_theta_grad')
        self.accum_filtered_kernel = cp.RawKernel(_ACCUM_THETA_GRAD_FILTERED_CUDA, 'accum_theta_grad_filtered')
        self.block_size = 256
        self.grid_warp = ((self.n * 32) + self.block_size - 1) // self.block_size
        self.grid_nB = (self.n * self.B + self.block_size - 1) // self.block_size
        self.grid_E = (self.E + self.block_size - 1) // self.block_size

    def _ensure_hist(self, n_sub: int):
        if self._hist_steps != n_sub:
            self.L_hist = cp.empty((n_sub, self.n, self.B), cp.float32)
            self.psi_hist = cp.empty((n_sub, self.n, self.B), cp.float32)
            self.zm_hist = cp.empty((n_sub, self.n, self.B), cp.float32)
            k_f = float(self.kappa)
            self._k_pow = cp.asarray(
                [k_f ** (n_sub - 1 - s) for s in range(n_sub)], dtype=cp.float32
            )[:, None, None]
            self._kappa_T = np.float32(k_f ** n_sub)
            self._hist_steps = n_sub

    def sync_params(self, params):
        self.theta = cp.asarray(np.asarray(params['theta'], dtype=np.float32))
        if self.is_retinotopic:
            self.g_in = cp.asarray(np.asarray(params['g_in'], dtype=np.float32))
        else:
            self.w_in = cp.asarray(np.asarray(params['w_in'], dtype=np.float32))
        self.w_out = cp.asarray(np.asarray(params['w_out'], dtype=np.float32))
        self.b_out = cp.asarray(np.asarray(params['b_out'], dtype=np.float32))
        self.w_csr = self.sign_csr * self.theta
        self.w_csc = self.w_csr[self.edge_csc]

    def reset_slots(self, mask):
        mask_np = np.asarray(mask, dtype=bool)
        if not mask_np.any():
            return
        per_sample = (self.u, self.g, self.z, self.zs, self.zm, self.zbuf,
                      self.ref, self.y, self.xs, self.xm, self.zk, self.tb,
                      self.e_in, self.e_th)
        if mask_np.all():
            for arr in per_sample:
                arr.fill(0)
            return
        keep_f = cp.asarray((~mask_np).astype(np.float32))
        keep_i = cp.asarray((~mask_np).astype(np.int32))
        for arr in per_sample:
            arr *= keep_i if arr.dtype == cp.int32 else keep_f

    def take_grads(self):
        G_host = {k: jnp.asarray(cp.asnumpy(v)) for k, v in self.G.items()}
        stats = {
            'loss': float(self.loss),
            'loss_full': float(self.loss_full),
            'loss_diff': float(self.loss_diff),
            'nspk': float(self.nspk),
        }
        for v in self.G.values():
            v.fill(0)
        self.loss.fill(0)
        self.loss_full.fill(0)
        self.loss_diff.fill(0)
        self.nspk.fill(0)
        return G_host, stats

    def run_chunk(self, x_np: np.ndarray, ystar_T_np: np.ndarray, lw_np: np.ndarray,
                  n_sub: int, learn: bool = True, diff_only: bool = False) -> np.ndarray:
        if learn:
            self._ensure_hist(n_sub)
        x = cp.asarray(x_np, dtype=cp.float32)
        ystar = cp.asarray(ystar_T_np, dtype=cp.float32)
        lw = cp.asarray(lw_np, dtype=cp.float32)
        if self.is_retinotopic:
            self.inp.fill(0)
            edge_curr = (self.in_map_w * self.g_in[self.in_map_chan])[:, None] * x[self.in_map_chan]
            cp.add.at(self.inp, self.in_map_post, edge_curr)
        else:
            self.inp[self.in_idx] = self.w_in @ x

        a, b, k = self.alpha, self.beta, self.kappa
        one_minus_b = np.float32(1.0) - b
        one_minus_k = np.float32(1.0) - k
        n_i32 = np.int32(self.n)
        B_i32 = np.int32(self.B)
        nB_i32 = np.int32(self.n * self.B)
        ref_i32 = np.int32(self.refrac_steps)
        mode = self.cfg.learning_signal

        for t in range(n_sub):
            z_del = self.zbuf[self.ptr]
            self.scatter_kernel(
                (self.grid_warp,), (self.block_size,),
                (z_del, self.pre_ptr, self.post_csc, self.w_csc, self.syn, n_i32, B_i32),
            )
            self.lif_kernel(
                (self.grid_nB,), (self.block_size,),
                (self.u, self.g, self.z, z_del, self.ref, self.syn, self.inp,
                 self.zs, self.zm, self.psi, a, b, self.gamma, ref_i32, nB_i32),
            )
            self.ptr = (self.ptr + 1) % self.delay_steps
            z_out = self.z[self.out_idx]
            self.zk = k * self.zk + one_minus_k * z_out
            self.y = k * self.y + one_minus_k * (self.w_out @ z_out + self.b_out[:, None])
            delta_raw = (self.y - ystar) * lw[None, :]
            delta_weighted = delta_raw * self.action_weights if self.action_weights is not None else delta_raw
            delta_diff = delta_raw - cp.mean(delta_raw, axis=0, keepdims=True)
            delta = delta_diff if diff_only else delta_weighted
            loss_full_step = 0.5 * cp.sum(delta_raw ** 2)
            loss_diff_step = 0.5 * cp.sum(delta_diff ** 2)
            self.loss_full += loss_full_step
            self.loss_diff += loss_diff_step
            self.loss += loss_diff_step if diff_only else loss_full_step
            self.nspk += cp.sum(self.z)

            if learn:
                self.xs = a * self.xs + x
                self.xm = b * self.xm + one_minus_b * self.xs
                self.tb = k * self.tb + one_minus_k
                if self.is_retinotopic:
                    self.e_in *= k
                    self.e_in += self.psi[self.in_map_post] * (self.in_map_w[:, None] * self.xm[self.in_map_chan])
                else:
                    psi_in = self.psi[self.in_idx]
                    self.e_in *= k
                    self.e_in += psi_in[:, None, :] * self.xm[None, :, :]

                self.L0.fill(0)
                self.L0[self.out_idx] = one_minus_k * (self.w_out.T @ delta)
                if mode == 'eprop':
                    L_cur = self.L0
                elif mode == 'random':
                    L_cur = self.L0 + self.non_out_mask * (one_minus_k * (self.b_rand.T @ delta))
                elif mode == 'spatial':
                    cp.copyto(self.L, self.L0)
                    for _ in range(self.cfg.spatial_hops):
                        cp.multiply(self.psi, self.L, out=self.m_back)
                        cp.copyto(self.L_new, self.L0)
                        self.spatial_kernel(
                            (self.grid_warp,), (self.block_size,),
                            (self.post_ptr, self.pre_csr, self.w_csr, self.m_back,
                             self.L_new, self.spatial_gain, n_i32, B_i32),
                        )
                        self.L, self.L_new = self.L_new, self.L
                    L_cur = self.L
                else:
                    raise ValueError(mode)

                if self.is_retinotopic:
                    edge_g = cp.sum(L_cur[self.in_map_post] * self.e_in, axis=1)
                    cp.add.at(self.G['g_in'], self.in_map_chan, edge_g)
                else:
                    self.G['w_in'] += cp.einsum('sb,scb->sc', L_cur[self.in_idx], self.e_in)
                self.G['w_out'] += delta @ self.zk.T
                self.G['b_out'] += delta @ self.tb

                cp.copyto(self.L_hist[t], L_cur)
                cp.copyto(self.psi_hist[t], self.psi)
                cp.copyto(self.zm_hist[t], self.zm)

        if learn:
            TB = n_sub * self.B
            Z_T = cp.ascontiguousarray(self.zm_hist.transpose(1, 0, 2)).reshape(self.n, TB)
            if self.cfg.filter_eligibility:
                for s in range(n_sub - 2, -1, -1):
                    self.L_hist[s] += k * self.L_hist[s + 1]
                L_carry = cp.ascontiguousarray(k * self.L_hist[0])
                P_T = cp.ascontiguousarray(
                    (self.psi_hist * self._k_pow).transpose(1, 0, 2)
                ).reshape(self.n, TB)
                p_nonzero = cp.any(P_T != 0, axis=1).astype(cp.int8)
                self.psi_hist *= self.L_hist
                M_T = cp.ascontiguousarray(self.psi_hist.transpose(1, 0, 2)).reshape(self.n, TB)
                self.accum_filtered_kernel(
                    (self.grid_E,), (self.block_size,),
                    (self.pre_csr, self.post_csr, self.sign_csr, p_nonzero,
                     L_carry, M_T, P_T, Z_T, self.e_th, self.G['theta'],
                     self._kappa_T, np.int32(self.E), np.int32(n_sub), B_i32),
                )
            else:
                self.psi_hist *= self.L_hist
                M_T = cp.ascontiguousarray(self.psi_hist.transpose(1, 0, 2)).reshape(self.n, TB)
                m_nonzero = cp.any(M_T != 0, axis=1).astype(cp.int8)
                self.accum_kernel(
                    (self.grid_E,), (self.block_size,),
                    (self.pre_csr, self.post_csr, self.sign_csr, m_nonzero, M_T, Z_T,
                     self.G['theta'], np.int32(self.E), np.int32(TB)),
                )

        return cp.asnumpy(self.y).T


def _gpu_name() -> str | None:
    if cp is None:
        return None
    try:
        if cp.cuda.runtime.getDeviceCount() > 0:
            name = cp.cuda.runtime.getDeviceProperties(0)['name']
            return name.decode() if isinstance(name, bytes) else str(name)
    except Exception:
        return None
    return None


def parse():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', default='fly-brain/data')
    ap.add_argument('--ann', default='data_ext/flywire_neuron_annotations.tsv')
    ap.add_argument('--ckpt', default='flydrone/ckpt/run')
    ap.add_argument('--variant', default='connectome', choices=['connectome', 'shuffled', 'random'])
    ap.add_argument('--mode', default='spatial', choices=['eprop', 'random', 'spatial'])
    ap.add_argument('--spatial_hops', type=int, default=3)
    ap.add_argument('--spatial_gain', type=float, default=2.0)
    ap.add_argument('--no_filter_elig', action='store_true',
                    help='drop per-synapse readout-filtered trace (halves memory, approximation)')
    ap.add_argument('--act', default='one_d_rpm', choices=['one_d_rpm', 'rpm'])
    ap.add_argument('--n_envs', type=int, default=16)
    ap.add_argument('--episodes', type=int, default=300)
    ap.add_argument('--ctrl_steps', type=int, default=None, help='control steps per episode')
    ap.add_argument('--ctrl_freq', type=int, default=50)
    ap.add_argument('--dt', type=float, default=1.0)
    ap.add_argument('--lr', type=float, default=1e-3)
    ap.add_argument('--lr_theta', type=float, default=3e-4)
    ap.add_argument('--grad_clip', type=float, default=1.0)
    ap.add_argument('--update_every', type=int, default=10, help='control steps between updates')
    ap.add_argument('--dagger_episodes', type=int, default=100,
                    help='teacher-execution probability decays 1 -> 0 over this many episodes')
    ap.add_argument('--eval_every', type=int, default=10)
    ap.add_argument('--w_scale_x', type=float, default=1.0)
    ap.add_argument('--in_scale', type=float, default=0.5)
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--subgraph', action='store_true', help='debug on a small subgraph')
    ap.add_argument('--fake_env', action='store_true', help='smoke test without pybullet')
    ap.add_argument('--city', action='store_true', help='train in 3D city')
    ap.add_argument('--init_ckpt', default=None, help='initialize weights from an existing checkpoint')
    ap.add_argument('--cpu', action='store_true', help='force JAX CPU training instead of CuPy GPU')

    # Phase 1 & 4: sensor, camera, noise, spawns
    ap.add_argument('--sensor', default='depth', choices=list(VALID_SENSORS))
    ap.add_argument('--teacher_speed', type=float, default=1.0,
                    help='teacher horizontal speed multiplier (0.0 for Stage 1 hover)')
    ap.add_argument('--agl_tol', type=float, default=0.35,
                    help='target AGL (2.0 m) tolerance for Stage 1 hover dwell metric')
    ap.add_argument('--depth_res', type=int, default=DEPTH_RES)
    ap.add_argument('--depth_render_res', type=int, default=DEPTH_RENDER_RES)
    ap.add_argument('--depth_renderer', default='auto', choices=['auto', 'tiny', 'egl', 'raycast'])
    ap.add_argument('--camera_every', type=int, default=1)
    ap.add_argument('--depth_noise_std', type=float, default=0.0)
    ap.add_argument('--depth_dropout', type=float, default=0.0)
    ap.add_argument('--init_pos_noise', type=float, default=0.0)
    ap.add_argument('--init_rpy_noise', type=float, default=0.0)
    ap.add_argument('--wind_std', type=float, default=0.0)
    ap.add_argument('--spawns', default='train', choices=['train', 'held_out', 'all'])

    # Phase 2: clean training switches
    ap.add_argument('--clean', action='store_true', help='disable all city training crutches')
    ap.add_argument('--no_diff_only', action='store_true')
    ap.add_argument('--no_subspace', action='store_true')
    ap.add_argument('--unfreeze_all', action='store_true')
    ap.add_argument('--no_loss_mask', action='store_true')
    ap.add_argument('--no_teleports', action='store_true')
    ap.add_argument('--no_w0_anchor', action='store_true')

    # Phase 3: retinotopic sparse input map & readout ablation
    ap.add_argument('--input_map', default='retinotopic', choices=['dense', 'retinotopic'])
    ap.add_argument('--input_pool', default='sensory', choices=['sensory'])
    ap.add_argument('--retino_mode', default='spatial', choices=['spatial'])
    ap.add_argument('--retino_fanout', type=int, default=40)
    ap.add_argument('--retino_imu_fanout', type=int, default=60)
    ap.add_argument('--freeze_w_out', action='store_true', help='keep random w_out and b_out fixed')

    # P0 infrastructure: YAML config & automatic checkpoint sync (e.g. Google Drive)
    ap.add_argument('--config', type=str, default=None, help='YAML experiment config file')
    ap.add_argument('--sync_dir', type=str, default=None, help='optional directory to mirror checkpoints/logs')
    return parse_with_yaml_config(ap)


def get_training_switches(args) -> dict[str, bool]:
    clean = bool(getattr(args, 'clean', False))
    return {
        'no_diff_only': clean or bool(getattr(args, 'no_diff_only', False)),
        'no_subspace': clean or bool(getattr(args, 'no_subspace', False)),
        'unfreeze_all': clean or bool(getattr(args, 'unfreeze_all', False)),
        'no_loss_mask': clean or bool(getattr(args, 'no_loss_mask', False)),
        'no_teleports': clean or bool(getattr(args, 'no_teleports', False)),
        'no_w0_anchor': clean or bool(getattr(args, 'no_w0_anchor', False)),
        'freeze_w_out': bool(getattr(args, 'freeze_w_out', False)),
    }


def resolve_clean_flags(args):
    """Expand --clean into the individual switch attributes on args."""
    sw = get_training_switches(args)
    for k, v in sw.items():
        setattr(args, k, v)
    return args


def build_model(args, saved_imap=None):
    d = Path(args.data)
    g = load_connectome(d / '2025_Completeness_783.csv', d / '2025_Connectivity_783.parquet', args.ann)
    g = make_variant(g, args.variant, args.seed)
    if getattr(args, 'subgraph', False):
        g = extract_subgraph(g, n_out=50, n_hidden=2000, n_in=500, seed=args.seed)
    print(g.summary(), flush=True)
    is_city = bool(getattr(args, 'city', False))
    sensor = getattr(args, 'sensor', 'depth')
    depth_res = int(getattr(args, 'depth_res', DEPTH_RES))
    n_actions = 4 if args.act == 'rpm' else 1
    n_inputs = num_inputs(is_city, sensor, depth_res)
    input_map_kind = getattr(args, 'input_map', 'retinotopic')
    imap = None
    if input_map_kind == 'retinotopic':
        if saved_imap is not None:
            if isinstance(saved_imap, RetinotopicMap):
                if 'retino_mode' not in saved_imap.__dict__:
                    saved_imap.__setstate__(saved_imap.__dict__)
                imap = saved_imap
            else:
                imap = RetinotopicMap.from_dict(saved_imap)
        else:
            n_imu = N_IMU_DEPTH if is_city else N_INPUTS
            imap = build_retinotopic_map(
                g,
                n_channels=n_inputs,
                n_imu_channels=n_imu,
                depth_res=depth_res,
                pool=getattr(args, 'input_pool', 'sensory'),
                fanout=int(getattr(args, 'retino_fanout', 40)),
                imu_fanout=int(getattr(args, 'retino_imu_fanout', 60)),
                in_scale=float(args.in_scale),
                seed=int(args.seed),
                sensor=sensor,
                retino_mode=getattr(args, 'retino_mode', 'spatial'),
            )
    cfg = snn.SNNConfig(
        n=g.n,
        n_inputs=n_inputs,
        n_actions=n_actions,
        dt=args.dt,
        learning_signal=args.mode,
        spatial_hops=args.spatial_hops,
        spatial_gain=args.spatial_gain,
        filter_eligibility=not getattr(args, 'no_filter_elig', False),
        w_scale=0.275 / 7 * args.w_scale_x,
        in_scale=args.in_scale,
        input_map=input_map_kind,
        in_map_edges=len(imap.chan) if imap is not None else 0,
    )
    return g, cfg, imap


def build(args):
    g, cfg, _ = build_model(args)
    return g, cfg


def make_optimizer(args, params=None):
    keys = tuple(params.keys()) if params is not None else ('theta', 'w_in', 'w_out', 'b_out')
    labels = {k: ('theta' if k == 'theta' else 'other') for k in keys}
    grad_clip = float(getattr(args, 'grad_clip', 1.0))
    return optax.chain(
        optax.clip_by_global_norm(grad_clip),
        optax.multi_transform(
            {'theta': optax.adam(args.lr_theta), 'other': optax.adam(args.lr)},
            labels,
        ),
    )


def make_opt_step(opt):
    @jax.jit
    def _step(G, opt_state, params, norm):
        G = jax.tree_util.tree_map(lambda v: v * norm, G)
        upd, opt_state = opt.update(G, opt_state, params)
        params = snn.project(optax.apply_updates(params, upd))
        return params, opt_state
    return _step


@jax.jit
def _reset_slots(st, mask):
    return snn.reset_slots(st, mask)


def _apply_adam_step(G, opt, opt_state, params, norm, opt_step=None):
    if opt_step is not None:
        return opt_step(G, opt_state, params, norm)
    G_scaled = jax.tree_util.tree_map(lambda v: v * norm, G)
    upd, opt_state = opt.update(G_scaled, opt_state, params)
    return snn.project(optax.apply_updates(params, upd)), opt_state


def run_episode(args, cfg, params, dg, st, env, opt, opt_state, beta, learn, n_sub, rng,
                runner=None, opt_step=None, sensory_basis=None, city_mom=None,
                init_params_ref=None):
    steps_arr = jnp.zeros((n_sub,), jnp.int32)
    obs = env.reset()
    if runner is not None:
        runner.reset_slots(np.ones((env.n,), bool))
    else:
        st = _reset_slots(st, jnp.ones((env.n,), bool))
    T = args.ctrl_steps or env.max_steps
    lw_np = np.ones((env.n,), np.float32)
    lw = jnp.asarray(lw_np)
    is_city = bool(getattr(args, 'city', False))
    sensor = getattr(args, 'sensor', 'depth') if is_city else 'hover'
    agl_tol = float(getattr(args, 'agl_tol', 0.35))
    sw = get_training_switches(args)
    use_diff_only = bool(is_city and learn and not sw['no_diff_only'])
    cfg_run = snn.with_mode(cfg, diff_only=use_diff_only)
    params_start = {
        k: np.asarray(v, dtype=np.float32).copy() for k, v in params.items()
    } if learn else None

    alive = np.ones((env.n,), dtype=bool)
    survival_steps = np.zeros((env.n,), dtype=np.int32)
    crashed_any = np.zeros((env.n,), dtype=bool)
    cur_hover_streak = np.zeros((env.n,), dtype=np.int32)
    max_hover_streak = np.zeros((env.n,), dtype=np.int32)
    teacher_progress = np.zeros((env.n,), dtype=np.float64)

    teleport_warmup = 0
    log = {'loss': 0.0, 'loss_full': 0.0, 'loss_diff': 0.0, 'nspk': 0.0, 'dist': [], 'updates': 0}
    for k in range(T):
        if is_city and learn:
            if (not sw['no_teleports']) and beta > 0.1 and k % 25 == 10 and hasattr(env, '_p'):
                for i in range(env.n):
                    e = env.envs[i]
                    sx, sy, sz = STREET_SPAWNS[int(rng.integers(0, len(STREET_SPAWNS)))]
                    ang = float(rng.uniform(0, 2 * np.pi))
                    rad = float(rng.uniform(1.5, 4.5))
                    env._p.resetBasePositionAndOrientation(
                        e.DRONE_IDS[0],
                        [sx + rad * np.cos(ang), sy + rad * np.sin(ang), sz + 2.0],
                        [0.0, 0.0, 0.0, 1.0],
                        physicsClientId=e.CLIENT,
                    )
                    env._p.resetBaseVelocity(
                        e.DRONE_IDS[0], [0.0, 0.0, 0.0], [0.0, 0.0, 0.0],
                        physicsClientId=e.CLIENT,
                    )
                    e._updateAndStoreKinematicInformation()
                    env.ground_z[i] = sz
                    env.ctrls[i].reset()
                    env._scan_city(i)
                    if env.ray_dists[i].min() < 1.0 or env.agl[i] < 1.0 or env.agl[i] > 3.5:
                        env._reset_one(i)
                obs = env.observe()
                if runner is not None:
                    runner.reset_slots(np.ones((env.n,), bool))
                else:
                    st = _reset_slots(st, jnp.ones((env.n,), bool))
                teleport_warmup = 2
            if (not sw['no_loss_mask']) and hasattr(env, 'agl'):
                lw_np = (env.agl > 1.3).astype(np.float32)
            else:
                lw_np = np.ones((env.n,), np.float32)
            if teleport_warmup > 0:
                lw_np = np.zeros((env.n,), np.float32)
                teleport_warmup -= 1
            lw = jnp.asarray(lw_np)

        target = env.teacher()                                   # (B, A)
        x_np = encode_obs(obs, sensor=sensor)
        if runner is not None:
            student = runner.run_chunk(x_np, target.T, lw_np, n_sub, learn=learn, diff_only=use_diff_only)
        else:
            st = snn.eprop_chunk(params, dg, cfg_run, st, jnp.asarray(x_np), jnp.asarray(target.T), lw, steps_arr)
            student = np.asarray(st['y']).T                      # (B, A)
        use_teacher = rng.random(env.n) < beta
        action = np.where(use_teacher[:, None], target, student)
        has_state = hasattr(env, '_state')
        prev_xy = np.array([env._state(i)[0:2] for i in range(env.n)], dtype=np.float64) if has_state else None
        v_des_step = np.array(env.v_des, dtype=np.float64) if hasattr(env, 'v_des') else np.zeros((env.n, 2), dtype=np.float64)
        obs, _, done, dist = env.step(action)
        log['dist'].append(dist.mean())
        for i in np.where(alive)[0]:
            survival_steps[i] += 1
            if not done[i]:
                if hasattr(env, 'agl'):
                    if abs(float(env.agl[i]) - 2.0) <= agl_tol:
                        cur_hover_streak[i] += 1
                        if cur_hover_streak[i] > max_hover_streak[i]:
                            max_hover_streak[i] = cur_hover_streak[i]
                    else:
                        cur_hover_streak[i] = 0
                if prev_xy is not None:
                    dxy = env._state(i)[0:2] - prev_xy[i]
                    vn = float(np.linalg.norm(v_des_step[i]))
                    if vn > 1e-8:
                        teacher_progress[i] += float(np.dot(dxy, v_des_step[i] / vn))
            if done[i]:
                alive[i] = False
                if hasattr(env, 'last_crash') and env.last_crash[i]:
                    crashed_any[i] = True
        if done.any():
            if runner is not None:
                runner.reset_slots(done)
            else:
                st = _reset_slots(st, jnp.asarray(done))
        if (k + 1) % args.update_every == 0 or k == T - 1:
            if runner is not None:
                G, stats = runner.take_grads()
            else:
                G, st, stats = snn.take_grads(st)
            log['loss'] += float(stats['loss'])
            log['loss_full'] += float(stats.get('loss_full', stats['loss']))
            log['loss_diff'] += float(stats.get('loss_diff', stats['loss']))
            log['nspk'] += float(stats['nspk'])
            if learn:
                norm = np.float32(1.0 / (env.n * n_sub * args.update_every))
                if is_city and (not sw['no_subspace']) and sensory_basis is not None and cfg.input_map == 'dense':
                    if city_mom is None:
                        city_mom = {
                            'r': np.zeros((sensory_basis.shape[0], cfg.n_inputs - N_INPUTS), np.float32),
                            'b': np.zeros((sensory_basis.shape[0],), np.float32),
                            'w0': np.asarray(params['w_in'], dtype=np.float32)[:, 0].copy(),
                        }
                    w0_ref = city_mom.setdefault('w0', np.asarray(params['w_in'], dtype=np.float32)[:, 0].copy())
                    gw = np.asarray(G['w_in'], dtype=np.float32) * float(norm)
                    g_r = gw[:, N_INPUTS:] - gw[:, N_INPUTS:].mean(axis=1, keepdims=True)
                    Q = sensory_basis
                    g_r_proj = Q @ (Q.T @ g_r)
                    g_b_proj = Q @ (Q.T @ gw[:, 0])
                    city_mom['r'] = 0.8 * city_mom['r'] + 0.2 * g_r_proj
                    city_mom['b'] = 0.8 * city_mom['b'] + 0.2 * g_b_proj

                    wd = 2e-3
                    w_in_np = np.asarray(params['w_in'], dtype=np.float32).copy()
                    w_in_np[:, N_INPUTS:] = (1.0 - wd) * w_in_np[:, N_INPUTS:] - (args.lr * 350.0) * city_mom['r']
                    if sw['no_w0_anchor']:
                        w_in_np[:, 0] = (1.0 - wd) * w_in_np[:, 0] - (args.lr * 200.0) * city_mom['b']
                    else:
                        w_in_np[:, 0] = w0_ref + (1.0 - wd) * (w_in_np[:, 0] - w0_ref) - (args.lr * 200.0) * city_mom['b']
                    params = dict(params)
                    params['w_in'] = jnp.asarray(w_in_np, dtype=jnp.float32)

                    if getattr(args, 'lr_theta', 0.0) > 0:
                        w_in_keep = params['w_in']
                        w_out_keep = params['w_out']
                        b_out_keep = params['b_out']
                        G_th = dict(G)
                        G_th['w_in'] = jnp.zeros_like(jnp.asarray(G_th['w_in']))
                        G_th['w_out'] = jnp.zeros_like(jnp.asarray(G_th['w_out']))
                        G_th['b_out'] = jnp.zeros_like(jnp.asarray(G_th['b_out']))
                        params, opt_state = _apply_adam_step(G_th, opt, opt_state, params, norm, opt_step)
                        params = dict(params)
                        params['w_in'] = w_in_keep
                        params['w_out'] = w_out_keep
                        params['b_out'] = b_out_keep
                else:
                    G_upd = dict(G)
                    if is_city and (not sw['unfreeze_all']) and cfg.input_map == 'dense':
                        G_upd['w_in'] = jnp.asarray(G_upd['w_in']).at[:, 1:N_INPUTS].set(0.0)
                        G_upd['w_out'] = jnp.zeros_like(jnp.asarray(G_upd['w_out']))
                        G_upd['b_out'] = jnp.zeros_like(jnp.asarray(G_upd['b_out']))
                    elif sw['freeze_w_out']:
                        G_upd['w_out'] = jnp.zeros_like(jnp.asarray(G_upd['w_out']))
                        G_upd['b_out'] = jnp.zeros_like(jnp.asarray(G_upd['b_out']))
                    params, opt_state = _apply_adam_step(G_upd, opt, opt_state, params, norm, opt_step)
                if runner is not None:
                    runner.sync_params(params)
                log['updates'] += 1
    total_steps = T * n_sub * env.n
    log['loss'] /= total_steps
    log['loss_full'] /= total_steps
    log['loss_diff'] /= total_steps
    log['rate_hz'] = log['nspk'] / (cfg.n * total_steps * cfg.dt * 1e-3)
    log['dist'] = float(np.mean(log['dist']))
    lengths = env.pop_finished()
    if not learn:
        log['crashes'] = int(crashed_any.sum())
        log['crash_free_rate'] = float(1.0 - np.mean(crashed_any))
        log['mean_survival_steps'] = float(np.mean(survival_steps))
    else:
        log['crashes'] = len([l for l in lengths if l < env.max_steps - 1])
        log['crash_free_rate'] = float(1.0 - log['crashes'] / max(1, len(lengths) + env.n))
        log['mean_survival_steps'] = float(np.mean(lengths)) if lengths else float(T)
    log['hover_dwell_steps'] = float(np.mean(max_hover_streak))
    log['teacher_progress_m'] = float(np.mean(teacher_progress))
    log['agl_tol'] = agl_tol

    if learn and params_start is not None:
        log['update_norm'] = {
            k: float(np.linalg.norm(np.asarray(params[k], dtype=np.float32) - params_start[k]))
            for k in params
        }
    else:
        log['update_norm'] = {k: 0.0 for k in params}

    if init_params_ref is not None:
        rel_change = {}
        for k in params:
            if k in init_params_ref:
                p_cur = np.asarray(params[k], dtype=np.float32)
                p_0 = np.asarray(init_params_ref[k], dtype=np.float32)
                diff = float(np.linalg.norm(p_cur - p_0))
                denom = float(np.linalg.norm(p_0))
                rel_change[k] = diff / denom if denom > 1e-8 else diff
        log['rel_change_from_init'] = rel_change

    return params, st, opt_state, log


def init_city_from_hover(init_p, params, cfg):
    """Initialize 41-channel city weights from a 25-channel hover checkpoint.

    Preserves inner-loop hover stabilization weights, zeros unused horizontal
    GPS columns [1, 2, 13, 14], leaves bias col 0 untouched, and initializes
    all 16 Compound Eye ray columns [25:41] to exact 0.0 so navigation and
    obstacle avoidance are learned purely from online e-prop gradients.
    """
    new_p = dict(params)
    new_p['theta'] = jnp.asarray(init_p['theta'], dtype=jnp.float32)
    if tuple(init_p['w_out'].shape) == tuple(new_p['w_out'].shape):
        new_p['w_out'] = jnp.asarray(init_p['w_out'], dtype=jnp.float32)
    if tuple(init_p['b_out'].shape) == tuple(new_p['b_out'].shape):
        new_p['b_out'] = jnp.asarray(init_p['b_out'], dtype=jnp.float32)

    w_in = np.zeros_like(np.asarray(new_p['w_in'], dtype=np.float32))
    w_in[:, :N_INPUTS] = np.asarray(init_p['w_in'], dtype=np.float32)[:, :N_INPUTS]
    w_in[:, [1, 2, 13, 14]] = 0.0
    new_p['w_in'] = jnp.asarray(w_in, dtype=jnp.float32)
    return new_p


def compute_sensory_subspace(init_p, g, cfg, init_seed=0, rank=6):
    """Compute an orthonormal sensory basis via SVD of hover input weight deltas."""
    p0_w_in = np.asarray(
        snn.init_params(g, snn.with_mode(cfg, n_inputs=N_INPUTS), init_seed)['w_in'],
        dtype=np.float32,
    )
    dw_hover = np.asarray(init_p['w_in'], dtype=np.float32)[:, 1:N_INPUTS] - p0_w_in[:, 1:N_INPUTS]
    U, _, _ = np.linalg.svd(dw_hover, full_matrices=False)
    return U[:, :rank].astype(np.float32)


def _format_log_line(d: dict) -> str:
    out = {}
    for k, v in d.items():
        if isinstance(v, float):
            out[k] = round(v, 4)
        elif isinstance(v, dict):
            out[k] = {sk: (round(sv, 5) if isinstance(sv, float) else sv) for sk, sv in v.items()}
        else:
            out[k] = v
    return json.dumps(out)


def save_ckpt(path, params, opt_state, episode, history, input_map: RetinotopicMap | None = None,
              sync_dir: str | Path | None = None):
    path.mkdir(parents=True, exist_ok=True)
    payload = {
        'params': jax.device_get(params),
        'opt_state': jax.device_get(opt_state),
        'episode': episode,
    }
    if input_map is not None:
        payload['input_map'] = input_map.to_dict()
    with open(path / 'ckpt.pkl', 'wb') as f:
        pickle.dump(payload, f)
    (path / 'history.json').write_text(json.dumps(history, indent=1))
    if sync_dir:
        sync_directory(path, sync_dir)


def load_and_validate_init_ckpt(args):
    """Load --init_ckpt payload and verify sensor, resolution, act, and input_map match."""
    init_ckpt_path = Path(args.init_ckpt)
    pkl_file = init_ckpt_path / 'best_ckpt.pkl' if (init_ckpt_path / 'best_ckpt.pkl').exists() else init_ckpt_path / 'ckpt.pkl'
    with open(pkl_file, 'rb') as f:
        init_data = pickle.load(f)

    init_args_path = init_ckpt_path / 'args.json'
    if init_args_path.exists():
        init_args = json.loads(init_args_path.read_text())
        if bool(init_args.get('city', False)) != bool(getattr(args, 'city', False)):
            raise ValueError(
                f"init_ckpt city mismatch: init_ckpt has city={init_args.get('city')!r}, "
                f"current run has city={getattr(args, 'city', False)!r}"
            )
        if getattr(args, 'city', False):
            init_sensor = init_args.get('sensor')
            cur_sensor = getattr(args, 'sensor', 'depth')
            if init_sensor != cur_sensor:
                raise ValueError(
                    f"init_ckpt sensor mismatch: init_ckpt has sensor={init_sensor!r}, "
                    f"current run has sensor={cur_sensor!r}"
                )
            init_res = int(init_args.get('depth_res', DEPTH_RES))
            cur_res = int(getattr(args, 'depth_res', DEPTH_RES))
            if init_res != cur_res:
                raise ValueError(
                    f"init_ckpt depth_res mismatch: init_ckpt has depth_res={init_res}, "
                    f"current run has depth_res={cur_res}"
                )
        if init_args.get('act', args.act) != args.act:
            raise ValueError(
                f"init_ckpt act mismatch: init_ckpt has act={init_args.get('act')!r}, "
                f"current run has act={args.act!r}"
            )
        init_imap_kind = init_args.get('input_map', 'dense')
        cur_imap_kind = getattr(args, 'input_map', 'retinotopic')
        if init_imap_kind != cur_imap_kind:
            raise ValueError(
                f"init_ckpt input_map mismatch: init_ckpt has input_map={init_imap_kind!r}, "
                f"current run has input_map={cur_imap_kind!r}"
            )
    saved_imap = init_data.get('input_map')
    init_params_d = init_data.get('params', {})
    cur_imap_kind = getattr(args, 'input_map', 'retinotopic')
    if cur_imap_kind == 'retinotopic' or ('g_in' in init_params_d):
        if saved_imap is None:
            raise ValueError(
                "init_ckpt is missing saved realized 'input_map'; "
                "cannot replay or initialize without realized edges"
            )
        # Allow replaying saved legacy realized arrays ('random', 'random_r16') as well as 'spatial'
        # with truthful provenance, while rejecting unknown modes.
        saved_mode = saved_retino_mode(saved_imap)
        if saved_mode not in ('spatial', 'random', 'random_r16'):
            raise ValueError(f"Unsupported saved retino_mode {saved_mode!r} in init_ckpt")
    return init_data, saved_imap


def apply_init_weights(init_p, params, cfg, imap: RetinotopicMap | None = None):
    """Validate shapes and copy weights from init_p into params."""
    new_p = dict(params)
    for key in ('theta', 'w_out', 'b_out'):
        if key not in init_p:
            raise ValueError(f"init_ckpt missing required parameter {key!r}")
        if tuple(init_p[key].shape) != tuple(new_p[key].shape):
            raise ValueError(
                f"init_ckpt shape mismatch for {key!r}: got {tuple(init_p[key].shape)}, "
                f"expected {tuple(new_p[key].shape)}"
            )
        new_p[key] = jnp.asarray(init_p[key], dtype=jnp.float32)

    if cfg.input_map == 'retinotopic':
        if 'g_in' not in init_p:
            raise ValueError("init_ckpt missing 'g_in' for retinotopic input_map")
        if tuple(init_p['g_in'].shape) != tuple(new_p['g_in'].shape):
            raise ValueError(
                f"init_ckpt channel mismatch for 'g_in': got {tuple(init_p['g_in'].shape)}, "
                f"expected {tuple(new_p['g_in'].shape)}"
            )
        if imap is None:
            raise ValueError("retinotopic input_map is required when cfg.input_map == 'retinotopic'")
        if len(imap.chan) != cfg.in_map_edges or int(np.max(imap.chan)) >= cfg.n_inputs or int(np.max(imap.post)) >= cfg.n:
            raise ValueError(
                f"init_ckpt retinotopic map dimensions incompatible with model "
                f"(edges={len(imap.chan)} vs {cfg.in_map_edges}, n_inputs={cfg.n_inputs}, n={cfg.n})"
            )
        new_p['g_in'] = jnp.asarray(init_p['g_in'], dtype=jnp.float32)
    else:
        if 'w_in' not in init_p:
            raise ValueError("init_ckpt missing 'w_in' for dense input_map")
        if tuple(init_p['w_in'].shape) != tuple(new_p['w_in'].shape):
            raise ValueError(
                f"init_ckpt shape mismatch for 'w_in': got {tuple(init_p['w_in'].shape)}, "
                f"expected {tuple(new_p['w_in'].shape)}"
            )
        new_p['w_in'] = jnp.asarray(init_p['w_in'], dtype=jnp.float32)
    return new_p


def compute_eval_key(ev: dict, teacher_speed: float = 1.0) -> tuple:
    """Rank checkpoints for best_ckpt.pkl (smaller tuple is better).

    Order: crash_free_rate (desc), stage-specific task metric (desc),
    mean_survival_steps (desc), full MSE loss (asc).
    """
    task_score = ev['hover_dwell_steps'] if float(teacher_speed) == 0.0 else ev['teacher_progress_m']
    return (
        -float(ev['crash_free_rate']),
        -float(task_score),
        -float(ev['mean_survival_steps']),
        float(ev['loss_full']),
    )


def main():
    args = resolve_clean_flags(parse())
    sw = get_training_switches(args)
    ckpt = Path(args.ckpt)

    resumed_c = None
    saved_imap = None
    init_data = None
    if (ckpt / 'ckpt.pkl').exists():
        with open(ckpt / 'ckpt.pkl', 'rb') as f:
            resumed_c = pickle.load(f)
        saved_imap = resumed_c.get('input_map')
        if (getattr(args, 'input_map', 'retinotopic') == 'retinotopic' or 'g_in' in resumed_c.get('params', {})) and saved_imap is None:
            raise ValueError(
                f"Resume checkpoint {ckpt / 'ckpt.pkl'} is missing saved realized 'input_map'; "
                "cannot replay without realized edges"
            )
    elif args.init_ckpt:
        init_data, saved_imap = load_and_validate_init_ckpt(args)

    g, cfg, imap = build_model(args, saved_imap=saved_imap)
    params = snn.init_params(g, cfg, args.seed)
    opt = make_optimizer(args, params)
    opt_state = opt.init(params)
    opt_step = make_opt_step(opt)
    start, history = 0, []

    if resumed_c is not None:
        params = jax.tree_util.tree_map(jnp.asarray, resumed_c['params'])
        opt_state = jax.tree_util.tree_map(jnp.asarray, resumed_c['opt_state'])
        start = resumed_c['episode'] + 1
        history = json.loads((ckpt / 'history.json').read_text())
        print(f'Resumed from episode {start}', flush=True)
    elif init_data is not None:
        params = apply_init_weights(init_data['params'], params, cfg, imap=imap)
        print(f'Initialized weights & input_map from {args.init_ckpt}', flush=True)
        opt_state = opt.init(params)

    init_params_ref = {k: np.asarray(v, dtype=np.float32).copy() for k, v in params.items()}

    sensory_basis = None
    city_mom = None
    if (
        args.city
        and (not sw['no_subspace'])
        and cfg.input_map == 'dense'
        and args.init_ckpt
        and (Path(args.init_ckpt) / 'ckpt.pkl').exists()
    ):
        with open(Path(args.init_ckpt) / 'ckpt.pkl', 'rb') as f:
            init_p = pickle.load(f)['params']
        if 'w_in' in init_p:
            init_args_path = Path(args.init_ckpt) / 'args.json'
            init_seed = 0
            if init_args_path.exists():
                loaded_seed = json.loads(init_args_path.read_text()).get('seed', 0)
                if loaded_seed is not None:
                    init_seed = int(loaded_seed)
            sensory_basis = compute_sensory_subspace(init_p, g, cfg, init_seed, rank=6)
            city_mom = {
                'r': np.zeros((len(g.in_idx), cfg.n_inputs - N_INPUTS), np.float32),
                'b': np.zeros((len(g.in_idx),), np.float32),
                'w0': np.asarray(init_p['w_in'], dtype=np.float32)[:, 0].copy(),
            }

    ckpt.mkdir(parents=True, exist_ok=True)
    (ckpt / 'args.json').write_text(json.dumps(vars(args), indent=1))
    data_dir = Path(args.data)
    write_meta(
        ckpt,
        vars(args),
        data_paths=[
            data_dir / '2025_Completeness_783.csv',
            data_dir / '2025_Connectivity_783.parquet',
            Path(args.ann),
        ],
        config_path=getattr(args, 'config', None),
    )
    tracker = ExperimentTracker(ckpt, sync_dir=getattr(args, 'sync_dir', None))

    env_cls = FakeDroneBatch if args.fake_env else DroneBatch
    env_kw = dict(n_envs=args.n_envs, act=args.act, ctrl_freq=args.ctrl_freq, seed=args.seed)
    if not args.fake_env:
        env_kw.update(
            city=args.city,
            sensor=args.sensor,
            depth_res=args.depth_res,
            depth_render_res=args.depth_render_res,
            depth_renderer=args.depth_renderer,
            camera_every=args.camera_every,
            spawns=args.spawns,
            depth_noise_std=args.depth_noise_std,
            depth_dropout=args.depth_dropout,
            init_pos_noise=args.init_pos_noise,
            init_rpy_noise=args.init_rpy_noise,
            wind_std=args.wind_std,
            teacher_speed=args.teacher_speed,
        )
        if args.city:
            if float(args.teacher_speed) == 0.0:
                env_kw['spawn_height_range'] = (0.10, 0.20)
                env_kw['spawn_yaw_random'] = True
            elif sw['no_teleports']:
                env_kw['spawn_height_range'] = (0.15, 2.5)
                env_kw['spawn_yaw_random'] = True
    env = env_cls(**env_kw)
    n_sub = max(1, int(round(1000.0 / args.ctrl_freq / args.dt)))
    rng = np.random.default_rng(args.seed)
    val_seed = int(args.seed) + 10000

    gpu_name = None if args.cpu else _gpu_name()
    if gpu_name is not None:
        runner = GPUEpropRunner(g, cfg, env.n, seed=args.seed, input_map=imap)
        runner.sync_params(params)
        dg, st = None, None
        print(f'{n_sub} SNN steps per control step; device: GPU ({gpu_name})', flush=True)
    else:
        runner = None
        dg = snn.to_device(g, cfg.n_actions, args.seed, input_map=imap)
        st = snn.init_state(params, cfg, env.n)
        print(f'{n_sub} SNN steps per control step; devices: {jax.devices()}', flush=True)

    best_eval_key = min(
        (compute_eval_key(row, args.teacher_speed) for row in history
         if row.get('phase') == 'eval' and 'crash_free_rate' in row),
        default=None,
    )
    for ep in range(start, args.episodes):
        beta = max(0.0, 1.0 - ep / max(1, args.dagger_episodes))
        t0 = time.time()
        params, st, opt_state, log = run_episode(
            args, cfg, params, dg, st, env, opt, opt_state, beta, True, n_sub, rng,
            runner=runner, opt_step=opt_step,
            sensory_basis=sensory_basis, city_mom=city_mom,
            init_params_ref=init_params_ref)
        log.update(episode=ep, beta=beta, sec=time.time() - t0, phase='train')
        history.append(log)
        tracker.log(log)
        print(_format_log_line(log), flush=True)
        if (ep + 1) % args.eval_every == 0 or ep == args.episodes - 1:
            saved_env_rng = getattr(env, 'rng', None)
            if saved_env_rng is not None:
                env.rng = np.random.default_rng(val_seed)
            try:
                _, st, _, ev = run_episode(
                    args, cfg, params, dg, st, env, opt, opt_state,
                    0.0, False, n_sub, np.random.default_rng(val_seed),
                    runner=runner, opt_step=opt_step,
                    sensory_basis=None, city_mom=None, init_params_ref=init_params_ref)
            finally:
                if saved_env_rng is not None:
                    env.rng = saved_env_rng
            ev.update(episode=ep, phase='eval')
            history.append(ev)
            tracker.log(ev)
            print('EVAL', _format_log_line(ev), flush=True)
            save_ckpt(ckpt, params, opt_state, ep, history, input_map=imap)
            eval_key = compute_eval_key(ev, getattr(args, 'teacher_speed', 1.0))
            if best_eval_key is None or eval_key < best_eval_key:
                best_eval_key = eval_key
                best_payload = {
                    'params': jax.device_get(params),
                    'opt_state': jax.device_get(opt_state),
                    'episode': ep,
                }
                if imap is not None:
                    best_payload['input_map'] = imap.to_dict()
                with open(ckpt / 'best_ckpt.pkl', 'wb') as f:
                    pickle.dump(best_payload, f)
                print(
                    f"NEW_BEST episode={ep} crash_free={ev['crash_free_rate']:.3f} "
                    f"dwell={ev['hover_dwell_steps']:.1f} prog={ev['teacher_progress_m']:.2f} "
                    f"surv={ev['mean_survival_steps']:.1f} mse={ev['loss_full']:.5f}",
                    flush=True,
                )
            tracker.sync()
    env.close()


if __name__ == '__main__':
    main()
