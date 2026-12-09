# FlyDrone-SNN: End-to-End Flight Validation Report & Model Card (Revision 2)

> [!IMPORTANT]
> This revision corrects the optimistic interpretations in the prior version (commit `16c90d3`) against **raw result files**. Every number in this report is sourced directly from:
> - `flydrone/results/*.json`
> - `flydrone/ckpt/p3_hover_v2/metrics.jsonl`
> - `p6_gate_*.json` and `history.json` from the Colab runs
> - Direct inspection of weights inside the checkpoint files (§4.1)
>
> Claims whose source could not be located are explicitly marked **[unverified]**.

## 1. Executive Summary

| Area | Status |
|---|---|
| Real-time inference (RT) | **PASS** |
| Hover (G1) | **FAIL.** 98.5% crash-free over 200 episodes, but altitude and tilt criteria do not pass. |
| Slow navigation (G2) | **FAIL.** The drone does not progress (1.4% of teacher). |
| Full-speed navigation (G3) | **FAIL.** 53.1% crash rate (100% without VPN relay). |
| Robustness (G4) | **FAIL.** 90.6% crash rate. P5 worsened performance. The teacher itself crashes 56% under these conditions. |

**Bottom line:** The legacy `stage3_full` checkpoint crashed in 0.78 s. With the new interface, the 139k-neuron network can hover for 15 s, which is real progress. However:

1. Hover performance comes from the **FORCE/RLS linear readout**. Training the network itself with e-prop **degraded** this solution (see §4).
2. **In none of the delivered `best_ckpt.pkl` checkpoints were the connectome weights (`theta`) or input gains (`g_in`) trained** (see §4.1). P3, P4, and P5 all share the exact same unadapted recurrent network topped with a linear readout — effectively a reservoir computing system. e-prop and P5 contributed nothing to the delivered models.
3. 96% of IMU input weight goes to neurons **one synapse upstream** of the readout neurons (haltere reflex). The contribution of the connectome's deeper structure was **not measured**, because shuffled and random graph controls were not run.
4. Navigation and robustness gates failed by wide margins.

---

## 2. System Specification

- **Network:** FlyWire v783, **138,639 LIF neurons**, **15,091,983 sign-constrained synapses**.
  - `dt = 1 ms`, `tau_mem = 20 ms`, `tau_syn = 5 ms`, `tau_out = 15 ms`
  - `w_scale_x = 0.5`, `in_scale = 1.0` (P3) / `2.0` (P4)
- **Inputs (425 channels):**
  - 1 bias
  - 160 body-frame Gaussian population IMU/AGL channels (16 bins per variable)
  - 8 efference copy channels (`prev_action`)
  - 256 depth pixels (16×16)
- **Input pathways:**
  - R1-6 spatial retinotopic projection
  - **Haltere reflex:** 96% of IMU input weight targets neurons directly presynaptic (1-hop) to readout neurons. Direct 0-hop weight to readout neurons is only 0.3%.
  - **VPN relay** (G3-VPN run only): 13% of depth input weight targets readout neurons or their 1-hop presynaptic partners. In P3, depth has 0% direct pathway to this region.
- **Readout:** 1,299 DNs + 1,680 premotor = **2,979 neurons** (+VPN in G3-VPN = 3,483)
- **Outputs:** `[collective, roll, pitch, yaw torque]` → fixed CF2X linear mixer → 4-motor RPM
- **Teacher:** Body-frame, 50 Hz, Markovian PD (`markov_pd_teacher`), replacing `DSLPIDControl` (see D1).
- **Training pipeline:**
  1. DART dataset
  2. FORCE/RLS readout fast-start
  3. Offline e-prop (3-hop OSTL `spatial`)
  4. DAgger + online e-prop
  5. P5: reward-based e-prop (Bellec et al., 2020)

---

## 3. P1 Diagnostic Findings

### D1: Teacher Tolerance (`d1_tolerance.json`, 50 episodes per condition)

