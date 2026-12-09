# Handoff 015 — SNN redox + NODE ESN continue · 2026-12-09

## Redox done

| Action | Result |
|---|---|
| Strip HF `*.metadata` | **108** deleted under `ingested/snn/hf/` |
| Nest ignore | `ingested/snn/.gitignore` → `**/*.metadata` |
| Heavy OSINT out of working tree | `graph.graphml` (~650MB) + `paper.pdf` → `ingested/snn/heavy/FlyDrone-ESN/` |
| HF working set | ~0.53 GB (weights remain); heavy shelf ~0.71 GB |
| Ingest script | post-download metadata strip |
| NODE restart | barraCuda had paniced on bad `w_out` size — reinjected |

## Continue: NODE ESN bridge

- Adapter: `gaia/sovereign-local/adapters/snn-singularityedge-node.md`
- Smoke: `scripts/gaian/smoke-node-esn.py` → **PASS** (`ml.esn_predict` 2-step stateful)
- Gut: `data/gut/node-esn-smoke.json`
- FlyDrone-ESN `W.pkl` = CSR **25000×25000** — affinity only; subsample/convert before IPC
- Animat-Steve stays **JAX study** (ALIF/neuromodulators) — not IPC drop-in

### Bug note (barraCuda)

`EsnClassifier::predict` expects `w_out` length `output_size × (reservoir_size + 1)` (bias column). Undersized JSON panics the server (`index out of bounds`) — smoke fixed; upstream should return `Err` not panic.

## Live stack (still)

ATOMIC `:7780` · Fleet `:11435` · Comfy `:8188` · toad/barra/coral `:7792/7793/7794`

## Next

1. Optional: `flydrone_esn_to_node.py` — subsample 25k→128/256 sparse block → `weights_json`
2. Animat config ↔ Gaia affect vocabulary map (ACh/NE/DA/Fear)
3. Upstream PR: barraCuda ESN predict bounds-check `w_out`
4. Kenshi/ludo: note embodied SNN play seat (Luanti) as sibling mantle — not required for joules loop

```powershell
python N:\Gaia\scripts\gaian\smoke-node-esn.py
python N:\Gaia\data\gut\_verify_node_atomic_peers.py
```
