# Steam Frame tools depot · Gaia nest

USB tether = inject. milkGate = remote cast.

| Tool | Nest | Frame |
|---|---|---|
| **awesome-steam-frame** | `src/awesome-steam-frame` | `~/.gaia/depot/steam-frame/awesome/README.md` |
| **Frametanium** v2.3.0 | `src/frametanium` + `releases/*.tar.gz` | **installed** · `frametanium.service` · library app |
| **FramePort** v1.4.1 | `src/frameport` + `releases/FramePort-windows-x64/` | bootstrap staged · run PC GUI then Frame `setup.sh` |

## Re-inject

```powershell
N:\Gaia\scripts\frame-steam-tools-inject.ps1
N:\Gaia\scripts\frame-steam-tools-inject.ps1 -LaunchFramePort
```

## FramePort pair (USB chair)

1. Run `releases\FramePort-windows-x64\FramePort.exe` on Polaris  
2. Steam Frame → Start setup  
3. On Frame (Desktop → Konsole):  
   `bash ~/.gaia/depot/steam-frame/frameport/setup.sh --pc 10.86.200.234`

## Frametanium

Library tile **Frametanium** · web `http://frame:8643` (or UsbNcm IP).  
GitHub discover needs Frame DNS/Wi‑Fi (USB-only chair has no WAN today).
