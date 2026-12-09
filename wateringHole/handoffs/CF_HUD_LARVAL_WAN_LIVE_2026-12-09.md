# CF + Willis · HUD LARVAL WAN live · 2026-12-09

## Keys

Mesh keys worked — `portal-keys.json` → `cloudflare.api_token` (account verify 200). **No new keys needed.**

## Executed

1. CF inspect DNS (`hud` → Willis `170.64.190.68` + peer `2.28.141.35`)
2. Purge files + hosts for `hud.primals.eco` / senses static (`cf-hud-larval-purge-009.py`)
3. SCP LARVAL static + `gaia-hud` binary → Willis `/opt/Gaia`
4. Restart Willis `gaia-hud`

## WAN prove (browser UA)

| URL | Result |
|---|---|
| `/api/senses/capability` | **LARVAL JSON** |
| `/senses` | **9 scripts** (8 organism + CF beacon) · larval-gate present |
| `gaia-orrery.js` | **1830** jelly stub |
| `gaia-globe-core.js` | **1650** thin |
| `senses-larval-gate.js` | live |

Scripts: amalgam · bridge · null · **larval-gate** · footprint-live · senses-boot · chrome-wire · persistent-ide.

## Law

CF = weather · Willis = WAN HUD origin · eastGate = LAN proof twin · LARVAL = protective petal tiering.
