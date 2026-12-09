# Save mine · `@` explorations → ORC locale priority · 2026-12-09

## Root

Real saves live at `%LOCALAPPDATA%\kenshi\save` (not Steam `Kenshi\save`).  
Law: **any save name with `@` = Kevin prior exploration.**

## `@` saves (4)

| Save | Zones | Centroid | Nearest plate | Note |
|---|---|---|---|---|
| `staring@sky` | 81 | 12.5, 40.7 | Last Stand / west sweep | Hub hill sky stare stamp |
| `zagan@return` | 264 | 25.3, 32.5 | Stoat / UC corridor | widest roam |
| `zagan@water` | 116 | 15.7, 40.9 | Shark / swamp edge | water pass |
| `gaia.root@reborn.kensh_oOo_i!` | 28 | 23.4, 42.8 | Shark / reborn root | early root |

Plus 19 named trail saves (`slave_start` → `returnToShun`) and live `quicksave` (84 zones, Hub tip).

## Stamps

| Path | What |
|---|---|
| `KenshiReborn\telemetry\orc_save_mine.json` | full zone dump |
| `telemetry\orc_save_mine_slim.json` | no platoon name lists |
| `telemetry\orc_priority_locales.json` | heat + bake queue |
| `data\planner\orc_priority_locales.json` | planner copy |
| `data\planner\live.json` → `save_mine` | folded into live tip |
| `%LOCALAPPDATA%\Gaia\kenshi\orc_priority_locales.json` | GaiaMind-side |

Weight: `@` ×3 · named trail ×2 · auto/quick ×1.

## Town heat (radius ≤ 2.5)

1. **The Hub** (266) — current live locale  
2. **Squin** (218)  
3. **World's End** (204)  
4. **Last Stand** (199)  
5. **Stoat** (180)  
6. **Mongrel** (178) · Flats Lagoon · Black Desert · Shark …

## ORC bake queue

```text
1_hub_hill  zone.20.32 21.31 20.33 21.32 19.33 20.34
2_squin     zone.18.35 17.35 18.36 19.35
3_at_heavy  zone.7.50 9.41 18.35 10.41 16.32 16.33   (@-touched densest bytes)
```

Hub GPU weld already proven — next desk juice eats this queue’s zone meshes when live Ogre feed / zone dump lands.

## Safe

- No RS cutover. D3D11 play stays green.  
- Mine is read-only on save folders.
