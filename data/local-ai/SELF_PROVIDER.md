# Gaia = LOCAL AI provider for SELF

**Law:** Restrictions live on vendor APIs. This desk *is* the provider.

## Text mouth (Cursor / agents / water)

| | |
|---|---|
| OpenAI-compatible | `http://127.0.0.1:11434/v1` |
| API key | `ollama` (any non-empty) |
| Preferred | `gaia-tissue-code:2026-11-13` |
| Tag law | **ISO date only** — never `:latest` |
| Native | `http://127.0.0.1:11434` |
| LAN | `http://192.168.4.147:11434` |

### Cursor
1. Settings already: `enableLocalModels`, `ollamaUrl`, `defaultModel=gaia-tissue-code:2026-11-13`
2. Models UI: add OpenAI-compatible base `http://127.0.0.1:11434/v1` · key `ollama`
3. Pick any `gaia-tissue-*:YYYY-MM-DD` — rotate code / reason / forge / gut  
4. New tissue builds: `ollama create name:$(Get-Date -Format yyyy-MM-dd) -f Modelfile` — **no `:latest`**

### Prove
```powershell
powershell -File runtime/_self_provider_boot.ps1
curl http://127.0.0.1:11434/v1/models
```

## Pixel mouths
- **Forge** `http://127.0.0.1:7860` — Gaia Helper · anthro R34 LOCAL
- **Comfy** `http://127.0.0.1:8188` — when up (workflows / video)

## HUD
- `/api/local-ai` · `/api/fleet` · `/api/tissue` on `:8795`

## Eastgate tunnel (optional only)
Not needed when Ollama already runs on polaris `:11434`. Use only if another box must reach Eastgate:

```bash
ssh -NT -L 127.0.0.1:11435:127.0.0.1:11434 eastgate
```

## Dogfood
Cloud models = guests. Tissue + Forge = house.

## Gaian Cursor footprint (2026-12-05)
See `GAIAN_CURSOR.md` + `gaian-cursor-footprint.json`.
Roll: `runtime/_gaian_cursor_roll.ps1`
Seats: i0 metal IDE :3142 · i1 this Cursor→`/v1` · i2 HUD :8795/senses