| Condition | Crash-free | tilt p95 (rad) |
|---|---|---|
| RPM noise σ = 0.008 | 100% | 0.35 |
| RPM noise σ = 0.010 | 98% | 0.46 |
| RPM noise σ = 0.020 | 76% | 0.68 |
| Torque-only noise σ = 0.01 | 96% | 0.57 |
| Collective-only noise σ = 0.20 | 100% | 0.00 |
| 20 ms delay (no noise) | 100% | 0.07 |
| 60 ms delay (no noise) | 94% | 0.64 |
| **σ = 0.004 + 20 ms delay** | **20%** | 0.70 |
| σ = 0.012 + 40 ms delay | 0% | 0.68 |

- **Conclusion:** `DSLPIDControl` (tuned for 240 Hz) is highly brittle under combined delay and noise. The system is sensitive to torque errors, not collective thrust. This justifies replacing the teacher.
- **New teacher:** The Markovian PD teacher is reported as 100% crash-free under `init_rpy = 0.25 rad`, `σ_rpm = 0.10`, but no result file on disk backs this claim. **[unverified]**
- **Known inconsistency:** At 80 ms and 100 ms delay, 100% success and `tilt = 0.0` were logged, whereas 60 ms yielded `tilt = 0.64`. This non-monotonic jump is likely a measurement or setup bug. Therefore `summary.max_delay_ms_ge_99pct = 100` is **not reliable**.

### D3: Latency & Activity Regime (`d3_latency.json`)

| `w_scale_x` / `in_scale` | DN IMU (Hz) | IMU t10 / t50 (ms) | DN visual (Hz) | Visual t10 (ms) |
|---|---|---|---|---|
| 1.0 / 0.5 (old default) | 7.2 | 9 / 12 | 0.1 | 93 |
| **0.5 / 1.0 (chosen for P3)** | 6.9 | **3 / 10** | **0.3** | **never reached** |
| 1.5 / 1.0 | 16.8 | 7 / 13 | 15.3 | 36 |

- IMU signals reach DNs quickly.
- **However, in the chosen calm regime, visual signals practically never reach DNs.** The prior report omitted this. Visual propagation only activates at `w_scale_x >= 1.5`. This helps explain why the VPN shortcut was needed in G3 and why navigation remained weak.

### D2: Representation Capacity (`d2_baseline.json`, `d2_v2_markov_pd.json`)

- **Legacy interface** (2-channel half-wave IMU, 1,299 DNs): Ridge `torque_R2 = -10.5`. Closed-loop flight: 0/10, mean survival 1.83 s.
- **P2 interface** (Markov PD teacher, 2,979 readout neurons, Ridge `alpha = 0.1`):

| Metric | Value |
|---|---|
| R² (all / thrust / torque) | 0.84 / 0.88 / **0.60** |
| State R² (roll / pitch / yaw / vz / agl) | 0.93 / 0.68 / 0.99 / 0.98 / 0.94 |
| State R² (vx / vy / wx / wy / **wz**) | −0.24 / −0.01 / −0.08 / −0.27 / **−1470** |
| Closed-loop flight (20 episodes) | **45% crash-free** (11/20 `too_high`), 0 tilt crashes, 9.81 s, AGL RMSE 1.07 m |

- **Interpretation:** Attitude angles and altitude are decodable. **Angular velocities and lateral velocities are not.** Yet angular velocity is required to damp attitude oscillations. The prior report summarized this run only as "0/20 tilt" and omitted the 55% `too_high` crashes.

---

## 4. P3 Hover Learning Trajectory (`p3_hover_v2/metrics.jsonl`, Local RTX 3070)

Every evaluation ran 20 episodes, 15 s, from ground takeoff.

| Stage | Crash-free | AGL RMSE (m) | Max tilt (rad) | Crashes |
|---|---|---|---|---|
| **`post_rls`** (RLS readout only) | **100%** | **0.084** | **0.050** | — |
| Offline e-prop, epoch 1 | 100% | 0.093 | 0.047 | — |
| Offline e-prop, epoch 2 | 55% | 0.382 | 0.160 | 9 `wall_hit` |
| DAgger, episode 4 | 60% | 0.263 | 0.497 | 8 `wall_hit` |
| DAgger, episode 8 | **0%** | 0.243 | 0.671 | 18 `tilt`, 2 `wall_hit` |
| DAgger, episode 12 | 95% | 0.122 | 0.659 | 1 `tilt` |

