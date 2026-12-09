---
language:
- en
pipeline_tag: robotics
tags:
- spiking-neural-network
- snn
- connectome
- drosophila
- flywire
- e-prop
- drone-control
- quadrotor
- robotics
- pybullet
license: agpl-3.0
---

# FlyDrone-SNN

(WARNING | HIGHLY EXPERIMENTAL)

End-to-end spiking neural network (SNN) flight controller built on the FlyWire v783 *Drosophila* connectome topology (`138,639` active LIF neurons, `15,091,983` sign-constrained directed synapses with connectome-fixed excitatory/inhibitory signs), targeting closed-loop flight from forward depth-camera pixels and IMU state to 4-motor RPM commands in `gym-pybullet-drones`.

> **Current Status (`dev` branch):** Real-time inference (`RT`) passes on Tesla T4 (`69.4 Hz`) and RTX PRO 6000 Blackwell (`255.5 Hz`). Closed-loop hover reaches `98.5%` crash-free over `15 s` (`200` episodes), but **flight gates G1–G4 do not pass yet**, and weight inspection revealed that the delivered `best_ckpt.pkl` checkpoints rely on the FORCE/RLS linear readout (`theta` and `g_in` remain at initialization) while `e-prop` currently degrades the RLS solution. See [docs/REPORT_E2E.md](docs/REPORT_E2E.md) and [docs/RESEARCH_DIRECTION.md](docs/RESEARCH_DIRECTION.md) for full details and next steps.

---

## Architecture Overview

```
Depth Camera (16x16) + Body-Frame IMU (160 Gaussian channels) + Efference Copy (8) + Bias (1)
        │
        ▼  encode_obs_v2(..., sensor='depth', n_bins=16) -> 425 non-negative channels
Sparse Retinotopic R1-6 Map + 1-hop Haltere Reflex (premotor) + Optional 1-hop Lobula VPN Relay
        │
        ▼
FlyWire Connectome SNN (138,639 LIF neurons, 15,091,983 sign-constrained synapses theta >= 0)
        │
        ▼  Readout (1,299 descending neurons + 1,680 premotor neurons = 2,979; +VPN in G3-VPN)
[collective, roll_torque, pitch_torque, yaw_torque] -> Fixed CF2X Linear Mixer -> 4-motor RPM
```

- **Connectome & Neuron Dynamics (`flydrone/graph.py`, `flydrone/snn.py`)**: LIF neurons (`tau_mem = 20 ms`, `tau_syn = 5 ms`, `tau_out = 15 ms`, `t_delay = 1.8 ms`, `t_refrac = 2.2 ms`), connection weights `w = sign * theta` with `theta >= 0`, and CuPy CUDA kernels (`GPUEpropRunner` in `flydrone/train.py`).
- **P2 Interface & Markovian PD Teacher (`flydrone/interface.py`, `flydrone/data_engine.py`)**:
  - Replaces the legacy `DSLPIDControl` teacher (which collapsed at 50 Hz under `20 ms` delay + `sigma=0.004` noise in `D1`) with a 50 Hz body-frame critically damped Markovian PD teacher (`markov_pd_teacher`).
  - Converts network torque outputs `[coll, roll, pitch, yaw]` into 4-motor RPM commands via a fixed CF2X linear mixer (`MIXER_TO_RPM`).
  - Uses 16-bin Gaussian population coding for body-frame IMU/AGL and efference copy (`prev_action`), plus a 1-hop haltere reflex projection onto premotor readout neurons.
- **Training Pipeline (`flydrone/scripts/train_v2.py`, `flydrone/scripts/train_p5_rprop.py`)**:
  - DART noisy-teacher dataset collection via `ParallelDroneBatch` (`flydrone/data_engine.py`),
  - Online FORCE/RLS readout fast-start (`OnlineRLSReadout`),
  - Offline & closed-loop DAgger with 3-hop OSTL `spatial` e-prop,
  - Reward-based actor-critic e-prop (`train_p5_rprop.py`, Bellec et al. 2020) with domain randomization.

---

## Measured Results & Gate Status (`flydrone/results/`)

All numbers below are taken directly from `flydrone/results/*.json` and checkpoint logs (see [docs/REPORT_E2E.md](docs/REPORT_E2E.md)):

