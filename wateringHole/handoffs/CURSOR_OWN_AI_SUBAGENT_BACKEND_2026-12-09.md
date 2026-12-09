# Cursor uses OUR AI as subagent · 2026-12-09

## Law

| Role | Who | Mouth |
|---|---|---|
| **Over-agent** | This Cursor chat (Grok / Auto / Ultra) | Cursor cloud picker |
| **Water subagent** | MCP server **`gaia`** · tool **`gaia_agent`** | `gaia-hands.exe` → Fleet Ollama `:11435/api/chat` |
| **OpenAI tip** (Cline/Aider/GaiaIDE) | ATOMIC songBird | `http://127.0.0.1:7780/v1` |

**Do not** set Cursor “Override OpenAI Base URL” to `:7780` for house work.  
**Do not** expect Cursor Task/subagent “pick local model” to honor custom base URL.

## Wire

```
Kevin ↔ Cursor over-agent
         │  MCP tools/call gaia_agent
         ▼
   .cursor/mcp.json → server "gaia"
         │  gaia-hands.exe mcp
         ▼
   OLLAMA_HOST=http://127.0.0.1:11435   (Fleet · native /api/chat + tools)
         │
         ├─ Polaris :11434
         ├─ eastGate :11436
         └─ biomeGate :11434 (when green)
```

`gaia_agent` args: `task` (required), `model` (default `GAIA_MODEL`), `oxidize` (writes; default false), `max_steps`.

## Fix applied this desk

`.cursor/mcp.json` redox:

- Paths → **`N:\Gaia`** (nest), not Desktop fossil
- **`OLLAMA_HOST` → `:11435`** — gaia-hands speaks **Ollama** `/api/chat`, not ATOMIC OpenAI `/v1`
- `OPENAI_BASE_URL` still `:7780/v1` for OpenAI-shaped drinkers
- `alwaysAllow` includes **`gaia_agent`**
- `GAIA_THINK=0` until tissue models stop returning empty visible content

## Kevin steps

1. Keep ATOMIC + Fleet up: `scripts/gaian/water_tower_interphase.ps1` (ATOMIC already green today).
2. Cursor → **Settings → MCP** → reload / enable server **`gaia`** (green).
3. New Agent chat as over-agent; say e.g. “ask water to summarize X” — over-agent should call `gaia_agent`.
4. Prove CLI without Cursor:  
   `N:\Gaia\primals\squirrel\target\release\gaia-hands.exe agent --model gaia-tissue-code:2026-12-07 "list data/gut creations folder"`

## One line

**Cursor plans; MCP `gaia_agent` is the subagent bridge into Fleet HPC — not Override, not Task model=local.**
