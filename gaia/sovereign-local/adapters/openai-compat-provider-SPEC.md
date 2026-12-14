# Spec — OpenAI-compatible local provider adapter (Squirrel)

**Status:** design only · no cutover · 2026-12-12  
**Motivation:** Basalt (and Infernix / Plinth tips) speak OpenAI `/v1` + Anthropic. Squirrel’s HTTP remote path today is **Ollama-native** (`/api/tags`, `/api/chat`, `/api/generate`).

## Law

- Explicit provider selection. No silent cloud. No silent steal of Ollama default.
- Fleet `:11435` remains Ollama-shaped loopback.
- Basalt / peers are **parallel** providers registered via `inference.register_provider`.

## Detect

On `endpoint` registration:

1. Probe `GET {endpoint}/health` → if JSON has `"service":"basalt"` or `"loaded"` → dialect=`openai_compat`.
2. Else probe `GET {endpoint}/v1/models` → 200 with `data[].id` → dialect=`openai_compat`.
3. Else probe `GET {endpoint}/api/tags` → dialect=`ollama` (existing).
4. Else refuse with explicit error (capability unavailable).

## Wire format (register)

```json
{
  "provider_id": "basalt-northgate",
  "endpoint": "http://127.0.0.1:18080",
  "capabilities": {
    "dialect": "openai_compat",
    "supported_tasks": ["text_generation", "chat", "tools"],
    "models": ["qwen3.6"],
    "supports_streaming": true,
    "max_context_size": 8192,
    "engine": "basalt",
    "bind": "loopback",
    "gpu": "sm_120"
  }
}
```

## Methods to implement (beside existing Ollama HTTP)

| Squirrel need | OpenAI path | Notes |
|---|---|---|
| discover models | `GET /v1/models` | map `data[].id` → model list; ignore Ollama tags |
| health / available | `GET /health` or models | Basalt: require `loaded==true` for ready |
| chat (+ tools) | `POST /v1/chat/completions` | stream SSE if requested |
| complete (legacy) | same chat with one user msg | do not invent `/api/generate` |
| embeddings | refuse unless `/v1/embeddings` exists | Basalt Qwen3.6 pack: no claim |

## Non-goals this PR

- Do not put Basalt behind Fleet.
- Do not auto-failover Ollama → Basalt.
- Do not claim Anthropic path until tested.
- Do not change `LOCAL_AI_ENDPOINT` discovery default away from Fleet/Ollama.

## Test plan (when coded)

1. Fake HTTP server returning Basalt-shaped `/health` + `/v1/models` + chat.
2. Register `basalt-northgate` → `inference.models` lists `qwen3.6`.
3. `ai.query` / chat with tools against fixture (Detroit weather tool).
4. Ollama provider still registers and routes unchanged.
5. Wrong dialect endpoint → explicit error string, no hang.

## Code touch points

- `primals/squirrel/crates/main/src/api/ai/adapters/remote_inference.rs`
- `remote_inference/chat.rs` (new `openai_chat` module sibling)
- `handlers_inference.rs` — accept `capabilities.dialect`
- Adapter law doc: `gaia/sovereign-local/adapters/squirrel-fleet.md` (add Basalt tip after impl)

## Evidence already measured

Basalt `:18080/v1` works with Aider 0.86.2 (`openai/qwen3.6`) — see Progress 002.
