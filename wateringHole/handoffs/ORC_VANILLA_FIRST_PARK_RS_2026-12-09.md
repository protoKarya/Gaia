# ORC RS parked · vanilla first · 2026-12-09

## Symptom

- Dropdown: 2× **Direct3D 11** (ORC registered but UI ignores our name)
- **Vanilla also crashed** with our plugin loaded — not acceptable

## Immediate restore

1. `Plugin=RenderSystem_Vulkan_x64` **removed** from `Plugins_x64.cfg`
2. `kenshi.cfg` → `Render System=Direct3D11 Rendering Subsystem`
3. `RenderSystem_Vulkan_x64.dll` renamed → `.orc-parked` (cannot load)

**Prove:** one Direct3D 11 row · OK · play lives.

## Law

| Priority | Seat |
|---|---|
| **1** | Vanilla Direct3D 11 must always work |
| **2** | ORC face / redox only after (1) is green |
| **3** | GaiaMind MOD nerve stays (orthogonal; does not touch RenderSystem) |

## Why dual dropdown failed

Kenshi launcher short-label paints **Direct3D 11** for our second RS. Ingest/patching D3D11 memory to rename it **crashed play**. Proxy-as-second-row still left a toxic load path for vanilla.

## Next (after vanilla green)

Do **not** reload the RS plugin until we have a side-by-side test that:
- cold start with plugin **absent** = play OK  
- then a **feature-flagged** ORC load that cannot mutate D3D11  

ORC redox continues on desk (`orc.rs`) + GaiaMind; RS dropdown is parked.
