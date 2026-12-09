# ORC front · Direct3D11 teacher · 2026-12-09

## Law (what Kevin said)

**ORC is in front** doing the seat work. **Direct3D 11** stays behind as the thing ORC **learns from** (what a live RenderSystem *does*). Play frames stay on D3D11 until ORC can proxy/drive.

## Installed

| Piece | Role |
|---|---|
| `Plugins_x64.cfg` → `Plugin=RenderSystem_Vulkan_x64` | Loads ORC into Ogre |
| `RenderSystem_Vulkan_x64.dll` (kenshi-bridge **v0.8.4**) | Registers **ORC (Gaia)** in *Rendering system* dropdown; observes D3D11; pins teacher ptr |
| `kenshi.cfg` → `Render System=Direct3D11…` | **Keep this for PLAY** |
| `kenshi_reborn.log` | Proof: teacher pin + ORC FRONT lines |

## Do / don’t

1. Close Kenshi launcher if open → reopen Steam Kenshi config.
2. Dropdown should list **ORC (Gaia)** *and* **Direct3D 11**.
3. **Leave Direct3D 11 selected** → OK / play.
4. Do **not** select ORC for a full session yet — stub has no window/frame flip (next = proxy forwarder ORC→D3D11).

## Crash fix v0.8.5 (2026-12-09)

**Cause:** ORC vtable slot 2 was stubbed as “short name”, but Ogre’s slot 2 is `getConfigOptions()`. Launcher treated a string pointer as a `ConfigOptionMap` → died; ORC vanished / launcher looked broken.

**Fix:** slot 2/3/4 forward to pinned D3D11 teacher (`this` = teacher). Slot 1 `getName` stays `ORC (Gaia)`.

If launcher still fails: remove the `Plugin=RenderSystem_Vulkan_x64` line from `Plugins_x64.cfg` (D3D11-only restore).

## Next

Full proxy: ORC selected → remaining vtable (init/window/flip) → D3D11 teacher so ORC can be the dropdown choice while D3D11 still draws.
