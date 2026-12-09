# Live play profile → ORC backend · 2026-12-09

## Law

Vanilla D3D11 stays the play GPU.  
GaiaMind stamps **squad + locale** while Kevin walks the map.  
Those samples **prioritize ORC redox waves** (hottest locales first) — no open-heart RS cutover.

## What you do

```powershell
cd C:\Users\mokke\Desktop\KenshiReborn
.\telemetry\vanilla-play-arm.ps1
# Steam → Kenshi (already in-world OK; reload save / restart if Lua was mid-session)
# Move squads through locales
```

## Live pipes

| Source | Path |
|---|---|
| In-game stamp (every ~3s) | `%LOCALAPPDATA%\Gaia\kenshi\live_profile.json` |
| Nerve lines | `profile` · `locale` on `:7741` |
| ORC jsonl | `KenshiReborn\telemetry\orc_live_profile.jsonl` |
| Planner / FootPrint | `data\planner\live.json` ← squad `here` zones |
| Locale hit stats | `%LOCALAPPDATA%\Gaia\kenshi\orc_locale_stats.json` → `orc_priority_locales` |
| Save mine (`@` = prior explore) | `telemetry\orc_priority_locales.json` · handoff `ORC_SAVE_MINE_AT_EXPLORATIONS_2026-12-09.md` |

## Builds ORC how

1. Play densest locales → `orc_priority_locales`
2. Desk eats those zones’ meshes / materials next (Phase 4–5)
3. Wave 6b slot map still separate (RS parked) — culture profile ≠ GPU ABI yet
4. When dual RS unparks, locale heat tells us **where** frames hurt first

## Safe

- No `showPlayerAMessage` at boot
- Cortex ignores `profile`/`locale` (no chatter spam)
- RS stays parked / D3D11
