# HANDOFF — OpenClaw local-only on Polaris
## 2026-12-08 · Northgate chair · EXECUTED

### Verdict
**Useful for local-only:** YES — personal agent gateway + `agent exec` against nest Ollama.  
**Safe if constrained:** YES *only* when Local mode + loopback + Ollama native API + no channels + no cloud/search sign-in.  
**Not “safe by default”:** tools can shell/FS; messaging bridges and Ollama web search (`ollama signin`) leave the nest.

### Law (Gaia)
| Do | Don't |
|---|---|
| `baseUrl: http://127.0.0.1:11434` native Ollama (no `/v1`) | Point at Fleet `/v1` or cloud providers as primary |
| `gateway.bind=loopback` · `gateway.mode=local` | Bind LAN/WAN · Tailscale on |
| `--skip-channels` · `--skip-search` | WhatsApp/Telegram/Discord or Ollama Cloud web search |
| Prefer `tools.profile=coding` | Leave `full` if you don’t want broad tool surface |
| Nest weights `N:\ollama\models` | Expect silent cloud fallback |

### Executed
1. Upgraded Node **22.15 → 24.22.3** (OpenClaw requires `>=24.16`).
2. `npm i -g openclaw@2026.12.5` (with allow-scripts).
3. Booted nest Ollama `:11434` (25 models).
4. Onboarded:
   ```text
   openclaw onboard --non-interactive --accept-risk --mode local
     --auth-choice ollama
     --custom-base-url http://127.0.0.1:11434
     --custom-model-id qwen3.6:35b-a3b
     --gateway-bind loopback
     --skip-channels --skip-search --skip-skills --skip-ui --skip-hooks
     --skip-daemon --skip-health
   ```
5. Hardened config: `tools.profile` **coding** (was `full` from onboard).
6. Smoke: `openclaw agent exec` → `OPENCLAW_LOCAL_OK - model: ollama/qwen3.6:35b-a3b` (cost $0). Cleanup hit Windows `EBUSY` on temp sqlite — known native-Windows friction; reply itself OK. Docs prefer WSL2.

### State paths
- Config: `~\.openclaw\openclaw.json`
- Workspace: `~\.openclaw\workspace`
- Primary model: `ollama/qwen3.6:35b-a3b`
- Gateway (when started): `127.0.0.1:18789` · auth token mode · **not** installed as daemon yet

### Ops
```powershell
# nest Ollama
N:\Gaia\gaia\sovereign-local\scripts\ollama-nest-serve.cmd

# one-shot local agent (no gateway)
openclaw agent exec "…" --cwd N:\Gaia\some\worktree

# optional gateway (loopback only)
openclaw gateway run
# stop: openclaw gateway stop
```

### Still open (optional)
- Install loopback daemon: `openclaw onboard … --install-daemon` (or `gateway install`) when Kevin wants always-on.
- WSL2 path if Windows sqlite cleanup keeps biting.
- Do **not** run `ollama launch openclaw` casually — it enables bundled web search / may pull cloud habits.
- Channels only after explicit Kevin ask (breaks “local only” social boundary).
