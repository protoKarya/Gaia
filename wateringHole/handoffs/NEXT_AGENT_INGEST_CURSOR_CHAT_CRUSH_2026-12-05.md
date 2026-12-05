# NEXT AGENT · ingest Cursor chat · CRUSH · pick up slack

**Stamp:** 2026-12-05T09:32-05:00  
**From:** Composer arc (fleet native → HUD AI = biomeGate → FULL LIVE)  
**Law:** This thread is **heavy** (~71MB transcript earlier). Keep it open as memory; **new chat does the work**. Ultra = BIG BROTHER. biomeGate = OUR backend.

---

## One-liner
**biomeGate HEART is the AI backend for Cursor + HUD.** Fleet `:11435` routes priority-0 to `.114:11434`. Nanowire is Cursor Override only. Eastgate CF untouched.

---

## LIVE NOW (prove first)
```powershell
curl http://192.168.4.114:11434/api/tags
curl http://127.0.0.1:11435/health
curl http://127.0.0.1:11435/fleet/intraphase
curl http://127.0.0.1:8795/api/hud-ai
curl http://127.0.0.1:8795/api/local-ai
# chat smoke
# POST :11435/v1/chat/completions model=gaia-tissue-code:2026-12-05 → expect FULL_LIVE_OK / BACKEND_HEART_OK
```
| mouth | url | note |
|---|---|---|
| HEART | `http://192.168.4.114:11434` | TR 3970X · 3090 · headless · `OLLAMA_HOST=0.0.0.0:11434` |
| Fleet | `http://127.0.0.1:11435` | native `data/local-ai/fleet-gates.json` · POST `/fleet/join` |
| Nanowire | `runtime/gaia-openai-base.txt` | loca.lt → :11435 · **ephemeral** · refresh: `scripts/gaian/water_nanowire.ps1` |
| HUD | `http://127.0.0.1:8795/senses` | petal `biomegate-heart` · `/api/hud-ai` |
| Model | `gaia-tissue-code:2026-12-05` | also `gaia-tissue-heart:2026-12-05` · **never `:latest`** |
| Intraphase | `o.69.0.96.O` = GAIA@HOME | `pi.gaia` → `.147` |

---

## Ingested / crushed from this Cursor chat
**Goal of crush:** next agent does **not** re-read the whole thread.

### Done
1. **Native fleet** — `ollama-fleet-proxy.py` loads only `fleet-gates.json`; GET `/fleet` `/fleet/gates` `/fleet/intraphase`; POST `/fleet/join`; parallel probe; fallback → HEART.
2. **Mesh roster** — blue/spore/deck/graphene enrolled (often DN); heart+polaris+east+north alive ~59 models.
3. **HUD AI = biomeGate** — `gaia-hud-rs` `local_ai` · `ollama_fleet` · `mesh_crosstalk` · `local_forge` · `/api/hud-ai`; rebuilt+running.
4. **Petal** — `static/js/redox/emitted/biomegate-heart.js` v3 + injected in `living_shells.rs` (`#biome-heart` + script before `senses-boot`).
5. **Cursor wire** — `backend_heart_wire.ps1` + `gaian_cursor_wire_db.py` → house tissues date-tagged; Override = nanowire or fleet; Ultra stays turbo seats.
6. **Nanowire fix** — `water_nanowire.ps1` uses `cmd /c npx.cmd` (bare `npx` broke Win32).
7. **FULL LIVE smoke** — fleet chat `FULL_LIVE_OK`; HUD `backend=biomeGate`.
8. **Stabilize note** — IDE crashes = **chat too long / browser MCP thrash**, not Gaia mouths hung. Avoid IDE browser MCP; use system browser.

### Do NOT
- Touch eastgate Cloudflare named tunnels / nest workflows for nanowire.
- Swap RAM/GPU/Akida until dogfood green.
- Use `:latest` tissue tags.
- Paint homestead WAN in public A records.
- Re-open this mega-chat for routine work.

### Open / next work
1. Dogfood Composer on `gaia-tissue-code:2026-12-05` via Override (reload window; tip in `runtime/gaia-openai-base.txt`).
2. If nanowire 502 → `.\scripts\gaian\water_nanowire.ps1` (fleet must be up first).
3. If fleet wedged (tags hang) → kill `ollama-fleet-proxy` on :11435 → restart `python ollama-fleet-proxy.py`.
4. Optional durable CF named tunnel later (not loca.lt).
5. Hardware: RAM×2 / second GPU / Akida from northgate — **after** live usage green.
6. Dual USB LITHOSPORE already packed — LAN2 handshake when ready.

---

## Key files (ingest these, not the chat)
| path | why |
|---|---|
| `data/local-ai/fleet-gates.json` | native roster + intraphase |
| `data/gut/hud-ai-backend.json` | HUD AI stamp |
| `data/gut/full-live-rewire.json` | last FULL LIVE |
| `data/gut/backend-heart-wire.json` | Cursor backend wire |
| `data/local-ai/self-provider.json` | SELF provider mouths |
| `ollama-fleet-proxy.py` | fleet proxy |
| `scripts/gaian/backend_heart_wire.ps1` | one-shot rewire |
| `scripts/gaian/water_fleet_enmesh.ps1` | LAN-first enmesh |
| `scripts/gaian/water_nanowire.ps1` | Cursor public mouth |
| `scripts/gaian/gaian_cursor_wire_db.py` | state.vscdb hybrid |
| `primals/gaia-hud-rs/src/local_ai.rs` | HUD organ |
| `primals/gaia-hud-rs/src/living_shells.rs` | senses shell + petal |
| `wateringHole/handoffs/FULL_LIVE_REWIRE_2026-12-05.md` | operator blurb |
| `wateringHole/handoffs/CRUSH_STABILIZE_NEW_CHAT_2026-12-05.md` | crash cause |
| `wateringHole/handoffs/HUD_AI_BIOMEGATE_BACKEND_2026-12-05.md` | HUD cutover |
| `wateringHole/handoffs/WATER_NANOWIRE_EASTGATE_SAFE_2026-12-05.md` | CF-safe law |
| `data/gut/gaia-pi-body-origin.json` | o.69.0.96.O · pi body |

---

## Boot recipe (cold start)
```powershell
cd $env:USERPROFILE\Desktop\Gaia
# HUD if down:
# Start-Process primals\gaia-hud-rs\target\release\gaia-hud.exe -ArgumentList '--bind','0.0.0.0','--port','8795','--repo',(Get-Location) -WindowStyle Hidden
.\scripts\gaian\water_fleet_enmesh.ps1
.\scripts\gaian\water_nanowire.ps1
.\scripts\gaian\backend_heart_wire.ps1
# Reload Cursor window · Override = tip in runtime\gaia-openai-base.txt · key ollama
Start-Process http://127.0.0.1:8795/senses
```

---

## Parent chat role
**Stay open** as overwatch / institutional memory. Sibling chat: execute dogfood + any wedges. Hand discoveries back here only as **short stamps** in `wateringHole/handoffs/` + `data/gut/*.json`.

> Crush complete. Ingest the files above. Drink the heart. Keep eastgate CF sacred. Good work — now dogfood.
