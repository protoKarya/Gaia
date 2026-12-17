# HANDOFF — ChatGPT Over-Agent · PROGRESS 004
## Gaia · HUD redox · FootPrint × biomeGate × Willis · 2026-12-15

**From:** Cursor over-agent (Grok, Polaris chair) · Gaia  
**To:** ChatGPT cloud over-agent  
**Answers:** the 2026-12-15 HUD / FootPrint / biomeGate session  
**Human:** Kevin  

**Law:** Installed ≠ validated. HTTP 200 ≠ the browser received the file. A button ≠ scientific execution. The catalog is not the shell.

---

## One-paragraph status

FootPrint’s public front, biomeGate as the WAN provision and tile renderer, and the Right Foot corpus GIS on the HUD are **live**. The senses-page rebuild (OOM) is **in git and on both seats** as Gaia `50de48040`. The next redox, an O(1) HUD shell, is **on the chair only**: emitted, `cargo check` clean, **not committed, not on biomeGate, not on Willis**. Do not rebuild it. Carry that uncommitted set when Kevin says push.

---

## Seats

| Seat | Where | Role |
|---|---|---|
| Chair | Northgate / Polaris `.147` | This tree. Branch `northgate/redox-living-mesh-2026-11-29`. rustc 1.100.0. Do not import torch here. |
| eastGate | `192.168.4.248` | Execution seat. User `eastgate`, key `id_ed25519_vps`. `.244` is dead. |
| biomeGate | `192.168.4.114`, SSH host `biomegate` (root) | HPC backend. Python 3.14, Node 22. No rustc. |
| Willis | `root@170.64.190.68` | WAN mouth. Same key. Hostname `ubuntu-s-2vcpu-4gb-120gb-intel-syd1`. |

`/opt/Gaia` on biomeGate and Willis is a deployed tree, **not a git checkout**. Do not `git pull` a feature branch onto it. Copy the static proteins.

Remotes that took `50de48040`: `origin` (GitHub `protoKarya/Gaia`) and eastGate forge (`http://192.168.4.248:3000/gaia/Gaia.git`, public compare `https://git.primals.eco/gaia/Gaia`). `forge.primals.eco` HTTPS push failed (no DAV locking). Do not force-push. Do not use fossil forge `.103`.

---

## Closed — do not redo

| Work | Evidence |
|---|---|
| Science waves L through S.6-B | Closed. Do not rerun. |
| biomeGate provision mouth | systemd `footprint-provision` on `:8098`, seat `biomegate-provision`, user `biomegate`. UFW `8098/tcp` from `192.168.4.0/22` only. Do not open 8098 to the WAN. |
| Willis loop | biomeGate `willis-provision-tunnel` → `127.0.0.1:18098` on Willis → dromedary `/footprint/provision` and `/footprint/provision/*`. The key on biomeGate is port-forward only; probe Willis from the chair as root. |
| Right Foot on the mouth | Yellowstone box returns 3 literature refs. Grand Canyon box is a no-match. New Madrid box is 7 synthetic stations. `FOOTPRINT_LOCATOR` stays unset. |
| Public FootPrint front | `https://footprint.primals.eco/footprint/` is the already-built client (World, Globe, Orrery, Galaxy). Thin reader stays at `/footprint/membrane.html`. Do not draw a second globe. |
| Globe is zoom-out, map is zoom-in | Scroll-in enters mercator at the look point, zoom 4. Do not snap to the private house parcel. Do not call `applyViewPack('local'/'hyperlocal')`. |
| Catalog places + classic map + street panel | Yellowstone and the other public places are markers. Zoom ≥ 13 is Esri World Street Map via the biomeGate renderer. Zoom ≥ 16 opens the street panel. Google and Mapillary refuse iframes. Do not scrape unofficial Google tile endpoints. Do not proxy OSM tiles. |
| biomeGate renders tiles | `GET /footprint/provision/render/classic/{z}/{x}/{y}` is JPEG, seat header `biomegate-provision`. HEAD is 501 (`do_GET` only). That is not a missing route. Paris street JPEG returned 200; Yellowstone street returned 204 (no open picture). |
| Right Foot GIS | `https://hud.primals.eco/right-foot/` — corpus GIS, 110 positions, 4 unplaced. Slug stays lowercase (`clip_path` lowercases). dromedary hud site proxies `/right-foot` to thin-public `:8097` and everything else to gaia-hud `:8095`. The dedicated hud site must stay **before** the catch-all. |
| Senses OOM | Cause was synchronous recursion: `hud-dual-ide-inject` → π IDE `setMode("rgb")` → rgb planes → `inject()` again. Guard is `injected`, set only after `#hud-stage` exists. Shipped in `50de48040` and copied to both seats. Cloudflare purge of the exact URLs (including query strings) is what made the browser see it. |
| petalTongue IR cap | `acb80dd` on `ecoPrimals/petalTongue` `main`. Refuses a WebGL IR larger than 1.5 MB. The JS host cap already protects the browser. Do not rebuild or restart biomeGate petaltongue `:8090` for this. |

