# Jupiter center · real-AU moon rings — 2026-12-09

## Law
Jupiter is the **orbital center**. Ganymede, Callisto, Io, Europa, Amalthea, Himalia sit on **real-AU** rings (Wikipedia/JPL km). Himalia log-compressed beyond Callisto. Kenshi = Ganymede dive (east phase 0°).

## Seats (around Jupiter 166°E, 30°N)
| moon | lon | lat | a (AU) |
|---|---|---|---|
| Amalthea | 167.525 | 31.817 | 0.00121 |
| Io | 164.572 | 35.329 | 0.00282 |
| Europa | 157.752 | 33.002 | 0.00449 |
| Ganymede | 180.000 | 30.000 | 0.00716 |
| Callisto | 150.172 | 11.137 | 0.01259 |
| Himalia | 180.657 | 4.613 | 0.07613 (log ring) |

## Wire
- `scripts/wire_jovian_scale.py` — phases + full rings + spokes
- `data/reality/jovian-system.geojson` · `jovian-phys.json`
- synced → `gardens/proto/footPrint/public/data/reality/` + HUD

## Desk
- Default: `?moon=jupiter` → overview camera on Jupiter + rings
- Dive: `--ganymede` / `?moon=ganymede` → Flatland PIP
- `jovian-solar.ts` · `kenshi-seat.ts` · `desktop/main.mjs`
