# Armoury leverage · stabilize crate · 2026-12-07

**Policy flip:** Disabling Armoury Crate was part of the loud problem. We **leverage** Fan Xpert; crate stays up.

## Done
- `ArmouryCrateService` / `AsSysCtrlService` / `AsusFanControlService` / `ROG Live Service` → **Running · Automatic**
- Armoury Crate UWP launched
- `gaia-chassis-own.ps1` rewritten: **owner=armoury**, no longer kills crate
- `gaia-chassis-fan-attenuate.ps1` noop that **does not** Disable AsusFanControl
- FanApply/FanStore path still dead
- FanControl stopped so it doesn’t fight EC while you set Silent

## Kevin now (UI)
1. Armoury Crate → **Fan Xpert** → **Silent** (CPU + CHA_FAN1)
2. Prefer PWM if the fan supports it
3. Tell sibling if ear drops

## Still true
WMI may stay `DC/TURBO` until Fan Xpert/BIOS clears it (SetFanPolicy often err).  
`FanProfile.exe` stays quarantined (crash storm) unless Crate demands it back.
