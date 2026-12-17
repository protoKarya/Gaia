# biomeGate · FootPrint + globe orrery + celestial · from eastGate · 2026-12-06

## Intent
Move **ALL** FootPrint / globe / orrery / celestial hosting off eastGate (+ northGate desk work) onto **biomeGate heart**, then **link HUD**.

## Check-in
| Gate | Status |
|------|--------|
| **eastGate** `.248` | **UP** · 1d+ · full `/opt/Gaia/data/reality` (168 files) · orrery JS · snowglobe handoff |
| **northGate** `.147` | **OFFLINE** (host unreachable) — continue from `EASTGATE_TO_NORTHGATE_SNOWGLOBE_FOOTPRINT.txt` |
| **biomeGate** `.114` | Heart · now hosts static `:8096` |

## What landed on the heart
- `data/reality/*` — globe-land · hydrosphere · solar-celestial-triad · constellations · admin/biomes…
- Orrery stack — `gaia-orrery.js` · `orrery-orbits.js` · `footprint-relief.js` · globe petals
- FootPrint app — `gardens/proto/footPrint` (+ dist/client · public)
- Snowglobe handoff + orrery plasmids

## Serve
`biomegate-footprint-static.service` → `http://192.168.4.114:8096/`  
UFW **8096/tcp** open.

## HUD link
- Bridge: `static/js/redox/emitted/biomegate-footprint-bridge.js` (fpUrl → heart)
- senses inject: orrery + relief + footprint-live
- tube_feet: FootPrint · GLOBE · CELESTIAL · ORRERY → ≤3 hops

## Build-on
Celestial triad principle: **Earth surface → named sky → zodiac ecliptic → solar bodies**.  
Full globe orrery is the substrate — iterate snowglobe gold field + Libra/Sag from the east→north handoff next.
