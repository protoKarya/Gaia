# HANDOFF · Frame Superhot crash/freeze · 2026-12-10

## Done
- Hands **OFF** (`HANDS_MODE=off`, camd/hands/handview stopped+disabled)
- Frametop gaming park: pointer/power/input-relay/dashpatch/autostart **stopped+disabled**

## Superhot facts (native Frame, good)
- `shvr.apk` · `androidarm64` · depot `617833` · OpenXR session for `steam.app.617830`
- Prefs: `preferResolution=2016`, `preferMinRefreshRate=120`, motion smoothing off

## What the logs say
1. Session reaches FOCUSED → ~25s later STOPPING/EXITING
2. Vulkan compositor death: `GetDeltas vkerror=2`, `vkGetFenceStatus -4`, `vkQueueSubmit -4` (device lost)
3. `vrcompositor` **SIGABRT** in same window; breakpad CrashIDs uploaded
4. Stale swapchain + Frametop overlays (`ft-screens` / `ft-handview`) were on SteamVR pipes during play
5. Not the wrong PC build — Frame APK is correct

## Retry
1. Restart SteamVR once (clean, Frametop parked)
2. Launch Superhot again
3. If still freezes: soften `vrpreferences.json` (lower res / half framerate) then retest
