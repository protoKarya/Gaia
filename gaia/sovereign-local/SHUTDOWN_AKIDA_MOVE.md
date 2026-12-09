# Shutdown · pull Akida · seat biomeGate

**Stamp:** 2026-12-08 · ready for Kevin metal move

## Live probe (desk)

| Chassis | Akida `1e7c:bca1` | Notes |
|---|---|---|
| **Polaris** | Not in Windows PnP | You say wired — treat **physical slot** as truth; shutdown before pull |
| **eastGate `.248`** | **STILL LIVE** `@ 0000:07:00.0` `/dev/akida0` | Separate card or donor still seated — do **not** yank eastGate unless that is the one you mean |
| **biomeGate `.114`** | **empty** | Pack waiting at `/root/akida-inject` · SSH `ssh biomegate` OK |

## SSH (resolved)

```powershell
ssh biomegate
# root@192.168.4.114 · IdentityFile ~/.ssh/id_ed25519_vps
```

Wrong key / password spam caused the earlier flaky closes — LAN wateringHole was fine.

## Before you shut Polaris down

1. Quit Comfy / heavy GPU jobs if sharing the same power domain as the slot.  
2. **Full Shutdown** (not Restart).  
3. Pull the AKD1000 from Polaris.  
4. Seat in biomeGate x1+ slot · IOMMU on · power biomeGate.  

## After biomeGate boots

```bash
ssh biomegate
/root/akida-inject/scripts/biomegate-akida-bringup.sh /root/akida-inject
# expect: lspci -d 1e7c: + akida enumerate + akida verify
```

Paste `akida enumerate` back here.

## Squirrel env (string fix)

Use **no `/v1`** for discovery:

```powershell
[Environment]::SetEnvironmentVariable('LOCAL_AI_ENDPOINT','http://127.0.0.1:11435','User')
```

OpenAI clients still use `http://127.0.0.1:11435/v1`.
