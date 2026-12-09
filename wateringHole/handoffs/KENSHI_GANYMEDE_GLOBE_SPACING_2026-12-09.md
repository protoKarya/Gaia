# Kenshi · Ganymede globe · spaced life · 2026-12-09

## Law

1. **Kenshi itself is on Ganymede** (Jupiter III), tidally locked.
2. **FULL map = day face** of the Ganymede globe (east hemisphere) — biomemap + towns + life.
3. **Dark face = ocean** pointing at **Jupiter** (west).
4. **Sky moons** from Kenshi = **Callisto · Io · Europa · Amalthea · Himalia**.
5. Pad is **wide** so FootPrint can render **all squads · factions · animals · beasts** without pile-up.

## Pad (lon/lat)

| Face | Bounds |
|---|---|
| Full globe | 170–190 · 20–40 |
| Day (Kenshi map) | 180.5–189.5 · 25.5–34.5 |
| Dark ocean | 170.5–180 · 25.5–34.5 |
| Jupiter | 166 · 30 |

## Life layer

- `data/reality/kenshi-life.geojson` — 70+ pins (locales · faction heat · beasts · squads)
- Folded into `kenshi-world.geojson` (107 features)
- Colors in FootPrint: pink=squad · blue=faction · green=beast · gold=town/locale

## Snow-globe / bestiary

Desk `render3d.rs` tile **6 → 18**, creature spread **1.5 → 5** — Ganymede Globe title (was piled Snow Globe).

## Open

```
http://localhost:5173/?lat=30&lon=180&zoom=5&moon=ganymede
```

## Files

- `engine/sourDough/wire_kenshi_world_map.py`
- `gardens/proto/footPrint/src/client/sources/kenshi-world.ts`
- `gardens/proto/footPrint/src/client/jovian-solar.ts`
- `gardens/proto/footPrint/src/client/kenshi-gate.ts`
- `data/reality/kenshi-world.geojson` · `kenshi-life.geojson` · `jovian-system.geojson`
