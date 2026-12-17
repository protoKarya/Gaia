# Fans still loud — lock diagnosis 2026-12-06

## Why XML / watcher attenuate did nothing audible
CPU fan WMI state is stuck:

| FanType | Mode | Profile | Notes |
|--------|------|---------|-------|
| 0 (CPU) | **DC** | **TURBO** | SetFanPolicy / SetManualFanCurve → **Error 26** (locked) |
| 1–3 chassis | AUTO | STANDARD | writable path blocked the same way from script |

FanStore quiet XML writes succeed under SYSTEM, but **EC does not apply** without FanXpert session.
Armoury HTTP `:1042` FanXpert API exists (`PUT .../fanPresetMode` fanMode=3=Silent) but returns **F-1034** without UI session.

GPU fan ~34% is already at MACM **fanMin=30** — not the scream.

## What we installed / left running
- **FanControl** (Rem0o) → `C:\Program Files (x86)\FanControl\FanControl.exe` (running)
- Power plan → **Power saver** (was GameTurbo earlier; Balanced/Power saver alone did not quiet)
- `GaiaGpuEnvelope` still learns idle GPU floor + chassis plane files

## What actually moves chassis/CPU fans
1. **Armoury Crate → Fan Xpert 4 → Silent** (preset id 3) — authenticated path
2. Or **FanControl**: detect ASUS controls → Fixed % / quiet graph → apply (may need “Start at boot” + exclusive control)
3. Or **BIOS** Q-Fan: CPU fan away from DC/Turbo toward Silent/PWM Standard

## Gaia artifacts
- `C:\ProgramData\Gaia\chassis-fan-status.json`
- `C:\ProgramData\Gaia\FanStore.quiet.xml` / `.backup-loud.xml`
- `runtime/gaia-chassis-fan-attenuate.ps1` (ready once lock lifts / FanXpert session)
