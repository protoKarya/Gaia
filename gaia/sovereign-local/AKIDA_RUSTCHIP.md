# Akida AKD1000 · rustChip

**Canonical move doc:** `SHUTDOWN_AKIDA_MOVE.md`  
**Pack on nest:** `inject/akida-biomegate/`  
**Pack on heart:** `/root/akida-inject` (already scp’d)

## Seat truth (probe 2026-12-08)

| Chassis | Akida |
|---|---|
| Polaris | Not in Win PnP — physical pull pending (Kevin) |
| eastGate | LIVE `0000:07:00.0` `/dev/akida0` · rustChip OK |
| biomeGate | Empty · bring-up ready |

## Bring-up (after seat)

```bash
ssh biomegate
/root/akida-inject/scripts/biomegate-akida-bringup.sh /root/akida-inject
```
