# HANDOFF · NPU + three-body connectome pivot · 016 · 2026-12-10

**Borrowed, never stolen.** Next absorption after Frame persist.

## Absorb (LIVE nest)

| Source | Nest |
|---|---|
| janmirank audit/re-run of Costi et al. 2025 | `ingested/snn/costi2025-drosophila-connectome-reservoir-rerun/` |
| Paper | Biomimetics 2025 · Drosophila connectome as ESN reservoir · **CR3BP** (circular restricted three-body) trajectory prediction |
| Upstream ESA | `gitlab.com/EuropeanSpaceAgency/fly_connectome` (commit `90679d6`) |
| Prior kin | `ingested/snn/hf/FlyDrone-ESN` · `FlyDrone-SNN` · barraCuda `ml.esn_predict` |

## Pivot

1. **Three-body (CR3BP)** — chaotic multivariate target (`audit/results/trajectories.npz`; heyoka or scipy DOP853)
2. **Connectome reservoir** — topology + weights from fly graph; types: classic / fly / dist / scramble / shuffle; N=50…1500
3. **NPU seats** — map corrected ESN / sparse W onto:
   - eastGate **Akida** `/dev/akida0` (research; no live disturb without Kevin)
   - Frame **ft-npud** pattern (borrowed: offload fixed reservoir, CPU fallback)
   - barraCuda / coralReef for dense/sparse smoke before NPU

## Law for agents (from their AGENTS.md — borrowed)

- Numbers only from `audit/results/tables/*.csv` or `raw/*.npz`
- Do not rebuild `graph.graphml` / `synapses.csv` without Kevin (hours + CAVE token)
- Prefer `audit/esn_engine.py` + corrected `src/utils.py` over upstream “old” undirected path

## Applied to FootPrint + HUD (2026-12-10)

| Surface | What |
|---|---|
| FootPrint source | `cr3bp-connectome` · Sol orrery **CR3BP · NPU** |
| Reality | `data/reality/cr3bp-connectome.geojson` (+ FootPrint/HUD mirrors) |
| HUD | `/npu-threebody.html` · gut stamp · `now.json` → `pivot` |
| Wire | `scripts/wire_cr3bp_connectome.py` |

## Next concrete steps

1. Smoke: load `trajectories.npz` → tiny classic ESN via `scripts/gaian/smoke-node-esn.py` / barraCuda
2. Subsample connectome W (N≤256) → `EsnClassifier` JSON → `ml.esn_predict`
3. Design Akida / Frame NPU experiment card: fixed W on NPU, ridge read-out on CPU

Frame persist stays; Frametop hands stay off until later.
