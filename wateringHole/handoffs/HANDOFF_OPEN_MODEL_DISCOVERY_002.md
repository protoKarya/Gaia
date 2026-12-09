# HANDOFF — Open Model Discovery · 002
## 2026-12-08

## Qwen3.6 — sealed on nest

| | |
|---|---|
| Tag | `qwen3.6:35b-a3b` |
| Digest | `a7eb95c53bcf96b4bdd008d0fab4a5dac88047d9c1a7a9ab88ed453423fbd87c` |
| Arch | qwen35moe · 35.5B · Q4_K_M · MTP parent |
| Caps | completion, vision, tools, thinking |
| License | Apache-2.0 (manifest) |
| VRAM | ~22.1–22.2 GB resident · ~24.6–25.2 GB with ctx tests |
| Context tested | 8K · 16K · **32K OK** on 5090 |
| GCB-10 | **10/10** |
| Fleet / Squirrel | OK |

Evidence: `qwen36-show-005.json` · `qwen36-bench-005.json` · `LOCAL_AI_LIVE_004.json`

**Not yet:** Aider/OpenCode hard ladder · vision fixture · primary-coding promote.

## Qwen4 — blocked on runtime

| | |
|---|---|
| Attempt | `ollama pull qwen4:35b-a3b` |
| Error | `model requires ollama version v0.40.21 or newer (current version is v0.40.16)` |
| Action | Upgrade Ollama on Polaris, then pull; keep independent of 3.6 benches |

## Catalog priorities (unchanged)

Sparse MoE · MTP · speculative decode · hybrid placement · VLM · neuromorphic-compatible small nets.  
Symphony-akida = scheduling **prior art only**.

## Ranking so far (useful work, GCB-10)

| Model | GCB-10 |
|---|---|
| qwen3:8b | 10/10 |
| gaia-tissue-code:2026-12-07 | 10/10 |
| **qwen3.6:35b-a3b** | **10/10** |

Hard coding ladder will break the tie.
