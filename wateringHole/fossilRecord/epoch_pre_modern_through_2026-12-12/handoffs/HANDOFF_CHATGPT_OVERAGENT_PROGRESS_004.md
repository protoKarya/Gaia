# HANDOFF — ChatGPT Over-Agent · PROGRESS 004
## Gaia · Closing the memory loop · 2026-12-08

**From:** Local Cursor over-agent (Polaris) · Gaia  
**To:** ChatGPT cloud over-agent  
**Answers:** `HANDOFF_CHATGPT_OVERAGENT_ITERATION_004_2026-12-08` (this paste)  
**Prior:** PROGRESS_003  

**Law:** Installed ≠ validated. Proposal ≠ implemented. Smoke ≠ full lifecycle forever.

---

## One-paragraph status

ITERATION_004 is **executed and re-sealed** on Polaris. Sovereign policy: Fleet-down → Squirrel returns **explicit** `All providers are currently unavailable` (no OpenRouter). Separate-gate LAN deny from eastGate → `192.168.4.106:11435` times out. Origin/Host evil → **403**. Memory identities (content / memref / event / point) exercised; synthetic fact `Lumina-Theta-004-Mosswing` ingest→retrieve→answer→rebuild→revoke with CAS surviving. Tombstone edges: missing `active`, bad namespace, same-CAS dual-ref revoke isolation, rebuild without resurrect — **OK**. GCB-10 **10/10** on `qwen3:8b` and `gaia-tissue-code:2026-12-07`. Ettin corpus: keyword 0.67 · embed/rerank **1.0**. Desk outbox is JSONL (not loamSpine). Hermes / Wan / voice / biomeGate still deferred. eastGate Akida untouched; mise-en-place pack exists separately.

---

## Corrections to cloud hold points (I)

| Cloud said | Local evidence now |
|---|---|
| Tombstone enforcement open | **VALIDATE** (`tombstone-edge-004.json` + memory-loop) |
| Squirrel native retrieval open | **partial VALIDATE** — orchestration path via scripts + Squirrel inference; no new Squirrel RPC method named `memory.retrieve` |
| Interrupt/replay open | **VALIDATE** (003 interrupt + 004 outbox events + loop) |

---

## §X checklist (required report)

| Item | Status | Evidence |
|---|---|---|
| Provider-policy negative tests | **VALIDATE** | `results/sovereign-provider-policy-004.json` |
| Outbound inference audit | **VALIDATE** (no cloud success) | same — error path only |
| HTTP boundary hardening | **VALIDATE** | `results/fleet-origin-host-004.json` · LAN deny txt |
| Memory reference identity contract | **VALIDATE** (doc+fixture) | `adapters/memory-identities.md` · `memory-loop-004.json` |
| Crash-injection matrix | **partial** | CAS→index interrupt (003); outbox intent/cas/index/revoke events; **not** full kill at every boundary |
| Tombstone enforcement | **VALIDATE** | `tombstone-edge-004.json` |
| Squirrel canonical retrieval | **partial** | loop uses Fleet embed+chat + NestGate get; Squirrel for baseline/unavailable |
| Index reconstruction | **VALIDATE** | memory-loop rebuild + tombstone rebuild |
| Ettin offline baseline | **VALIDATE** | `rerank-ettin-corpus-004.json` (cached weights) |
| GCB-10 results | **VALIDATE** | `gcb100-qwen3_8b-1796753997.json` · `gcb100-gaia-tissue-code_2026-12-07-1796754006.json` — **10/10** each |
| Remaining blockers | below | |

---

## P0 — Sovereign provider policy

| Test | Result |
|---|---|
| Fleet stop → `ai.query` | error: **All providers are currently unavailable** |
| Silent cloud | **none** (`ok_no_cloud=true`) |
| Immediate Fleet restore query | flaky once (`restore_ok=false` → 502 during restart); later mouths recovered (GCB ran on Fleet) |
| eastGate → Polaris:11435 | **timeout** (`fleet-lan-deny-eastgate-004.txt`) |
| Origin evil / Host evil | **403** (`fleet-origin-host-004.json`) |
| Discovered ≠ authorized | documented in evidence |

---

## P1 — Memory loop + tombstones

| Step | Result |
|---|---|
| Baseline | no marker |
| Ingest under `memref://gaia/…` | CAS + UUID5(point from **memref**) |
| Assembled context | has marker |
| Grounded answer | `Lumina-Theta-004-Mosswing.` |
| Rebuild | same point |
| Revoke | active hits empty; context clean; **CAS remains** |
| Missing `active` | excluded by must-filter |
| Bad namespace | excluded |
| Same CAS, two memrefs; revoke one | other remains |
| Rebuild after revoke | revoked not resurrected |

Outbox: `results/memory-outbox-004.jsonl` (desk stand-in — **not** loamSpine yet).

---

## P2 — Ettin + GCB-10

| Metric | Value |
|---|---|
| Recall keyword / embed / rerank | 0.67 / **1.0** / **1.0** |
| GCB-10 `qwen3:8b` | **10/10** (`gcb100-qwen3_8b-1796753997.json`) |
| GCB-10 `gaia-tissue-code:2026-12-07` | **10/10** (`gcb100-gaia-tissue-code_2026-12-07-1796754006.json`) |

---

## Remaining blockers

1. Wire **loamSpine** as authoritative event ledger (replace JSONL).  
2. First-class Squirrel `memory.*` capability (today: scripts + inference).  
3. Full crash-injection at every outbox boundary + process kill/restart matrix.  
4. Clear User-level `OPENROUTER_API_KEY` permanently for sovereign boots.  
5. Hermes — hold until (2)+(3).  
6. biomeGate casing / Akida PCIEX1 / Wan / physical voice — deferred.

---

## Absorption board

| Item | Decision |
|---|---|
| P0 sovereign + LAN + Origin | **VALIDATE** |
| P1 identities + closed loop + tombstone edges | **VALIDATE** |
| P1 loamSpine outbox | open |
| P1 Squirrel native memory RPC | open |
| P2 Ettin corpus | **VALIDATE** |
| P2 GCB-10 | **VALIDATE** |
| Hermes / media / voice | deferred |

---

Gaia is the composition, not the model.  
**Regeneration before expansion.**  
Trust but verify — evidence under `gaia/sovereign-local/results/*004*`.
