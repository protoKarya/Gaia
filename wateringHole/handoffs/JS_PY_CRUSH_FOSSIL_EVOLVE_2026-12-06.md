# JS / PY crush · fossil · evolve — 2026-12-06

Artisan: **Kevin Mok** · https://kevin.primals.eco/

## Totals (skip node_modules/target/venv)

| Kind | Files | Bytes |
|------|------:|------:|
| JS (+mjs) | 716 | 103,562,532 |
| PY | 1649 | 12,557,341 |
| **Sum** | **2365** | **116,119,873** |

Fossil dump: `wateringHole/fossils/js-py-census-2026-12-06/`

## Zones

```json
{
  "data": {
    "py": 138,
    "js": 88
  },
  "hud": {
    "js": 30
  },
  "ingested": {
    "js": 52,
    "py": 22
  },
  "other": {
    "py": 728,
    "js": 25
  },
  "primals": {
    "py": 32,
    "js": 1
  },
  "redox_emitted": {
    "js": 267
  },
  "runtime": {
    "py": 392,
    "js": 7
  },
  "rustscript_ts": {
    "js": 2
  },
  "scripts": {
    "py": 199
  },
  "sporeprint": {
    "py": 27,
    "js": 5
  },
  "static_js": {
    "js": 43
  },
  "watering": {
    "js": 195,
    "py": 101
  },
  "whitepaper": {
    "py": 10,
    "js": 1
  }
}
```

## Evolution buckets (heuristic)

| Bucket | Count | Meaning |
|--------|------:|---------|
| crush_or_regen_from_ts | 267 | `static/js/redox/emitted` — regen from rustscript, crush OK |
| already_ts_rustscript | 212 | already in `static/rustscript` |
| evolve_ts_rustscript | 319 | browser DOM/canvas → FootPrint-style TS/rustscript |
| evolve_ts_rustscript_footprint | 74 | GIS/globe/footprint family |
| evolve_rust_primal | 293 | daemon/GPU/mesh → primals Rust |
| evolve_rust | 482 | services/numerics → Rust (not necessarily primal) |
| evolve_rust_or_ts | 430 | runtime/scripts/data glue |
| keep_py_tooling | 4 | pytest/cli — keep thin |
| fossil_or_vendor | 22 | ingested/vendor — fossilize, don't evolve |
| review_* | other | needs eyes |

### Roll-up for the ask

| Path | Count |
|------|------:|
| **→ TS / rustscript (FootPrint-like)** | 660 |
| **Already TS/rustscript** | 212 |
| **→ Rust / primals** | 775 |
| **Fossil / vendor / dedup crush** | 289 |

## Dedup

- Duplicate SHA groups: **212**
- Files participating: **481**
- Emitted with TS source (safe crush/regen): **210**
- Hand redox JS with TS twin: **0**

## Crush plan (safe)

1. Treat `static/js/redox/emitted/**` as **build output** — never hand-edit; regen from `static/rustscript`.
2. Delete or stop shipping **hand** `static/js/redox/*.js` when `emitted/` + `.ts` petal exist (dedup twins).
3. Hash-identical groups → keep one canonical path, redirect others to fossil.
4. `ingested/**` JS/PY → fossil index only; do not evolve unless promoted.

## Evolve plan

1. **FootPrint lane (TS/rustscript):** GIS, globe, desk, senses, canvas HUD petals still in hand JS.
2. **Primals lane (Rust):** runtime GPU/mesh/relay/bingocube Python; long-lived servers; anything touching PCIe/NPU/thermal.
3. **Keep thin PY:** one-shot census/tooling scripts under `runtime/` (like this one).

## Next crush commands

```text
# list emitted crush set
python runtime/_js_py_census.py   # refreshes fossils
# then: delete hand redox duplicates after verifying emitted load path
```