- `best_ckpt.pkl` shares the exact timestamp (14:28:35) of the **`post_rls` evaluation**. Thus the reported "100% hover" checkpoint was never touched by e-prop; it is purely the RLS linear readout.
- e-prop consistently degrades a strong initialization. The exact cause is not yet diagnosed (candidates: learning rate, torque loss weights, `theta` update magnitude).
- Training and evaluation spawn distributions differ: training uses heights 0.10–3.00 m and `init_rpy = 0.10`, whereas evaluation uses ground takeoff.

### 4.1 Weight Inspection

Weights were inspected read-only from checkpoint files. `theta` was compared against its initialization `count × 0.275/7 × 0.5`.

| Checkpoint | `theta` relative change | Changed synapses | `g_in` | Readout |
|---|---|---|---|---|
| `p3_hover_v2/best_ckpt.pkl` (`post_rls`) | 5e-8 (float rounding) | — | all 1.0 (init) | RLS, 2,979 neurons |
| `p3_hover_v2/ckpt.pkl` (DAgger ep 14, not selected) | **1.6e-2** | 24% | 0.85–1.12 | post e-prop |
| `p4_nav_slow_v2/best` | **bit-identical to p3 best** | — | all 1.0 | RLS, 3,483 neurons |
| `p4_nav_full_v2/best` | **bit-identical to p3 best** | — | all 1.0 | RLS, 3,483 neurons |
| `p5_rprop_v2/best` | **bit-identical to p3 best** | — | all 1.0 | **identical to `p4_nav_full_v2`** (`w_out`, `b_out`) |

- The only checkpoint that modified connectome weights is the unselected `p3/ckpt.pkl`, which performed worse than `post_rls`.
- `p5_rprop_v2/best` parameters are identical to `p4_nav_full_v2/best`. Thus P5's saved "best" model is simply the P4 model, and Gate G4 effectively measures the P4 full-speed model under domain randomization.
- 65–77% of readout energy sits in the extra premotor neurons rather than DNs. 90% of energy per action channel is concentrated in 380–830 neurons.
- Inspection script: `scratch/inspect_weights.py` (in conversation scratch directory, outside repo).

---

## 5. Acceptance Gates (Definition of Done)

| Gate | Condition | Criterion | Measured | Wilson 95% CI (crash) | Status |
|---|---|---|---|---|---|
| **RT** | 1 drone, RTX PRO 6000 Blackwell | ≥ 50 Hz | 255.5 Hz (3.91 ms/step) | — | **PASS** |
| **RT** | 1 drone, Tesla T4 | ≥ 50 Hz | 69.4 Hz (14.41 ms/step) | — | **PASS** |
| **G1** | Hover, 200 ep, 15 s (Colab) | Crash-free ≥ 99%, AGL ≤ 0.15 m, tilt < 0.30 rad | 98.5% (3 crashes: 2 `wall_hit`, 1 `tilt`), AGL **0.265 m**, tilt p95 **0.534** / max 0.652 rad | [0.005, 0.043] | **FAIL** (`passed: false` in JSON; all 3 criteria miss) |
| G1 (prelim) | Hover, 20 ep (local, `post_rls`) | same | 100%, AGL 0.084 m, tilt 0.050 rad | [0.000, 0.161] | Not gate evidence (200 ep required) |
| **G2** | Slow nav, speed 0.35, held-out, 64 ep | Crash ≤ 3%, progress ≥ 70% teacher | Crash 4.7% (2 `tilt`, 1 `wall_hit`). Progress **0.06 m**, teacher 4.55 m: **1.4%** | [0.016, 0.129] | **FAIL.** Drone effectively hovers in place. |
| **G3** | Full speed 1.0, no VPN, held-out, 64 ep | Crash ≤ 2% (UB ≤ 5%), progress ≥ 80% | Crash **100%** (60 `too_high`, 4 `wall_hit`), progress 10% | [0.943, 1.000] | **FAIL** |
| **G3-VPN** | Full speed 1.0, with VPN relay, held-out, 64 ep | same | Crash **53.1%** (34 `tilt`), 12.72 s, progress 3.01 m / 7.65 m: **39%** | [0.411, 0.648] | **FAIL** |
| **G4** | Domain randomization: mass ±10%, motor ±5%, wind 0.35, noise (64 ep) | Crash ≤ 5% (vs teacher) | Pre-P5 89.1%, **post-P5 90.6%** (55 `tilt`). Progress 0.03 → **−0.29 m**. Teacher: **56.2%** crash | [0.791, 0.946] (pre) | **FAIL.** P5 did not improve. |

