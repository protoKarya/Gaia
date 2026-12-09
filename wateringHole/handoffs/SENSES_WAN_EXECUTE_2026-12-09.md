# Senses + WAN execute · 2026-12-09

## DONE — eastGate LAN (executed)

| Check | Result |
|---|---|
| Static jelly chassis `:8443` | `gaia-orrery.js` **1830** · `gaia-globe-core.js` **1650** · legacy present |
| Compat shims | `redox/orrery-orbits.js` · `footprint-relief.js` |
| LARVAL gate petal | `/static/js/redox/emitted/senses-larval-gate.js` live |
| `gaia-hud` binary | rebuilt on **biomegate** rustc 1.100 · shipped to eastGate `:8095` |
| `GET /api/senses/capability` | **200 JSON** LARVAL tiers |
| `GET :8095/senses` scripts | **8 only** (amalgam · bridge · null · larval-gate · footprint-live · senses-boot · chrome-wire · persistent-ide) `?v=101` |

Prove script: `scripts/gaian/prove-senses-deploy.ps1`

## PENDING — Cloudflare WAN face

`hud.primals.eco` still resolves CF anycast (`104.21` / `172.67`) and serves **pre-jelly** fat orrery + HTML fallbacks.

dromedary on eastGate already maps `hud.primals.eco` → `127.0.0.1:8095`, but:

- Public `:8095`/`:8443` not open on WAN IP
- CF origin is **not** yet drinking this eastGate rebuild (stale cache or other origin)

### Next (Kevin / CF)

1. Confirm CF DNS A/AAAA origin for `hud.primals.eco` → eastGate WAN ingress (`162.226.225.148` or ATT path)
2. Purge CF cache for `/senses` + `/static/js/*`
3. Optional: grey-cloud smoke via origin Host header once ports/dromedary WAN path green

LAN proof (works now):

```
http://192.168.4.248:8095/senses
http://192.168.4.248:8095/api/senses/capability
http://192.168.4.248:8443/static/js/gaia-orrery.js
```

Do **not** agent-browser `/senses` on WAN until CF origin matches.
