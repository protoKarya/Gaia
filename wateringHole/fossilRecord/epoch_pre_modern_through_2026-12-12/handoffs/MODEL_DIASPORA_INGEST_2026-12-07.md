# Model diaspora ingest · modern coding · 2026-12-07

## Law
Not literally every model on earth — the **modern coding diaspora** that fits our GPUs:
- **5090 forge (32GB)** — heavy agent / FIM / MoE
- **3090 coliseum (24GB)** — always-on LAN mouth

## HF account
Chair is **not logged in** (`hf auth whoami` → Not logged in).  
No HF token in env / portal-keys.  
Kevin: run `hf auth login` once (paste HF token) → unlocks gated + Unsloth/bartowski GGUF wave.

Ollama library pulls **do not need HF** — Wave 1 started without it.

## Wave 1 — 5090 forge (LIVE)
Script: `IDE/bin/ingest-model-diaspora.ps1 -Target forge`

| Tag | Role | ~GB |
|---|---|---|
| `qwen2.5-coder:14b` | agent mid (pulling now) | 9 |
| `devstral-small-2` | agentic coder | 15 |
| `qwen3-coder` | MoE coder | 19 |
| `codestral:22b` | FIM IDE | 13 |
| `nomic-embed-text` | embed | 0.3 |
| `deepseek-coder-v2:16b` | forge parity | 9 |
| `qwen2.5-coder:32b` | heavy (needs ~20GB) | 20 |

## Wave 2 — biomegate 3090 (after forge / disk)
`.\IDE\bin\ingest-model-diaspora.ps1 -Target coliseum`  
devstral-small-2 · codestral:22b · qwen3-coder · nomic-embed-text

## Wave 3 — HF GGUF (after login)
- bartowski Qwen2.5-Coder-32B / Qwen3-Coder MoE GGUF
- unsloth Devstral-Small-2 GGUF  
Then `ollama create` Modelfiles → date-tagged Gaia tissues.

## Disk
C: ~142 GB free at start — watch headroom (~85GB wave1 worst case).

## Re-run / status
```powershell
Get-Content data\gut\model-diaspora-ingest.log -Tail 40
ollama list
```
