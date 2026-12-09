# HANDOFF — Open Model Discovery · 001
## 2026-12-08 · Northgate chair track C

**Law:** Community claim ≠ local measure. Model name ≠ architecture. Alias ≠ new weights.

---

## Nest inventory (Polaris `127.0.0.1:11434` / Fleet merge)

| Present | Absent (targets) |
|---|---|
| `qwen3:8b` | `qwen3.6:35b-a3b` — **pulling** |
| `qwen3.8:27b` | `qwen3.6:35b-a3b-coding` |
| `gaia-tissue-code/forge/cortex/reason:2026-12-07` | `qwen4:35b-a3b` (~36–37GB Q4) |
| `qwen3:14b` (east / fleet) | `qwen4:35b-a3b-bf16` (114GB — defer) |
| `nomic-embed-text` 768-d | |

Pull log: `gaia/sovereign-local/results/pull-qwen36-004.log`  
Store: `OLLAMA_MODELS=N:\ollama\models` (~2TB free on N:)

---

## Candidate catalog (seed)

| ID | Upstream | License | Arch notes | Size (approx) | Backend | Status |
|---|---|---|---|---|---|---|
| Qwen3.6-35B-A3B | HF `Qwen/Qwen3.6-35B-A3B` · Ollama `qwen3.6:35b-a3b` | Apache-2.0 | MoE 35B / ~3B active · VLM · 262K ctx · MTP | ~23GB Q4 | Ollama / llama.cpp / vLLM | **LIVE on nest** · GCB-10 **10/10** · `LOCAL_AI_LIVE_004.json` |
| Qwen3.6 coding | Ollama coding tag | Apache-2.0 | coding-tuned sibling — verify if distinct weights | ~23GB | Ollama | queued |
| Qwen4-35B-A3B | HF `Qwen/Qwen4-35B-A3B` · Ollama `qwen4:35b-a3b` · blog 2026-12-04 | Apache-2.0 | multimodal MoE · ~35B + PLE ~20.5B (~56B total) · ~3.8B active · 1M ctx · MTP | 36–37GB Q4 · 114GB BF16 | llama.cpp day-0 · Ollama · vLLM | **authorized experiment** after 3.6 lands |
| Qwen3.8 27b | nest `qwen3.8:27b` | (existing) | tissue parent for code | ~17GB | Ollama | baseline |
| Gaia tissues | dated tags | nest | code/forge/cortex/reason | varies | Ollama | baseline |
| qwen3:8b | nest | | dense baseline | ~5GB | Ollama | GCB-10 **10/10** |

Sources monitored: HF · ollama.com/search · llama.cpp · r/LocalLLaMA · Gorilla leaderboard (community only).

---

## Acquisition policy

1. Check nest + eastGate inventory first.
2. Prefer official Ollama or pinned GGUF revision — not unverified proxy pulls.
3. Record quant, template, revision, peak VRAM before tissue promote.
4. Do not overwrite known-good tissue tags; mint new date tags.
5. Distinguish open weights vs training-code vs restrictive licenses in catalog rows.

---

## Benchmark plan (after pulls)

Identical GCB-10 harness (`gaia/sovereign-local/scripts/gcb100-run.py`):

`qwen3:8b` · `qwen3.8:27b` · tissues · `qwen3.6:35b-a3b` · coding variant · `qwen4:35b-a3b`

Metrics: pass/fail tool calls · TTFT · tok/s · peak VRAM/RAM · cold/warm — rank by **useful completed work**.

---

## Notes

- “3B active” ≠ 3B residency — full MoE (+ PLE on Qwen4) must fit or hybrid offload.
- Qwen4 remains experimental until local validation passes.
- Next catalog rows: Nemotron, Devstral, DeepSeek, Gemma multimodal — investigate before download.
