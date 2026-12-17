# HANDOFF — Open Model Discovery · 003
## 2026-12-08 · large-RAM lane (biomeGate 247 GiB)

**Law:** Catalog ≠ download. Residency ≠ useful speed.

## Seats
| Seat | Strength |
|---|---|
| Northgate | 5090 · Qwen3.6/4 GPU-resident |
| eastGate | 4070 · fast mid · Akida A1 |
| biomeGate | **247 GiB RAM** · 5060 selective offload (runtime VALIDATE; Ollama GPU proof open) |

## Queue (investigate only)
| Candidate | Why | Action |
|---|---|---|
| Qwen3.6-35B-A3B | nest LIVE · ~150 tok/s · Aider PASS | hold / coding default |
| Qwen4-35B-A3B | nest LIVE · full VRAM · ~65 tok/s · Aider PASS (~23s) | validated · slower gen than 3.6 |
| Qwen3-Coder-Next | coding MoE | catalog |
| Qwen3-235B-A22B | RAM-class on biome | catalog · size/quant first |
| gpt-oss-120b | RAM-class | catalog · license |
| Nemotron / DeepSeek sparse | hybrid | catalog |

No automatic pulls of 100B+ until inventory + nest space + eastGate ack on biome load.

## Chair focus NOW (biome left to eastGate)
1. Qwen4 pull + residency + bench — **done** (`qwen4-bench-007.json`).
2. Aider on Qwen4 — **PASS** ~23s (`aider-qwen4-007.json`).
3. Prefer Qwen3.6 for fast coding tok/s; Qwen4 OK for agent tasks.
4. Keep Fleet loopback; no biome probes from chair.

## biome later (eastGate)
CPU-only vs CPU+5060 offload · NUMA · tok/s · peak RSS · task correctness.
