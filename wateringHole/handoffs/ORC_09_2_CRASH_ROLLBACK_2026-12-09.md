# ORC 0.9.2 crash → 0.9.3 rollback · 2026-12-09

## What broke

Selecting **ORC (Gaia)** and starting play crashed Kenshi (RE_Kenshi crash reporter).  
RE log: `Log manager destructor, probably crashing` → `Crash detected` after KenshiLua load.

## Cause

**v0.9.2** swapped the live D3D11 RenderSystem **vptr** to an observe trampoline table. That is too aggressive for play (dtor / RE / mid-frame paths).

## Fix shipped

**v0.9.3** = **0.9.1 ingest only** (ORC face labels, one row, D3D11 guts, **no vtable wrap**).

## Law unchanged

Ogre fills gaps · redox into ORC in waves — but **observe must not break play**. Next 6b = thinner hooks after stable sessions.
