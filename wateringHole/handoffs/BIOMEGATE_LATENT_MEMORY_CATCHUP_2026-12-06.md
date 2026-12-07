# biomeGate = latent memory · power-cycle catch-up · 2026-12-06

## What happened
**POLARIS** (desk) power-cycled ~08:56 local.  
**biomeGate** did **not** lose state — still up ~19h since 2026-12-05 13:33.

## Did we lose anything?
| Seat | Status |
|------|--------|
| biomeGate NUCLEUS+FOUNDATION (9 services) | **all active** (enabled → survived any prior reboot) |
| blisspixel island | **19/19** · `/opt/Gaia/ingested/blisspixel` · 4.2G `/opt/Gaia` |
| HEART.json · LOOP CLOSED | present |
| Desk `gates/biomegate` · roundtrip | present |
| Willis stage + from-github | present |
| GitHub `ecoPrimals/biomeGate` | `3fd7352` CLOSED |

**Nothing material lost.** Desk forgot the session; the heart kept the organism.

## Lesson — biomegate as latent memory
After any desk crash / power cycle / new chat:

```
1. Drink the heart (LAN)     → ssh biomegate · gut · services · INDEX
2. Drink the publish (WAN)   → github.com/ecoPrimals/biomeGate
3. Drink Willis if needed    → /opt/Gaia/gates/biomegate*
4. Re-hydrate desk           → gates/biomegate/latent-memory/ + git pull
```

Forge = desk (volatile).  
**Latent memory = biomeGate** (durable LAN organism) + GitHub genome (durable WAN).

## Catch-up command
```powershell
.\scripts\biomegate_latent_catchup.ps1
```

## Catch-up receipt (this boot)
Pulled into `gates/biomegate/latent-memory/`:
- `biomegate-loop-closed.json` · `HEART.json` · `blisspixel-INDEX.json`
- `services.txt` (9× active) · `primals.txt` · `vitals.txt`
