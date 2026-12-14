# HANDOFF — LAN · WAN · HUD mesh redox execute · 2026-12-14

**Chair:** Northgate / Polaris · nest `N:\Gaia`  
**Law:** no silent cloud · no commit unless Kevin asks · `.244` dead · east `.248` · biome `.114` · Willis Syd

## What was broken

| Surface | Symptom |
|---|---|
| WAN `hud.primals.eco` / `primals.eco` | `/api/fastq-coverage`, `/api/manifest` → **HTML catch-release**; `git_sha=unknown` |
| eastGate `:8095` | **all** `/api/*` → catch-release (binary older than source) |
| biomeGate `:8095` | same; live bin was `/usr/local/lib/gaia/bin/gaia-hud` |
| Anderson WAN | Worker died: `/static/anderson-core.js` had been replaced by **MEITOU amalgam** (`window` in Worker) |

## What we executed

1. **LiTHIUM discover** — 10/10 seats up (hud, ollama, fleet, atomic, basalt, comfy, qdrant, biome, east ollama, east pulse). FASTQ 20/20.
2. **Cross-compile** `gaia-hud` musl on Northgate (`lld-gnu.bat` · `x86_64-unknown-linux-musl`) · stamp:
   - eastGate → `/opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud` · restart
   - Willis → same path · `systemctl restart gaia-hud`
   - biomeGate → `/usr/local/lib/gaia/bin/gaia-hud` **and** target/release · restart
3. Synced gut/static: `wave-l-fastq-coverage20.json`, `fastq-host.json`, Anderson organ/worker/core, experiment bridge proteins.
4. **Restored classic** `/static/anderson-core.js` (Worker-safe). Worker `importScripts(...?v=classic2)`. Organ `new Worker(...?v=classic2)`.

## Prove (post-stamp)

| Seat | `/api/version` | `/api/fastq-coverage` | `/api/manifest` |
|---|---|---|---|
| LAN Polaris `:8095` | JSON `git_sha=730054099` | JSON | JSON |
| WAN hud / primals | JSON `git_sha=730054099` | JSON | JSON |
| eastGate `:8095` | JSON | JSON | JSON (`catalog_sha16=absent` · no catalog file) |
| biomeGate | JSON `git_sha=730054099` | JSON | — |

Anderson `#transition` on WAN: **6/6 checks PASS**, preset running (Block 10×10×10 mid-curve after stamp).

eastGate `/api/lithium` → `capability_unavailable` (no `protoKarya/LiTHIUM` tree on that seat). Optional later: sync thin tree or leave LAN/Willis as LiTHIUM mouths.

## Do not

- Reinstall Rust on gates (toolchains already present; used for stamp only where needed).
- Commit gz FASTQ.
- Reopen Wave M closed drills without an explicit ask.
- Copy `static/js/redox/emitted/anderson-*.js` amalgam proteins over `/static/anderson-*.js` Worker SoT.

## Leftovers

- eastGate catalog file + LiTHIUM tree if WAN lithium face must be full there.
- CDN may still hold old `anderson-core.js` without `?v=` — organ now busts via worker URL.
- No git commit this pass.
