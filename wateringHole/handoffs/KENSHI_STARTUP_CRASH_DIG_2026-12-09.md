# Kenshi startup crash dig · 2026-12-09

## Not open-heart (RenderSystem)

ORC RS was already **parked** (no Vulkan plugin, virgin Direct3D11 cfg). Crash **still** happened.

## Timeline (RE_Kenshi_log)

```text
… audio banks …
Load mod hook
KenshiLua -> plugin/KenshiLua.dll
Log manager destructor, probably crashing
Crash detected
```

Gets past D3D11 / MyGUI init → dies as **KenshiLua loads GaiaMind**.

## Dump smoking gun

`crashDump1.0.65_x64.dmp` still held:

- `@GaiaMind/scripts/init/gaia_mind.lua`
- `open_nerve` / `gaia_nerve_start`
- boot string `GaiaMind nerve :7741`
- `showPlayerAMessage`

## Cause

We added a boot-time `getGameWorld():showPlayerAMessage(...)` inside `open_nerve()`.  
That runs at **script init**, before a live world. Native AV **bypasses** Lua `pcall` → process death. Looked like a “renderer” crash; it was **MOD lua**.

## Fix

Removed boot `showPlayerAMessage`. Nerve still starts; announce only later via outbox/`@gaia` when world exists.

## Prove

1. Don’t send RE report  
2. Launch → **Direct3D 11** only → OK → play  
3. If still dead: rename `data/mods.cfg` → disable `GaiaMind.mod` line (A/B) — backup at `mods.cfg.bak-with-gaiamind`
