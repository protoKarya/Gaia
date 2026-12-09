# northGate local AI surfaces · Ollama diaspora · 2026-12-07

Goal: **wide local use-cases** · feel the stack · **starve Cursor cloud API** over time.

## What’s on this chair (Polaris / northGate silicon)

| Surface | Port | Talks to Ollama? | State now |
|---|---|---|---|
| **Ollama** | `:11434` | is Ollama | LIVE · filling N: |
| **Fleet proxy** | `:11435` | yes → forge-first / heart fallback | LIVE |
| **songBird ATOMIC** | `:7780/v1` | yes (coding mouth) | LIVE |
| **ComfyUI Desktop** | `:8188` | no — pixels/motion; text via Ollama/llama | asleep · empty checkpoints |
| **WebUI Forge** | `:7860` | no — SD API; Gaia Helper accordion | asleep · only RealisticVision ~2GB on C: Downloads |
| **llama.cpp server** | `:8741` | sibling text path (GGUF on N:\huggingface) | asleep until `local-ai-boot.ps1` |
| **GaiaIDE / Cline / Continue** | IDE | yes → ATOMIC or `:11434` | wired |
| **biomegate COLISEUM** | `.114:11434` | always-on LAN mouth | inject winners later |

Boot helper: `runtime/local-ai-boot.ps1` (Ollama + Comfy probe + llama-server).  
Forge wire: `runtime/local-ai-forge-wire.ps1` → `C:\Users\mokke\Downloads\webui_forge_cu121_torch231`.  
Comfy libre law: `runtime/local-ai-comfy-status.ps1` (prefer local Wan/LTX weights, avoid `*Api` nodes).

## Weight law
| Store | Role |
|---|---|
| `N:\ollama\models` | LLM / VL / embed |
| `N:\huggingface\` | HF cache + GGUF (gemma-4, LFM3-Omni already here) |
| `N:\comfy\models\` | diffusion for Comfy |
| `N:\forge\models\` | diffusion for Forge (hardlink/mirror from comfy) |
| C: | OS / apps only — **no new weights** |

Budget: **20% of N ≈ 745 GB** · ~450 LLM · ~250 diffusion · ~45 HF GGUF extras.

## Diaspora waves
1. **Ollama coding** — Cline kings (qwen3.8:27b …) ← pulling now  
2. **Vision + chat + embed** — qwen3-vl, glm-ocr, qwen3:14b, nomic/mxbai  
3. **Diffusion HF** — SDXL + SD1.5 + Flux.1-schnell (+ encoders) via `IDE/bin/ingest-diffusion-hf.ps1`  
4. Dogfood on 5090 → inject winners to biomegate → dedup losers  

## Cursor API deprecate path
```
Cursor chat/agent  →  ATOMIC :7780 + tissue-code / qwen3.8:27b
Cursor vision      →  qwen3-vl local
Cloud image APIs   →  Comfy/Forge on N: weights
Keep Ultra/cloud   →  hard planning only until local wins
```

## Status
```powershell
Get-Content data\gut\model-n-fill-live.json
Get-Content data\gut\diffusion-hf-ingest.log -Tail 20
Get-Content data\local-ai\model-diaspora-2026-12.json
runtime\local-ai-boot.ps1
```
