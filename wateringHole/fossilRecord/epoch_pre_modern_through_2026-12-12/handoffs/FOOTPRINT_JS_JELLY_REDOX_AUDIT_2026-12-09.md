# FootPrint · ALL-JS audit · jelly Frankenstein → TS/Rust/primal · 2026-12-09

**Law:** We ship **TypeScript · Rust · primals**. JS that remains is either (1) **build protein** (vite emit), (2) **Meitou emitted** from RNA petals, or (3) **fossil**. No new hand-JS. Redox → evolve → dedupe → fossilize the jelly.

**Chain reminder:** WAN mesh FootPrint = solar/global reality · Kenshi.Reborn = local exe/bin.

---

## 1. Live tip (biomegate / sporeGarden/footPrint) — HEALTHY CORE

| Layer | Count | Verdict |
|---|---:|---|
| `src/**/*.ts` | **264** | SoT — keep evolving here |
| `src/**/*.js` | **0** | good |
| Hand JS outside dist/node | **3** | jelly residue (below) |
| Built client assets | 4 JS | vite protein only |

**Hand JS still in tip `public/` (dedupe/fossil targets):**
1. `public/js/day-angles-eye.js` — Meitou emitted (RNA exists) · should be tip-vendored once, not dual-copied
2. `public/static/js/redox/as-above-so-below.js`
3. `public/static/js/redox/emitted/as-above-so-below.js` — **byte-identical twins** (md5 match)

**Heaviest tip TS (next evolve, not rewrite as JS):**
| KB-ish | Module |
|---|---|
| 37k | `globe/solar-moons.ts` (1820 lines — catalog bloat) |
| 30k | `core/manifest-defaults.ts` |
| 26k | `globe-trackball.ts` |
| 24k | `earth-chrome.ts` |
| 18k | `globe/land.ts` |
| 17k | `globe/paint-earth.ts` |

