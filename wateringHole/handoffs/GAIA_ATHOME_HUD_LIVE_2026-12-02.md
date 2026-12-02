# GAIA@HOME → HUD live (2 Dec 2026)

eastGate plates melded into `hud.primals.eco`. Public face unblocked by holding **NRT** out of CF origins.

## Repo homes (do not confuse)

| Layer | Home | Notes |
|-------|------|-------|
| **infra-hud** | `ecoPrimals/hud` | Live face / site. LAN `:8080` currently serves from `ecoPrimals/infra/hud/site/public` on eastGate. |
| **organism** | `protoKarya/Gaia` | Gaia body (`/opt/Gaia`). gaia-hud + static/redox + data plates. |

Amalgamate = absorb ecoPrimals/hud @HOME face **into** protoKarya/Gaia HUD mouth — not the other way around.

## Live doors

| | |
|--|--|
| Face | `https://hud.primals.eco/senses?at=home#membrane` |
| @ bubble | painted inside `/static/js/redox/membrane-earth.js` (`paintAtHome`) |
| Boot inject | `ATHOME_INLINE_V1` in `/static/js/redox/senses-boot.js` |
| Full lithosphere | `/static/js/globe-lithosphere.live.js` + `/static/data/*` |
| Law JSON | `/static/data/reality/gaia-at-home-at-operator.json` |
| LAN sibling | `http://192.168.4.248:8080/?at=home` |

## How it boots

1. `?at=home` / `#home` → membrane tab (boot + membrane-earth deep-link).
2. Membrane mount paints blue @ bubble + periplasm GIS.
3. Optional progressive enhancement: `globe-lithosphere.live.js` for full `paintAtHomeOverlay`.

## Blockers cleared

- **NRT `108.160.128.29`** (and NRT AAAA) was still orange on `hud` / `www` / apex — returned stale `membrane-earth.js` (2617) and HTML catch-release for new paths. Held out via CF DNS delete + purge. Matches SINGLE_HOME “hold NRT until stamped.”
- Live `resolve_static` only walked `static/` — mirrored plates to `/opt/Gaia/static/data/` (file-named `static/data` moved aside).
- No `rustc` on Willis — binary rebuild deferred; `static_fs.rs` patched on disk for next build (`/data` + geojson mime).
- Stamped SYD + FSN + ATL(`155.138…`) + VA. Do **not** re-add NRT until plasmid stamped.

## Next redox / amalgam

- Stamp NRT then re-admit to CF (or keep held).
- Rebuild `gaia-hud` for first-class `/data` + script list.
- Stereo-chiasm HUD lock still open.
- Full amalgam of eastGate `:8080` L=π/4 hard-border into Trefoil desk.
