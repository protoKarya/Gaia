# ORC wave 6b-safe · slot hit map · 2026-12-09

## Bit 1 done (code)

`kenshi-bridge` **v0.9.5**:
- ORC-only tramp hit counters → `orc_slot_hits.json`
- Shallow D3D11 body clone into ORC object
- D3D11 memory / vtable never touched

Staged: `M:\...\Kenshi\RenderSystem_Vulkan_x64.dll.orc-6b-ready`  
Not live in Plugins yet (play stays parked D3D11-only while Kenshi may be open).

## Arm when ready

```powershell
# exit Kenshi first
cd C:\Users\mokke\Desktop\KenshiReborn
.\telemetry\orc-6b-arm.ps1
```

Keep **Direct3D 11** selected for play. One short **ORC (Gaia)** experiment → quit → read hits → `-Park`.

## Remaining bits

2 config map · 3 window · 4 managers · 5 wgpu weld · 6 cutover  
+ live squad locales (`orc_live_profile`) running in parallel
