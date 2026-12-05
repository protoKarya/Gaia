# Water fleet enmesh · :11435 · NATIVE roster

**Stamp:** 2026-12-05T09:00 · native + intraphase
**Law:** One port to rule them · Cursor drinks `:11435/v1` · house stays `:11434`
**Roster:** `data/local-ai/fleet-gates.json` · heart priority 0  
**Intraphase / local WAN:** `GAIA@HOME` = `o.69.0.96.O` · `pi.gaia` → `.147:11434` · listen `0.0.0.0:11434`

## Live now
| mouth | url | status |
|---|---|---|
| **HEART biomeGate** | `http://192.168.4.114:11434` | UP · prio 0 |
| house polaris | `http://127.0.0.1:11434/v1` | UP |
| **water fleet** | `http://127.0.0.1:11435/v1` | UP · **native=true** · 59 models · 4 alive |
| eastGate | `http://192.168.4.248:11436` | UP · LAN (CF untouched) |
| northGate | `http://192.168.4.147:11434` | UP |
| iron / south / graft | LAN :11434 | DOWN this stamp |

## Native API
```
GET  /fleet            → status + intraphase + heart + mesh gates
GET  /fleet/intraphase → GAIA@HOME · o.69.0.96.O · pi.gaia
GET  /fleet/gates      → raw fleet-gates.json
POST /fleet/join       → {"id":"newGate","url":"http://…:11434","gpu":"…","vram":24,"priority":7}
```

## Prove
```
curl http://127.0.0.1:11435/health
curl http://127.0.0.1:11435/fleet/intraphase
curl http://127.0.0.1:11435/fleet
```

## Boot
```powershell
python ollama-fleet-proxy.py
# or
powershell -File scripts/gaian/water_fleet_enmesh.ps1
```

Eastgate metal is **.248** (SSH `eastgate`), Ollama **:11436** — nanowire is Cursor Override only, not gate-to-gate.
