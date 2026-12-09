# FlyDrone-SNN: Research Assessment, Discussion Summary & Next Direction

This document summarizes **where we stand**, **why the initial plan failed to pass its flight gates**, and **the recommended research direction** following completion of P0–P6, based on raw result files, checkpoint weight inspection, and architectural review.

---

## 1. Context & Core Constraints

The objective is to train the **FlyWire v783 *Drosophila* connectome** (**138,639 neurons, 15,091,983 synapses**) with a **local, online learning rule** to control a quadrotor end-to-end (Depth Camera + IMU → 4-Motor RPM).

Core design decisions established during review:
- **The FlyWire connectome is mandatory:** Biological topology will be preserved rather than replaced by a smaller synthetic subgraph.
- **Synapse signs (Dale's principle) remain fixed:** Excitatory/inhibitory signs (`w = sign * theta`, `theta >= 0`) are preserved; only magnitudes are learned (Lappalainen et al., *Nature* 2024; Cornford et al., ICLR 2021; Song et al., *PLoS Comput. Biol.* 2016). Synapses are allowed to prune to zero, while the linear readout (`w_out`) remains unconstrained in sign to provide output flexibility.

---

## 2. Where We Stand (Summary of Findings)

The initial plan ([PLAN_E2E.md](PLAN_E2E.md)) delivered major progress on diagnostics and interface design, but **failed all four flight acceptance gates (G1–G4)** — passing only the real-time inference benchmark (`RT`); see [REPORT_E2E.md](REPORT_E2E.md).

| Component / Gate | Status | Key Finding |
|---|---|---|
| **P1 Diagnostics (D1–D3)** | Succeeded | Proved that the legacy `DSLPIDControl` teacher collapses at 50 Hz under 20 ms delay + small noise (`20%` survival). Replaced with 50 Hz `markov_pd_teacher`. |
| **P2 Interface** | Partial | Torque mixer, 16-bin Gaussian population IMU, and efference copy made hover feasible. However, **angular velocities (`wx, wy, wz`) are not decodable from DNs** (`R² < 0`). |
| **RT (Inference Speed)** | **PASS** | `255.5 Hz` on RTX PRO 6000 Blackwell; `69.4 Hz` on Tesla T4 (target `>= 50 Hz`). |
| **G1 (Hover, 200 ep)** | **FAIL** | `98.5%` crash-free, but `agl_rmse = 0.265 m` (`> 0.15 m`) and `tilt_p95 = 0.534 rad` (`> 0.30 rad`). |
| **G2 (Slow Nav, 0.35)** | **FAIL** | `4.7%` crash rate, but progress is only **`1.4%` of teacher** (`0.06 m / 4.55 m`). The drone hovers in place. |
| **G3 (Full Speed, 1.0)** | **FAIL** | `100%` crash rate without VPN relay (`60 too_high`); `53.1%` crash rate (`34 tilt`) and `39%` progress with VPN relay. |
| **G4 (Robustness / P5)** | **FAIL** | Post-P5 R-prop crash rate worsened (`89.1% → 90.6%`); even the teacher crashes `56.2%` under these DR settings. |

### Critical Discovery: No Delivered Model Trained the Connectome (Reservoir Effect)
Direct inspection of `best_ckpt.pkl` files revealed:
1. In **none** of the delivered `best_ckpt.pkl` checkpoints (`p3_hover_v2`, `p4_nav_slow_v2`, `p4_nav_full_v2`, `p5_rprop_v2`) were connectome weights (`theta`) or input gains (`g_in`) trained; they remain bit-identical to initialization (`rel_change = 5e-8`).
2. `p5_rprop_v2/best_ckpt.pkl` is bit-identical to `p4_nav_full_v2/best_ckpt.pkl`.
3. The 15 s hover capability comes entirely from the **FORCE/RLS linear readout** (`post_rls`). In practice, the system operates as an untrained **reservoir computing** network.
4. Enabling `e-prop` consistently degrades the RLS solution (`p3_hover_v2/metrics.jsonl`: `100% → 55% → 0%`).

---

## 3. Why the Initial Plan Failed

1. **Learning Rule Degradation & Compute Cost:** `e-prop + Adam` destabilizes the delicate torque readout found by RLS. On 15M synapses, an `e-prop` training step is also **~11× slower** than inference (`148 ms` vs `13.6 ms` at `B=8` on RTX 3070).
2. **Representation Gaps (Angular Velocity & Visual Pathway):**
   - `D2` shows `wx, wy, wz` cannot be linearly decoded from readout neurons. Angular-rate feedback is essential for attitude damping; this is the primary suspect behind G1's `0.53 rad` oscillation and G3's `tilt` crashes.
   - `D3` shows that in the chosen calm regime (`w_scale_x = 0.5, in_scale = 1.0`), **visual signals practically never reach DNs** (`0.3 Hz`, `t10 = null`).
3. **Unmeasured Shortcut Contribution:** `96%` of IMU input weight lands 1-hop upstream of readout neurons (haltere reflex). Without shuffled and random graph controls, we cannot separate FlyWire topology's contribution from 1-hop shortcuts.
4. **Teacher–Student Information Asymmetry:** The teacher uses 360° lidar repulsion while the student sees only a 90° forward depth camera, creating an imitation ceiling in G3.
5. **Gate Discipline & Evaluation Drift:** Advancing to P4/P5 despite G1 `passed: false`, lacking a "must beat initialization (`post_rls`)" rule, an unresolved 10× tilt gap between local (`0.05 rad`) and Colab (`0.53 rad`) evals, and `git_hash: "unknown"` in Colab runs.

---

## 4. Recommendations & New Research Direction (v2 Roadmap)

To turn the FlyWire connectome into a genuinely learning, reliable end-to-end controller, we recommend the following six changes:

### Recommendation 1: Switch Learning Rule to Local RLS-Based Recurrent Training
The only mechanism that worked reliably so far is RLS. Instead of `e-prop`, we should move the same mathematical principle inside the recurrent network:
- **Nicola & Clopath (*Nat. Commun.* 2017):** FORCE training in spiking neural networks.
- **Kim & Chow (*eLife* 2018):** Per-neuron local RLS for training recurrent weights in spiking networks.
- **DePasquale et al. (*PLoS ONE* 2018):** Target-based recurrent training (`full-FORCE`).

**Implementation Strategy:** Running matrix-inverse updates on all 139k neurons is memory-prohibitive; local RLS should be applied **only to the incoming synapses of a few thousand selected interneurons near the readout**. Sign constraints (`theta >= 0`) are enforced via post-update projection, while `e-prop` is kept as a secondary fine-tuning fallback. *(Note: Combining local-subset RLS with sign projection on this connectome is a design adaptation that must be validated at small scale first.)*

### Recommendation 2: Representation Gate Before Training
Enforce as a hard prerequisite before any closed-loop training:
- All **9 IMU state variables** (`roll, pitch, yaw, vx, vy, vz, wx, wy, wz`) plus `agl` must be linearly decodable from readout neurons at **held-out `R² >= 0.9`**.
- Under visual stimulation, DN response latency and amplitude must exceed a calibrated threshold (tuning `w_scale_x` or visual relay gains accordingly).

### Recommendation 3: Shortcut Ablations & Mandatory Graph Controls
- **Shortcut ablation:** Run hover evaluations with `theta = 0` (recurrent connectome disabled) and with the haltere reflex disabled to isolate the deep network's contribution.
- **Shuffled & Random graph controls:** Because FlyWire is mandatory, degree-preserved shuffled and Erdős–Rényi random baselines must be evaluated early using the same cheap RLS pipeline.

### Recommendation 4: Monitor Sign Constraints with a Controlled Escape Hatch
- Signs remain fixed by default.
- Log the **fraction of synapses clipped to zero** and **fraction of update/gradient norm lost to sign projection** on every run.
- Only if these metrics prove that sign constraints deadlock learning should a documented relaxation on low-confidence FlyWire neurotransmitter predictions be considered.

### Recommendation 5: Align Teacher Observability with the Student
For full-speed navigation (G3), restrict the teacher's obstacle repulsion to the **student's 90° forward camera FOV** (or derive teacher targets solely from observable state). For G2's `1.4%` progress, inspect pitch-torque loss weighting and dataset balance first.

### Recommendation 6: Code-Enforced Gates & Unified Evaluation
- **Single eval script & full provenance:** Unify local and Colab evaluation into one script; enforce checkpoint SHA256/MD5 and `git_hash` logging.
- **Hard gate lock:** Refuse to start stage `N+1` unless stage `N`'s gate JSON reports `passed: true`.
- **Improvement requirement:** Reject any training run that fails to beat its `post_rls` initialization or shows zero effective weight adaptation.
- **Calibrated G4:** Tune domain randomization severity so the teacher achieves `>= 95%` crash-free flight before benchmarking the student.

---

## 5. Remaining Open Architectural Decision

Before drafting `PLAN_E2E_v2`, one question remains open: **is the final target simulation-only or a physical drone (e.g., Crazyflie)?**
- **If simulation-only:** The current 139k-neuron network already runs real-time (`> 50 Hz`) on T4/L4/A100; focus stays on representation, local RLS-in-the-loop, and closed-loop robustness.
- **If physical drone:** Embedded compute/latency budgets (e.g., Jetson at 50 Hz), sim-to-real motor/delay modeling, and potential student distillation must be added to the plan.
