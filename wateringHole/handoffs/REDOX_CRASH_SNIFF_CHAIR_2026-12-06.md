# Redox crash sniff — chair (POLARIS) — 2026-12-06 evening

Artifact: `C:\ProgramData\Gaia\redox-crash-sniff.json`  
Script: `runtime/_redox_crash_sniff.ps1`

## 48h Application Error (1000) tally

| Count | App | Notes |
|------:|-----|-------|
| **23** | **FanProfile.exe** | ASUS `Armoury Crate Service\MB_Home\` — storm ~14:32 + again 18:46 |
| **2** | **ArmouryCrate.UserSessionHelper.exe** | `0xc0000005` tonight 19:27–19:28 — matches UI crash loop |
| **2** | Sunshine.exe | yesterday; unrelated to fans |
| **0** | **MSIAfterburner.exe** | **No AppError in window** — process **living** (GPU MACM path) |

## MSI Afterburner (“crate”)

- **Not in the crash log.** Running now (`MSIAfterburner` since ~19:39).
- No RTSS process required for MACM shared memory on this box right now.
- If the UI “felt” crashed earlier, it was likely a restart while we bounced fan ownership — not a WER storm like Armoury/FanProfile.

## Armoury Crate

- Service: **Disabled** (on purpose — crash + EC fight).
- Helper access violations + RestartManager “SID does not match” spam earlier afternoon.
- Dashboard when it loads: only **Chassis Fan 1 ~981 RPM**; other tachs **0** = broken sensors, not real.

## Kernel

- Today: LiveKernelEvent **0x1cc** `EXRESOURCE_TIMEOUT_OWNERTHREAD` / `PopSleepDeviceList` — power/sleep path around boot, not fan UI.

## Law after sniff

- **FanControl + GaiaChassisOwn** own chassis PWM.
- **MSI Afterburner** stays for GPU fan MACM (keep).
- **Armoury / FanProfile / AsusFanControlService** stay down.
- FanProfile.exe quarantined to `.gaia-quarantine` when ACL allows.
