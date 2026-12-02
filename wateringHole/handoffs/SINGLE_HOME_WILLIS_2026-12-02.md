# SINGLE HOME — Willis deploy (2 Dec 2026)

Desk law already in `FORGE/ecoPrimals/wateringHole/foundations/SINGLE_HOME.md`.

## This gate job — DONE (public)

Live door on Willis is **`/opt/Gaia/runtime/dromedary.vps.toml`** (not gardens `dromedary.toml`).
This dromedary build does **not** expand `{uri}` — concrete targets + `/forge` subroute.

### Change

- `sporeprint.primals.eco` → 308 `https://protokarya.github.io/sporePrint/`
- `nestgate.io` / `www.nestgate.io` → 308 `https://ecoprimals.github.io/nestgate.io/`
- `/forge` → 308 `https://ecoprimals.github.io/nestgate.io/forge/`
- `mcp` / `api` / `agent`.nestgate.io stay proxied to gaia-hud
- nestgate apex removed from Gaia paint host list
- **No** Pages CNAME orange-cloud (avoids prior sporeprint loop class)

### Faces stamped (origin 308 verified)

- SYD `170.64.190.68`
- FSN `2.28.141.35`
- ATL `155.138.203.137`
- VA `40.160.96.29`

### NRT hold

- NRT `108.160.128.29` still returns **paint 200** / stale plasmid (SSH flaky; not stamped for GAIA@HOME).
- **2026-12-02 evening:** NRT A + AAAA removed again from CF for `hud.primals.eco`, `www.primals.eco`, and related apex AAAA — they had crept back onto `hud` and were poisoning CF with old `membrane-earth.js` + HTML catch-release for new static paths.
- Re-add NRT to CF only after direct stamp shows origin 308 **and** athome/static plasmid matches SYD.

### Local sources

- `runtime/dromedary.vps.toml` (deployed)
- `runtime/dromedary.toml` + `FORGE/protoKarya/Gaia/runtime/dromedary.toml` aligned (no literal `{uri}`)

## Verify (2026-12-02 public)

| URL | Result |
|-----|--------|
| https://protokarya.github.io/sporePrint/ | 200 Zola docs |
| https://ecoprimals.github.io/nestgate.io/forge/ | 200 FORGE taxonomy |
| https://sporeprint.primals.eco/ | 308 → Pages sporePrint |
| https://nestgate.io/ | 308 → Pages nestgate |
| https://nestgate.io/forge | 308 → Pages `/forge/` |
| https://mcp.nestgate.io/ | 200 proxied (still Gaia membrane) |

Do not force-push. Do not delete fossils. Do not publish unpublished Kenshi history.
