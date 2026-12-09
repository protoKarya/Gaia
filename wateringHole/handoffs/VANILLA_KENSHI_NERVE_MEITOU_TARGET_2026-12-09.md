# Vanilla Kenshi · nerve DLL seat · Meitou = TARGET · 2026-12-09

## Law

| Seat | Role |
|---|---|
| **Vanilla Kenshi** (Steam · Ogre · RE_Kenshi · KenshiLua · GaiaMind) | **PLAY** |
| **`gaia_nerve.dll`** `:7741` | Slot for cortex / thinking / organs |
| **MeitouClient** | **TARGET** teacher for ORC — not the play loop |
| **ORC / KenshiReborn** | Student desk — absorb after play |

## Slot chain

```text
kenshi_x64 → RE_Kenshi → KenshiLua → GaiaMind/gaia_mind.lua
         → gaia_nerve.dll
         → kenshi_cortex.py (open models) → lines back in
```

**Model generator** = open Ollama lines (`hermes4:14b` · `qwen3:8b`) — `gaia-tissue-*` melted.

## Arm

```powershell
cd C:\Users\mokke\Desktop\KenshiReborn
.\telemetry\vanilla-play-arm.ps1
# Steam → Kenshi
.\telemetry\play-absorb.ps1 -Title Kenshi -Evolve
```

## Nest edits

- `gardens/springs/ludoSpring/kenshi/kenshi_cortex.py` — open model map
- `gardens/springs/ludoSpring/kenshi/thinking_squads.py` — open model map
- Desk: `docs/PLAY.md` · `docs/NEXT.md` · `docs/ENGINE_TARGETS.md` · `telemetry/vanilla-play-arm.ps1`

## Already enabled

`data/mods.cfg`: KenshiLua.mod · GaiaMind.mod (plus Genesis / others as Kevin left them).
