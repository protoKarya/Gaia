# HANDOFF · HUD aspect triad · L · Gaia · R · 2026-12-10

## Law (Kevin phone UX)

| Seat | Aspect | Role |
|---|---|---|
| **L** | **9:16** | mobile browser · phone · finger |
| **Gaia** | **1:1** (= **9:9** ≡ **16:16**) | square fuse · organism middle |
| **R** | **16:9** | desk browser · monitor · mouse |

Gaia is square either way: counted in mobile ninths (`9:9`) or desk sixteenths (`16:16`) — same 1:1.

90° chiasm is only between **L ↔ R**. Gaia sits in the middle.

## Wired

- Gut SoT: `data/gut/hud-aspect-90.json` → `/api/aspect`
- Petal: `static/rustscript/src/petals/stereo-chiasm.ts` + emitted `stereo-chiasm.js?v=6`
- Dock: `#hud-aspect-triad` · buttons L | Gaia | R · `?aspect=9:16|1:1|16:9` (+ aliases `l|r|gaia|9:9|16:16|square|…`)
- API chiasm string: `primals/gaia-hud-rs/src/chiasm.rs` `aspect_law`
- FootPrint note: `gardens/proto/footPrint/src/client/aspect-stage.ts` (stage stays L/R; Gaia is HUD fuse)

## ALL sites (2026-12-10 stabilize)

Petal `aspect-stabilize.js?v=1` + `chrome-wire.js?v=6/102` inject on:

- `doc_wrap` (every Trefoil shell)
- `host_faces` (primals / primal / water / gaia / kenshi / nest)
- `experiment_lab` (`/gps` `/enzyme` `/barracuda` `/experiments`)
- `living_organs` FootPrint + nestgate.html + organ JSON faces
- `zola_hugo_live` corpus paint
- chrome-wire also *ensure*-loads the petal if a face only drinks chrome

## π budget cross-seat (v3 · 2026-12-10)

Law: **chrome ≤ 1/π** · **globe ≥ 1−1/π**. Petal `pi-budget.js?v=3`.

Cross-learn:
- **mobile → desk**: drawers · globe-first · chrome compress · same π dock
- **desk → mobile**: ⋯ opens full packs/worlds · ☰ layers · ▣ props · ℹ reality

Dock both seats: **π · seat · ☰ ⋯ ▣ ℹ ⊕**

## Prove

```text
curl https://hud.primals.eco/api/aspect
curl -sL https://hud.primals.eco/gps | grep aspect-stabilize
# phone FootPrint: globe touchable · contentFrac ≈ 0.68
```
