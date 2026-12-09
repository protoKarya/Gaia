# EXECUTE · biomeGate LIVE · 2026-12-05

**Intent:** stop waiting — deploy NUCLEUS + water mouth onto biomeGate now.

---

## Done

| Step | Result |
|------|--------|
| Musl NUCLEUS pulled | eastgate `~/.local/share/ecoPrimals/plasmidBin/primals/x86_64-unknown-linux-musl/` → stage + USB + `/opt/biomeOS/primals` |
| USB remelt | `D:\` **LITHOSPORE** · 9 ELF incl. full core NUCLEUS |
| SSH enroll | polaris `id_ed25519_vps` → biomegate root `authorized_keys` (via eastgate hop) |
| Direct SSH | `root@192.168.4.114` works |
| Hardware | **RTX 3090** · **121 GB** RAM · 64 CPUs · 841G zfs root |
| Ollama | installed · `OLLAMA_HOST=0.0.0.0:11434` · tissue `qwen2.5:7b-instruct` |
| Primals | beardog READY · songbird · nestgate · squirrel · toadstool · skunkbat · loamspine · rhizocrypt sockets under `/run/biomeos` |
| Family seed | `/opt/biomeOS/.family.seed` created for BTSP |

## Hardening landed

- UFW **11434/tcp** opened · polaris can `curl http://192.168.4.114:11434/api/tags`
- systemd units: `biomeos-{beardog,songbird,nestgate,squirrel,toadstool}` enabled
- Tissue smoke: **`GATE_OK`** from `qwen2.5:7b-instruct` on the 3090

## Still sharpening

- songbird may flap on port 7700 if stale bind — check `systemctl status biomeos-songbird`
- GDM still “active” (pre-login UI) — SSH/services fine underneath
- Alpine LiveSpore boot upgrade optional (stick already full musl NUCLEUS)
- Date-tag tissues (house law) · water fleet enmesh biomegate into polaris `:11435`

## Commands

```powershell
ssh biomegate   # HostName 192.168.4.114
curl http://192.168.4.114:11434/api/tags
```
