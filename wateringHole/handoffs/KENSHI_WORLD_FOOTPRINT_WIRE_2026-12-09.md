# Kenshi world → FootPrint wire · 2026-12-09

Kevin slave-starts Meitou. Gaia watches + renders the Kenshi world on FootPrint.

## Live

| Piece | Path |
|---|---|
| Play watch | `KenshiReborn/telemetry/play-watch.ps1` |
| World builder | `KenshiReborn/engine/sourDough/wire_kenshi_world_map.py` |
| GeoJSON | `N:\Gaia\data\reality\kenshi-world.geojson` |
| FootPrint source | `gardens/proto/footPrint/src/client/sources/kenshi-world.ts` |
| Biomemap cache | `C:\ProgramData\Gaia\kenshi\biomemap.png` (gitignored in FP public) |

## Law

- Biomemap = Lo-Fi game art → **local only**, never commit
- Towns = Kenshi **zone** pins → symbolic pad (not Earth WGS84)
- INDEX: Hub–Squin line · Rebirth triangle for slave-start
- Teachers stay Ogre + MeitouClient; ORC student separate

## Kevin

Play. When done: `.\telemetry\play-absorb.ps1 -Evolve`  
FootPrint: enable **Kenshi world (biomemap)** (auto-on in app.ts).
