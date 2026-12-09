# Models — open-only pivot · 2026-12-09

**Nest path:** `$OLLAMA_MODELS` (Polaris: `N:\ollama\models`)  
**Law:** Weights are **not** in git. **Open models only** for agent/tongue. Custom `gaia-tissue-*` experiment **melted + archived** 2026-12-09 (Modelfiles under `configs/modelfiles/_archived_tissue_experiment_2026-12-09/`). Remake later from stronger open bases if wanted.

## Role assignments (open only)

| Role | Primary | Secondary |
|---|---|---|
| Agent / tools (desk) | `hermes4:14b` | `qwen3:8b`, `qwen3:14b` |
| Fast conversation | `qwen3:8b`, `llama3.2:3b` | `gemma3:12b`, `phi4` |
| Reasoning | `qwen3.8:27b`, `qwen3:14b` | `hermes4:14b` |
| Coding (act) | `qwen3.6:35b-a3b`, `qwen4:35b-a3b` | `qwen2.5-coder:14b`, `qwen2.5-coder:32b`, `deepseek-coder-v2:16b` |
| Vision | `qwen3-vl:8b`, `qwen3-vl:4b` | — |
| Creative / RP | `moonlight-dusk:26b-a4b`, `rpmax:12b` | hermes |
| Embeddings | `nomic-embed-text`, `mxbai-embed-large` | — |
| FIM (Continue) | `qwen2.5-coder:1.5b` if present | small coder |

**Default agent pin:** `hermes4:14b` @ Polaris `:11434` (proven `gaia-hands` list_dir).  
**OpenAI tip drinkers (Cline/Aider):** ATOMIC `:7780/v1` · pick open tag above — never `gaia-tissue-*`.

## Validated open (Northgate)

| Tag | Size | Role | Evidence |
|---|---|---|---|
| `hermes4:14b` | ~9 GB | Agent/tools | local-agentic-proof PASS |
| `qwen3.6:35b-a3b` | ~22 GB | Fast coding MoE | GCB/Aider |
| `qwen4:35b-a3b` | ~37 GB | Agent/coding | Aider PASS |
| `qwen3:8b` | ~5 GB | Fast / tools | nest |
| `qwen3.8:27b` | ~18 GB | Reasoning/act | nest |

## Melted (do not recreate casually)

`gaia:latest` · `gaia-self:2026-12-08` · `gaia-tissue-{code,heart,cortex,forge,reason}:*`  
Stamp: `data/gut/tissue-melt-2026-12-09.json` · handoff `WATER_TISSUE_MELT_OPEN_ONLY_2026-12-09.md`

## SNN / neuromorphic — NOT Ollama tongue

See prior SNN section in history / `adapters/snn-singularityedge-node.md`. Unchanged.

## Tag law
Prefer explicit open tags. Avoid `:latest` for agents when a dated/size tag exists.  
Requires Ollama ≥ **0.40.21** for Qwen4.
