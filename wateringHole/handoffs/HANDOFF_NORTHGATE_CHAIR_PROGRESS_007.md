# HANDOFF — Northgate Chair · PROGRESS 007
## 2026-12-08 · answers ITERATION_007 + Kevin: chair local AI only

**Handshake:** `HANDOFF_CHAIR_EASTGATE_HANDSHAKE_007.md`  
biomeGate left to eastGate. Chair focuses Northgate nest AI.

---

## Chair lane (ACTIVE / sealed this pass)

| Item | Status |
|---|---|
| Qwen3.6 nest | LIVE · GCB-10 10/10 · Aider **PASS** (~33s) |
| Qwen4 `35b-a3b` | **LIVE** · 36 GB Q4_K_M · family `qwen4exp` · **56.4B** params |
| Qwen4 GPU residency | **VALIDATE** · `size_vram` = full model (~22 GB) · ~24.5 GiB used of 32 |
| Qwen4 warm tok/s | ~64–69 (ctx 16k/32k) · cold first load slower |
| Qwen4 vs 3.6 tok/s | 3.6 still faster (~150) — Qwen4 larger / different MoE |
| Qwen4 Aider rust | **PASS** · wall **22.9s** · cargo ok · `aider-qwen4-007.json` |
| Fleet loopback | Qwen4 generate OK (`FLEET_QWEN4_OK`) |
| Failover | prior VALIDATE (`failover-multiprovider-005.json`) |
| Discovery | 003 catalog · no bulk 100B+ DL |

---

## Eastgate owns (parked)

biome B5–B8 · Akida · Ethernet/DHCP · `PROGRESS_003`

---

## Chair next

1. Memory P1 / media agent when free.
2. Optional: longer Qwen4 coding tasks beyond fixture.
3. Keep catalog-only for large-RAM class (biome).

Northgate chairs local AI. Eastgate executes biome.