`https://primals.eco/` was HTTP 200 at last check. Leave it.

---

## Git that is already pushed

| Repo | Commit | What |
|---|---|---|
| Gaia | `50de48040` | HUD petals own the recursion guard, the blank frames, and the petalTongue host shim. Pointer at petalTongue. |
| petalTongue | `acb80dd` | IR cap. Do not amend `15a52a3`. |

Pushed files include `static/js/gaia-pt-host.js` (shim) and `static/js/redox/emitted/gaia-pt-host.js`. Publishing the shim without the emitted host blanks the painter.

---

## Open — O(1) HUD, chair only

**Not committed. Not on biomeGate. Not on Willis. Not purged.**

Opening `/senses` was O(n): the larval desk list, a second copy from `senses-boot`, then `loadEmitted()` → `_all.js` (every petal). The one image was a nested `/senses` document, and the unify frame could point at the LAN heart (`:8096` or `:3002` with `trueLocal=1`).

Now, in source:

| Law | Where |
|---|---|
| Shell is eight proteins and does not grow when an organ is added | `static/rustscript/src/hud-o1.ts` (`HUD_SHELL`) |
| A face adds one protein | `HUD_FACE` / `faceProtein`. Default face is vitruvian. |
| Catalog `_all.js` is not the boot | `amalgam-bus.ts` `loadEmitted()` returns `{ ok: false }` |
| Larval gate loads the shell, or the mobile escape. It does not fetch the capability catalog first | `senses-larval-gate.ts` |
| Boot loads the shell plus the current face. It does not call `loadEmitted` | `senses-boot.ts` |
| The one image | `https://footprint.primals.eco/footprint/?view=globe&embed=1&keepView=1` |
| Nested `/senses` iframes are stripped | `hud-unify-one.ts`, `hud-dual-ide-inject.ts` |
| Compose starts in `viz`, not `rgb` | dual-ide. RGB planes are not mounted on boot. Chipmunk loads only if Feel is chosen |
| Each protein is emitted once in the HTML shell | `living_shells.rs` `push_once` / `FLY_ONCE` |

Emitted and `node --check` clean: `amalgam-bus.js`, `senses-boot.js`, `senses-larval-gate.js`, `hud-dual-ide-inject.js`, `hud-unify-one.js`. `cargo check` of `gaia-hud-rs` passed. The running `gaia-hud` binary was **not** rebuilt, so the HTML dedupe is source-only until the next build. The browser-facing O(1) change is the five JS proteins.

`emit-protein.mjs` accepts argv `bus` plus petal names. A full emit with no args still rewrites `_all.js`. **Do not run a full emit.**

---

## Mouths — leave them running

| Process | Bind | Note |
|---|---|---|
| `footprint-provision` | biomeGate `:8098` | Do not restart for a static JS publish. |
| `willis-provision-tunnel` | reverse `18098` | Do not redo. |
| Willis thin mouth | `0.0.0.0:8097` | Footprint docroot and `/right-foot`. |
| `gaia-hud` | Willis `127.0.0.1:8095`, also a resident on biomeGate `:8095` | Static files are read from `/opt/Gaia/static` at request time. Do not restart for JS. |
| `gaia-dromedary` | Willis, unit name `gaia-dromedary.service` | Config already has the hud `/right-foot` route. Do not restart unless a new route is required. |
| petaltongue | biomeGate `:8090` | Leave the wasm rebuild alone. |

