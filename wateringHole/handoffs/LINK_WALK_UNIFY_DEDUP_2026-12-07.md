# Link walk · unify · dedup · 2026-12-07

## Law

Walk ALL links · **one home per view** (loamSpine) · clip+dedupe (rhizoCrypt) · credit (sweetGrass).
HEAD = HUD + FootPrint + Numinous atop nestgate · CROWN = github.io.

## Walk result

- Pages walked: **57**
- Links found: **695** (ours 667 · external 19)
- Local leaks: **9**
- Dead/fail (ours/seeds): **31**
- Dup semantic groups: **5**
- SoT: `data/gut/link-walk-unify.json`

## Top unify targets

- `play` ×359 → home `https://nestgate.io/play`
  - https://nestgate.io/play
  - https://nestgate.io/play?from=hud-trefoil
  - https://nestgate.io/play?room=agm-mean
  - https://nestgate.io/play?room=airy
  - https://nestgate.io/play?room=aizawa
  - https://nestgate.io/play?room=am-modulation
- `crown` ×30 → home `https://protokarya.github.io/sporePrint/`
  - https://protokarya.github.io/sporePrint
  - https://protokarya.github.io/sporePrint/architecture
  - https://protokarya.github.io/sporePrint/architecture/mesh-topology
  - https://protokarya.github.io/sporePrint/architecture/nucleus-architecture
  - https://protokarya.github.io/sporePrint/backstory
  - https://protokarya.github.io/sporePrint/cogen
- `hud` ×13 → home `https://hud.primals.eco/senses`
  - https://hud.home.primals.eco/senses
  - https://hud.home.primals.eco/senses#detroit
  - https://hud.home.primals.eco/senses#klein-fold
  - https://hud.home.primals.eco/senses#university
  - https://hud.primals.eco/senses
  - https://hud.primals.eco/senses#anderson
- `footprint` ×4 → home `https://footprint.primals.eco/`
  - https://footprint.primal.eco/
  - https://footprint.primals.eco/
  - https://footprint.primals.eco/footprint?m=20261207
  - https://primals.eco/footprint
- `through` ×3 → home `https://nestgate.io/`
  - https://nestgate.io/
  - https://nestgate.io/?from=hud-trefoil
  - https://nestgate.io/?from=play

## Local leaks (scrub via chrome-wire)

- `http://170.64.190.68:8097/thin/experiments`
- `http://192.168.4.114:8095/api/experiments`
- `http://192.168.4.114:8096/data/reality/globe-land.json`
- `http://192.168.4.114:8096/data/reality/solar-celestial-triad.json`
- `http://192.168.4.114:8096/gardens/proto/footPrint`
- `http://192.168.4.114:8096/static/js/gaia-orrery.js`
- `http://hud.gaia:8795/api/tideglass`
- `http://hud.gaia:8795/api/tissue`
- `http://hud.gaia:8795/water`

## Dead / failing

- `0` https://primal.eco/
- `0` https://hud.home.primals.eco/senses#university
- `0` https://hud.home.primals.eco/senses#detroit
- `0` https://primals.eco/senses#mesh
- `0` https://primals.eco/resume
- `0` https://primals.eco/hud
- `502` https://primals.eco/senses
- `0` https://primals.eco/gis
- `0` https://primals.eco/senses#membrane
- `0` https://primals.eco/hire
- `0` https://primals.eco/sporeprint/science/01-anderson-qs
- `0` https://primals.eco/sporeprint/science/12-immunological-anderson
- `404` http://192.168.4.114:8096/data/reality/globe-land.json
- `404` http://192.168.4.114:8096/data/reality/solar-celestial-triad.json
- `404` http://192.168.4.114:8096/gardens/proto/footPrint
- `404` http://192.168.4.114:8096/static/js/gaia-orrery.js
- `0` http://hud.gaia:8795/api/tideglass
- `0` http://hud.gaia:8795/api/tissue
- `0` http://hud.gaia:8795/water
- `0` https://detroit.hud.home.primals.eco/
- `0` https://detroit.primals.eco/senses#mesh
- `0` https://footprint.primal.eco/
- `404` https://git.primals.eco/publicRecord/detroit
- `404` https://git.primals.eco/publicRecord/detroit/src/branch/main/CITATION.cff
- `404` https://git.primals.eco/publicRecord/detroit/src/branch/main/content-manifest.toml
- `0` https://hud.home.primals.eco/senses
- `0` https://hud.home.primals.eco/senses#klein-fold
- `404` https://kevin.primals.eco/cdn-cgi/l/email-protection
- `0` https://kevin.primals.eco/paintings
- `0` https://kevin.primals.eco/senses#yellowstone
- `404` https://nestgate.io/cdn-cgi/l/email-protection

## True dups vs catalog fanout

- `play` ×359 = mostly `?room=` catalog (keep — not a host dup)
- `crown` ×30 = sporePrint constellation pages (keep under github.io)
- **Unify now:** FootPrint host variants · `hud.home` → `hud.primals` · land `/senses|/hire|/gis` leaks · local IP/hud.gaia scrubs

## Actions started

1. Collapse FootPrint aliases → `https://footprint.primals.eco/`
2. Update `self_walk.rs` foot + add crown/head nodes · fold→HUD senses
3. `chrome-wire` v5 alias+scrub · `link-unify-alias.json`
4. Scrub LAN `192.168` / `hud.gaia` / `:8096` links on WAN faces (`hud-body-origin` too)

