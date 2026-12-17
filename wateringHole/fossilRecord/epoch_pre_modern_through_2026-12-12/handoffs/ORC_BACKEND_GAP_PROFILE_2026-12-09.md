# ORC as backend · full gap profile · 2026-12-09

**Law:** Vanilla play stays green (D3D11 + GaiaMind quiet nerve).  
ORC backend = redox waves, not open-heart cutover.

## Three stacks (today)

```text
┌─ PLAY (LIVE · green) ──────────────────────────────────────────┐
│ Kenshi.exe → OgreMain → RenderSystem_Direct3D11_x64            │
│            → RE_Kenshi → KenshiLua → GaiaMind.lua              │
│            → gaia_nerve.dll :7741  (cortex / organs)           │
│ ORC RS plugin = PARKED (.orc-parked)                           │
└────────────────────────────────────────────────────────────────┘

┌─ BRIDGE (parked experiment) ───────────────────────────────────┐
│ kenshi-bridge → RenderSystem_Vulkan_x64.dll v0.9.4             │
│ Dual seat: virgin D3D11 + ORC object that trampolines to D3D11 │
│ NO wgpu · NO desk orc.rs link · name-owned proxy only          │
└────────────────────────────────────────────────────────────────┘

┌─ DESK ORC (student · not in process) ──────────────────────────┐
│ kenshi-reborn/src/orc.rs  Phase 4 Scene→DrawList               │
│                     Phase 5 DrawList→wgpu (offscreen/window)   │
│ Runs as cargo --orc · does NOT sit behind Kenshi frames        │
└────────────────────────────────────────────────────────────────┘
```

**The missing weld:** desk wgpu never loads inside Kenshi. Bridge is a face+proxy, not a backend.

## Live play chain (proven)

| Piece | Path | Role vs ORC backend |
|---|---|---|
| OgreMain_x64 (~10MB) | Steam root | Scene/Root/managers — teacher ABI |
| D3D11 RS (~760KB) | Steam root | **Actual GPU backend today** |
| RE_Kenshi | Plugins_x64 | Hook host |
| KenshiLua | mods | LuaJIT + Events |
| GaiaMind + `gaia_nerve.dll` | mods/GaiaMind | Nerve `:7741` — **orthogonal to GPU** |
| MeitouClient | Desktop\Meitou | **TARGET** patterns only (GPL — learn, don’t paste) |
| ORC RS DLL | `.orc-parked` | Offline until dual proven |

`kenshi.cfg` = `Render System=Direct3D11 Rendering Subsystem` · Full Screen Yes · RTX 5090.

## Ogre / D3D11 ABI surface (string probe)

**Plugin contract (HAVE in D3D11):** `dllStartPlugin` · `dllStopPlugin`

**Window / life (HAVE):** `_initialise` · `shutdown` · `createRenderWindow` · `_createRenderWindow` · `destroyRenderWindow` · `swapBuffers` · `update` · `initRenderTargets` · `_setRenderTarget` · `attach/get/destroyRenderTarget`

**Pass / draw (HAVE):** `_render` · `_setTexture` · `_setTextureUnitSettings` · `_setViewport` · `setVertexDeclaration` · `setVertexBufferBinding` · `bindGpuProgram` · `unbindGpuProgram` · `bindGpuProgramParameters`

**Managers (HAVE as names):** `HardwareBufferManager` · `TextureManager` · `GpuProgramManager` · `D3D11Device`

**Config (partial):** `getName` · `getCapabilities` · `setConfigOption` · strings for `getConfigOptions` / `validateConfigOptions` **not** in D3D11 binary (likely vtable-only / mangled) — launcher still needs a real `ConfigOptionMap*`

**OgreMain (HAVE):** `addRenderSystem` · `getAvailableRenderers` · `setRenderSystem` · `_updateAllRenderTargets` · SceneManager / Mesh / Material / ResourceGroup / RenderQueue / Viewport / Camera / Entity / SceneNode / Root

## What we already built

| Asset | Status | Limit |
|---|---|---|
| Bridge dual proxy (0.9.4) | Code ready · **parked on disk** | Tramp `this`→teacher; ORC object body is **zeros** |
| Ingest face (0.9.1) | Retired | Mutated D3D11 statics → killed play |
| Observe wrap (0.9.2) | Retired | Wrapped live D3D11 vtable → killed play |
| Desk Phase 4–5 | Works offline | No live Ogre SceneManager feed |
| Mesh/material eat | Desk | Not hooked to game ResourceGroup |
| GaiaMind nerve | Live | Must not touch world at script-init |
| Slot hit map | **Never collected** | `orc_slot_hits.json` absent |