**Already on-law inside tip:**
- `@protokarya/rustscript` in **25** modules (Result/Brand/Ref)
- petalTongue / nucleus-dogfood wired (`petal-tongue.ts`, `nucleus-dogfood.ts`, `globe-trackball.ts`)
- **70** data sources as TS (sources/*) — evolve, don’t spawn parallel JS

**Built jelly (allowed as emit, never edit):**
`index-B_2M1dhI.js` · `nucleus-dogfood-*.js` · `vendor-leaflet` · `vendor-turf`

---

## 2. Organism HUD / static JS — JELLY FRANKENSTEIN ZONE

| Bucket | Count | Role |
|---|---:|---|
| `static/rustscript/src/petals/*.ts` | **211** | RNA SoT |
| `static/js/redox/emitted/*.js` | **267** | Meitou protein (do not hand-edit) |
| Top-level `static/js/*.js` Meitou twins | **70** | duplicate emit / shim path |
| Top-level **true hand** JS | **13** | **priority jelly** |
| `redox/*.js` twin of emitted | **25** | exact/near dupes |

### FootPrint-family triples (RNA ↔ emit ↔ leftover)

| Name | RNA petal | emitted | top/redox leftover | Action |
|---|---|---|---|---|
| kenshi-globe | ✓ | ✓ | top twin | keep RNA; fossil top if shim covers |
| gis-hud | ✓ | ✓ | top twin | same |
| as-above-so-below | ✓ | ✓ | redox + tip public ×2 | **dedupe to one emit path** |
| hud-body-origin | ✓ | ✓ | redox twin | dedupe |
| orrery-orbits | ✓ | ✓ | — | OK |
| globe-lithosphere | ✓ | ✓ | top = **REDOX shim** | keep shim only |
| footprint-live / relief | ✓ | ✓ | — | OK |
| **gaia-globe-core.js** | ✗ | ✗ | **271 KB hand chassis** | **#1 redox target** |
| gaia-orrery.js | ✗? | — | hand | fold into tip orrery TS / petal |
| gaia-pt-host.js | hand bridge | — | WASM host | keep until petalTongue owns load |
| runtime `_fp_index_bundle.js` | — | — | **419 KB** fossil bundle | **fossilize** (do not serve) |

### The 13 hand-JS (jelly list)

`anderson-check` · `disco` · `discuss` · **`gaia-globe-core`** · `gaia-orrery` · `gaia-pt-host` · **`jelly`** · `lampoon` · `ltee-check` · `pt-bridge-core` · `songbird-client` · `viz-hydrate` · `websocket-client`

`jelly.js` is the named reactive hydrate layer (membrane tempo) — redox into a TS petal + emit; don’t grow more ad-hoc cousins.

---

## 3. Desk trees vs live tip (patch path confusion)

| Tree | TS | Hand JS | Role |
|---|---:|---:|---|
| biomegate tip | 264 | 3 | **LIVE SoT** |
| `ingested/eastgate-footprint/protists-work` | 257 | 0 | fossil / transplant staging |
| `gardens/proto/footPrint` (desk) | ~131 | 4 | **lean CAD fork** — not WAN tip |
| `runtime/_fp_*` + `_pack_*` | 0 | 30+ | pack fossils / stage copies |

**Law:** patch biomegate tip (or sporeGarden git) → build → footprint-www → Willis `thin-public`. Never edit ingested/runtime packs as if they were live.

---

## 4. Jelly Frankenstein patterns (kill list)

1. **Triple publish** — RNA petal + `redox/emitted` + top-level twin + sometimes `redox/` copy  
2. **Chassis megascript** — `gaia-globe-core.js` (271KB) owns HUD state `window.G` while FootPrint tip already has TS globe paint  
3. **Bundle fossils** — `runtime/_fp_index_bundle.js` (419KB) stale vite dump  
4. **Catalog bloat in TS** — `solar-moons.ts` 1820 lines of data → should be JSON/geojson + thin loader (primal/data, not code jelly)  
5. **Chrome sprawl** — `earth-chrome.ts` + `globe-trackball.ts` + `mercator-fov-dock.ts` overlapping member/view packs  
6. **innerHTML paint** — 42 hits in tip src (evolve toward textContent / petalTongue where hot)  
7. **Fork amnesia** — desk CAD vs tip vs ingested (we already burned once this morning)

---

## 5. Next redox sequence (ordered)

### Wave A — fossilize (no behavior change)
1. Move `runtime/_fp_index_bundle.js` + stale `_pack_*` FootPrint copies → `wateringHole/fossils/js-fp-bundles-2026-12-09/`
2. Delete tip duplicate `public/static/js/redox/as-above-so-below.js` (keep emitted only) or replace with 1-line shim
3. Inventory HTML script tags still pointing at top-level twins → point at `redox/emitted/` or shim only

### Wave B — dedupe FootPrint-family
1. One serve path for CIS petals: **emitted only** (+ tiny REDOX shim at old URL)
2. Kenshi globe petal stays RNA; local exe stays desk — no second Kenshi JS stack on WAN
3. Collapse `gis-hud` / `as-above` / `hud-body-origin` dual redox copies

### Wave C — evolve tip TS (still TS, toward primals)
1. Split `solar-moons.ts` → `data/reality/solar-moons-catalog.json` + thin TS loader  
2. Extract body-globe paint (already started) as stable module; trackball stays orchestrator ≤1000 lines  
3. Dogfood more globe math through petalTongue / NODE atomic (lithosphere already has path)

### Wave D — redox the chassis jelly
1. **`gaia-globe-core.js` → RNA petal(s) + emit** OR retire in favor of FootPrint tip globe member  
2. `gaia-orrery.js` → absorb into tip `paint-solar` / `orrery-orbits` petal  
3. Keep `gaia-pt-host.js` until WASM load is owned by one bridge

### Wave E — primal bricks
Where loops are pure (orrery Kepler, land morph, body globe projection): push into Rust primals / petalTongue bindings — not more JS.

---

## 6. Prove commands

```bash
# tip: zero hand JS in src
find /opt/Gaia/gardens/proto/footPrint/src -name '*.js' | wc -l   # expect 0

# tip: only allowed public js
find /opt/Gaia/gardens/proto/footPrint/public -name '*.js'

# WAN tip hash
curl -sS https://footprint.primals.eco/footprint/ | grep -oE 'index-[A-Za-z0-9_-]+\.js'

# static jelly count
ls static/js/*.js | wc -l
ls static/js/redox/emitted/*.js | wc -l
ls static/rustscript/src/petals/*.ts | wc -l
```

---

## 7. Verdict

FootPrint **tip is already mostly on-law (TS)**. The jelly Frankenstein is the **organism HUD static layer** + **duplicate Meitou publish paths** + **one 271KB chassis** + **runtime bundle fossils**. Next work is not “add more JS” — it is **redox chassis → RNA**, **dedupe triples**, **fossilize packs**, then **evolve tip catalogs into data + primals**.
