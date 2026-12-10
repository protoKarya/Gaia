# FootPrint P0 runtime + /senses redox · 2026-12-09

FROM: Northgate chair (no `/senses` browser — traps agents)  
TO: FootPrint / Gaia HUD / eastGate / biomegate / WAN deploy

## Zed redundancy

| Install | Path |
|---|---|
| winget / Programs | `Local\Programs\Zed\Zed.exe` (active) |
| MSIX Appx | `ZedIndustries.Zed` under WindowsApps |

Two **PIDs same StartTime** = one window (main+helper). Dual **popups** = winget + MSIX both registered — uninstall one MSIX later.

## P0 runtime ownership (HTTP + FootPrint tip browser · **not** `/senses`)

### PASS — FootPrint tip (canonical)

`http://192.168.4.114:8096/footprint/?view=orrery`

- Loads `index-DHm4xR_C.js` + leaflet/turf vendors only
- **Zero** `gaia-globe-core` / `gaia-orrery` / legacy chassis
- No `window.G` / `GAIA_ORRERY` rival ownership

### CLOSED — HUD / WAN / eastGate chassis (re-proved 2026-12-09 evening)

| Host | `gaia-orrery.js` | `gaia-globe-core.js` | Notes |
|---|---|---|---|
| nest `N:\Gaia\static\js` | **1830 stub** | **1650 thin** | + legacy 271481 opt-in |
| biomegate `/opt/Gaia/static/js` | **1830** | **1650** | disk correct |
| eastGate `:8443` | **1830** | **1650** | jelly synced |
| hud.primals.eco | **1830** | **1650** | legacy 271481 opt-in only |

See `FOOTPRINT_JELLY_REDOX_CLOUD_REVIEW_2026-12-09.md` P0 PASS (browser tip + CDP).

### Root cause of blank `/senses` (Kevin screenshot)

1. Shell loaded **fat** `gaia-orrery.js` + **dead** `/static/js/redox/orrery-orbits.js` (HTML fallback on WAN).
2. `biomegate-footprint-bridge` pointed `fpUrl` at **`/gardens/proto/footPrint/`** (404 on `:8096`) and tried to soft-load JS from tip static (404).
3. Missing petals → empty `#hud-stage` → agent/browser feels “stuck” (Cursor “Take control” overlay on top).

**Law:** agents prove HUD via HTTP / FootPrint tip — **do not** `browser_navigate` `*/senses*`.

## Nest redox landed (Wave F start · senses)

| Change | File |
|---|---|
| Drop fat orrery + hand redox paths from shell script list | `primals/gaia-hud-rs/src/living_shells.rs` |
| Bridge: `fpUrl` → `/footprint/`; no HEART `/static`; no fat orrery fetch | `static/js/redox/emitted/biomegate-footprint-bridge.js` |
| Orrery petal: **inline** retired marker (no chassis HTTP) | `orrery-orbits.ts` + emitted |
| Empty-stage escape iframe → FootPrint CIS | `senses-boot.ts` + emitted |
| Tube foot gardens URL → tip `/footprint/` | `tube_feet.rs` |

## Still needed (deploy · Kevin / eastGate seat)

1. Publish nest stub/thin/legacy + emitted petals onto **eastGate** and **Willis/HUD** docroots (SSH eastGate denied from desk key).
2. Rebuild `gaia-hud-rs` and restart HUD so `living_shells` script list ships.
3. Optional: remove MSIX Zed to kill dual-launch popups.
4. P1 math parity fixtures after runtime hosts match nest.

## Non-goals held

No new hand-JS chassis · no rival GIS in HUD · FootPrint tip remains SoT on `:8096`.
