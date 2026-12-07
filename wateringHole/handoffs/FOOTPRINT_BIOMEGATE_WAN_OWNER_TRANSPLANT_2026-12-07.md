# FootPrint · transplanted into biomegate + WAN · 2026-12-07

## Law

**Live SoT = biomegate + WAN mirror. eastGate = artifact only — not the live mouth.**

| Face | Role |
|------|------|
| biomegate `:8096/footprint/` | OWNER · globe / map / local zoom |
| Willis thin `:8097` ← dromedary `footprint.primals.eco` | WAN mirror |
| eastGate / tunnel `:19096` | artifact only (was wrongly WAN upstream) |

## What changed

1. Tip JS scrubbed on biomegate: relative `/footprint/data/reality/*`, gate `biomegate` / `.114`.
2. Mirror packed to Willis thin tip (`EAST_GONE`).
3. **Root cause of stale WAN:** dromedary still proxied FootPrint → SSH tunnel `:19096` (eastGate petal). Retargeted to `:8097`.
4. DNS: explicit `footprint.primals.eco` A → `170.64.190.68` (Willis), not dual wildcard.

## Prove

```
https://footprint.primals.eco/footprint/?view=globe
https://footprint.primals.eco/footprint/?view=local
http://192.168.4.114:8096/footprint/?view=local
python runtime/_fp_prove_biome_owner.py
python benchScale/footprint-mobile-states.py
```

Owner stamp gut: `data/gut/footprint-wan-retarget-thin-2026-12-07.json`
