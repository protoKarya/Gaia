# N: model budget · OSINT fill · biomegate inject · 2026-12-07

## Disk law
| Disk | Role |
|---|---|
| **C:** | Gate OS — **no model weights** |
| **N:** | Weights · **budget = 20% ≈ 745 GB** · `OLLAMA_MODELS=N:\ollama\models` |
| **M:** | `M:\ollama.MOVED-TO-N-2026-12-07` — delete after dogfood green. No other GGUF/safetensors on M (ARCHIVE/mokke = rust/git). |

Stamps: `data/local-ai/model-weight-budget.json` · `data/gut/osint-localllama-hobbyist-2026-12-07.json` · `data/gut/model-n-fill-live.json` · `data/gut/hf-auth-ready.json`

## Hugging Face (gated weights)
- Account **ecoPrimal** · token name **gAIa** · **write** · logged in via `hf auth`
- Cache/token on **N:** → `N:\huggingface\` (not C:)
- Secret lives in personal store only (`portal-keys.json` → `huggingface`, `huggingface-token.txt`) — **never in git**
- Env: `HF_TOKEN` + `HUGGING_FACE_HUB_TOKEN` (User) · `HF_HOME=N:\huggingface`

## Pipeline
```
OSINT (Cline + LocalLLaMA)
  → pull onto N: (≤745GB)
  → dogfood on 5090 (Cline / GaiaIDE)
  → inject WINNERS → biomegate 3090
  → dedup / drop low performers
```

## OSINT rank (Cline Dec 2026)
1. `qwen3.8:27b` — #1 agentic (24GB king / 5090 sweet)
2. `laguna-xs-2.1` — long sessions
3. `qwen3.6:35b` — speed MoE
4. `devstral-small-2` — multi-file
5. `gpt-oss:20b` — lighter tier  
Also queued: ornith-1.5:35b, qwen3-coder, qwen2.5-coder:14b/32b, codestral:22b, flint:40b, deepseek-coder-v2:16b, nomic-embed-text  
**Skip until 64GB:** `qwen3-coder-next`

## Live
- Filling N: now — `qwen3.8:27b` ~40 MB/s (sparse partials; logical size lies)
- Watcher continues sequential queue when pull clears
- Serve via `IDE/bin/ollama-serve-N.cmd`

## After local green
```powershell
ssh biomegate "ollama pull <winning-tag>"
Remove-Item -Recurse -Force 'M:\ollama.MOVED-TO-N-2026-12-07'
# then rm losers on forge + coliseum
```

## Status
```powershell
Get-Content data\gut\model-n-fill-live.json
Get-Content data\gut\model-diaspora-ingest.log -Tail 20
ollama list
```
