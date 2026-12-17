# Hostname mouths · not IPs · 2026-12-07

## Law
Raw `127.0.0.1` / `192.168.4.x` tips **do not replicate** across gates.  
Every client uses a **name**; hosts/DNS map the name to the right silicon.

## Local / LAN (live now)
| Name | → | Mouth |
|---|---|---|
| `ollama.gaia` / `ai.gaia` | 127.0.0.1 | Ollama `:11434/v1` (this chair) |
| `atomic.gaia` | 127.0.0.1 | songBird ATOMIC `:7780/v1` → fleet |
| `coliseum.gaia` / `heart.gaia` | 192.168.4.114 | biomegate Ollama |
| `gaia.home` / `gaia.local` | 127.0.0.1 | organism loopback |

Hosts block: `IDE/bin/hosts-gaia-mouths.txt` (also applied on this chair).

## WAN (named, replicable)
| Name | Intent | Status |
|---|---|---|
| **`https://ai.primals.eco/v1`** | Public OpenAI-compat face → dromedary → ATOMIC `:7780` | **Config exists** in `runtime/dromedary.toml` · **today returns HTML** (CF/catch-all) — not tippable until `/v1/models` is JSON |
| `nestgate.io` / `api.nestgate.io` | Nest/genome — **not** the LLM mouth | leave alone |

## Cline tip
`http://ollama.gaia:11434/v1` · model `qwen3.8:27b` · Compact ON  
See `IDE/ready/cline-roo-atomic.txt`

## Local Ollama status (repaired)
- Models live again on `N:\ollama\models` (junction from `~/.ollama/models`)
- Live: `qwen3.8:27b`, `qwen3:8b`, `gaia-tissue-code:2026-12-07` (tools rebase)
- ATOMIC `:7780` up · fleet `:11435` up
