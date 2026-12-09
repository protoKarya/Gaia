# Jovian scale · Wikipedia km · AU · 2026-12-09

## Law

Moon **sizes ∝ diameter_km** and **distances ∝ semi-major axis** from Wikipedia / NSSDC.  
Ganymede stays at lon **180** (Kenshi seat). Jupiter at **166**.

## Phys (source of truth)

`data/reality/jovian-phys.json`

| Body | ⌀ km | a km | a AU | map lon |
|---|---:|---:|---:|---:|
| Jupiter | 142984 | 778479000 | 5.2038 | 166.0 |
| Amalthea | 167 | 181366 | 0.00121 | 168.37 |
| Io | 3643 | 421800 | 0.00282 | 171.52 |
| Europa | 3122 | 671100 | 0.00449 | 174.78 |
| **Ganymede** | **5262** | **1070400** | **0.00716** | **180.0** |
| Callisto | 4821 | 1882700 | 0.01259 | 190.62 |
| Himalia | 140 | 11388690 | 0.07613 | 195.31† |

† Himalia true SMA ~10.6× Ganymede — **log-compressed** beyond Callisto so it fits the pad; popup shows true AU.

## Wire

```
python scripts/wire_jovian_scale.py
# sync → gardens/proto/footPrint/public/data/reality/
```

## UI

- Orbit rings per moon (dashed; Himalia grey compressed)
- Markers sized vs Ganymede (Jupiter display-compressed ~27× true)
- Popups: ⌀ km · a km · AU · R♃ · period

## Files

- `data/reality/jovian-phys.json`
- `data/reality/jovian-system.geojson`
- `data/reality/jovian-kenshi-sky.json`
- `scripts/wire_jovian_scale.py`
- `gardens/proto/footPrint/src/client/sources/jovian-system.ts`
- `gardens/proto/footPrint/src/client/jovian-solar.ts`
