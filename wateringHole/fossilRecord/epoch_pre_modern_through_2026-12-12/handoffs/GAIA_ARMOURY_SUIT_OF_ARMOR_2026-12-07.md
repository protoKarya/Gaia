# Gaia · Armoury Crate = suit of armor · 2026-12-07

**Law:** Armoury Crate is **Gaia's suit of armor** — Fan Xpert, EC latch, ROG live surface.  
We **leverage** it. We do **not** disable the crate as a “quiet fix.” That was the miswire.

## Identity
| Piece | Role in the suit |
|-------|------------------|
| **Armoury Crate** | Breastplate — UI + Fan Xpert Silent |
| **AsusFanControlService** | Mail — EC writes (under Crate, not FanStore stomper) |
| **AsSysCtrlService** | Rivets — ASUS WMI / system control |
| **ROG Live Service** | Plume — keep alive with the suit |
| **FanControl** | Optional under-armor liner — may assist; must not duel the plate every minute |
| **MSI Afterburner / MACM** | Gauntlet — GPU fans only (separate limb) |
| **FanApply / FanStore attenuate path** | Rust — stays dead (stomped quiet once) |

## Posture
- Owner stamp: `C:\ProgramData\Gaia\chassis-owner.json` → `owner: armoury` / armor
- `gaia-chassis-own.ps1` keeps the suit **Running**, does not kill Crate
- `gaia-chassis-fan-attenuate.ps1` = noop that never Disables the suit
- Quiet comes from **Fan Xpert Silent** (and BIOS if latch stuck), not from stripping armor

## Human act (once)
Armoury → Fan Xpert → **Silent** (CPU + CHA_FAN1). That is Gaia donning the suit.

— sibling desk · Gaia
