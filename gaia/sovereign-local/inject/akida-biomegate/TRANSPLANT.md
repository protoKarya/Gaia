# AKD1000 transplant · → biomeGate

See also: `../../SHUTDOWN_AKIDA_MOVE.md`

## Pack

Already on biomeGate: **`/root/akida-inject`**

| Path | What |
|---|---|
| `bin/akida` | rustChip CLI |
| `rustChip-src.tgz` | rebuild CLI/ko for biomeGate kernel |
| `udev/99-akida-pcie.rules` | `/dev/akida*` 0666 |
| `ko/` · `ko-src/` | donor module + sources |
| `scripts/biomegate-akida-bringup.sh` | one-shot |
| `zoo/minimal_fc_smoke.fbz` | smoke model |

## SSH

```powershell
ssh biomegate   # id_ed25519_vps · fixed 2026-12-08
```

## Sequence

1. Shutdown Polaris · pull card (confirm you’re not pulling eastGate’s live card by mistake).  
2. Seat biomeGate · power on.  
3. `ssh biomegate`  
4. `/root/akida-inject/scripts/biomegate-akida-bringup.sh /root/akida-inject`  
5. Paste `akida enumerate` back to Cursor.

## After green

Stamp `data/gut/biomegate-npu-topology.json` · point NPU consumers at biomeGate · leave eastGate’s card alone unless it was the donor.
