# Water nanowire · eastgate workflows safe

**Stamp:** 2026-12-05  
**Issue:** Cursor needs a **public** Override URL (private 127/LAN → 403). Quick CF/localtunnel on polaris must **not** fight eastgate’s named CF / nestgate reconnect loop.  
**Human:** rebooting eastgate to clear “reconnecting”.

## Law

| Pipe | Owns | Touches eastgate CF? |
|------|------|----------------------|
| **Eastgate named CF** | nestgate / hud / house public face | **THEIRS** — we never restart/replace it from polaris nanowire |
| **Water nanowire** | Cursor Override only → `:11435` fleet | **NO** — localtunnel on polaris port 11435 only |
| **Fleet proxy** | LAN peers heart · east `.248:11436` · north… | **Read-only LAN** to eastgate Ollama |
| **SSH -L 11436** | optional convenience | **OFF by default** now (`water_fleet_enmesh.ps1`) |

```
Cursor ──nanowire──► loca.lt ──► polaris:11435 ──► biomeGate HEART
                              └─► eastgate via LAN .248:11436 (peer, not CF)
```

## Commands

```powershell
# after eastgate reboot settles — LAN peer only
.\scripts\gaian\water_fleet_enmesh.ps1

# Cursor public mouth (does not touch eastgate CF)
.\scripts\gaian\water_nanowire.ps1
# stop nanowire only:
.\scripts\gaian\water_nanowire.ps1 -Stop
```

## After eastgate reboot

1. Wait until eastgate CF shows connected on **its** side  
2. `curl http://192.168.4.248:11436/api/tags` from polaris  
3. Enmesh — should show `OK east_lan` without SSH forward  
4. Nanowire stays for Cursor; eastgate keeps doing eastgate  
