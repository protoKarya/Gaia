# Live labs → biomeGate HEART · Willis SHALLOW · queryable runs

**When:** 2026-12-06  
**Seed face:** https://primals.eco/anderson-lab#transition  

## Law

Every human interaction with a live lab becomes a **new experiment run** in a queryable ledger.

## Topology

| Role | Gate | Mouth |
|------|------|-------|
| **HEART backend** | biomeGate | `http://192.168.4.114:8095/api/experiments` · ledger `data/gut/experiment-runs.jsonl` |
| **SHALLOW browser help** | Willis + RR faces | `https://hud.primals.eco/api/experiments` · thin `http://170.64.190.68:8097/thin/experiments/` |
| **Cross-pull** | desk courier | `runtime/courier_experiments_cross.ps1` (LAN heart ↛ Syd :8097 directly) |
| **Roster** | both | `data/gut/live-labs.json` (**113** labs: anderson · ltee · gonzales · notebooks · springs · FootPrint…) |

## API

- `GET /api/experiments` — catalog  
- `GET /api/experiments/runs?limit=&lab=` — running list (newest first)  
- `POST /api/experiments/runs` — append run `{lab,kind,seed,params_json,result_json,interaction,source}`  
- HTML roster: `/experiments`  

## Browser bridge

`static/js/redox/emitted/experiment-run-bridge.js` injected on living organ pages (anderson / ltee / gonzales…).  
On Anderson: page-open, `#transition` preset, Run/preset clicks, and result-table rows all POST runs.

## Ops

```powershell
# merge HEART ↔ SHALLOW ledgers via desk
powershell -File runtime/courier_experiments_cross.ps1
```

```bash
# on a gate
GAIA_GATE=biomeGate bash runtime/cross_pull_experiments.sh
```
