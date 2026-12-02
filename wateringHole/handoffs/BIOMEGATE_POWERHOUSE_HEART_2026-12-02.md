# biomeGate = POWERHOUSE HEART · Node Atomic full render

**Date:** 2026-12-02  
**Law:** biomeGate is the **powerhouse heart** for the HUD. Full live render rides **NODE ATOMIC** when the heart seats.

## LAN sniff (desk)

| Seat | Result |
|------|--------|
| Desk Ethernet | `192.168.4.147` (northGate) **UP** |
| Desk Wi-Fi | `192.168.1.231` **UP** |
| `192.168.4.3` biomeGate LAN | **timeout** from desk |
| `10.13.37.3` WG | **timeout** (WG marked dissolved on desk SSH config) |
| `192.168.4.248` eastGate | **timeout** |
| Other 4.x | mostly unreachable — switch/path split |

Heart module still probes LAN → WG → proxy → WAN echo.

## HUD

- `static/js/redox/biomegate-heart.js` — `#biome-heart` · Node Atomic quorum strip
- `static/cf-biomegate.json` — pulse
- senses-boot / amalgam / desks mount

## Node Atomic

Tower: bearDog · songBird · skunkBat  
Node trio: toadStool · barraCuda · coralReef  
When quorum seats → `data-heart=biomegate` · `data-node-atomic=1` → full render path.
