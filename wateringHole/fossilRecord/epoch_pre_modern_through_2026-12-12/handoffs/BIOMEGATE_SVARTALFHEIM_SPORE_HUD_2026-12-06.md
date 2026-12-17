# biomeGate · Svartalfheim + spore-store + HUD boot face · 2026-12-06

## Law
**Svartalfheim (dark-elf Tor gate) BELONGS TO BIOMEGATE** — dedicated NUCLEUS stack.  
biomeGate = **seed / spore store** for polaris + eastGate pickup.  
Loading face evolves from black getty → **HUD boot face**.

## Live
| Piece | Value |
|-------|-------|
| Onion | `vcwegm2ywkhbj5dvehjhn7f3afziaknsoxn7tbc3ik7lla2j5uvodpid.onion` |
| Socks | `192.168.4.114:9050` (LAN) |
| Spore store | `http://192.168.4.114:8096/spore-store/` |
| Boot face | `http://192.168.4.114:8096/boot-face/` |
| HUD kiosk | `biomegate-hud-face.service` **enabled** (next console boot; getty@tty1 disabled) |

## Enmesh
- **polaris chair**: `boot-ladder.ps1` Tor rung **defers** to biomeGate (no local GaiaTor duplicate)
- **eastGate**: peer brain `.248` — still hosts own onion historically; **NUCLEUS Svartalfheim identity = heart**
- Startup work drinks `/spore-store/INDEX.json` + primals/systemd units from heart

## Console evolution
Was: black screen + login (getty@tty1)  
Now: HUD boot face → FootPrint/orrery (firefox kiosk on tty1 after X)

## Pickup
```
curl http://192.168.4.114:8096/spore-store/INDEX.json
curl http://192.168.4.114:8096/data/svartalfheim.onion
```
