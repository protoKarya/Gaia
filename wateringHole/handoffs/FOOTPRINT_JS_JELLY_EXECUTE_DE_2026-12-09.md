# FootPrint jelly execute · Waves D+E · 2026-12-09

Executed from `FOOTPRINT_JS_JELLY_REDOX_AUDIT_2026-12-09.md` after A–C.

## Wave D — redox chassis jelly

| Live URL | Now | Fossil / opt-in |
|---|---|---|
| `/static/js/gaia-orrery.js` | **1830B retired stub** → FootPrint `?view=orrery` | `wateringHole/fossils/js-fp-bundles-2026-12-09/chassis/gaia-orrery.js` |
| `/static/js/gaia-globe-core.js` | **1650B thin chassis** (pt-host + lithosphere emit) | fossil + `gaia-globe-core.legacy.js` (`?legacyChassis=1`) |
| `orrery-orbits` RNA + emit | no rival chassis load; stub `?v=jelly-d` only | — |
| `biomegate-footprint-bridge` | `orreryUrl` → FootPrint CIS; **no** gaia-orrery script load | — |

**Kept:** `gaia-pt-host.js` (WASM bridge — not jelly chassis).

**Published:** biomegate `/opt/Gaia/static/js/` shims + legacy + bridge + orrery-orbits paths.

## Wave E — pure math → primal / petalTongue

- Tip surface: `ingested/eastgate-footprint/protists-work/src/client/globe/primal-math.ts`  
  re-exports `math` + `orrery` · `orreryNucleusScene()` for NUCLEUS grammar
- `globe/index.ts` exports `orreryNucleusScene`
- `nucleus-dogfood.ts` pushes **compass + orrery** scenes to petalTongue
- Primal pointer: `primals/gaia-hud-rs/src/tube_feet.rs` ORRERY tube → FootPrint CIS (not gaia-orrery.js)

## Prove (done)

- biomegate disk: `gaia-orrery.js` **1830B** · `gaia-globe-core.js` **1650B** · legacy **271481B**
- tip rebuild: **`index-DHm4xR_C.js`** + **`nucleus-dogfood-B5Kkx6-s.js`** (orreryNucleusScene inlined) → `footprint-www/footprint/`
- `:8096` SimpleHTTP serves tip only (organism `/static/js` is on-disk at `/opt/Gaia/static/js` for HUD/bridge hosts)

## Law restated

WAN/LAN **FootPrint** owns GIS + solar orrery paint. HUD static layer is **shim or fossil**. New work = **TS · Rust · primals**, not hand-JS chassis growth.
