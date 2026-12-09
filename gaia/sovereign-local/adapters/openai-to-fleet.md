# Adapter — OpenAI-compatible clients → Gaia fleet

**Base URL:** `http://127.0.0.1:11435/v1`  
**Key:** any non-empty (`ollama`)  
**Preferred model:** `gaia-tissue-code:2026-12-05` (dated tissue on biomeGate via fleet)

## Clients

| Client | Config |
|---|---|
| Open WebUI | `OLLAMA_BASE_URL=http://host.docker.internal:11435` + OpenAI base same host `/v1` |
| Aider | `OPENAI_API_BASE=http://127.0.0.1:11435/v1` · `AIDER_MODEL=openai/gaia-tissue-code:2026-12-05` |
| OpenCode | `configs/opencode.json` → provider `gaia-fleet` |
| Cursor | Override / local base → fleet (over-agent may still be cloud — not full sovereignty) |

## Direct heart (bypass fleet)

`http://192.168.4.114:11434/v1`
