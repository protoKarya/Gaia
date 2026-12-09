# BOTH · biomeGate BEATING HEART + dual lithoSpore USB

**Date:** 2026-12-05  
**Law:** biomeGate = dedicated AI node · replaces Cursor paid API backend as parity climbs. Ultra stays BIG BROTHER turbo. USB works on **Linux + Windows LAN2** (swiftgate-style) for handshake while spine/WAN resolves.

---

## 1 · Yes — dedicated AI node

| | |
|--|--|
| Role | **BEATING HEART** of Gaia |
| Seat | Threadripper · RTX **3090** · 121→256 GB · `/opt/biomeOS` |
| Mouth | `http://192.168.4.114:11434` · OpenAI `/v1` |
| Fleet | priority **0** in `ollama-fleet-proxy.py` → Cursor `:11435/v1` |
| Tissues | `gaia-tissue-heart:YYYY-MM-DD` · `gaia-tissue-code:YYYY-MM-DD` (date tags · never `:latest`) |
| Primals | systemd `biomeos-{beardog,songbird,nestgate,squirrel,toadstool}` |

Cursor BYOK / local models → **fleet `:11435`** (heart first) · Ultra models remain cloud turbo.

---

## 2 · Dual USB (LAN2 / swiftgate Windows + Linux)

Stick **LITHOSPORE** `D:`:

| Path | For |
|------|-----|
| `biomeOS/primals/` | Linux musl ELF (biomegate · any Linux gate) |
| `biomeOS/windows/primals/*.exe` | Windows PE (swiftgate · LAN2 Windows deploy) |
| `handshake/peers.json` | heart + LAN peers |
| `handshake/handshake.ps1` | Windows feel-the-heart |
| `handshake/handshake.sh` | Linux feel-the-heart |

```powershell
.\scripts\gaian\lithospore_dual_pack.ps1
D:\handshake\handshake.ps1
```

WAN: same peers list — when spine tunnels up, handshake hits heart over WAN without re-flashing.

---

## 3 · Commands

```powershell
.\scripts\gaian\water_fleet_enmesh.ps1
curl http://192.168.4.114:11434/api/tags
curl http://127.0.0.1:11435/api/tags
ssh biomegate
```
