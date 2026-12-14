# HANDOFF — Wave J Spring Capability Harvest & Commercial Readiness · 2026-12-13

## Verdict

Springs are now **discoverable providers** on the same surface as LAN mesh ads — not a parallel registry.  
Preferred commercial rehearsal **passed**: wetSpring diversity × groundSpring bootstrap uncertainty × Gaia report.

**Not claimed:** customer acceptance, accredited lab status, or revenue.

## Harvest

| Spring | Present registry | Methods (parsed) | Weight |
|---|---|---:|---:|
| wetSpring | 47 | 30% |
| neuralSpring | 51 | 25% |
| groundSpring | 16 | 10% |
| hotSpring | 137 | 10% |
| airSpring | 57 | ~2% |
| healthSpring | 180 | ~1% |
| ludoSpring | 33 | ~1% |
| primalSpring | **0** (tree missing under `gardens/springs`) | 20% → mesh composition stand-in |
| coralForge / rustChip | 0 | discovery gap |

**521 methods** harvested into existing surface (no parallel registry).  
Evidence: `data/gut/wave-j-spring-harvest.json` · `capability-surface.json` → `springs`

## Preferred workload (acceptance)

| Step | Result |
|---|---|
| HUD `/api/capability-place` workload=`bioinformatics` | provider selected (polaris) |
| wetSpring Shannon/Simpson/Chao1 on 3-site OTU | pass · uniform H=ln(4) reference |
| groundSpring-style bootstrap CI (n=2000, seed=42) | pass |
| Gaia plain-language report (local qwen3:8b) | packaged |
| Client artifact | `data/client-workspaces/client-alpha-demo/artifacts/wave-j-bioinfo-deliverable.json` |

Full JSON: `data/gut/wave-j-cross-spring-deliverable.json` · HUD `/api/wave-j-deliverable`

## neuralSpring → model routing

| Model | Score (math/structured/sci) |
|---|---|
| `qwen3:8b` | **1.0** (3/3) |
| `hermes4:14b` | **0.0** (short `think=false` probes empty/fail) |

Fed into `data/local-ai/model-capability-catalog.json` as `wave_j_neural_eval`.  
Law: end-to-end competence ≠ numerical kernel parity.

## HUD

- `/api/spring-capabilities` · `/api/wave-j-deliverable` · `/api/wave-j-neural` · `/api/wave-j-harvest`
- Science workspace lists `wave_j_cross_spring`
- Petal `capability-surface-hud.js` shows harvested spring pills

## Commercial projection (safe)

`/api/commercial-capabilities` includes bioinformatics + uncertainty services. **No LAN IPs.**

## Gaps / next

- Invoke full wetSpring Rust `validate_diversity` / DADA2 pipeline on real BioProject FASTQ (bins not stamped this wave)
- Locate/absorb primalSpring tree or keep mesh as composition face
- coralForge / rustChip registry harvest
- human effort + wall-power for priced proposals (`$/kWh` still human)
- Kolabtree/LinkedIn portfolio blurbs from deliverable (human publish)

## Scripts

```text
python gaia/sovereign-local/scripts/harvest-spring-capabilities.py
python gaia/sovereign-local/scripts/wave-j-wetspring-groundspring.py
python gaia/sovereign-local/scripts/wave-j-neural-eval.py
python gaia/sovereign-local/scripts/wave-j-acceptance.py
```
