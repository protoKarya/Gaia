# Overagent AAR — HUD face, axial halves, nestgate rings

16 Dec 2026, morning. The face work of 15 Dec evening is on both static seats. A rendered star, a tab, or HTTP 200 is not the ring sort.

## What the face is

One face at `https://hud.primals.eco/senses#vitruvian`.

| Part | What it is |
|---|---|
| Left eye | The near half. Label LEFT EYE. |
| Right eye | The half behind. Label RIGHT EYE. It is not a second left eye. |
| View | Axial quarter-turn, through the ear. Each half is half the body, left brain near, right brain far. |
| Forearm | Two green sticks: radius and ulna. |
| Shank | Two pink sticks: fibula and tibia. |
| Stars | Reference only. Translucent, behind both halves. |
| Left foot | The map. Page title LEFT FOOT. URL still `/right-foot/`. |
| Right foot | The corpus, docked in the face and opened at `https://nestgate.io/?read=1`. |

The globe is not the right foot. Do not iframe it into this face.

## Rings, from the corona picture

Outer to inner. Geosync is the far view. Ground is the near ring, against the square. The square `1.00` / `.55` / `.19` is the null. The earth mark is a body on a ring.

| Far → near | Ring | HUD seat already named |
|---|---|---|
| 9 | geosync | orrery / corona. No tab named geosync. |
| 8 | skin | skin, membrane |
| 7 | head | EYE, university |
| 6 | brain | BRAIN, L2 desk |
| 5 | heart | none |
| 4 | guts | L3 nest, water |
| 3 | metabolism | PLAY |
| 2 | muscle | primals, detroit |
| 1 | ground | L1 earth |

An earlier note in this same pass called ground the far ring. That came from the default radius loop in `nestgate-body-organs.ts` with klein off. The live picture overrides it: geosync is outside skin, ground is on the square.

The tab row is sixteen buttons on L1 / L2 / L3. Those three numbers are not these nine rings. That is why the chrome sits in front of the body. The sort is not done.

## What is live

Static files only. No `gaia-hud` rebuild. No service restart. Willis `root@170.64.190.68` and biomeGate `biomegate`, both under `/opt/Gaia/static/js/redox/emitted/`.

| File | SHA-256 | Live query |
|---|---|---|
| `hud-vitruvian-live.js` | `b2b78499b3d4c6b2d444b8f45237b85b9788db658afdd45bc379f72f7c02fa4f` | `?v=o1` |
| `aspect-stabilize.js` | `e2522f9704db2088424b232474756d4d3c7ca07027ba0f5815856905ae3d73ce` | `?v=1` |
| `senses-boot.js` | `b534d9df97024560a989f471c7e1ac3e398f282933d4063aba609dea09f618cf` | `?v=112` |
| `corpus-reader.js` | `1e3fa91bfa3526d01ad12eab8f2ab67d842f1c0918bf2787b4e7d9184c2884ee` | `?v=74` |

`senses-boot` loads the face protein before the eight shell proteins. `aspect-stabilize` paints the star hold first so the field is not empty while the face script arrives. The corpus dock no longer throws on a missing close button or on left/right links after the nav is replaced.

Headless check of the star pass, 1440×900: star z-index 1 opacity 0.32, cast z-index 1 opacity 0.28, right half z-index 4, left half z-index 5. Axial check on the same bytes: left eye, right eye, radius, ulna, fibula, tibia, ear, far half behind the near half, right eye to the right of the left.

Cloudflare caches the query string. A bare-URL purge does not clear `?v=o1`. Playwright once rendered the previous face while `curl` with a browser user agent already had the new bytes. Hard reload is Ctrl+F5.

## Do not

- Rebuild `gaia-hud` or restart dromedary, the tunnel, or footprint-provision to publish a static JS file.
- Open `/senses` in the IDE browser.
- Load `_all.js`. Named emit only. `_all.js` prefix stayed `ec7479fd20ade878`.
- Rename `/right-foot/` to `/left-foot/` without a dromedary route.
- Commit this wave. It is still dirty. Do not commit `wateringHole`.
- Treat L1 / L2 / L3 as the nestgate rings.

## Next over-agent

Seat the sixteen tabs on the nine rings. Geosync and heart are the two rings with no HUD button. Ground stays the near ring. Geosync stays the far view.
