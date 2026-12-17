# Fleet join · talk to biomeGate · nanowire vs LAN

**Stamp:** 2026-12-05  
**Enmesh:** heart 4 · east 41 · north 14 · fleet 59 · LAN-first (no SSH stomp on eastgate CF)

## Yes — nanowire cuts public vs private

| Path | Who | Why |
|------|-----|-----|
| **Nanowire** | Cursor Override only | Cursor’s cloud **forbids** `127.0.0.1` / `192.168.*` → 403. Public `https://….loca.lt/v1` → polaris `:11435` → heart. |
| **LAN mesh** | **Any gate ↔ biomegate** | Normal house work. No public hop. East/north/iron talk to `http://192.168.4.114:11434`. |
| **Eastgate CF** | nestgate / hud face | Untouched by nanowire. |

```
Gates  ──LAN──►  biomeGate HEART :11434
Cursor ──nanowire──► fleet :11435 ──► HEART (+ peers)
```

## Any gate joins

1. Run Ollama on `0.0.0.0:11434` (or your port)  
2. Add entry to `data/local-ai/fleet-gates.json` (priority > 0; heart stays **0**)  
3. Fleet reloads gates each refresh — or restart `ollama-fleet-proxy.py`  
4. Talk to heart anytime: `curl http://192.168.4.114:11434/api/tags`  
5. Optional: point local tools at polaris fleet `:11435` for multi-gate routing  

```json
"swiftGate": { "url": "http://192.168.4.X:11434", "gpu": "…", "vram": 8, "priority": 7, "role": "lan2" }
```

## Commands

```powershell
.\scripts\gaian\water_fleet_enmesh.ps1
.\scripts\gaian\water_nanowire.ps1          # Cursor public mouth only
.\scripts\gaian\water_nanowire.ps1 -Stop
```
