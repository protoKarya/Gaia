# HUD AI backend = biomeGate

**Stamp:** 2026-12-05T09:05 · LIVE  
**Law:** biomeGate is the AI backend for HUD (and Cursor BYOK via fleet)

## Mouths
| surface | url |
|---|---|
| HUD organ | `http://127.0.0.1:8795/api/local-ai` → `hud_ai.backend=biomeGate` |
| HUD fleet | `http://127.0.0.1:8795/api/fleet` |
| HUD stamp | `http://127.0.0.1:8795/api/hud-ai` |
| OpenAI | `http://127.0.0.1:11435/v1` → heart `.114:11434` |
| Heart | `http://192.168.4.114:11434` |
| Model | `gaia-tissue-code:2026-12-05` |

## Evolved
- `gaia-hud-rs` `local_ai` · `ollama_fleet` · `mesh_crosstalk` · `local_forge` · `/api/hud-ai`
- petal `biomegate-heart` v3 paints HEART LIVE on `/senses`
- `data/local-ai/self-provider.json` · `data/gut/hud-ai-backend.json`

## Prove
```
curl http://127.0.0.1:8795/api/local-ai
curl http://127.0.0.1:8795/api/hud-ai
# chat → HEART_OK via :11435
```
