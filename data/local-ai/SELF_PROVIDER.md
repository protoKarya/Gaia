# SELF provider · HUD AI = biomeGate HEART

| Mouth | URL |
|---|---|
| **Cursor / OpenAI-compat** | `http://192.168.4.114:11434/v1` |
| Heart native | `http://192.168.4.114:11434` |
| API key | `ollama` |
| Preferred | `gaia-tissue-code:2026-12-07` |
| Also | `gaia-tissue-heart:2026-12-05` · Act `qwen3.8:27b` |
| HUD (heart) | `http://192.168.4.114:8095/senses` |
| Desk fallback | `http://127.0.0.1:11434/v1` (only if heart down) |

## Prove
```
curl http://192.168.4.114:11434/api/tags
curl http://192.168.4.114:11434/v1/models -H "Authorization: Bearer ollama"
curl http://192.168.4.114:8095/
```

Catalog on heart: `/opt/biomeOS/gaia/local-ai`  
Status: `/var/lib/biomeos/gaia-self-provider/status.json`
