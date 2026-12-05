# Water fleet enmesh · :11435

**Stamp:** 2026-12-05T07:22:05.0910261-05:00
**Law:** One port to rule them · Cursor can drink `:11435/v1` · house stays `:11434`

## Live now
| mouth | url | status |
|---|---|---|
| house | `http://127.0.0.1:11434/v1` | UP · 14 tissues |
| **water fleet** | `http://127.0.0.1:11435/v1` | UP · 55 unique models |
| eastGate | `http://192.168.4.248:11436` (+ loopback tunnel `:11436`) | UP · 41 models |
| northGate / polaris | `http://192.168.4.147:11434` | UP · 14 |
| iron / south / graft | LAN :11434 | DOWN this stamp |

## Prove
```
curl http://127.0.0.1:11435/fleet
curl http://127.0.0.1:11435/v1/models
# smokes: FLEET_LOCAL_OK · FLEET_EAST_OK
```

## Boot
```powershell
powershell -File scripts/gaian/water_fleet_enmesh.ps1
```

Eastgate metal is **.248** (SSH `eastgate`), not .244 — Ollama on **:11436**.
