# OUTER intra · push CF away from the surface · 2026-12-04

**Law:** CORE stays sovereign. OUTER layers = established tools. CF = weather, not home.

## Stack

| Layer | Tool | Role |
|-------|------|------|
| **CORE** | `gaia-hud` · dromedary · LAN BODY · `o.69.0.96.O` | Organism · SINGLE_HOME · Trefoil sovereign window |
| **OUTER intra** | **Laravel Rust** `outerMembrane` `:8105` | LAN↔WAN chiasm · visit/live · CF probe · ask/ack |
| **OUTER remoting** | **RustDesk** KEYLESS (Willis) | Command mouth · lot hbbs masked |
| **OUTER desk/game** | **SteamOS** / Steam unify | Gaming/desktop shelf · not organism home |
| **OUTER visit** | GitHub Pages / OSINT UPPER | Visit + Science/Tube · never second HUD |
| **Weather** | Cloudflare | Flexible SSL / purge / analytics only |

## What we stamped today

1. **dromedary** — `outer.primals.eco` → `http://127.0.0.1:8105` (before catch-all `*`)
2. **DNS GREY** — `outer.primals.eco` A/AAAA → Willis `170.64.190.68` · **proxied=false** (not CF anycast)
3. **www.outer** — grey CNAME → outer
4. **HUD** — `hud-outer-intra.js` prefers outer chiasm for freshness (bypass CF cache truth)
5. Fanout outer JS to FSN/ATL/VA

## Verify (bypass CF cache)

```
https://outer.primals.eco/api/outer/chiasm
https://outer.primals.eco/api/outer/willis
https://outer.primals.eco/api/outer/law
https://outer.primals.eco/live   → HUD
https://outer.primals.eco/visit  → Pages
```

1.1.1.1 / 8.8.8.8 resolve **170.64.190.68** GREY. Local Windows DNS may lag.

## Deploy freshness path (preferred)

```
LAN edit → stamp Willis origin → outer /api/outer/chiasm + /willis
         → (optional) CF purge only for orange hud.primals.eco
         → grey outer always fresh (no purge needed)
```

## Do not

- Point `hud.primals.eco` at Laravel Cloud
- Orange-proxy `outer.primals.eco` again
- Let CF be the source of truth for “is LAN mirrored?”

## Scripts

- `runtime/_outer_drom_patch.sh`
- `runtime/_cf_outer_grey.py`
- `static/js/redox/hud-outer-intra.js`
- `data/gut/outer-layers-sovereign.json`

## One-liner

> Sovereign CORE. Laravel/RustDesk/SteamOS OUTER. Grey `outer.primals.eco` pushes CF off the freshness surface.