**Notes:**
- The prior report's claim that "P5 reward increased monotonically (0.409 → 0.532)" could not be verified in `p5_rprop_v2/history.json`. **[unverified]** Gate metrics worsened in all cases.
- `p5_rprop_v2/best` weights are identical to `p4_nav_full_v2/best` (§4.1); P5 produced no saved improvement.
- G4 conditions crash the teacher 56% of the time; under these settings, the gate is unpassable even for the teacher. Domain randomization must be recalibrated.
- The prior report's "post-DAgger-RLS AGL 0.094 m" (G1 Colab row) has no located source. **[unverified]**
- Shuffled and random graph controls were deferred by user decision; therefore **no claim can be made regarding the connectome's contribution to performance.**

---

## 6. Known Issues & Open Risks

1. **Cross-evaluation discrepancy.** `p3_hover_v2` yields vastly different results across environments:
   - Local (`evaluate_v2`, 20 ep): tilt 0.05 rad
   - Colab (`validate_p6`, 200 ep): tilt p95 0.53 rad
   This ~10× gap must be resolved (either checkpoint mismatch or evaluation setup mismatch) before gate results can be compared.
2. **e-prop degrades the RLS solution** (§4), and P5 worsened G4. The claim that "more DAgger or P5 episodes will pass the gates" is **not supported** by current data.
3. **Connectome was never trained, nor was its contribution measured.** All delivered models keep `theta` and `g_in` at initialization (§4.1). IMU projects 1-hop upstream of readout neurons. How much of the control signal traverses the deep graph is unknown.
4. **Visual pathway does not reach DNs in the chosen regime** (D3).
5. **Partial observability.** The teacher's `v_des` uses 360° lidar repulsion, whereas the student sees only a 90° forward depth camera. Reactions to side/rear obstacles are unobservable to the student, creating an imitation ceiling for G3. However, G2's 1.4% progress cannot be explained by this, since the forward velocity command is constant and observable.
6. **Provenance gaps:**
   - Colab runs logged `git_hash: "unknown"`.
   - P4 and P5 checkpoints initially arrived via an untracked `flydrone_v2_ckpts.zip` (now extracted under `flydrone/ckpt/`, still untracked).
   - Gate evaluations used 64 episodes instead of 200 (teacher reference: 32).
7. **Measurement anomalies.** Hover teacher `max_tilt = 0.0` and D1's 80/100 ms delay rows should be audited.

---

## 7. Next Steps (Prioritized, Not Yet Run)

1. Unify on a single evaluation script and resolve the local vs. Colab discrepancy; verify checkpoint hashes.
2. Shortcut ablation: hover test with `theta = 0` and/or haltere reflex disabled.
3. Diagnose why e-prop degrades the RLS solution (readout-only control run, learning-rate sweep, `theta` update-norm inspection).
4. Diagnose why G2 does not learn forward progress (pitch torque loss weight and data balance).
5. Recalibrate G4 domain randomization parameters so the teacher passes reliably.
6. Run shuffled and random graph controls (mandatory for any connectome claim).

---

## 8. Reproducibility

- **Local GUI (RTX 3070):**
  ```powershell
  python -m flydrone.scripts.fly_gui_v2 --ckpt flydrone/ckpt/p3_hover_v2 --spawns held_out --episode_sec 15
  ```
- **Local checkpoint:** `flydrone/ckpt/p3_hover_v2/`
  - `best_ckpt.pkl` = `post_rls`
  - `ckpt.pkl` = DAgger ep 12/14
  - `history.json`, `metrics.jsonl`, `meta.json` (`git 727384e`, dirty)
- **Colab checkpoints** (extracted from `flydrone_v2_ckpts.zip`, untracked):
  - `flydrone/ckpt/p4_nav_slow_v2`
  - `flydrone/ckpt/p4_nav_full_v2`
  - `flydrone/ckpt/p5_rprop_v2`
  - `flydrone/results/p6_gate_g1` / `g2` / `g3` / `g3_vpn` / `g4.json`
- **Unit tests:** `python -m pytest flydrone/tests/ -q`. The prior report stated `46 passed`; tests were **not re-run** for this revision.
