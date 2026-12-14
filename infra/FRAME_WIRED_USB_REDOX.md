# frameGate USB-C tether · case body · 2026-12-11

**Law (Kevin · chair):** USB-C is **not** the stream pipe.

| Path | Job |
|---|---|
| **USB-C → Polaris case** | **Tether** — ADB ingest · Gaia inject · files · debug · chair-local work |
| **milkGate** | **Remote caster** — Steam Link / Remote Play / stream *to* Frame (RF / AP / dongle seat) |
| **frameGate** | **Face / sink** — wear the cast; nest in `~/` · gaming ~80% |

UsbNcm (`10.86.200.x`) exists because the cable is plugged — use it for **push/pull**, not encode.

## Live sense

| Fact | Value |
|---|---|
| ADB | `frame` |
| Host | UsbNcm · chair tether |
| Frame `usb0` | UP when cabled — inject lane |
| Nest | `/home/steamos/.gaia` · `gaming_park` while playing |
| Cast origin | **milkGate** (not Polaris USB stream) |

## Discourse borrow (still valid)

Steam stream quality / Frametanium / skip VD-first / face-computer — yes.  
**Wrong absorb we corrected:** “Multi-link USB stream as primary.” That was community wire lore, **not** our topology.

## Chair recipe

```text
1. USB-C docked to case     → ADB + inject + ingest
2. milkGate on LAN/RF       → cast host to Frame
3. Frame wears the stream   → face
4. GAIA_MODE=gaming_park    → songbird off during play
5. Frametanium              → LIVE on Frame (library + :8643) via tether inject
6. FramePort                → **PAIRED** Polaris↔Frame over USB (2026-12-11)
7. awesome-steam-frame      → mirrored under ~/.gaia/depot/steam-frame/awesome
```

Depot: `N:\Gaia\depot\steam-frame` · re-inject: `scripts/frame-steam-tools-inject.ps1`  
Gut stamp: `data/gut/frameport-usb-pair-polaris.json`

## FramePort USB pair (Polaris chair · proved)

| Fact | Value |
|---|---|
| PC UsbNcm | `10.86.200.234` |
| Frame UsbNcm | `10.86.200.233` · `steamos@frame` |
| Status | **Connected** · SteamOS 0.5.11 · Quest games Ready · OpenXR SteamVR |
| Firewall | inbound TCP `8765-8767` + FramePort.exe (`Gaia FramePort USB pair`) |

**Gotcha:** FramePort's bootstrap embeds `local_ip_towards()` (Wi‑Fi `192.168.1.231` on Polaris), which Frame cannot reach over USB. Force USB: FramePort **Use the setup command**, then:

```bash
curl -fsS http://10.86.200.234:8765/<code> \
  | sed -E 's|https?://[0-9.]+(:[0-9]+)?|http://10.86.200.234:8765|g' \
  | bash
```

Helper on Frame: `~/.gaia/depot/steam-frame/usb-pair.sh`

## Forbidden

- Treating UsbNcm as the daily SteamVR encode path
- Dumping cast GPU work onto the USB chair link
- Root unlock for inject (home/`steamos` only · QDL pack stays)

## Prove

```powershell
adb devices                    # tether alive
adb -s frame shell "…"         # ingest/inject
# FramePort UI: Connected · steamos@10.86.200.233
# cast: milkGate Steam Link / Remote Play → Frame (RF)
```

See also: `infra/FRAMEGATE_INJECT_LAW.md` · `infra/MILKGATE_STEAM_DONGLE.md`
