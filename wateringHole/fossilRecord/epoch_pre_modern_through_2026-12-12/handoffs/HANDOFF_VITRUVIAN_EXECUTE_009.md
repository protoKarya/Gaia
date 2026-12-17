# HANDOFF — Vitruvian execute · Hermes-4 + Unsloth kitchen
## 2026-12-09 · Northgate chair · EXECUTED

### Tongue — Hermes-4
| Item | Value |
|---|---|
| Source | `hf.co/bartowski/NousResearch_Hermes-4-14B-GGUF:Q4_K_M` (~9.0 GB) |
| Nest tag | **`hermes4:14b`** (`ollama cp`) |
| Arch | qwen3 · 14.8B · Q4_K_M · ctx 40960 · tools + thinking |
| Smoke | generate ~144 tok/s on 5090 (`hermes4-gen-009b.json`) |
| OpenClaw | listed under ollama models; primary still `ollama/qwen3.6:35b-a3b` |

### Kitchen — Unsloth
| Item | Value |
|---|---|
| Venv | **`N:\unsloth-kitchen`** · torch `2.11.0+cu128` · unsloth `2026.12.5` · CUDA 5090 OK |
| Experiment | TinyLlama 1.1B HF → **Q4_K_M GGUF** (~637 MB) |
| Out | `N:\unsloth-kitchen\out\tinyllama-q4km-009_gguf\` |
| Tongue ingest | **`kitchen-tinyllama:q4km`** via Modelfile |
| Law proved | kitchen remakes → GGUF → Ollama; use `load_in_4bit=False` for export |

Script: `gaia/sovereign-local/scripts/unsloth-kitchen-smoke-009.py`  
Results: `results/unsloth-kitchen-smoke-009.json` · `results/hermes4-gen-009b.json`

### Hold (as planned)
Hermes **Agent** runtime — still deferred until NestGate MemoryProvider dogfood.

### Next exploration (optional)
- Requant a mid base (14B) two ways: harder quant vs gentler + longer ctx — stamp size/tok/s  
- `openclaw models set ollama/hermes4:14b` for a flavor session  
- Finetune tiny LoRA in kitchen → merge_16bit → GGUF
