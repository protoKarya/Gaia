# Stand up local AI (any gate) · protoKarya/Gaia

**Law:** Composition over checkpoint. Fleet loopback. No silent cloud.

After `git pull` of [protoKarya/Gaia](https://github.com/protoKarya/Gaia):

```text
gaia/sovereign-local/   ← this kit
data/local-ai/          ← fleet roster + self-provider
ollama-fleet-proxy.py   ← Fleet mouth :11435
```

## 1. Prerequisites

| Need | Notes |
|---|---|
| Ollama | ≥ **0.40.21** for Qwen4 tags |
| Python 3 | Fleet proxy + benches |
| Model store | Set `OLLAMA_MODELS` (Polaris nest: `N:\ollama\models`) |
| Optional | Docker (WebUI/SearXNG/Qdrant), Aider, nvidia-smi |

Weights are **not** in git. Pull tags after boot.

## 2. Boot (Windows)

```powershell
cd <Gaia-repo>
powershell -ExecutionPolicy Bypass -File .\gaia\sovereign-local\scripts\standup-local-ai.ps1
```

## 3. Boot (Linux gate)

```bash
cd <Gaia-repo>
bash gaia/sovereign-local/scripts/standup-local-ai.sh
```

## 4. Smoke

Capability truth (no silent cloud):

```powershell
powershell -ExecutionPolicy Bypass -File .\gaia\sovereign-local\scripts\probe-capability-surface.ps1
# writes data/local-ai/capability-surface.json · mirrors gut commercial-capability-stamp
```

`standup-local-ai.ps1` invokes the probe after Ollama/Fleet smoke. Qdrant: `docker compose -f gaia/sovereign-local/configs/docker-compose.sovereign.yml up -d qdrant` when Docker is up.

```text
curl -s http://127.0.0.1:11434/api/tags
curl -s http://127.0.0.1:11435/api/tags
curl -s http://127.0.0.1:11435/v1/models
```

OpenAI clients → `http://127.0.0.1:11435/v1` (key any non-empty string, e.g. `ollama`).

## 5. Core model pull (optional)

```powershell
powershell -File .\gaia\sovereign-local\scripts\pull-core-models.ps1
# or: bash gaia/sovereign-local/scripts/pull-core-models.sh
```

Validated coding seats (Northgate evidence 2026-12-08):

| Tag | Role | Evidence |
|---|---|---|
| `qwen3.6:35b-a3b` | Fast coding MoE · ~150 tok/s on 5090 | Aider PASS · GCB-10 |
| `qwen4:35b-a3b` | Agent/coding · full VRAM · ~65 tok/s | Aider PASS ~23s |
| `nomic-embed-text` | Embeddings 768-d | nest |
| `mxbai-embed-large` | Embeddings | nest |

See [MODEL_CATALOG.md](./MODEL_CATALOG.md). Catalog ≠ auto-download for 100B+.

## 6. Coding agent (Aider → Fleet)

```text
aider --model openai/qwen3.6:35b-a3b \
  --openai-api-base http://127.0.0.1:11435/v1 \
  --openai-api-key ollama
```

Rust fixture: `tests/rust-bench/` (broken `add` → sum).

## 7. Roster

Edit `data/local-ai/fleet-gates.json` for this house.  
`ai-mode.ps1 -Pilot` / `-Gaming` flips polarisLocal vs biomeGate priority.  
Fleet bind stays **127.0.0.1** unless you knowingly override `FLEET_BIND`.

## 8. Read next

1. [LAW.md](./LAW.md)  
2. [STATUS.md](./STATUS.md)  
3. [DEPLOYMENT.md](./DEPLOYMENT.md) · [SECURITY.md](./SECURITY.md)  
4. Handoffs under `wateringHole/handoffs/HANDOFF_*CHAIR*` / `*LOCAL_AI*`
