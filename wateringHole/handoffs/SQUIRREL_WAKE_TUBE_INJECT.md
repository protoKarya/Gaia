# Squirrel wake · tube inject (2 Dec 2026)

## What

Quarantined HUD `held/other-mouths/tube/` organs injected into live **nestgate.io** (tube mouth). Squirrel MCP pointed at Pages feeds so agentic tools work without LAN eastGate.

## Live

| Piece | Where |
|-------|--------|
| Chipmunk JS stack | `nestgate.io/js/` — vis, commands, metabolism, campfire, talk, mind |
| Chipmunk / MCP / gate pages | `nestgate.io/*.html` + `mcp-info/` |
| Tube wake | `static/js/redox/squirrel-wake.js` via nestgate-hud-bridge |
| Earth HUD listen | `hud/site/public/js/squirrel-agent-bridge.js` on home |
| Cursor squirrel MCP | `MEMBRANE_URL=https://ecoprimals.github.io/nestgate.io` in `~/.cursor/mcp.json` |

## Agent path

Full MCP squirrel → reads Pages genetics → `chipmunk_status` / `membrane_counts` live → tube chipmunk boots full stack → Earth HUD `data-squirrel=awake` when feeds answer.

**Reload Cursor MCP** after mcp.json change so the lens drops the dead LAN host.
