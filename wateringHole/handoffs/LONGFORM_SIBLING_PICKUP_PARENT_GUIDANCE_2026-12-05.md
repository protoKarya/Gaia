# LONGFORM · Sibling pickup · Parent stays guidance · 2026-12-05

**Roles**
- **Parent chat (this desk arc):** overwatch · answers · law · acks. Does **not** re-do sibling work.
- **Sibling chat:** execute · stabilize · stamp · dogfood wait · next open work after green.
- **Kevin:** Reload Window + Override UI · declare **green** when Composer drinks heart.

**Branch:** `northgate/redox-living-mesh-2026-11-29`  
**Repo:** `C:\Users\mokke\Desktop\Gaia` · remotes `origin` (GitHub) · `eastgate` (LAN Forgejo `.248:3000`)

---

## 0. Law (non-negotiable)

1. **biomeGate HEART** (`192.168.4.114:11434`) = OUR AI backend for Cursor + LAN HUD.
2. **Ultra / cloud models** = BIG BROTHER turbo only — keep enrolled; do not delete.
3. **Tissue tags** = `YYYY-MM-DD` · **never `:latest`**. Preferred: `gaia-tissue-code:2026-12-05` (+ `gaia-tissue-heart:2026-12-05`).
4. **Eastgate Cloudflare named tunnels / nest workflows = SACRED.** Nanowire is Cursor Override only → polaris `:11435`. Do not rewrite eastgate CF for dogfood.
5. **No IDE browser MCP** (crashes / blank thrash). Use system browser or curl.
6. **No part swaps** (RAM×2 / second GPU / Akida) until dogfood stays green.
7. **WAN HUD ≠ LAN AI.** `hud.primals.eco/api/hud-ai` is Catch & Release HTML. Real AI JSON = `127.0.0.1:8795/api/hud-ai`.
8. **Homestead WAN** not painted in public A. Intraphase glyph `o.69.0.96.O` = GAIA@HOME (symbolic localhost-for-all), not a routable `10.69.0.96`.
9. **Message-pass:** stamps in `wateringHole/handoffs/*.md` + `data/gut/*.json` first; optional one-liner to parent for relay.

---

## 1. What “fully live” means (architecture)

```
Kevin Composer / Cursor Override
        │
        ▼
  nanowire https://….loca.lt/v1   (ephemeral · tip file · runtime/gaia-openai-base.txt)
        │
        ▼
  songBird DRAWBRIDGE :7780       (Tower ATOMIC · /v1 → gaia-fleet)
        │  water_tower_interphase.ps1
        ▼
  polaris fleet :11435            (ollama-fleet-proxy.py)
        │  priority 0
        ▼
  biomeGate HEART :11434          (192.168.4.114 · OLLAMA_HOST=0.0.0.0)
        │
        ├── also: LAN HUD gaia-hud :8795  → /api/local-ai /api/hud-ai /api/fleet
        ├── also: dromedary face ai.primals.eco → 127.0.0.1:7780 (when live)
        ├── also: eastGate Ollama LAN .248:11436 (fleet peer · NOT CF path)
        └── also: northGate / polarisLocal peers in fleet-gates.json

Tower A+B (2026-12-05): drawbridge TOWER_OK · nanowire→7780 not raw 11435 · CF nest untouched

REDOX STABILIZE: ATOMIC = :7780 only (default water_tower_interphase.ps1).
loca.lt = FERRY (-Ferry) · not identity. Named face https://ai.primals.eco/v1 when origin
serves drawbridge JSON (today: catch-release HTML). Tip atomic: runtime/gaia-tower-atomic.txt
```

**Intraphase / mesh identity**
- `GAIA@HOME` = `o.69.0.96.O` (see `data/gut/gaia-pi-body-origin.json`)
- `pi.gaia` → `192.168.4.147` (northGate / polaris body)
- Fleet native roster: `data/local-ai/fleet-gates.json` (+ `/fleet/join`)

**Public Trefoil (WAN skin — not AI dogfood)**
| Face | Role | Note |
|---|---|---|
| `hud.primals.eco` | OUTER Trefoil · `/senses` | WAN mirror of LAN chrome |
| `nestgate.io` | INNER Klein / BODY | dive from Trefoil |
| `footprint.primals.eco` | Earth plate · GIS | FootPrint under HUD — HOLD mesh JSON until dogfood green |

---

## 2. LIVE prove checklist (do this every session start)

