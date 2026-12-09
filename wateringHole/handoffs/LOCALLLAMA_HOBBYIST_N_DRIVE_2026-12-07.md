# LocalLLaMA hobbyist scrub → N: ingest · 2026-12-07

## Law
**C: is the gate OS disk — do not fill it.**  
Model store = **`N:\ollama\models`** (`OLLAMA_MODELS` user env).  
Migrated existing ~49GB from `M:\ollama\models` → N: (M had the prior store).

## Reddit / hobbyist consensus (open-weight)

| What they run | Why | Our tag |
|---|---|---|
| **Qwen3.8 27B** | “local king” coding quality | `qwen3.8:27b` |
| **Devstral Small 2** | agentic / hard novel code | `devstral-small-2` |
| **Qwen3-Coder 30B-A3B** | fast MoE coder | `qwen3-coder` |
| **Qwen2.5-Coder 14B/32B** | daily drivers | `qwen2.5-coder:14b` / `:32b` |
| **Ornith 1.5 35B-A3B** | fast agent loops | `ornith-1.5:35b` |
| **Codestral 22B** | FIM / IDE autocomplete | `codestral:22b` |
| **nomic-embed-text** | RAG embed | `nomic-embed-text` |
| **DeepSeek-Coder-V2 16B** | eastGate parity | `deepseek-coder-v2:16b` |

Sources: r/LocalLLaMA threads (popular-models table, Devstral underrated, favourite coding model, Ornith agent switches, coding power ranking).

## Ingest
```powershell
# already launched background
.\IDE\bin\ingest-model-diaspora.ps1   # pulls onto N:
Get-Content data\gut\model-diaspora-ingest.log -Tail 40
```

## HF
Still need `hf auth login` for gated GGUF mirrors (Unsloth/bartowski) — Ollama tags above do **not** need HF.

## Disk
N: ~2.3 TB free · C: untouched for weights · M: prior copy can stay as cold backup until Kevin deletes.
