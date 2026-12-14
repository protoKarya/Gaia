# frameGate inject law · post-QDL · 2026-12-10

## Disk (Kevin)

| Slice | Share | ~ on 1 TB |
|---|---|---|
| **Gaming** | **~80%** | **~800 GB** |
| **Gaia / octoPus nest** | **~20%** | **~200 GB** |

Hard cap in scripts: `FRAME_GAIA_BUDGET_GB=200`. Refuse push if `/home/steamos/.gaia` would exceed.

**LIVE 2026-12-10:** user `steamos` · nest `/home/steamos/.gaia` · LAN `192.168.4.105` Black Mesa · cameras OK · BT Alias **TERRA** · SSH from Polaris OK.

## Cause of prior brick

`steamos-readonly disable` + dump under `/home/deck/.gaia` → splash OK → **vision/compositor dead**. Side buttons only → QDL.

## Safe reinject (after vision proven)

1. Finish Steam update + enable **Developer mode** + SSH/ADB.
2. Confirm pass-through / cameras / Game Mode work **before** any push.
3. Keep `Desktop\FRAME_REDOX_FACTORY` (QDL) on disk forever as rollback.
4. Run **`framegate-eat.sh`** only with:
   - `FRAME_VISION_OK=1`
   - phase `tower` first (bearDog + songBird)
   - **no** root unlock (default)
5. octoPus arm = userland only: `/home/deck/.gaia` + optional inkFish holder under nest budget.
6. Never fill the 200 GB with big models on day one — tower binaries first; models optional later inside the same cap.

## Forbidden until vision green

- Leaving root unlocked across reboots
- Menu “factory” as recovery (prefer QDL)
- Blind `full` phase dump / pacman spam into rootfs
- Writing outside home without a signed plan
- Dotfile dumps that touch compositor / Steam session (r/SteamFrame: stock dotfiles alone can brick boot)

## Why default = no root unlock

Not “Valve forbids it” — Valve documents it. We bricked once after unlock + inject. Reddit: Frame is fragile (dotfiles → stuck logo; menu factory → dead units; QDL is the real fix). Unlock alone is fine for a **short** window; persistence on rootfs is the lie (updates wipe `/usr`).

## Safe root (OSINT · Valve + r/SteamFrame · 2026)

**Official path** ([Steamworks Frame debugging](https://partner.steamgames.com/doc/steamhardware/steamframe/debugging)):

1. Settings → enable **Developer Mode** → set password.
2. SSH as **`steamos@frame`** (not `deck` — Valve Frame user is `steamos`).
3. Only when you need pacman / one-shot root tool:
   ```bash
   sudo steamos-readonly disable
   # minimal change only
   sudo steamos-readonly enable
   ```
4. Prefer persistence that survives updates: **Flatpak --user**, `~/`, **Nix** (`/home/nix` bind), **devkit-game**, Distrobox — not pacman into root.
5. Keep QDL pack on Polaris before any unlock session.
6. Re-check vision after unlock *before* starting Gaia units.

**Still refuse in auto scripts** unless `FORCE_UNLOCK=1` — humans unlock briefly; bots don’t leave root open.

## milkGate = remote caster (Kevin plan · LIVE law)

milkGate hosts the cast *to* Frame. **USB-C to Polaris case is chair tether only** (ADB ingest/inject) — not the encode pipe. See `infra/FRAME_WIRED_USB_REDOX.md`.

| Role | Who |
|---|---|
| **Caster / arm** | **milkGate** — Steam Link / Remote Play / Sunshine→Moonlight / inkFish origin; also octoPus deploy host |
| **Face / sink** | **frameGate** — wear the cast; Gaia nest ≤200 GB in **home** |
| **Chair tether** | **Polaris USB-C** — ADB `frame` · inject · files · debug |
| **Brain / QDL** | eastGate / Polaris policy — not daily cast GPU |

When milkGate is lit: cast target = Frame; inject still over USB (or Wi‑Fi ADB) home-only; milkGate holds heavy cast so Frame gaming slice stays ~80%.
