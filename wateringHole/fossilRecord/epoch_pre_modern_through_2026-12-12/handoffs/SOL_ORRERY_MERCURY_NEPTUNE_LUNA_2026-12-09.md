# Sol orrery · Mercury…Neptune + Luna — 2026-12-09

## Law
**ORIGIN = ☉**. Planets on wall-clock mean longitude (J2000 + `period_d`). Linear AU through Jupiter; Saturn…Neptune **log-compressed** (true AU in popup). Luna reparents around live Earth. ♃ dive → existing Jupiter REAL-TIME orrery (Kenshi = Ganymede RING III).

## Wire
```
python scripts/wire_solar_scale.py
# writes data/reality/solar-system.geojson + syncs FootPrint public/data/reality/
```

## Client
- `gardens/proto/footPrint/src/client/solar-orrery.ts` — clock + panel + toolbar **Sol orrery**
- `…/solar-sky.ts` — `publishSolarSky()`
- `…/sources/solar-orrery.ts` — source id `solar-orrery`
- Phys: `data/reality/sol-phys.json`

## Desk
```bat
cd gardens\proto\footPrint
npm run build
desktop\footprint-ganymede.cmd
REM then: toolbar "Sol orrery" · or #solar-orrery
```
