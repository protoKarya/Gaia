# Daily driver redox — polaris / GAIA@HOME → FULL NUCLEUS atomics

**Law:** local is the nucleus · gates follow · Steam is water · biomeOS is pipes · no boundary.

## What “worked” today

| Thread | State |
|--------|--------|
| Steam Frame / Stalker | portrait residue fixed · Alt+Enter · ini locked 2560×1440 · `steam://run/…//-ResX…` |
| HUD UNIFY ONE | Earth ⟂ FootPrint ⟂ feel ⟂ STEAM LOCAL inside Steam Frame IMAGE |
| Ollama | RTX **5090** · CUDA 12.0 · 31.8 GiB · default_ctx 32768 |
| GAIA@HOME | WATER + AMOEBA mesh alive · Public Key Tamison |
| NUCLEUS Full | 13 primals registered · ACTIVE · Neural API `:31415` · Coordinated Tower |
| **ecoPrimals depot** | **21/21** windows-x86_64 staged · deployable |

## Windows redox (not failures → fixed / clarified)

| WARN in log | Meaning / redox |
|-------------|-----------------|
| `socket did not appear within timeout` | Was expected on TCP/Windows. **Now skipped**: pid-first readiness, no 10s×13 UDS wait. |
| `tarpc Unix transport unavailable on Windows` | **Wired**: TCP sidecar binds `127.0.0.1:0`, writes `.tarpc.port` for clients. |
| `BTSP tunnel … within 30s` | Bootstrap race · capabilities still register after wait |
| `Neural API rescan … unix:// timed out` | **Prefer TCP `:31415`** on Windows for topology.rescan |
| `Discovery provider socket not found` | Same TCP mode · songbird ACTIVE anyway |

Do **not** treat legacy sock WARNs as “NUCLEUS dead.” Check ACTIVE transitions + `:31415` + `:11434`.

## FULL NUCLEUS deployable bins

```text
depot/ecoprimal-nucleus/windows-x86_64/   ← 21 atomics + NUCLEUS_BINS.json
```

Stage / refresh (Windows PowerShell — not `pwsh`):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\stage-ecoprimal-bins.ps1 -AlsoRefreshPlasmid
```

- Refuses stubs (<512 KiB) except skin micros (`gaia-pin`, `gaia-gpu-watch`, `gaia-hands` ≥64 KiB).
- Prefers newest release `.exe`, falls back to sourdough / plasmid.
- Running primals lock plasmid copies → depot still fills; re-run `-AlsoRefreshPlasmid` after stop to refresh `plasmidBin`.
- Writes `NUCLEUS_BINS.json` + `README.md`.

### Gate follow

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\deploy-ecoprimal-gate.ps1 -GatePath D:\gates\eastGate
```

Or manual:

1. Copy `depot/ecoprimal-nucleus/windows-x86_64/*` → gate `plasmidBin/primals/`
2. Boot `biomeos.exe` Full · family `gaia-pi`
3. eastGate / ironGate / deckGate / frameGate inherit the same atomics pack
4. Linux musl pack: stage from `data/sourdough-ball/northgate-plasmid/primals/x86_64-unknown-linux-musl` when needed

## Daily driver checklist (polaris)

1. **Brain** — Ollama CUDA 5090 up (`:11434`)
2. **NUCLEUS** — `biomeos` Full · Neural API `:31415` listening
3. **Water** — Steam client alive · Remote Play · no kill-to-relaunch
4. **Pipes** — AMOEBA / RustDesk relay eastGate
5. **Skin** — HUD `dual-ide.htm?mode=rgb` · UNIFY ONE · STEAM LOCAL
6. **Bins** — `stage-ecoprimal-bins.ps1` exit 0 · `count_miss: 0`

## Next solidify (ordered)

1. ~~Wire tarpc TCP on Windows~~ · done
2. ~~Shorten socket-wait on Windows~~ · done (pid-first)
3. ~~Rebuild polaris `biomeos-unibin` + restage~~ · `biomeos.exe` 14.97 MB · 2026-12-03
4. Publish musl pack for steamGate / linux gates
5. BTSP bootstrap: wait for beardog+songbird ACTIVE before 30s tunnel claim
6. Soft-restart NUCLEUS to pick up redox biomeos (no Steam kill) — sock WARNs gone on next boot
7. After full stop: `-AlsoRefreshPlasmid` to wipe leftover stub bare names (e.g. old `toadstool` 166KB)

*lub-DUB · polaris · gaia-pi*