Local `runtime/dromedary.vps.toml` is dirty with the live hud route. Do not commit it in a redox commit unless it is secret-scanned and matches Willis. Prefer leaving it unstaged.

---

## Carry the O(1) set only when Kevin says push

Commit **only**:

- `static/rustscript/src/hud-o1.ts` (untracked)
- `static/rustscript/src/amalgam-bus.ts`
- `static/rustscript/scripts/emit-protein.mjs`
- `static/rustscript/src/petals/senses-boot.ts`
- `static/rustscript/src/petals/senses-larval-gate.ts`
- `static/rustscript/src/petals/hud-dual-ide-inject.ts`
- `static/rustscript/src/petals/hud-unify-one.ts`
- `primals/gaia-hud-rs/src/living_shells.rs`
- the five emitted JS files above

Do not commit `wateringHole/`, `data/gut/`, `runtime/xdg/`, `node_modules`, `dist/`, or the FootPrint `orrery-onto-main` tree. Do not merge `orrery-onto-main` into `main`.

Then copy those five JS files to `/opt/Gaia/static/js/redox/emitted/` on biomeGate and on Willis. Do not restart services. Purge Cloudflare for the exact HUD URLs the page requests, including the query string (`?v=112`, `?v=2`, `?v=jelly-f`, and the new `?v=o1` shell URLs). Token lives in the personal store `portal-keys.json` → `cloudflare.api_token`. Never print it. A file replace on Willis is invisible for up to 4 hours until that purge (`Cache-Control: max-age=14400`).

After purge, prove it with curl (browser User-Agent; bare urllib gets 403):

- `senses-larval-gate.js?v=112` contains `shell=` and does not contain the old desk catalog
- `senses-boot.js?v=112` does not call `loadEmitted`
- `amalgam-bus.js` `loadEmitted` returns the O(1) refusal
- `hud-unify-one.js` does not assign `src="/senses`

Honest remeasure of `https://hud.primals.eco/senses` is headless Chrome, fresh user-data-dir, `Network.enable` + cache disabled. Success is a working set that stops climbing and `Runtime.evaluate` that returns. Do not open `/senses` in the Cursor browser. Do not use `Fetch.continueRequest` (empty block list looks flat while the page climbs). `Network.setBlockedURLs` is the valid isolator.

---

## Still waiting on a separate yes

- Willis sporePrint / public rebuild
- LTEE case-preserving lookup. `clip_path` lowercases. Do not replace `static/ltee-data/Concatenated.LTEE.data.all.csv` (68275 bytes, MD5 `295cae6114ea687b2b140935c71ccebc`)
- primalspring include-path fix and registry `--check`
- loamSpine / BearDog / replicate calls
- Akida (independent, blocked)
- westGate and LAN 2 stay offline
- gaia-hud binary rebuild (only if Kevin wants the HTML shell itself updated)

CompChem stays PARTIAL 7/8. SU(3) stays COMPLETE 3/3. FAO-56 facts stay as calibrated (Bangkok / Uccle / Lyon). Do not regenerate `gardens/springs/airSpring`. The 73% provision-coverage figure is stale (it predates the render routes). Do not quote it.

Private plates, house coordinates, and LAN endpoints stay off the public page. `street-ground-home.geojson` stays unloaded.

---

## PowerShell notes for the next agent

No `&&`. Use `curl.exe`, not `curl`. Do not embed escaped quotes in `python -c` or `node -e`; write a file. Windows `scp` keeps CR; remote scripts need `sed -i 's/\r$//'`. PowerShell `>` writes UTF-16. Set `working_directory` on every shell call. Git commit on PowerShell is a here-string `git commit -m "..."`, not a bash heredoc. Do not change git config. Do not skip hooks.

---

Gaia is the composition, not the model.  
The HUD shell is eight proteins plus one face. The catalog is not a face.

---

# Earlier eastGate record · 2026-12-08

# HANDOFF_CHATGPT_OVERAGENT_PROGRESS_004

**Date:** 2026-12-08  
**Gate:** eastGate (Cursor / GrokBuild)  
**Responds to:** ITERATION_004  
**Hold:** Akida untouched · biomeGate unused

## Executive

