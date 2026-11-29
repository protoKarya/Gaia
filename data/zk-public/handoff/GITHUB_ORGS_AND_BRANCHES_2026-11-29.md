# GitHub Orgs, Dual-Published Repos & Live `eastgate/*` Branches (2026-11-29)

## 1. Five Clean `eastgate/*` Branches Pushed UP to GitHub Today
All local work from `eastGate` is now pushed onto clean, non-destructive branches on GitHub (zero force-push, `main` untouched, zero secrets) so `northGate` can `git fetch`, review, and merge directly on GitHub while `eastGate` keeps working:

| Repo (GitHub) | Pushed Branch | Commit | Contents |
|---|---|---|---|
| `https://github.com/ecoPrimals/biomeOS` | `eastgate/gaia-ide-ecobin-2026-11-29` | `0078f5e5` | Full `gaia-ide` ecoBin: absorbed 18 pure-Rust HUD modules + 39 HUD/Redox assets + `lithoSpore` BLAKE3 `validate`/`doctor` + Windows cross-build + `Cargo.lock` (`75/75` unit tests PASS, `sourdough validate ecobin` PASS) |
| `https://github.com/ecoPrimals/hud` | `eastgate/ide-mesh-braid-2026-11-29` | `91048f44` | `site/public/ide.html` 61.8% HUD / 38.2% chat desk braid + 12-gate petalTongue mesh bar |
| `https://github.com/ecoPrimals/plasmidBin` | `eastgate/mesh-manifest-2026-11-29` | `752fa624` | 12-gate `ecosystem_manifest.toml` (7 enrolled, 5 offline) for `petaltongue /api/gate-mesh` |
| `https://github.com/protoKarya/Gaia` | `eastgate/hud-static-sync-2026-11-29` | `cceba1f8` | Untracked `/opt/Gaia/primals/gaia-hud-rs/` source (25 `.rs` modules) + updated Redox HUD `static/` HTML/CSS/JS/JSON (zero secrets, zero `culture.jsonl`, zero binaries) |
| `https://github.com/ecoPrimals/wateringHole` | `eastgate/lineage-v2-2026-11-29` | `578283c51` | Local `LP-01` commits (Capability Wire Standard: identity key v2 + lineage certificates v2, chains, `lineage.enroll`) ready to unify into `e3e9f1a34` |

---

## 2. Full GitHub Org Audit — Dual-Published Repos & Forks to Resolve

Seven GitHub namespaces are active (`ecoPrimals`, `protoKarya`, `sporeGarden`, `syntheticChemistry`, `amicusContra`, `defendDetroit`, plus personal user `ecoPrimal`). Many repos are currently **dual- or triple-published** across them:

### A. Security Alert — Check Immediately
- **`bluegate-tenancy`**:
  - `ecoPrimal/bluegate-tenancy` -> **PRIVATE**
  - `ecoPrimals/bluegate-tenancy` -> **PRIVATE** (fork)
  - **`amicusContra/bluegate-tenancy`** -> **PUBLIC (`isPrivate: false`)**, pushed `2026-11-28T18:26:38Z`! Verify whether that was intentional or should be made private/archived.

### B. Triple-Published Repos (Pick ONE Canonical Home & Archive/Redirect the Duplicates)
| Repo | Currently Exists In | Recommended Canonical Home |
|---|---|---|
| `dromedary`, `sourDough` | `ecoPrimals/` + `ecoPrimal/` (local remotes still point at `ecoPrimal/`) | `ecoPrimals/` (core primals) |
| `wateringHole`, `whitePaper`, `fossilRecord`, `hypothesis` | `ecoPrimals/` + `ecoPrimal/` (both pushed Nov 28!) | `ecoPrimals/` |
| `lithoSpore`, `cellMembrane`, `projectNUCLEUS`, `projectFOUNDATION`, `esotericWebb`, `initioChem`, `metalForge`, `helixVision`, `blueFish` | `sporeGarden/` + `ecoPrimals/` + `ecoPrimal/` | `sporeGarden/` (or `ecoPrimals/` for `cellMembrane`/`projectNUCLEUS`) |
| `ludoSpring`, `benchScale`, `agentReagents`, `rustChip`, `coralForge`, `airSpring`, `wetSpring`, `neuralSpring`, `hotSpring`, `healthSpring`, `groundSpring`, `primalSpring` | `syntheticChemistry/` + `ecoPrimals/` + `ecoPrimal/` | `syntheticChemistry/` (note: `northGate` already unified `ludoSpring` into `syntheticChemistry/ludoSpring` at `9c0f2bd`!) |
| `tuebor` / `tuebor-local` / `tuebor-repo` | `amicusContra/` + `defendDetroit/` + `ecoPrimals/` | `amicusContra/tuebor` (canonical) or `defendDetroit/tuebor` |
| `inkFish`, `octoPus`, `footPrint`, `tideGlass` | `protoKarya/` + `ecoPrimal/` (+ `ecoPrimals/` for `footPrint`/`tideGlass`) | `protoKarya/` |
| All 15 other primals (`biomeOS`, `bearDog`, `songBird`, `squirrel`, `petalTongue`, etc.) | `ecoPrimals/` (LIVE, Nov 28) + `ecoPrimal/` (STALE, Nov 23) | `ecoPrimals/` (archive stale `ecoPrimal/` mirrors!) |

### C. Local `infra/*` Repos With No GitHub Remote Yet (Already Have Matching Repos in `ecoPrimals/`)
Local directories `infra/{campfire-site,cns,galaxy,hooks,membrane,mesh,scripts,signal}` have `no-gh-remote`, even though `ecoPrimals/infra-{campfire-site,cns,galaxy,hooks,membrane,mesh,scripts,signal}` already exist on GitHub (pushed Nov 17). Wire their `origin` remotes or fold them cleanly into `ecoPrimals`.

### D. Upstream Forks / Stale Local Branches to Note
- `springs/brainchip_devhub` is on branch `rust-deployment` (remote `ecoPrimal/brainchip_devhub`, fork).
- `springs/brainchip_models` is on branch `rust-parsing` (remote `ecoPrimals/models`).
- `springs/coralForge` is detached `HEAD` (remote `ecoPrimal/coralForge`, while `syntheticChemistry/coralForge` was updated Nov 28!).
- `springs/ludoSpring` is `106` commits behind `syntheticChemistry/ludoSpring` (`9c0f2bd unify: one tree for ludoSpring`). Ready for `eastGate` to fast-forward pull once `northGate` finishes unification!
- `gardens/bonsai-bt-upstream` is `1` commit ahead of upstream `Sollimann/bonsai` (sandbox observation — do not push upstream).
- `ecoPrimals/biomeOS` still has a legacy `master` branch alongside `main`.
- `ecoPrimals/hud` has `gh-pages` alongside `main` (pushed `2026-11-29T13:22:20Z` alongside `ecoPrimals/nestgate.io`).
