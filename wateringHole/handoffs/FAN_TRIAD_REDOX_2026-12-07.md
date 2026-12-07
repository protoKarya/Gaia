# Fan triad redox · 2026-12-07

## Do we need all 3?
**No.** For control + awareness we want **2 live + 1 shelved**.

| App | Role | Decision |
|---|---|---|
| **Armoury Crate** | Chassis suit / Fan Xpert | **KEEP — control** |
| **MSI Afterburner** | GPU fans + temp awareness | **KEEP — control** |
| **FanControl** | Same motherboard EC as Armoury | **SHELVE** — duel, not awareness |

## Executed
- FanControl process killed; chassis-own will re-shelve if it wakes
- GaiaChassisOwn rewritten: keep Armoury suit up, keep MSI, kill FanControl, write **awareness** JSON
- Awareness file: `C:\ProgramData\Gaia\chassis-awareness.json` (WMI policies + GPU nvidia-smi + process map)
- Owner: `C:\ProgramData\Gaia\chassis-owner.json` → armoury suit

## Awareness without FanControl
- Chassis policy: ASUS WMI GetFanPolicy  
- GPU: nvidia-smi / Afterburner  
- Who’s alive: process + service map in awareness JSON  

## Kevin
Fan Xpert → Silent still unlocks `DC/TURBO`. Two apps on the tray is enough.
