# Cursor crush · local stabilize · 2026-12-05 15:08

## Done
- Moved ~1.3GB+ TEMP debris → `N:\gaia-cursor-bak\crush-2026-12-05\` (Highlights, smfrs4l3, DiagOutputDir, stale gaia-hud bins, zips)
- Trimmed Cursor `CachedData` to newest 2 versions
- Killed duplicate `gaia-hands` (kept 1)
- C: free ~28.6 GB after crush

## Green mouths (HOLD here)
| mouth | port | status |
|-------|------|--------|
| songBird ATOMIC | :7780 / :9901 | LISTEN |
| gaia-hud | :8795 | LISTEN |
| biomeGate / ollama | :11434 | LISTEN |
| fleet | :11435 | LISTEN |

## HOLD before proceed
- Do **not** continue chrome-wire walk / WAN deploy until Cursor session feels stable
- Pending wire edits may still be uncommitted — commit as checkpoint next if green
- `:3142` gaia-ide and `:3002` FootPrint were DOWN (non-blocking for HUD dogfood)
- WAN `hud.primals.eco` still old binary until dromedary/CF

## Resume cue
When stable: continue nestgate↔HUD button walk from `/api/chrome-wire` live map (~23% LAN faces already LIVE).
