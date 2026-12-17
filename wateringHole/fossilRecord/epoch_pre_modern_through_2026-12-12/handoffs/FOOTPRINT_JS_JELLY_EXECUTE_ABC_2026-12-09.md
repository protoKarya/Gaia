# FootPrint jelly execute · Waves A+B+C · 2026-12-09

Executed from `FOOTPRINT_JS_JELLY_REDOX_AUDIT_2026-12-09.md`.

## Wave A — fossilize
Moved to `wateringHole/fossils/js-fp-bundles-2026-12-09/`:
- `runtime/_fp_index_bundle.js` (419KB)
- `runtime/_fp_client.tar` (1.3MB)
- pack twins: `_pack_detroit/.../kenshi-globe.js`, `_pack_local/.../gis-hud.js`

## Wave B — dedupe (shim → emitted)
Old URLs now **REDOX shims** (~280B); full copies fossilized under `shim-replaced/`:
- `/static/js/redox/as-above-so-below.js` → `emitted/as-above-so-below.js`
- `/static/js/redox/hud-body-origin.js` → `emitted/hud-body-origin.js`
- `/static/js/gis-hud.js` → `emitted/gis-hud.js`
- `/static/js/kenshi-globe.js` → `emitted/kenshi-globe.js`

`senses-boot` already loads emitted paths — shims cover legacy URL callers.

## Wave C — data not code
- `solar-moons.ts` **1820 → 81 lines**
- Catalog: `data/reality/solar-moons-catalog.json` (**152 moons**)
- Tip rebuilt + published: **`index-BPbQ--99.js`**
- WAN thin-public updated

## Still next → DONE
See `FOOTPRINT_JS_JELLY_EXECUTE_DE_2026-12-09.md` (Wave D chassis retire + Wave E primal-math / nucleus orrery scene).
