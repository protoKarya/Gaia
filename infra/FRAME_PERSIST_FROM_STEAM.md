# Frame → Gaia persist lessons · 2026-12-10

What Steam / Frametop taught us for local primals. **Borrowed, never stolen.**

## Borrow these

| Steam/Frametop (borrowed) | Gaia apply |
|---|---|
| `HANDS_MODE=off\|frametop\|always` soft park | `~/.gaia/conf/gaia-mode.conf` → `organism` / `gaming_park` / `off` |
| `WantedBy=steamvr.service` + `PartOf=` | Tower on `default.target`; game-bound stuff never fights SteamVR |
| `Restart=always` + `RestartSteps` / `RestartMaxDelaySec` | beardog/songbird same backoff (not only `on-failure`) |
| `systemctl --user add-wants` idempotent | heart-pull + watchdog **timers** with `Persistent=true` |
| Install lives in `~/` + user units | Nest stays `~/.gaia` — updates wipe `/usr` |
| Overlays burn compositor budget → freezes | Gaming park stops songbird mouth; never inject into VR compositor path |
| Linger so user units outlive session | `loginctl enable-linger steamos` (sudo once) |
| Re-run install finishes interrupted work | `framegate-eat.sh` + watchdog re-start idempotent |

## Anti-patterns we hit

1. Optional layers (hands/overlays) left `WantedBy=steamvr` while “off” → still wake with SteamVR  
2. No linger → tower dies when VR session / logout churns user bus  
3. `Restart=on-failure` misses clean exits / OOM kills that return 0-ish  
4. Hard uninstall for “park” — soft mode is better  

## Live on frameGate

- Units: `gaia-beardog` · `gaia-songbird` (Restart=always + limit)  
- Timers: `gaia-heartpull.timer` (2m) · `gaia-watchdog.timer` (3m)  
- Mode: `~/.gaia/conf/gaia-mode.conf`  

```bash
# park mouth for games
sed -i 's/^GAIA_MODE=.*/GAIA_MODE=gaming_park/' ~/.gaia/conf/gaia-mode.conf
systemctl --user stop gaia-songbird

# organism back
sed -i 's/^GAIA_MODE=.*/GAIA_MODE=organism/' ~/.gaia/conf/gaia-mode.conf
systemctl --user start gaia-songbird
```
