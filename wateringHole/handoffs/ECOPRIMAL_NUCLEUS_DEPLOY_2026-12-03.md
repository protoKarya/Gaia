# ECOPRIMAL NUCLEUS deploy — 2026-12-03

**Law:** polaris stages · mesh publishes · gates follow

- generated: `2026-12-03T19:30:21.5816327Z`
- host: `POLARIS` · family `gaia-pi` · node `polaris`
- bins ok: **21** · miss: **0**
- pack: `ecoprimal-nucleus-windows-x86_64-20261203.zip`
- depot: `depot/ecoprimal-nucleus/windows-x86_64/`

## Channels

1. GitHub release asset (protoKarya/Gaia or ecoPrimal/Gaia)
2. Forgejo eastgate remote push (manifest + scripts)
3. Direct inject → gate `plasmidBin/primals/`
4. Pony Express mesh announce

## Gate follow

```powershell
powershell -NoProfile -File scripts\deploy-ecoprimal-gate.ps1 -GatePath <gate-root>
```

Or unpack zip into `plasmidBin/primals/` then boot `biomeos` Full · family `gaia-pi`.

## Windows redox (in this biomeos stamp)

- pid-first readiness (no 10s×N UDS false WARNs)
- tarpc TCP sidecar + `.tarpc.port`
- topology.rescan prefers TCP `:31415`

*lub-DUB*
