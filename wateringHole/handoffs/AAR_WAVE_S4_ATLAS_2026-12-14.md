# Wave S.4 atlas — 14 Dec 2026

The FAO-56 instrument was left in place. Bangkok, Uccle, and Lyon are attached to it as city-level references. The full GIS was not opened.

## Site collection

`src/core/manifest-defaults.ts` registers 67 known locations. Identifiers are unique. Coordinates are latitude and longitude as stored, treated here as EPSG:4326. The picker in `src/client/map.ts` consumes them.

`public/data/reality/` holds 91 GeoJSON plates. Twelve private plates were counted and their coordinates were not copied: gate-body, kevin-me, the LAN and mesh plates, street-ground-home, and the walkabout plate.

Yellowstone is two records. The known location `yellowstone` is 44.525 N, 110.838 W and is described as Old Faithful. The park plate `osm-relation-1453306` is the park centroid at 44.6202658 N, 110.4907364 W. They were not merged.

## FAO-56 sites

The benchmark records latitude and altitude only. Longitude is null in `public/atlas/fao56-sites.json`.

| Artifact | Place | Latitude °N | Altitude m | Recorded native ET₀ |
|---|---|---:|---:|---:|
| fao56-example-17-bangkok | Bangkok | 13.73 | 2 | 5.7152653679955385 |
| fao56-example-18-uccle | Uccle | 50.8 | 100 | 3.8797046391079664 |
| fao56-example-20-lyon | Lyon | 45.72 | 200 | 4.559707801568142 |

Python uses T+273. airSpring uses T+273.15. The 64/64 figure is the Python comparison to the paper. These native numbers are the separate f64 receipt. The equation was not copied. Execution remains `compose_fao56` and `fao56_execute`.

The same three identifiers are in the Left Foot membrane, `membrane.json`, the Right Foot page, and the sporePrint notebook source. A local browser opened the Left Foot anchor, then the Right Foot page for Bangkok, then followed the link back to `membrane.html#fao56`. No canvas and no WASM were started.

## External catalog

NEON `https://data.neonscience.org/api/v0/sites` returned 81 sites on 14 Dec 2026. The raw response is 27,369,950 bytes, sha256 recorded in `public/atlas/neon-sites.json`. The public file keeps site code, DEIMS id, name, type, domain, state, and coordinates. Policy text was not copied. The layer list marks this layer disabled. It was not drawn.

## Not done

The public FootPrint URL still boots the fat client. NestGate was not given a content id for the receipt. `/ext` is still 503, so no live weather was attached. The staged Zola HTML was not rebuilt, so the local notebook preview does not yet show the new geographic section. The notebook source does.
