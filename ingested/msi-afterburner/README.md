# MSI Afterburner — Gaia ingest

Source zip: `C:\Users\mokke\Downloads\MSIAfterburnerSetup.zip`  
Installer: `setup-extract/MSIAfterburnerInstaller466_20260922.exe` (4.6.6)

## Gaia root (no manual)

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File C:\Users\mokke\Desktop\Gaia\runtime\gaia-afterburner-root.ps1
```

Does: silent `/S` install · unlock voltage in cfg · start AB minimized · schedule `GaiaMacmFanBridge` to apply `C:\ProgramData\Gaia\fan-target.json` via MACM shared memory.

SDK headers copied here for the MACM bridge (`MACMSharedMemory.h`).