```powershell
cd $env:USERPROFILE\Desktop\Gaia

# Heart
curl.exe -s http://192.168.4.114:11434/api/tags

# Fleet (if hang/wedge → kill ollama-fleet-proxy on :11435 and restart)
curl.exe -s http://127.0.0.1:11435/health
curl.exe -s http://127.0.0.1:11435/fleet/intraphase

# HUD AI
curl.exe -s http://127.0.0.1:8795/api/hud-ai
curl.exe -s http://127.0.0.1:8795/api/local-ai

# Tip (ephemeral)
Get-Content runtime\gaia-openai-base.txt
# Optional: curl tip /v1/models with Authorization: Bearer ollama
# If 502/503 → .\scripts\gaian\water_nanowire.ps1

# Chat smoke
# POST http://127.0.0.1:11435/v1/chat/completions
# model gaia-tissue-code:2026-12-05 → expect FLEET_OK / FULL_LIVE_OK / BACKEND_HEART_OK
```

**Cold boot**
```powershell
# HUD if down:
Start-Process primals\gaia-hud-rs\target\release\gaia-hud.exe `
  -ArgumentList '--bind','0.0.0.0','--port','8795','--repo',(Resolve-Path .) `
  -WindowStyle Hidden

.\scripts\gaian\water_fleet_enmesh.ps1
.\scripts\gaian\water_nanowire.ps1      # uses cmd /c npx.cmd — fixed Win32
.\scripts\gaian\backend_heart_wire.ps1  # settings + state.vscdb hybrid
# Kevin: Reload Window · Override = tip · key ollama · model date tag
Start-Process http://127.0.0.1:8795/senses
```

---

## 3. Current ball state (2026-12-05 ~09:52)

| Item | State |
|---|---|
| Sibling | Caught up · HOLD FootPrint mesh JSON |
| Parent | Guidance · acks stamped |
| Fleet | Often wedges under load — restart if tags/health hang |
| Nanowire tip file | **Read `runtime/gaia-openai-base.txt` live** (rotaes often: tall-plants-post / icy-dots-sell / …) |
| Composer dogfood | **PENDING Kevin** Reload + Override match tip |
| After green | FootPrint eastGate mesh layer JSON (read-only) · then durable tunnel / LAN2 USB later |

**Kevin Override (when tip live)**
1. Ctrl+Shift+P → **Reload Window**
2. Base URL = contents of `runtime/gaia-openai-base.txt`
3. Key = `ollama`
4. Model = `gaia-tissue-code:2026-12-05`
5. One short Composer prompt → tell sibling **green**

If tip 503/502 before Reload → sibling refreshes nanowire first; parent/Kevin uses **new** tip.

---

## 4. What was built this arc (ingest — do not rebuild)

### Fleet (native)
- `ollama-fleet-proxy.py` — source of truth `data/local-ai/fleet-gates.json`
- Endpoints: `GET /fleet` `/fleet/gates` `/fleet/intraphase` `/health` · `POST /fleet/join`
- Parallel gate probe · fallback to HEART · bind-before-scan so dead peers don’t block listen
- Intraphase block: GAIA@HOME · pi.gaia · listen `0.0.0.0:11434`
- Mesh peers enrolled: blue/spore/deck/graphene (often DN)

### Cursor / SELF
- `scripts/gaian/gaian_cursor_wire_db.py` — house tissues + Ultra turbo seats · `GAIA_OPENAI_BASE` / tip file
- `scripts/gaian/backend_heart_wire.ps1` — settings.json + smoke
- `scripts/gaian/water_fleet_enmesh.ps1` — LAN-first (no SSH east for CF)
- `scripts/gaian/water_nanowire.ps1` — loca.lt → :11435 · **npx.cmd via cmd.exe**
- `data/local-ai/self-provider.json` · `SELF_PROVIDER.md`

### HUD
- `primals/gaia-hud-rs`: `local_ai.rs` · `ollama_fleet.rs` · `mesh_crosstalk.rs` · `local_forge.rs` · `/api/hud-ai` in `gate_thymus.rs`
- `living_shells.rs` — `#biome-heart` + `biomegate-heart.js` before `senses-boot` · cache `?v=50`
- `static/js/redox/emitted/biomegate-heart.js` v3 — paints HEART LIVE · updates `#sn-heart`
- Binary: `primals/gaia-hud-rs/target/release/gaia-hud.exe` on `:8795`

### Biomegate metal
- Headless · Ollama date tissues · dual USB LITHOSPORE packed earlier (LAN2 handshake later)
- SSH host `biomegate` → `.114`

### Mesh explore (sibling)
- nest + hud + footprint WAN **200**
- WAN `/api/hud-ai` = catch-release (expected)
- Stamp: `MESH_EXPLORE_NEST_HUD_FOOTPRINT_2026-12-05.md`

---

## 5. Known failure modes

