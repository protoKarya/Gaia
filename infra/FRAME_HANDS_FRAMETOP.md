# Frame hand tracking · Frametop · 2026-12-10

## What you saw online

| Project | Status | Notes |
|---|---|---|
| **Frametop** (DeeJanuz) | **Public · installable** | Camera hand tracking + optional **NPU**; menus/UI first; eye tracking too |
| **Zmienny** | Closed demos (Alyx etc.) | Strong game demos · not released |
| **spyjacob** | GitHub DIY | Build yourself · flaky reports |

**We take Frametop** — matches our Frame build `20261201.6121205` (SteamOS 0.5.11 Stable tested).

Docs: https://frametop.github.io/frametop/ · Hands: https://frametop.github.io/frametop/hands/

## Safe install law

Hand tracking + NPU options need **`sudo`** (brief root). Same caution as before:

1. QDL pack ready (`Desktop\FRAME_REDOX_FACTORY`)
2. Prefer Frametop Installer GUI on-headset (asks password once)
3. Or SSH: install flatpak → run installer · tick **Hand tracking** + **NPU hand tracking**
4. After install: `sudo steamos-readonly enable` if anything left unlocked
5. Re-prove cameras / Game Mode before more Gaia dumps
6. `HANDS_MODE=frametop` (desktop) or `always` (games/dashboard too)

## Pair with our stack

- Nest `/home/steamos/.gaia` stays · Frametop lives under its own paths
- Flint7 dongle / Mesa cast independent of hands
- TERRA BT mesh unchanged

## Staged on Frame

`~/Downloads/FrametopInstaller.flatpak` (v0.4.2) · release json under `~/.gaia/octopus/frametop/`
