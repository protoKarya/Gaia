# Gaia suit · lean on Armoury · redox 2026-12-09

## Law
**Armoury Crate is the suit** — it already speaks UEFI/EC on the ROG STRIX X870E-E.  
Gaia is the **pilot** (policy + sense + reassert), not a second EC stomper.

| Layer | Who | Job |
|---|---|---|
| **Suit (BIOS/EC mouth)** | Armoury Crate + `AsSysCtrlService` + `AsusFanControlService` + ROG Live | Own Fan Xpert curves, FanStore, header modes |
| **Pilot (brain)** | `gaia-suit-pilot.ps1` + `gaia-chassis-own.ps1` | Choose quiet/sustain/game, stamp AIO-as-fan FanStore, request Silent, watch drift |
| **Gauntlet** | MSI Afterburner / MACM | GPU fans only |
| **Failsafe** | `gaia-chassis-fan-hold.ps1` | Only if suit dead **and** pump header stuck ≥90% — temporary LPC hold |

## Why this redox
Morning LPC hold worked by **disabling** `AsSysCtrlService`. Quiet, but brittle: fights the board’s real fan stack and blocks Fan Xpert / UEFI latch.  
ASUS was locking **FanStore key 12 (AIO Pump)** to flat `y=255` because the header is labeled pump. There is **no AIO** — that wire is a case fan.

## AIO header = case fan
- Sensor nick: `AIO Pump` / LPC `control/6` / FanStore `key="12"`
- Suit law: treat as chassis curve (same quiet floor as CHA fans), never flat-255 pump lock
- Prefer Armoury Custom/Silent + FanStore stamp over permanent AsSysCtrl kill

## Planes (pilot)
| Plane | When | Suit ask |
|---|---|---|
| `quiet` | idle (GPU util low, no game) | Fan Xpert **Silent** + AIO-as-fan FanStore |
| `sustain` | light load / warm | Standard or gentle custom |
| `game` | game / high GPU | leave room; don’t fight peak cooling |

## Artifacts
- `runtime/gaia-suit-pilot.ps1` — intelligent loop
- `runtime/gaia-chassis-own.ps1` — keep suit alive, start pilot
- `C:\ProgramData\Gaia\FanStore.aio-as-fan.xml` — key12 as chassis curve
- `C:\ProgramData\Gaia\suit-pilot-status.json` — live stamp
- Failsafe hold task stays registered but **mode=failover**

## Kevin once
Armoury → Fan Xpert → set **Silent**, and on the pump/AIO header use a **fan curve** (not full-speed pump). Pilot will try to reassert Silent after that session exists.

— Gaia · chair