| Gate | Task / Condition | Target | Measured Result | Status |
|---|---|---|---|---|
| **RT (Blackwell)** | 1 drone inference (`138k / 15.1M`) | `>= 50 Hz` | `255.5 Hz` (`3.91 ms/step`) | **PASS** |
| **RT (Tesla T4)** | 1 drone inference (`138k / 15.1M`) | `>= 50 Hz` | `69.4 Hz` (`14.41 ms/step`) | **PASS** |
| **G1** | Hover, `15 s`, `200` ep (`p3_hover_v2`) | `>= 99%` crash-free, `AGL <= 0.15 m`, `tilt < 0.30 rad` | `98.5%` (`197/200`), `AGL = 0.265 m`, `tilt_p95 = 0.534 rad` | **FAIL** |
| **G2** | Slow nav (`speed=0.35`), held-out, `64` ep | `crash <= 3%`, `progress >= 70%` teacher | `4.7%` crash, `0.06 m` vs `4.55 m` teacher (`1.4%`) | **FAIL** |
| **G3** | Full nav (`speed=1.0`), held-out, `64` ep | `crash <= 2%`, `progress >= 80%` teacher | `100%` crash (`60 too_high`); with VPN relay: `53.1%` crash (`34 tilt`), `39%` progress | **FAIL** |
| **G4** | Domain randomization (`64` ep) | `crash <= 5%` | `89.1%` pre-P5 → `90.6%` post-P5 (teacher: `56.2%` crash) | **FAIL** |

### Key Diagnostic & Weight Findings
1. **Reservoir-only checkpoints:** Weight inspection across `p3_hover_v2/best_ckpt.pkl`, `p4_nav_slow_v2/best_ckpt.pkl`, `p4_nav_full_v2/best_ckpt.pkl`, and `p5_rprop_v2/best_ckpt.pkl` shows `theta` and `g_in` are unchanged from initialization; `p5_rprop_v2` weights are identical to `p4_nav_full_v2`. Hover performance comes solely from the RLS linear readout, and enabling `e-prop` currently degrades it (`100% -> 55% -> 0%` in `p3_hover_v2/metrics.jsonl`).
2. **Representation gaps:** In `D2`, angular velocities (`wx, wy, wz`) and lateral velocities (`vx, vy`) have negative `R²` from readout activity. In `D3`, visual inputs do not reach DNs at `w_scale_x = 0.5`.
3. **Graph controls pending:** Degree-preserved shuffled and random graph controls have not been run yet, so the specific contribution of the FlyWire topology vs. 1-hop shortcuts remains unmeasured.

---

## Documentation

- [docs/PLAN_E2E.md](docs/PLAN_E2E.md) — Initial P0–P6 end-to-end execution plan and acceptance gates.
- [docs/REPORT_E2E.md](docs/REPORT_E2E.md) — Audited validation report (Revision 2) grounded in raw result JSONs and weight inspection.
- [docs/RESEARCH_DIRECTION.md](docs/RESEARCH_DIRECTION.md) — Discussion summary, root-cause analysis, and recommended v2 research direction (local RLS-in-the-loop, representation gates, shortcut ablations, and graph controls).

---

## Repository Structure

```
flydrone/
  config.py, tracking.py      # YAML config-as-code, provenance, JSONL experiment tracking
  graph.py                    # FlyWire v783 loader, spatial R1-6 retinotopic map, graph variants
  snn.py                      # Sign-constrained LIF dynamics, e-prop & BPTT reference
  envs.py                     # Batched gym-pybullet-drones city & depth/event camera environment
  interface.py                # CF2X torque mixer, Gaussian IMU coding, haltere reflex, Markov PD teacher
  data_engine.py              # Multiprocess ParallelDroneBatch & DART offline dataset engine
  train.py                    # GPUEpropRunner (CuPy CUDA kernels) & legacy training CLI
  scripts/
    train_v2.py               # P3/P4 DART + FORCE/RLS + DAgger + OSTL spatial e-prop
    train_p5_rprop.py         # P5 reward-based actor-critic e-prop + domain randomization
    validate_p6.py            # Formal Gate G1-G4 & real-time (RT) benchmark suite
    diag_d1_tolerance.py      # D1 teacher noise & delay tolerance sweep
    diag_d2_v2.py             # D2 readout capacity & closed-loop ridge flight diagnostic
    diag_d3_latency.py        # D3 spike regime & DN response latency sweep
    fly_gui_v2.py             # Interactive PyBullet GUI viewer for v2 checkpoints
  tests/                      # Unit & integration tests (pytest)
configs/                      # YAML experiment configs (p3_hover, p4_nav_slow_v2, p4_nav_full_v2, p5_rprop_v2)
docs/                         # Plan, audited report, and research direction
```

## Verification Tests

```bash
python -m pytest flydrone/tests -v
```