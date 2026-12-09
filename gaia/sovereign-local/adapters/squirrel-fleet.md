# Adapter — Squirrel → Fleet → biomeGate

## Path (target)

```text
HUD / local client
  → Squirrel (ai.query / inference.*)
    → LOCAL_AI_ENDPOINT=http://127.0.0.1:11435     # discover (/api/tags) — NO /v1
    → squirrel.toml local_endpoint may still say …/v1 for OpenAI-shaped clients
      → Fleet :11435
        → polarisLocal :11434  (prio 0)
        → biomeGate 192.168.4.114:11434  (prio 1)
```

No mandatory cloud. If Fleet/local fail: **return explicit error** — do not silently OpenRouter.

## Existing interfaces (do not invent namespaces)

| Mechanism | Where |
|---|---|
| Env discovery | `LOCAL_AI_ENDPOINT` → `OLLAMA_ENDPOINT` → `OLLAMA_URL` (`router.rs`) |
| Config | `primals/squirrel/squirrel.toml` `[ai] local_endpoint = "http://127.0.0.1:11435/v1"` |
| Runtime register | JSON-RPC `inference.register_provider` |
| Capabilities | `ai.query`, `ai.complete`, `inference.complete`, `inference.embed`, `inference.models` |
| WateringHole | `wateringHole/protocols/LOCAL_AI_SELF_PROVIDER_STANDARD.md` |

## Desk stamp 2026-12-08 (execute-2)

- Rebuilt `squirrel` release · promoted `plasmidBin/primals/squirrel.exe` (2026-12-08 09:13).  
- Junction: `protoKarya/cellMembrane` → `N:\Gaia\cellMembrane` (build path).  
- **Auto-discovery SEALED:** `LOCAL_AI_ENDPOINT=http://127.0.0.1:11435` (**no `/v1`** — tags are `/api/tags`) → “Wired … directly over HTTP (60 models)” → `ai.query`=`AUTO_FLEET_OK` (~276ms on llama3.2:3b).  
- Evidence: `results/squirrel-autodiscover-e2e-002.json`.  
- OpenRouter unset during test. TCP JSON-RPC `127.0.0.1:7791` newline-delimited.

```powershell
$env:LOCAL_AI_ENDPOINT='http://127.0.0.1:11435'
& N:\Gaia\plasmidBin\primals\squirrel.exe server --port 7791 --bind 127.0.0.1
```

Fallback still valid: `inference.register_provider` with Fleet endpoint.

## Still open

- Cancellation / hard timeout matrix.  
- Prefer `LOCAL_AI_DEFAULT_MODEL=gaia-tissue-code:2026-12-07` (default today was `mistral-nemo:12b` from fleet order).
