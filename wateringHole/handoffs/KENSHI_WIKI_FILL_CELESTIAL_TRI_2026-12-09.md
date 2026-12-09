# Kenshi Wiki fill + celestial triangulation · 2026-12-09

## Law

1. **REAL Kenshi** from [Kenshi Wiki](https://kenshi.fandom.com/wiki/Kenshi_Wiki) (CC BY-SA labels/blurbs) fills the Ganymede day face.
2. **Ganymede** stays anchored in **real Jovian orbit** (a = 1 070 400 km · 0.00716 AU · P = 7.155 d · tidally locked) — geometric orbital seat, not Earth GEO.
3. Every town/faction **cross-triangulates**: locale → Ganymede heart → sibling moon.

## Fill counts

| Layer | Count |
|---|---:|
| Towns (plate + wiki majors) | 84 |
| Zones | ~60 |
| Factions | 14 |
| Wiki features | 169 |
| Tri edges | 99 |

## Faction → sky moon

| Faction | Anchor |
|---|---|
| Holy Nation / Outlaws | Io |
| Shek / Western Hive / Mongrel | Europa |
| United Cities / Traders / Skeletons | Callisto |
| Tech Hunters / Cannibals | Amalthea |
| Swampers | Himalia |
| Anti Slavers | Ganymede |

## Wire

```
python scripts/wire_kenshi_wiki_fill.py
```

## Files

- `data/reality/kenshi-wiki-fill.geojson`
- `data/reality/kenshi-celestial-tri.geojson`
- `data/reality/kenshi-world.geojson` (folded)
- `scripts/wire_kenshi_wiki_fill.py`
- `gardens/proto/footPrint/src/client/sources/kenshi-celestial-tri.ts`
