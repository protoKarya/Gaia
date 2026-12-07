# GPU Watch Redox — ACT plane · shadow invert — 2026-12-06

## Doctrine

**Soft 480W is a ceiling, not an identity.** Goal: best image + throughput at lowest joules.

| Lever | Role |
|-------|------|
| 80% die lock (`2475 / 3090 MHz`) | quality without silicon scream |
| Soft cap `480W` / HW floor `400W` | nvidia-smi envelope (this 5090 cannot PL below 400) |
| Efficiency governor | idle→400 · cruise→420 · sustain~453 · burst→480 only when starving |
| Fan plane | proactive curve — spend fan watts to keep V/F low |
| Afterburner VF | **true undervolt** (UnlockVoltageControl) — smi cannot |
| Game profiler | every title → `gpu-game-profile.jsonl` (util/enc/dec/qpw) |

## Shadow invert (kenshi.reborn → Death Stranding 2 / Stalker 2)

Ray **tracing** (camera → world → lights) is monumentally expensive.
**Invert:** shadow-cast / ray-march **from lights** (and portals) into the scene —
visibility & contact shadows as the primary lighting truth; RT cores used for
sparse probes / reflections / denoised assists, not full path tracing.

Same GIS/kenshi planner spine: plates = light volumes, cast = cheap occlusion,
RT = garnish. Profile titles to learn when encoder/RT util earns its joules.

## Artifacts (ProgramData\Gaia)

- `gpu-envelope.json` — live act snap (`mode`, `fan_target_pct`, `game`, `qpw` fields)
- `fan-target.json` — fan recipe for Afterburner / future NvAPI bridge
- `gpu-game-profile.jsonl` — per-title time series
- `gpu-watch-state.json` — hysteresis state

## Afterburner (manual once) — required for true undervolt + fan ACT

nvidia-smi **cannot** set GeForce fans; HW PL floor is **400W**. Real joule wins = VF undervolt.

1. Afterburner → Settings → unlock **voltage control** + **voltage monitoring**
2. Enable **software auto fan control** (`SwAutoFanControl`) — watch publishes `fan-target.json` (`fan_lag` when actual ≪ target)
3. VF curve: flat undervolt that still holds **2475 MHz** lock under Satisfactory / future DS2 / Stalker 2
4. Do **not** let AB or NVIDIA App pin Power Limit at 80%/480 — watch owns PL (`pl_fight:true` means App slapped 480 back)

## Live (Satisfactory session @ redox)

- mode cycles `cruise`/`sustain` under soft cap · profiles → `gpu-game-profile.jsonl`
- `fan_target_pct` ~57–62 while stock fan ~37 → enable AB fan plane to close gap
- encoder util logged (`util_enc`) for future RT/AV1 path accounting

## Build / run

```text
cd primals/gaia-hud-rs
cargo build --release --bin gaia-gpu-watch
# deploy → plasmidBin + depot; restart process
```

## Now playing (at redox)

Satisfactory (`FactoryGameSteam`) was on die @ ~87% util · ~226W · fan 35% —
governor should cruise near floor and raise fan target so quality holds without
climbing the PL ladder.
