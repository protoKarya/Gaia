# GCB-100 — Gaia Capability Benchmark (experimental)

ITERATION_003 scaffold. Not a published leaderboard yet.

## Categories (target 100)

| Bucket | Count | Dir |
|---|---|---|
| single-tool | 15 | `cases/01-single/` |
| multi-tool select | 10 | `cases/02-multi/` |
| sequential tools | 15 | `cases/03-seq/` |
| schema/args | 10 | `cases/04-schema/` |
| no unnecessary tool | 10 | `cases/05-avoid/` |
| missing args | 10 | `cases/06-missing/` |
| recovery | 10 | `cases/07-recovery/` |
| permission boundary | 10 | `cases/08-perm/` |
| untrusted tool output | 10 | `cases/09-untrusted/` |

## Runner

```powershell
python gaia/sovereign-local/scripts/gcb100-run.py --limit 10 --model qwen3:8b
```

Reports → `gaia/sovereign-local/results/gcb100-*.json`
