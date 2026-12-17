# REEDIT + HUD center invert · FootPrint inject · 2026-12-06

## Fixed
1. **POST `/api/reedit` returned HTML (`<!DOCTYPE…`)**  
   Root: `gate_thymus::dispatch` early-returned `None` for every non-GET **before** the reedit match arm. Neutron/pony/mail worked because they sat above that gate.  
   Fix: handle `/api/reedit|/api/discuss|/reedit.json` in the same early POST lane as neutron.

2. **Posts returned `ok:true` but never landed in `reedit.jsonl`**  
   File was `root:root` `-rw-r--r--` while `gaia-hud` runs as `gaia`. Append failed silently.  
   Fix: `chown gaia:gaia` + neutrino `append` now returns bool; write failure → `{"ok":false,"error":"write"}`.

3. **Client author was anonymous** → petal `reedit.ts` GO LOUD **Kevin Mok**, safe JSON parse (reject HTML), mount on `#watering/#reedit/#brain`.

4. **HUD center buried / empty** on `hud.primals.eco/senses`  
   - `senses-boot`: `invertCenterFootprint()` injects FootPrint into `#hud-stage` first  
   - `footprint-live`: boots into center on HUD/senses  
   - BRAIN links → `https://hud.primals.eco/senses#watering` (not nestgate.io/reedit)  
   - `chrome-wire` brain map updated

## Verify
- POST `:8095` / `:80` → `application/json`  
- ledger: `data/neutron/reedit.jsonl` lines with `"author":"Kevin Mok"`  
- senses HTML contains `senses#watering` + `footprint-live.js` + `senses-boot.js`

## Files
- `primals/gaia-hud-rs/src/gate_thymus.rs`
- `primals/gaia-hud-rs/src/neutrino.rs`
- `primals/gaia-hud-rs/src/living_shells.rs`
- `static/rustscript/src/petals/{reedit,footprint-live,senses-boot}.ts`
- `static/js/redox/emitted/{reedit,footprint-live,senses-boot,chrome-wire}.js`

## Deploy
Willis `gaia-hud` rebuilt + restarted. Static emitted synced under `/opt/Gaia/static/js/redox/emitted/`.
