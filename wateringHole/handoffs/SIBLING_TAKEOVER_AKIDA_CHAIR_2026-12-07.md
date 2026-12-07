# Sibling takeover · Akida + chair quiet · 2026-12-07T06:30-05

**From:** adjacent long chat paste  
**Ingested:** `AKIDA_EASTGATE_LIVE_BEFORE_BIOMEGATE_2026-12-06.md` · `GAIA_CHASSIS_OWN_CHAIR_BIOMEGATE_2026-12-06.md` · `REDOX_CRASH_SNIFF_CHAIR_2026-12-06.md` · `C:\ProgramData\Gaia\redox-crash-sniff.json`

## Chair verify (now)
| item | state |
|---|---|
| ArmouryCrate / AsusFanControl / AsSysCtrl | **Stopped · Disabled** |
| FanControl + MSI Afterburner | **living** |
| GaiaChassisOwn | Ready · FanApply gone · WmiFan Disabled |
| attenuate.ps1 | **noop** (won't re-arm ASUS) |
| CHA1 target | **0%** idle (`plane=quiet`, gpu ~25°C / 34% GPU fan) |
| loud_header | still labeled Chassis Fan #1 — human ear check if scream remains at 0% |

## Akida law (held)
- LIVE on **eastGate** via **akida-pcie** + `/dev/akida0` + rustChip KernelBackend
- Cold VFIO alone = dead · prefer kmod until DEVICE_ID=`0x194000a1`
- **No biomegate NPU transplant** until Kevin moves the card
- Scripts under `runtime/mise_en_place_biomegate/_eastgate_akida_*`

## Next (ordered)
1. Kevin: is CHA1 actually quiet by ear at 0%?
2. Continue eastGate kmod play (enumerate/verify/dscnn) when SSH available
3. Polaris NPU → biomegate later this week (user-driven)
4. Do not re-arm FanStore / AsusFanControl / Armoury
