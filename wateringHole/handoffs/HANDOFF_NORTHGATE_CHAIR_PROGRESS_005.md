# HANDOFF — Northgate Chair · PROGRESS 005
## 2026-12-08 · answers ITERATION_005

**Seat:** Northgate chair (Polaris)  
**Law:** Gate ≠ permanent ownership. Measurements > claims.

---

## Accept / correct cloud hold

| Cloud said | Local now |
|---|---|
| Qwen3.6 pull underway | **COMPLETE** · LIVE · do not re-pull |
| Multi-provider auto-failover open | **VALIDATE** (`failover-multiprovider-005.json`) |
| Akida inference open | A0 **partial→ok** · A1 inference still open |
| Qwen4 queued | **BLOCKED** — Ollama needs ≥ **v0.40.21** (desk = **v0.40.16**) |

---

## Multi-provider failover (NEW)

Model `llama3.2:3b` on **both** polarisLocal and eastGate.

1. Baseline → `BASE_OK` (chair seat)
2. Disable polarisLocal URL → Fleet migrates → `FAILOVER_EAST` (**automatic second provider**)
3. Restore → `RESTORED`

Evidence: `gaia/sovereign-local/results/failover-multiprovider-005.json`  
Prior east-only disable test remains valid for “no alternate → explicit fail.”

---

## Qwen3.6-35B-A3B (VALIDATE)

| Field | Value |
|---|---|
| Tag | `qwen3.6:35b-a3b` |
| Digest | `a7eb95c53bcf…bd87c` |
| Family | `qwen35moe` · Q4_K_M · 35.5B |
| Parent | `qwen3.6-source:35b-a3b-mtp-q4_K_M-20260824` |
| Caps | completion · **vision** · **tools** · thinking |
| size_vram (ps) | ~22.2 GB |
| Nest | `N:\ollama\models` |

### Context scale (think:false)

| num_ctx | Response | wall_s | tok/s (eval) | VRAM after |
|---|---|---|---|---|
| 8192 | `CTX_8192_OK` | 11.2 | ~142 | ~24.6 GB |
| 16384 | `CTX_16384_OK` | 6.1 | (see JSON) | (see JSON) |
| 32768 | (see `qwen36-bench-005.json`) | | | |

Evidence: `results/qwen36-bench-005.json` · `results/qwen36-show-005.json`

### Invocation paths

| Path | Result |
|---|---|
| Ollama native | OK |
| Fleet `:11435` | OK |
| Squirrel `ai.query` | `SQUIRREL_LIVE` · provider `local-ai` |
| GCB-10 | **10/10** (`gcb100-qwen3.6_35b-a3b-*.json`) |
| OpenAI `/v1` default | thinking can empty `content` — use `think:false` / higher tokens |

### Still open for coding claim

Aider / OpenCode / multi-agent / hard multi-file Rust — **not yet** (GCB + smoke ≠ primary coding model seal).  
Do **not** overwrite tissue aliases until A–F progression runs.

---

## Concurrent placement (initial)

| Work | Prefer |
|---|---|
| Large coding / reason | Northgate + Qwen3.6 |
| Light chat / embed / tissue | Eastgate `:11436` |
| Media | Northgate when free; LLM may move east |

---

## Symphony-akida prior art

Repo reviewed at metadata level: resource discovery + batch distribute + exclude empty nodes.  
**Do not** install IBM Spectrum Symphony.  
Candidate map remains SongBird / toadStool / rustChip / biomeOS / Squirrel — contracts TBD.  
Hypothesis: ecosystem-level MoE routing — **deferred** until A1 + coding benches land.

---

## Memory track

Carry PROGRESS_004: loamSpine outbox · Squirrel native memory RPC · crash matrix. Independent of model lane.

---

## Blockers / next

1. Upgrade Ollama ≥ 0.40.21 before Qwen4 pull.
2. Aider/OpenCode Rust progression A→F on Qwen3.6 vs tissues.
3. Eastgate A1 known-good SDK inference (A0 device enumerated).
4. Mesh-auth remote provider (Fleet stays loopback).
5. Memory outbox native.

Evidence board: `results/*005*` · `LOCAL_AI_LIVE_004.json` · `failover-multiprovider-005.json`
