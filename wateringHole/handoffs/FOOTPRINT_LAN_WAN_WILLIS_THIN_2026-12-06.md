# FootPrint LAN+WAN · Willis thin/spore depot · 2026-12-06

## Live mouths
| Mouth | URL | Status |
|-------|-----|--------|
| **LAN heart** | `http://192.168.4.114:8096/` | 200 · `biomegate-footprint-static.service` |
| **LAN FootPrint app** | `http://192.168.4.114:8096/gardens/proto/footPrint/` | 200 |
| **LAN spore-store** | `http://192.168.4.114:8096/spore-store/` | 200 |
| **WAN FootPrint** | `https://footprint.primals.eco/` | 200 · CF `*.primals.eco` → Willis dromedary → gaia-hud `:8095` |
| **Willis thin INDEX** | `http://170.64.190.68:8097/thin/INDEX.json` | 200 |
| **Willis spore-store** | `http://170.64.190.68:8097/spore-store/` | 200 |

## Law
- **biomeGate** owns LAN FootPrint + spore-store + Svartalfheim.
- **Willis** mirrors thin images + spores for **geo-isolated spin-up** when LAN is down or a new node boots elsewhere.
- Desk is the **plasmid courier** (heart has no GitHub / no direct Willis egress).

## Willis public depot
Root: `/opt/Gaia/thin-public` only (not full Gaia tree).
- `spore-store/` · 16 primals + boot-face + graphs + systemd + tor seed
- `thin/` · INDEX + nucleus symlink + tower-bin symlink + spores mirror
- `gardens/proto/footPrint/dist/client/`
- `data/reality/`
- Service: `willis-thin-spore.service` → `:8097`
- Secrets outside root → **404**

## Geo pull
```bash
# on a new node with WAN
curl -fsSL http://170.64.190.68:8097/thin/INDEX.json
bash runtime/pull_thin_from_willis.sh /opt/Gaia
# when LAN returns:
# prefer http://192.168.4.114:8096/spore-store/ + FootPrint
```

## Linked stamps
- `/opt/Gaia/gates/biomegate/HEART.json` · LOOP.json
- `/opt/Gaia/thin/INDEX.json` · spore-store INDEX willis mouth
- tube_feet already points LAN `:8096` + WAN `footprint.primals.eco`
