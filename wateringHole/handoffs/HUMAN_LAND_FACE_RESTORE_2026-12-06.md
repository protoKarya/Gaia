# HUMAN land face restore — 2026-12-06

## What broke

`primals.eco` was wrapped in Trefoil **TRANS** chrome (`doc_wrap(false)` → `sn-trefoil` · GUT/BRAIN/BODY/PLAY rails). That is the agent/HUD instrument face, not the human land face. PLAY catalog `/api/rooms` was also what browsers saw as “agent JSON.” Room `?room=` links looped the same empty board (Numinous is native, not a web runtime).

## Fix (layer ON TOP, do not face-swap)

| Mouth | Face |
|-------|------|
| `primals.eco` land | **human** · `gaia-nav` THRU · `data-face=human` · no `sn-left` trefoil |
| PLAY · Klein · SHADOW bar | **overlay** inside/on top of land |
| `nestgate.io/play` | TRANS board OK · room stage + credit/install (not dead self-loop) |
| `/api/rooms` | agent JSON · browser `Accept: text/html` → 302 `https://nestgate.io/play` |

## Files

- `primals/gaia-hud-rs/src/living_shells.rs` — land → `doc_wrap(true)` + PLAY rail
- `primals/gaia-hud-rs/src/http_srv.rs` — Accept HTML → PLAY redirect
- `static/js/redox/emitted/numinous-play.js` — human room stage v2
- `static/js/redox/emitted/hud-persistent-ide.js` — PLAY on SHADOW bar

## Stamp

Willis SYD `ExecStart` path + static JS · WAN `primals.eco` returns `data-face=human` · no `sn-trefoil`.
