# Live experiments · Anderson `#transition` redox — 2026-12-12

**Seed face:** https://primals.eco/anderson-lab#transition  
**Desk:** https://primals.eco/experiments  

## What was wrong

1. **Desk GaiaViz empty for Anderson** — bridge posted `result.mean` (string); desk invite metric is `mean_ratio` → bars `—`, `Frame.describe()` count 0.
2. **Double ledger writes** — bridge POSTed same-origin **and** `hud.primals.eco` into one gut → identical `run-…` rows twice.
3. **Observer spam** — `MutationObserver({subtree:true})` on `#rows` fired more than once per row.
4. **Nest missing** `static/anderson-worker.js` (crush fossiled it) while live still served `:18080`-era copy; Workers must stay classic (no amalgam/`window`).
5. **Query strip** — `?lab=&limit=` ignored at edge; path-style `/api/experiments/runs/{lab}/{limit}` works (desk already uses it).

## Live proof before patch

- `#transition` ran three blocks (6/8/10) · seed 2026 · curves separate above W≈16.5 · 6/6 self-checks PASS.
- Desk: `98 signal / 232 raw · lab=anderson-lab` but metrics blank.

## Redox (nest)

| Path | Change |
|------|--------|
| `static/anderson-worker.js` | Restored classic Worker SoT |
| `static/rustscript/src/petals/anderson-worker.ts` | Worker-safe (no amalgam register) |
| `…/experiment-run-bridge.ts` + emitted | `mean_ratio` schema · sequential POST · childList debounce |
| `…/experiments-desk.ts` + emitted | `metricOf` accepts `mean` **and** `mean_ratio` |
| `data/organs/anderson.json` + `static/anderson.html` | `#transition` id · status + scroll into plots |
| `living_organs.rs` / `experiment_lab.rs` | bridge/desk cache `?v=9` |

## Deploy

```text
git add → commit → push origin + eastgate/forge
# living organ + static proteins absorb on next gate pull
```

## Verify after absorb

1. Hard-reload https://primals.eco/experiments → Anderson rail → metric bars + GaiaViz count > 0 (legacy `mean` rows light up immediately).
2. Fresh https://primals.eco/anderson-lab#transition → status “Starting ready-made…” → plots scroll into view → one ledger row per table row (not twins).
3. `GET /api/experiments/runs/anderson-lab/5` → newest `curve-result` has numeric `mean_ratio`.
