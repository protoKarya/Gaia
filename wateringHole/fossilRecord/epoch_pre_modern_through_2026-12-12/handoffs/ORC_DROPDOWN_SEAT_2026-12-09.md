# ORC in Kenshi Rendering system dropdown · 2026-12-09

## What landed

| Piece | State |
|---|---|
| `Plugins_x64.cfg` | `Plugin=RenderSystem_Vulkan_x64` **added** (D3D11 kept) |
| `RenderSystem_Vulkan_x64.dll` | rebuilt **v0.8.3** — dropdown name **`ORC (Gaia)`** |
| Backup | `RenderSystem_Vulkan_x64.dll.bak-pre-orc` |

## How to see it

1. **Close** the Kenshi config window (Cancel / OK — leave Render System on Direct3D 11).
2. Relaunch Steam → Kenshi config.
3. Open **Rendering system** dropdown → should list **Direct3D 11** and **ORC (Gaia)**.

## Can we *use* ORC to play?

**Not yet.** ORC is a **safe stub** (128 no-op vtable slots). It registers with Ogre so the name appears. Selecting it + OK to start the game will not draw a real frame (and may hang/crash).

**Play seat today:** leave **Direct3D 11** selected.  
**ORC seat:** prove the dropdown; next work = real `_createRenderWindow` / present path (Meitou TARGET patterns → ORC).

## Do not

- Remove `Plugin=RenderSystem_Direct3D11_x64` until ORC can play.
- Set `Render System=ORC…` in `kenshi.cfg` for daily sessions.
