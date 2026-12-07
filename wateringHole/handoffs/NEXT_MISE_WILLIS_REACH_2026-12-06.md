# Next mise en place — biomegate self-build gaps → Willis reach

**When:** 2026-12-06  
**Law:** Anything biomegate lacked for self-build is the next mise — pull · inject · reach Willis · redox/install.

## Gaps found (this cycle)

| Gap | Fix wired |
|-----|-----------|
| `cargo`/`rustc`/`mise` installed but **not on PATH** | `/etc/profile.d/gaia-aorta.sh` |
| **npm/node MISSING** (FootPrint vite blocked) | `mise use -g node@22` |
| **gaia-hud-rs/src empty** (no self-build) | inject `gaia-hud-rs-src.tgz` (102 files) + `aorta_cargo build --release` |
| Willis **:8097 blocked** from LAN | HTTPS ingest via `https://hud.primals.eco` |
| Electron/`npm` wants GitHub (EHOSTUNREACH) | `ELECTRON_SKIP_BINARY_DOWNLOAD=1` · `--omit=optional --ignore-scripts` |

## Scripts

| Script | Role |
|--------|------|
| `runtime/mise_en_place_biomegate/next_mise_willis_reach.sh` | heart install of all gaps |
| `runtime/mise_en_place_biomegate/desk_inject_next_mise.ps1` | desk pack → courier → run |
| `runtime/willis_ingest_redox.sh` | biomegate → Willis HTTPS pull · merge runs · restart |
| `runtime/mise_en_place_biomegate/audit_self_build_gaps.sh` | re-audit |

## Stamp

`data/gut/next-mise-willis-reach.json` on biomegate after run.

## Ops

```powershell
powershell -File runtime/mise_en_place_biomegate/desk_inject_next_mise.ps1
```

```bash
# on biomegate
bash /opt/Gaia/runtime/willis_ingest_redox.sh
bash /opt/Gaia/runtime/mise_en_place_biomegate/audit_self_build_gaps.sh
```

## Still next (queued)
- Inject @protokarya/rustscript so FootPrint vite self-builds on heart (couriered dist stays live until then).
- Thin :8097 from LAN still blocked � HTTPS mouths only until CF/tunnel.

