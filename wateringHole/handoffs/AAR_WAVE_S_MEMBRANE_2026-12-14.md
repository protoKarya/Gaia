# Wave S membrane — 14 Dec 2026

The public FootPrint document starts the full GIS. A static entry now exists in the desk checkout. It was served and opened locally. The public URL was not redeployed.

## What exhausted the browser

HTTP headers for https://footprint.primals.eco/footprint/ on 14 Dec 2026, without rendering the page:

| Piece | Bytes |
|---|---:|
| Document | 10,653 |
| `index-BPbQ--99.js` | 457,316 |
| `vendor-leaflet-Dn9YrUTg.js` | 427,058 |
| `vendor-turf-BQZrV7xc.js` | 314,654 |
| `chrome-wire.js` | 14,054 |
| Sum before tiles | 1,223,735 |

The document has four script tags. `chrome-wire.js` injects further HUD scripts after parse. `src/client/app.ts` then calls `initMap`, `initGlobeTrackball`, `initSolarOrrery`, `registerAllSources`, and the Earth chrome on load. A prior session of this same browser created a Leaflet map at zoom 18, requested imagery tiles, and after the Globe control held five canvases. That session is the crash evidence. The globe was one consumer, not the only one: the bundle, Leaflet, Turf, HUD injection, tiles, and the unconditional init graph all run first.

The status line stayed on placeholder dashes. Address search did not move the map. `/ext` returned 503. `/api/health` and `/api/cas` returned 404.

## Static entry

- `gardens/proto/footPrint/public/membrane.html` — 2,637 bytes, zero `<script>`, zero `<canvas>`.
- `public/membrane.json` — same facts for an agent.
- `src/server.ts` serves that document at `/`, `/membrane`, and `/footprint`. `/gis` is the explicit full application.
- Local proof: http://127.0.0.1:8771/membrane.html rendered the catalog. DevTools counted 0 scripts and 0 canvases. `WebAssembly` exists as a browser builtin; no module was loaded.

## FAO-56

The staged instrument at `N:\wave-s-work\fao56-instrument\index.html` no longer imports WASM on load. The Bangkok, Uccle, and Lyon results are in the HTML. `activate.mjs` loads only after Activate computation, and a second click does not add a second module tag. The WASM path was not run again this pass. The earlier native and WASM numbers are unchanged.

## Solver, recorded and not changed

`src/core/solver.ts` fills missing coordinates with `?? 0`. In `pointOnLineError`, the line-start derivatives add `(py - by)` and `(bx - px)` on top of the cross-product terms. Those extras are not the analytic derivative of `apx * aby - apy * abx`. No finite-difference check was run, and the function was not edited.

## Left in place

Barracuda, the kitchen, the model pin, and the dirty Gaia and FootPrint trees. No commit. No public deploy. The live URL still boots the fat client. `app.ts` still has no disposal path for the map, the globe, or the listeners it registers.