## Missing pieces for ORC = backend

Ordered by dependency (do not skip):

### A · Seat integrity (before any wgpu)

1. **Unpark dual only after D3D11 baseline stays green** (already true).
2. **ORC object body ≠ empty 4KB.** Ogre stores managers / active RT / caps on the RS object. Pure vtable tramp with `this=teacher` works until something reads **ORC’s** fields → AV. Need either:
   - clone D3D11 object bytes into ORC and keep teacher in sync, **or**
   - make every accessor return teacher-owned state (harder).
3. **Config map ownership.** Slot that returns `ConfigOptionMap` must point at a real map (teacher’s or ORC-owned copy). Wrong type = launcher death (already hit once).
4. **Safe 6b hit map.** Count hits on **ORC trampolines only** — never rewrite D3D11 vtable. Emit `orc_slot_hits.json` after one play session on the ORC seat.

### B · Window / device (wave 6c)

5. `_initialise` + `_createRenderWindow` path that either:
   - adopts HWND from teacher and keeps D3D11 flip, **or**
   - creates ORC/wgpu surface (later).
6. `shutdown` / destroy order that does not double-free teacher.
7. Fullscreen / monitor / swapchain semantics matching Kenshi cfg.

### C · Resource managers (wave 6d)

8. `HardwareBufferManager` factory (VB/IB) → ORC buffers or proxy.
9. `TextureManager` / sampler state → ORC textures or proxy.
10. `GpuProgramManager` + bind/unbind/params → WGSL/SPIR-V path or keep HLSL via teacher until cutover.
11. Depth / MRT / occlusion queries Kenshi actually uses (from hit map).

### D · Frame loop (wave 6e)

12. Hottest `_set*` + `_render` + `swapBuffers` from hit map → implement or keep proxy.
13. **Live scene weld:** Ogre SceneManager / RenderQueue → desk `DrawList` (today Phase 4 only eats our toy graph).
14. Eye-relative origin / large-world precision (Meitou **lesson**, not code paste).
15. ParticleUniverse + Terrain plugins still expect Ogre RS services — must keep working under proxy until replaced.

### E · Cutover (wave 6f)

16. Frames no longer enter D3D11.
17. D3D11 plugin optional / removed from `Plugins_x64.cfg`.
18. Meitou TARGET review pass (vocabulary check only).

### F · Explicit non-goals (keep out of RS surgery)

- GaiaMind / Lua / nerve — **culture path**, not GPU.
- Rewriting D3D11 static strings or live D3D11 vtable.
- Copying MeitouClient sources (GPL-3).

## Gap scorecard

| Capability | Desk ORC | Bridge | In Kenshi play |
|---|---|---|---|
| Dropdown name | stub | owned SSO | parked |
| Config options | Rust vec | tramp only | D3D11 |
| Window / flip | wgpu window opt | tramp | D3D11 |
| Buffers / textures / programs | wgpu demo | none | D3D11 |
| Scene → draws | Phase 4 toy | none | Ogre+D3D11 |
| Slot telemetry | none | none | **missing** |
| Nerve / cortex | n/a | n/a | **live** |

## Recommended next (no open heart)

```text
1. Keep PLAY on Direct3D 11 + quiet GaiaMind   ← you are here
2. Wave 6b-safe: rebuild bridge with ORC-only hit counters
   (still proxy; still dual; never touch D3D11 memory)
3. One ORC-seat session → orc_slot_hits.json + kenshi_reborn.log
4. Fix object-body / config from what the hits + crashes say
5. Only then 6c window · 6d managers · 6e weld desk wgpu
```

## Paths

| What | Where |
|---|---|
| Bridge source | `C:\Users\mokke\Desktop\KenshiReborn\engine\kenshi-bridge\src\lib.rs` |
| Desk ORC | `...\engine\kenshi-reborn\src\orc.rs` |
| Wave law | `...\docs\ORC_OGRE_WAVE_REDOX.md` |
| Parked RS | `M:\SteamLibrary\...\Kenshi\RenderSystem_Vulkan_x64.dll.orc-parked` |
| Nerve | `...\mods\GaiaMind\plugin\gaia_nerve.dll` |
| Teachers | `...\docs\ENGINE_TARGETS.md` · `telemetry\engine-lessons\` |
