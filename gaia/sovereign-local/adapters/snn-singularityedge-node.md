# Adapter — Singularity Edge SNN → NODE Atomic

## Law
SNN/ESN ingest lives on nest (`N:\Gaia\ingested\snn\`). **Not** Ollama tongue.  
NODE Atomic (`barraCuda :7793` · `toadStool :7792` · `coralReef :7794`) is the Rust compute backend.

## Map

| Source | Nest | NODE affinity |
|---|---|---|
| Animat-Steve | `ingested/snn/animat-steve` | Study ALIF/STDP/BTSP/neuromodulators; Luanti bridge later — **not** drop-in IPC yet (JAX runtime) |
| FlyDrone-ESN | `ingested/snn/hf/FlyDrone-ESN` | `W.pkl` CSR **25000×25000** · `ml.esn_predict` needs `EsnClassifier` JSON — convert/subsample before IPC |
| FlyDrone-SNN | `ingested/snn/hf/FlyDrone-SNN` | FlyWire LIF + ckpts · Akida / connectome research |
| Costi2025 CR3BP re-run | `ingested/snn/costi2025-drosophila-connectome-reservoir-rerun` | Fly connectome ESN · **three-body** trajectories · audit engine · NPU map target |
| FootPrint / HUD plate | `cr3bp-connectome` source · `data/reality/cr3bp-connectome.geojson` · HUD `/npu-threebody.html` | Status only — no full graphml in GIS |
| snn-energy-bench | `ingested/snn/snn-energy-bench` | Energy OSINT |

## barraCuda ESN IPC

```text
method: ml.esn_predict
params: { weights_json: <EsnClassifier::to_json>, input: [f64...], state?: [f64...] }
→ { prediction, state }
```

FlyDrone-ESN native scale (25k reservoir) is too large for naive JSON IPC — use:
1. Smoke: tiny `EsnClassifier` on NODE (proven)
2. Bridge: subsample / sparse block export → `weights_json` (future script)
3. Heavy graphml (`~650 MB`) stays optional OSINT under HF tree

## Redox (2026-12-09)
- Stripped 108 HF `*.metadata` sidecars
- `ingested/snn/.gitignore` ignores `**/*.metadata`
- Shader note: barraCuda has ESN WGSL under `shaders/ml/` + `shaders/esn/` (+ md copy) — keep canonical `ml/` for IPC path

## Scripts
- Ingest: `scripts/gaian/ingest-singularityedge-snn.py`
- Smoke: `scripts/gaian/smoke-node-esn.py`
- Verify NODE: `data/gut/_verify_node_atomic_peers.py`
