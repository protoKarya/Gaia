# Chair thin · biomeGate heart owns NUCLEUS · 2026-12-06

Artisan: **Kevin Mok** · personas: **Tamison** · **ecoPrimals** · **attsi**

## What was wrong

Startup still ran `biomeOS-AMALGAM-BOOT.bat` on the **gaming chair** → full NUCLEUS (13 primals) + Ollama + gaia-hands + membrane-lens on 9950X3D/5090.

biomeGate already had the tower as systemd — chair was duplicating the heart.

## Done

### Chair (polaris) — THIN
- Retired amalgam → `%LOCALAPPDATA%\Gaia\retired\`
- Startup now: **`gaia-chair-thin.bat`** only
  - GPU prefs + GaiaGpuEnvelope / MACM
  - Probe biomeGate heart
  - AMOEBA (RustDesk)
  - Steam / Tamison water banner
  - **NO** local NUCLEUS / Tor / Ollama / primals / hands / lens
- Disabled: GaiaGate, Gaia-Startup-Watcher, GaiaPostReboot, GaiaLeftEyeWake, GaiaTor
- **Kept:** GaiaGpuEnvelope, GaiaMacmFanBridge, RustDesk, Steam
- Stopped chair-local tower processes for immediate VRAM/CPU reclaim
- Stamp: `C:\ProgramData\Gaia\chair-thin.json`

### biomeGate — persistent localized VPS
- `runtime/biomegate_heart_root.sh` stamps heart + enables tower units
- systemd: **`biomegate-heart-root.service`** enabled+active (on every boot)
- Stamp: `/opt/Gaia/data/gut/biomegate-heart-root.json` · thin copy
- Live: fp/hud/ollama **200**

### Willis — WAN mirror
- `/opt/Gaia/thin/heart/biomegate-heart-root.json`
- `/opt/Gaia/data/organs/chair-thin.json`

## Law

```
chair  = Gaming + AMOEBA + Gaia client + PCIe ACT
heart  = biomeGate NUCLEUS / Tor / Ollama / FootPrint (localized VPS)
Willis = WAN mirror / up-down interconnect pickup
```

## Prove with reboots

1. **Reboot biomeGate** 2–3× → `biomegate-heart-root` should stay enabled; fp:200
2. **Reboot chair** once → only thin bat; no primal storm; GPU ACT + RustDesk + game

```powershell
# chair after reboot
Get-Process biomeos,ollama,beardog -EA SilentlyContinue  # expect empty
Get-Process gaia-gpu-watch,rustdesk -EA SilentlyContinue  # expect live
```
