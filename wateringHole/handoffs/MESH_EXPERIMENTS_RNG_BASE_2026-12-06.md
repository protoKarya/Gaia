# Mesh/HUD experiments → biomegate + ~100 RNG base runs each

**When:** 2026-12-06

## Catalog (134 mouths)

| Kind | Count | Examples |
|------|------:|----------|
| notebook | 69 | soil / paper / deep-dive |
| notebook-exp | 29 | `exp-001` … `exp-029` |
| live-organ | 10 | gonzales · play · lisp-desk · springs · mendeleev |
| spring | 8 | wetSpring · hotSpring · … |
| api | 7 | anderson · hypothesis · detroit · rooms · feet · gut · experiments |
| live-browser | 3 | anderson-lab · ltee · gonzales |
| live-door | 3 | hypothesis · cogen · play |
| hud-shell | 2 | bench · reagents |
| gis | 2 | footprint · tideglass |
| roster | 1 | `/experiments` |

## Ledger

- **13,401** rows in `data/gut/experiment-runs.jsonl`
- **100** `kind=rng-base` runs per lab (`rng-<lab>-001` … `100`)
- Heart: biomegate `/api/experiments` · `/api/experiments/runs?lab=`
- Shallow: Willis + thin `/thin/experiments/`

## Query

```
GET /api/experiments
GET /api/experiments/runs?limit=50
GET /api/experiments/runs?lab=anderson-lab&limit=100
GET /api/experiments/runs?lab=ltee&limit=100
https://primals.eco/experiments
```

## Seed

`python runtime/seed_experiment_rng_runs.py`  
Bridge expanded: `static/js/redox/emitted/experiment-run-bridge.js`

## Path query (WAN-safe)
- /api/experiments/runs/anderson-lab/100 ? 100 rows
- /api/experiments/runs/ltee/40`n- /experiments tabbed UI

