# Adapter — OpenClaw (local-only)

**Role:** Personal agent CLI / optional loopback gateway → nest Ollama.  
**Not** the Cursor over-agent. **Not** Fleet mouth (`:11435` `/v1`).

## Bind
| Item | Value |
|---|---|
| Ollama | `http://127.0.0.1:11434` · api `ollama` · **no `/v1`** |
| Primary | `ollama/qwen3.6:35b-a3b` |
| Gateway | loopback `:18789` (optional; daemon not required for `agent exec`) |
| Tools | `coding` profile |
| Channels / web search | **off** |

Config: `~\.openclaw\openclaw.json` · Handoff: `wateringHole/handoffs/HANDOFF_OPENCLAW_LOCAL_ONLY_008.md`

## Use
```powershell
openclaw agent exec "task" --cwd N:\Gaia\<worktree>
openclaw models list --provider ollama
```
