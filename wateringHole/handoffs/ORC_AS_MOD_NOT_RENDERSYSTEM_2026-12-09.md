# ORC seat · MOD, not RenderSystem dropdown · 2026-12-09

## Verdict

**Yes — ORC as a MOD.** The launcher *Rendering system* dropdown is the wrong door for now.

| Approach | Result |
|---|---|
| `RenderSystem_Vulkan_x64.dll` in `Plugins_x64.cfg` | Crashes / fake D3D11 labels / name is a **static** in D3D11 DLL (can’t patch on a clone) |
| **GaiaMind.mod** + `gaia_nerve.dll` via RE_Kenshi + KenshiLua | Live seat · cortex · organs · vanilla play |

## Law

- **Launcher renderer** = **Direct3D 11** only (play frames).
- **ORC** = in-game MOD seat (`GaiaMind` on the Mods tab) — learns / talks / slots tools through the nerve.
- **MeitouClient** = long-term TARGET teacher for a future real RenderSystem — not today’s play loop.
- Dropdown RenderSystem plugin = **parked** (`Plugins_x64.cfg` no longer loads Vulkan/ORC RS).

## Play

1. Mods tab: **GaiaMind** + **KenshiLua** enabled (already in `data/mods.cfg`).
2. Video: **Direct3D 11**.
3. Arm: `.\telemetry\vanilla-play-arm.ps1` then play.
4. In-game message / log: `ORC seated · GaiaMind nerve :7741`.

## Later (optional)

True `ORC` row in *Rendering system* needs a real RenderSystem (window + flip), or a proxy that owns the ABI — not a name sticker on D3D11’s static string.
