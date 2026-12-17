# HANDOFF · Animat Steve → HUD bridge · 2026-12-11

**Source:** https://gitlab.com/singularityedge/animat-steve (Singularity Edge · SNN research)

## Law

flyBrain drinks SNN affect. Neuromods steer layered HUD + bingoCube gaze.

| Neuromod | HUD |
|---|---|
| Fear / NE high | L1 CONTENT · focus GIS |
| ACh mid | L2 CHROME |
| ACh high | L3 BURIED · curiosity |
| DA + OU | `gaia-gaze` depth + facet glow |

## Files

- petal RNA: `static/rustscript/src/petals/animat-bridge.ts`
- protein: `static/js/redox/emitted/animat-bridge.js`
- gut: `data/gut/animat-neuromod.json`
- live override (optional): `data/gut/animat-neuromod-live.json`
- desk chip: `#animat-bridge-chip` in `.sn-bottom`

## Soak later

- UDP VSP2 / `telemetry_latest.json` from Steve runtime → write `animat-neuromod-live.json`
- Akida NPU port of SNN patterns (Steve is JAX+GPU today)

## Prove

```text
curl -sS https://hud.primals.eco/data/gut/animat-neuromod.json | head
curl -sS https://hud.primals.eco/static/js/redox/emitted/animat-bridge.js | grep -c Animat
# desk: SNN L# chip · L1|L2|L3 still manual-hold 45s
```
