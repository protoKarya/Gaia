# Kenshi Flatland + Globe dual · 2026-12-09

## Law

1. **Flatland** = Mercator rectangle = **resident POV** (tech-starved flat world).
2. **Globe** = **raytraced triaxial ellipsoid** sized to **real Ganymede** — not a circle-crop.
3. **Mini + mega** drink the **same** live biomemap / life plate — not two worlds.

## Real Ganymede (width / depth)

| | km |
|---|---|
| Mean radius | 2631.2 |
| Mean diameter | 5262.4 |
| Triaxial diameters | 5271.48 × 5264.76 × 5258.56 |

Day hemisphere = full Kenshi map. Night / Jupiter face = dark ocean. Slow yaw so depth reads.

## Layout

| Plate | Bounds | Role |
|---|---|---|
| Globe seat | 160.8–170.8 · 25.2–34.8 | live 3D ellipsoid canvas |
| Flatland | 171.0–179.5 · 25.5–34.5 | rectangular biomemap (day face) |
| Mega frame | 160.0–180.5 · 24.2–35.8 | both live side by side |

## UI

- Labels: `FLATLAND · resident Mercator` · `GLOBE · Ganymede ⌀ 5262 km`
- Dock: mini thumbs + **MEGA · both live** · phys line `⌀ 5262 · R 2631.2 · triaxial`

## Files

- `gardens/proto/footPrint/src/client/kenshi-dual.ts` — `GANYMEDE_PHYS` + raytrace layer
- `gardens/proto/footPrint/src/client/kenshi-seat.ts`
- `gardens/proto/footPrint/public/css/map.css`