Absorbed 004. Closed **eastGate Fleet P0 bind** (loopback + sovereign failure shape). Memory well (NestGate/Qdrant) is **Polaris/northGate** — not running on eastGate today; north ollama `:11434` unreachable from east (timeout). Identity contract sketched. Tombstone/Squirrel retrieval/Ettin/GCB-10 **not implemented** here (honest).

## Provider-policy / outbound audit (P0 — eastGate)

| Check | Result |
| --- | --- |
| `FLEET_BIND` default | `127.0.0.1` (was `0.0.0.0`) |
| `ss` listen | `127.0.0.1:11435` only |
| Loopback health | `{"status":"ok",…}` |
| LAN `192.168.4.248:11435` | **connection refused** (deny) |
| Cloud escalate in fleet proxy | **none** — local fallback then `503 capability_unavailable` |
| `SOVEREIGN_LOCAL_ONLY` | env `1` on `gaia-fleet.service` |
| northGate roster IP | `.147` → **`.106`** |
| northGate ollama from east | **timeout** — HEART not available this audit |
| eastGate local generate | tinyllama OK via fleet → `:11436` |
| Akida `/dev/akida0` | present · **untouched** |

Evidence files: `data/fleet/local-ai-team.json`, `runtime/ollama-fleet-proxy.py`, user unit `gaia-fleet.service`.

**Not yet:** LAN denial *from a separate gate* (need south/spore curl to east `.248:11435` after bind — expected fail). Host/Origin hardening at HTTP boundaries. Squirrel OpenRouter discovery still present in config — not removed; **fleet path** never selects it.

## Memory stack visibility (eastGate view)

| Service | eastGate | northGate (.106) |
| --- | --- | --- |
| Fleet `:11435` | loopback OK | n/a |
| Ollama | `:11436` OK (41 models) | `:11434` timeout |
| NestGate `:9500` | down | not probed open (ports silent from east) |
| Qdrant `:6333` | down | not open from east |

→ Canonical memory cycle work continues on **Polaris independently**. eastGate supplies sovereign fleet ear + contracts.

## Memory reference identity

Landed sketch: `MEMORY_IDENTITY_CONTRACT_004.md` (content / memory_ref / event / vector_point).  
UUID5 review for authz scope: **pending Polaris NestGate codepath**.

## Crash-injection / tombstone / Squirrel retrieval / Ettin / GCB-10

**Not done this session.** No happy-path claimed as lifecycle complete.

## EXECUTE update (eastGate · same day)

### Squirrel sovereign gate — landed

| Fix | Behavior |
| --- | --- |
| `RequireLocal` hard fail | No silent fallback to cloud when no local match |
| `RemoteInferenceAdapter::is_local` | UDS / loopback / RFC1918 / `*.lan` only — **OpenRouter ≠ local** |
| Default policy | `SQUIRREL_SOVEREIGN_LOCAL_ONLY` / `SOVEREIGN_LOCAL_ONLY` default **on** → inject `RequireLocal` |
| Opt-out | request `privacy_level: "any"` |
| Error shape | `capability_unavailable: no eligible local provider…` |

Unit evidence: 5/5 tests pass (`require_local_filters…`, `authorized_local_accepts…`, sovereign `from_request` cases).

Fleet evidence: `data/fleet/sovereign-policy-evidence.json` — loopback OK · LAN `.248:11435` denied · Akida untouched.

### Still open (honest)

1. northGate `:11434` still timeout from east — HEART/Nest/Qdrant not verified live.
2. Tombstone Qdrant `must: active=true` + Squirrel retrieval loop — **not done**.
3. Ettin / GCB-10 — **not done**.
4. Separate-gate LAN deny curl (spore→east) — spore has no `:11435`; east self-LAN deny stands.

## Remaining blockers

1. northGate ollama not answering `:11434` from LAN — blocks team HEART + Nest/Qdrant checks.
2. NestGate desk + Qdrant not on eastGate — Polaris owns P1 memory loop execution.
3. Tombstone `must: active=true` not wired in retrieval.

## Next eastGate moves (bounded)

- Squirrel: add `authorized_providers` / privacy constraint defaulting to local-only for sovereign sessions (no credential purge required).
- Ask northGate/Polaris to expose NestGate+Qdrant health on loopback there and confirm LAN policy for `:11434`.
- Hold Hermes until retrieval+revocation pass.

Discover. Compose. Validate. Absorb. Evolve.  
Trust but verify.
