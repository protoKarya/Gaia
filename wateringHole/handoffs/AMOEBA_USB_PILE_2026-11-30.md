# AMOEBA USB / pile inject · 2026-11-30

Gates that are not fully headless drink from lithoSpore, not GitHub.

## Stick

- lithoSpore `D:\amoeba\` — offline client + START
- Spare pile `Desktop\pile\amoeba-usb`
- Source: `protoKarya/amoeba` `plasmid/usb/`

Windows: double-click `amoeba\START.bat` (or `amoeba-start.cmd` at stick root).
Linux: `bash amoeba/START.sh` (or `amoeba-start.sh`).

Installs the pinned client from the stick, writes the golgiSydney plasmid, LAN punch 21118, password = hostname lowercase, starts the GUI so the ID is readable. Private key never on the stick. Do not run `relay.sh` from USB.

Headless SSH gates still curl `plasmid/drink.sh`.