| Symptom | Fix |
|---|---|
| Fleet `/api/tags` hang or health DN | Kill processes matching `ollama-fleet-proxy` · free :11435 · `python -u ollama-fleet-proxy.py` |
| Nanowire 502/503 | `.\scripts\gaian\water_nanowire.ps1` · re-read tip · rewire DB · Kevin Reload |
| `npx` Start-Process Win32 error | Already fixed — must use `npx.cmd` via `cmd /c` |
| Cursor Override 403 private IP | Must use nanowire public tip, not `127.0.0.1` in cloud Override path |
| IDE crash / blank browser | Chat too long + IDE browser MCP — crush chat · no MCP browser |
| HUD petal missing | Confirm `biomegate-heart.js` in `/senses` HTML · rebuild gaia-hud if shell stale |
| Eastgate “offline” in fleet | Prefer `.248:11436` LAN; do not open CF quick tunnel for this |

---

## 6. Key files index

| Path | Why |
|---|---|
| `data/local-ai/fleet-gates.json` | Native roster + intraphase |
| `ollama-fleet-proxy.py` | Fleet proxy |
| `runtime/gaia-openai-base.txt` | **Live nanowire tip** (do not treat as durable) |
| `data/gut/hud-ai-backend.json` | HUD AI stamp |
| `data/gut/cursor-chat-crush-ingest.json` | Crush machine ingest |
| `data/gut/parent-ack-*.json` / `sibling-*.json` | Dual-agent bus |
| `scripts/gaian/backend_heart_wire.ps1` | One-shot rewire |
| `scripts/gaian/water_nanowire.ps1` | Public mouth |
| `scripts/gaian/water_fleet_enmesh.ps1` | Enmesh |
| `scripts/gaian/gaian_cursor_wire_db.py` | Cursor DB |
| `primals/gaia-hud-rs/src/local_ai.rs` | HUD organ |
| `primals/gaia-hud-rs/src/living_shells.rs` | Senses shell |
| `static/js/redox/emitted/biomegate-heart.js` | Petal |
| `data/gut/gaia-pi-body-origin.json` | o.69 · pi body |
| `wateringHole/handoffs/NEXT_AGENT_INGEST_CURSOR_CHAT_CRUSH_2026-12-05.md` | Short crush |
| `wateringHole/handoffs/FULL_LIVE_REWIRE_2026-12-05.md` | FULL LIVE |
| `wateringHole/handoffs/WATER_NANOWIRE_EASTGATE_SAFE_2026-12-05.md` | CF-safe |
| `wateringHole/handoffs/HUD_AI_BIOMEGATE_BACKEND_2026-12-05.md` | HUD cutover |
| `wateringHole/handoffs/CRUSH_STABILIZE_NEW_CHAT_2026-12-05.md` | Crash cause |
| **This file** | Longform pickup |

---

## 7. Work queue for sibling (ordered)

### NOW (until Kevin says green)
1. Keep fleet + tip alive (restart/refresh as needed).
2. Do **not** start FootPrint mesh JSON.
3. Stamp status if tip rotates; one-liner to parent optional.
4. When Kevin says **green** → stamp `DOGFOOD_GREEN_*.md` + gut json.

### AFTER green
1. Map FootPrint eastGate mesh layer JSON (**read-only** explore/stamp).
2. Optional: durable named CF tunnel for Override (still not eastgate nest CF).
3. Optional: LAN2 LITHOSPORE handshake on dual USB.
4. Only then discuss hardware (RAM / GPU / Akida from northgate).

### NEVER without parent+Kevin
- Eastgate CF config edits for “convenience”
- Force-push `main`
- Commit secrets / vaults / homestead WAN
- Part swaps mid-dogfood

---

## 8. Paste blurb for sibling chat open

```
Ingest LONGFORM:
wateringHole/handoffs/LONGFORM_SIBLING_PICKUP_PARENT_GUIDANCE_2026-12-05.md
Also: NEXT_AGENT_INGEST_CURSOR_CHAT_CRUSH_2026-12-05.md + data/gut/cursor-chat-crush-ingest.json

You = sibling executor. Parent = guidance only.
biomeGate = OUR backend. Eastgate CF sacred. No IDE browser MCP. No part swaps until dogfood green.
Ball: Kevin Reload+Override to tip in runtime/gaia-openai-base.txt · key ollama · gaia-tissue-code:2026-12-05
HOLD FootPrint mesh JSON until green.
Prove mouths · keep fleet/nanowire alive · stamp wateringHole/handoffs + data/gut.
```

---

## 9. Parent one-liner (status)

> Longform pushed for sibling pickup · parent remains guidance · dogfood = Kevin Reload to live tip · FootPrint HOLD · eastgate CF sacred · fleet/nanowire stabilize until green.
