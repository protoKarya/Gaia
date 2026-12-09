# biomegate = SELF-provider HEART backend — inject 2026-12-06

## Thesis

Chair stays **thin** (IDE / Cursor / gaming).  
**biomegate** is the **AI backend** (Ollama OpenAI-compat + tissue + HUD).

## Injected

| Path | Content |
|------|---------|
| `/opt/biomeOS/gaia/local-ai/` | desk `data/local-ai` catalog |
| `/var/lib/biomeos/gaia-self-provider/status.json` | live roster stamp |
| `ollama.service.d/override.conf` | `OLLAMA_HOST=0.0.0.0:11434` |

## LIVE mouths (from chair)

| Mouth | URL | Prove |
|-------|-----|-------|
| OpenAI-compat | `http://192.168.4.114:11434/v1` | `/v1/models` 200 |
| Native | `http://192.168.4.114:11434` | `/api/tags` 200 |
| HUD | `http://192.168.4.114:8095` | 200 |
| Key | `ollama` | any non-empty |
| Preferred | `gaia-tissue-code:2026-12-05` | + `gaia-tissue-heart:2026-12-05` |

Also on heart: `qwen2.5-coder:7b`, `qwen2.5:7b-instruct` (4 models total — more tissues still on polaris/desk to sync).

## Chair tip

- `runtime/gaia-openai-base.txt` → `http://192.168.4.114:11434/v1`
- `data/local-ai/self-provider.json` · `SELF_PROVIDER.md` → heart-first
- `AppData\Local\Gaia\IDE\inject-receipt.json` → heart pointers
- Cursor `settings.json` → `gaia.openaiBase` / `gaia.heart` / preferred model

## Cursor cutover (Kevin)

1. Models / Override → OpenAI-compat base = `http://192.168.4.114:11434/v1`
2. API key = `ollama`
3. Model = `gaia-tissue-code:2026-12-05`
4. Reload window

## Next

- Sync remaining `gaia-tissue-*` from polaris → biomegate
- Optional: LAN songBird drawbridge on heart (today songbird `:7780` is loopback-only)
- gaia-ide host face on biomegate (HUD covers senses for now)
