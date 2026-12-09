# Models — inventory stamp ITERATION_007

**Nest path:** `$OLLAMA_MODELS` (Polaris: `N:\ollama\models`)  
**Law:** Weights are **not** in git. Pull after standup. Catalog ≠ auto-download for 100B+.

## Validated (Northgate 2026-12-08)

| Tag | Size | Role | Evidence |
|---|---|---|---|
| `qwen3.6:35b-a3b` | ~22 GB | Fast coding MoE · ~150 tok/s on 5090 | GCB-10 · Aider PASS ~33s |
| `qwen4:35b-a3b` | ~36 GB Q4_K_M · 56.4B | Agent/coding · full VRAM ~22 GB · ~65 tok/s | `qwen4-bench-007.json` · Aider PASS ~23s |
| `nomic-embed-text` | small | Embeddings 768-d | nest |
| `mxbai-embed-large` | small | Embeddings | nest |
| `qwen3:8b` | ~5 GB | Fast / tools | nest |

Prefer **qwen3.6** for high tok/s coding; **qwen4** fine for Aider/agent wall-clock.

## Role assignments

| Role | Primary candidates |
|---|---|
| Fast conversation | `llama3.2:3b`, `gaia-tissue-heart:2026-12-05`, `qwen3:8b` |
| Reasoning | `gaia-tissue-reason:2026-12-07`, `gaia-tissue-cortex:2026-12-07` |
| Coding | `qwen3.6:35b-a3b`, `qwen4:35b-a3b`, `gaia-tissue-code:2026-12-07`, `qwen2.5-coder:14b` |
| Tool calling | `qwen3:8b`, `gaia-tissue-code:2026-12-07` |
| Vision | `qwen3-vl:8b`, `qwen3-vl:4b`, `minicpm-v`, `glm-ocr` |
| Embeddings | `nomic-embed-text` (768), `mxbai-embed-large` |
| Model routing | Fleet `:11435` polarisLocal → biomeGate / eastGate |
| Agent delegation | Squirrel → Fleet (`LOCAL_AI_ENDPOINT`) |

## Variance / dedup (2026-12-08)

Polaris Ollama: **25 tags** · ~189 GB blobs. Soft wrappers: tissues ↔ `qwen2.5-coder:14b` / `deepseek-coder-v2` / `phi4` / `qwen3.8:27b`.  
Comfy nest `N:\comfy\models` (Desktop Shared junctioned): SDXL · RV · LTX-2.3 · **Sulphur-3 Q4 kit** (DiT GGUF + H3 TE/VAEs/turbo LoRA) · z-image turbo.  
Nano Banana = Partner API nodes (`GeminiNanoBanana2*`) — no local weights.  
Maps: `HANDOFF_MODEL_VARIANCE_DEDUP_008.md` · `HANDOFF_SULPHUR_BANANA_COMFY_008.md`.  
Body law: `VITRUVIAN_LOCAL_AI_BODY.md` · execute sealed: `HANDOFF_VITRUVIAN_EXECUTE_009.md`.

### Tongue flavors (2026-12-09)
| Tag | Role | Smoke |
|---|---|---|
| `hermes4:14b` | Hermes-4 Q4 · tools/thinking | ~144 tok/s |
| `moonlight-dusk:26b-a4b` | Creative/RP MoE 26B-A4B | ~30 tok/s · `MOONLIGHT_OK` |
| `rpmax:12b` | ArliAI RPMax creative | ~22 tok/s · `RPMAX_OK` |
| `kitchen-tinyllama:q4km` | Unsloth kitchen proof | HF→GGUF→Ollama |

Kitchen venv: `N:\unsloth-kitchen` (CUDA 12.8). OpenClaw lists hermes/moonlight/rpmax.

## Large-RAM class (biomeGate · catalog only)

Investigate before pull: Qwen3-Coder-Next · Qwen3-235B-A22B · gpt-oss-120b · sparse Nemotron/DeepSeek.  
See `wateringHole/handoffs/HANDOFF_OPEN_MODEL_DISCOVERY_003.md`.

## Tag law
Prefer dated tags for tissues (`YYYY-MM-DD`). Avoid `:latest` for agents.
Requires Ollama ≥ **0.40.21** for Qwen4.
