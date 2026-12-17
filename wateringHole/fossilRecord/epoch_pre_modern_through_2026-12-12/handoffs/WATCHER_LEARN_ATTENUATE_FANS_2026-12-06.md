# Watcher learn + attenuate fans — 2026-12-06

**symptom:** no game, fans LOUD  
**chair:** polaris-thin · `GaiaGpuEnvelope` ACT

## Root cause
1. `GaiaMacmFanBridge` exited after ~55s → GPU fan target not re-applied (now **persistent**).
2. RTX 5090 MACM `fanMin=30` — GPU % cannot go quieter than ~30.
3. **Asus FanStore** was the scream: CPU curve **duty 178/255 (~70%) at 20°C**; chassis ~60% at 20°C; one channel pinned 255.

## Teach the watcher
`primals/gaia-hud-rs/src/gpu_thermal.rs` (`gaia-gpu-watch`):
- **learn** → `C:\ProgramData\Gaia\gpu-fan-learn.json` (`quiet_floor`, `last_game_fan`)
- idle / no game → fast fan EMA decay + chassis plane `quiet`
- game detected → chassis plane `game` (loud backup) + profile jsonl
- kicks MACM bridge on fan lag / loud

## Chassis attenuator
- `runtime/gaia-chassis-fan-attenuate.ps1`
- SYSTEM task `GaiaChassisFanApply` writes `FanStore.xml` (needs elevation)
- quiet: `C:\ProgramData\Gaia\FanStore.quiet.xml` (CPU idle ~16% duty)
- game: `C:\ProgramData\Gaia\FanStore.game.xml` ← backup of loud stock
- plane: `C:\ProgramData\Gaia\chassis-fan-plane.json`

## Law
no game → attenuate (FanStore quiet + GPU floor) · game → learned curve / loud FanStore · MACM owns GPU % · Asus owns chassis
