# FlyDrone-SNN: End-to-End Flight Plan

## Goal
Depth camera + IMU → FlyWire connectome SNN (139k LIF neurons) → 4-motor RPM. This pipeline must fly in closed loop with local, online learning, at industrial-grade reliability verified against measurable acceptance criteria.

## Diagnosis: Why Can't It Fly Right Now?
From reading the codebase, five coupled issues explain the failure:

| # | Issue | Evidence |
|---|---|---|
| 1 | **Data starvation** | Stage 1 = 40 ep × 400 steps × 16 envs ≈ 256k control steps (~85 min of simulation). For learning an unstable quadrotor from raw RPM, this is 1–2 orders of magnitude (10–100×) too small. |
| 2 | **Long, unmeasured information path** | Inputs project to R1-6 photoreceptors and Johnston's organ, while outputs are read from descending neurons (DNs). There are 5+ synapses in between (each with 1.8 ms delay and a 20 ms membrane filter). **No one has measured** whether IMU information reaches DNs within 20 ms in a linearly decodable form. |
| 3 | **Poorly conditioned action space** | The network predicts 4 independent RPMs. Yet what causes tipping is RPM *differences* (torque). The loss does not specifically weight those differences. |
| 4 | **Weak IMU encoding** | Only 2 channels per variable (+/− half-wave). This does not carry the high-gain, fine-grained signal needed for attitude control. |
| 5 | **No gates between stages** | Stages 2/3 were run before hover was learned, and checkpoints were saved incompletely. |

## Method Selection (Literature-Grounded)

> [!IMPORTANT]
> **Primary method:** Privileged-teacher imitation + DAgger + DART, learned with e-prop, followed by reward-based e-prop fine-tuning.

| Component | Source | Rationale |
|---|---|---|
| Learning rule | **e-prop**: Bellec et al., *Nat. Commun.* 2020 | Local and online. Already implemented in the repo and tested for alignment against BPTT. The same paper also provides a reward-based variant. |
| Spatial credit | OSTL: Bohnstingl et al., 2022 (existing `spatial` mode) | Propagates the learning signal backward a few synapses through the connectome. |
| Data aggregation | **DAgger**: Ross et al., AISTATS 2011 | Standard method for eliminating compounding error in imitation learning. |
| Robustness | **DART**: Laskey et al., CoRL 2017 | Injects noise into teacher actions so recovery states are included in the training distribution. |
| Pipeline template | Loquercio et al., *Sci. Robotics* 2021 | Privileged expert → depth-camera student. Matches our exact setup. |
| Readout fast-start | FORCE/RLS: Sussillo & Abbott, *Neuron* 2009 | Online RLS converges the readout in seconds, after which e-prop takes over. |
| SNN flight precedent | Paredes-Vallés et al., *Sci. Robotics* 2024 | Trained an SNN via PID imitation and flew it on a real drone. |
| Sign-constrained connectome training | Lappalainen et al., *Nature* 2024 | Validates end-to-end training of magnitudes under fixed connectome signs. |

## Phases and Acceptance Gates

```mermaid
flowchart LR
  P0["P0 Infrastructure"] --> P1["P1 Diagnostics (go/no-go)"]
  P1 --> P2["P2 Interface Redesign"]
  P2 --> P3["P3 Hover"]
  P3 -->|"G1"| P4["P4 Navigation slow→full"]
  P4 -->|"G2,G3"| P5["P5 Reward-based e-prop"]
  P5 -->|"G4"| P6["P6 Validation + Report"]
```

### P0: Infrastructure (Local)
- `git init`, `.gitignore`, remove credential files from the repo. Large files go to Drive or LFS.
- Config-as-code: each experiment is a single YAML file.
- Every checkpoint always includes: `ckpt.pkl` + `best_ckpt.pkl` + `history.json` + `args` + git hash + data hash. Auto-sync to Drive.
- Experiment tracking: JSONL metric logs + summary table.

### P1: Diagnostics (Most Critical Phase — Cheap and Decisive)
- **D1, teacher tolerance (local, no SNN):** Add σ noise and d ms delay to the PID teacher's actions. Find the maximum σ and d at which hover remains ≥ 99% crash-free. This yields the **target MSE and latency budget** the student must meet.
- **D2, representation capacity (Colab):** Record DN activity while the teacher flies. Decode teacher actions and state via Ridge regression (held-out R²). Then **plug in the Ridge readout and fly it in closed loop.**
  - If it flies: the bottleneck is purely in learning dynamics.
  - If it fails: trigger the fallback ladder in P2.
- **D3, latency and activity regime:** Apply a step input and measure DN response latency. Sweep `w_scale`/`in_scale` to calibrate the network into a healthy firing regime (neither silent nor epileptic).

### P2: Interface Redesign (Local Code + Tests)
- **Action space:** The network outputs [collective thrust, roll torque, pitch torque, yaw torque]. A fixed mixer maps this to 4 RPMs. This remains end-to-end RPM because the mixer is a fixed linear readout basis. Torque channels receive higher loss weights.
- **Inputs:** Gaussian population coding for IMU (~16 channels per variable), plus efference copy (previous action fed back as input).
- **Data engine:** Multiprocess vectorized environment and DART noisy-teacher recordings, plus an offline sequence dataset so the GPU can run e-prop without waiting on physics.
- **Fallback ladder** (triggered in order if D2 fails):
  1. Expand readout to DNs + nearby premotor interneurons.
  2. Add a direct IMU → near-DN projection (biological analog: haltere reflex pathway).
  3. Learnable input projection.
  4. *(With user approval)* CTBR action space + fixed angular-rate inner loop.

### P3: Hover (Colab)
1. Offline e-prop pretraining on the DART dataset (with RLS readout fast-start).
2. Closed-loop DAgger + online e-prop, aggregating data cumulatively.

### P4: Navigation
Same network with teacher speed 0.35 → 1.0. Do not advance to the next speed until the gate passes.

### P5: Reward-Based e-prop (Bellec 2020, Actor-Critic)
For robustness beyond the teacher, with domain randomization: mass ±10%, motor constants, wind gusts, sensor noise, and delay.

### P6: Validation
- Held-out evaluation: ≥ 200 episodes, Wilson 95% confidence intervals, failure taxonomy, robustness matrix.
- **Controls:** shuffled and random graphs — the honest test of whether the connectome topology itself helps.
- Real-time inference benchmark, model card, and report.

## Acceptance Criteria (Definition of Done)

| Gate | Task | Criterion |
|---|---|---|
| **G1** | Hover, 15 s, 200 episodes | Crash-free ≥ 99%, AGL RMSE ≤ 0.15 m, max \|roll/pitch\| < 0.3 rad |
| **G2** | Slow navigation (0.35), held-out | Crash ≤ 3%, progress ≥ 70% of teacher |
| **G3** | Full speed (1.0), held-out | Crash ≤ 2% (Wilson upper bound ≤ 5%), progress ≥ 80% of teacher |
| **G4** | Noise + wind + mass ±10% | Crash ≤ 5% (compared against teacher) |
| **RT** | Inference | ≥ 50 Hz real-time for 1 drone (L4/A100) |

## Compute Split
- **Local RTX 3070:** P0, D1, P2 code, unit tests, small-subgraph experiments.
- **Colab (L4/A100) via `colab-mcp`:** D2/D3, P3–P6 full-connectome training runs.

## Risks
- **Biological network may not propagate IMU fast enough.** D2 reveals this on day one; fallback ladder is ready.
- **Colab session time limits.** Checkpoint to Drive every `eval_every` steps with resume support.
- **Teacher ceiling.** Imitation cannot exceed the teacher; P5 addresses this.
