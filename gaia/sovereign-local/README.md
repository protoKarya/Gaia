# Gaia sovereign-local

**Composition over checkpoint.** Local pilot on nest · interchangeable execution seats · Fleet loopback.

Ship path: **[protoKarya/Gaia](https://github.com/protoKarya/Gaia)** → any gate `git pull` → stand up.

## Quick start (any gate)

1. Read **[STANDUP.md](./STANDUP.md)**
2. Boot:

```powershell
powershell -ExecutionPolicy Bypass -File .\gaia\sovereign-local\scripts\standup-local-ai.ps1
```

```bash
bash gaia/sovereign-local/scripts/standup-local-ai.sh
```

3. Optional weights: `pull-core-models.ps1` / `.sh` (not in git)

## Read
1. [LAW.md](./LAW.md) — drives, mesh, routing  
2. [STATUS.md](./STATUS.md) — what’s live  
3. [DEPLOYMENT.md](./DEPLOYMENT.md) · [SECURITY.md](./SECURITY.md) · [SOFTWARE_CATALOG.md](./SOFTWARE_CATALOG.md)  
4. [PRIMAL_INTEGRATION.md](./PRIMAL_INTEGRATION.md) · [MODEL_CATALOG.md](./MODEL_CATALOG.md)

## Scripts
| Script | Job |
|---|---|
| `standup-local-ai.ps1` / `.sh` | **Any-gate boot** · Ollama + Fleet smoke |
| `pull-core-models.ps1` / `.sh` | Pull validated tags |
| `ollama-nest-serve.cmd` | Ollama with nest `OLLAMA_MODELS` |
| `ai-mode.ps1 -Pilot\|-Gaming` | Fleet priority flip |
| `boot-sovereign.ps1` | Alias → standup |
| `qwen36-bench-005.py` / `qwen4-bench-007.py` | Warm tok/s + GPU residency |
| `failover-multiprovider-005.py` | Multi-seat failover probe |
| `gcb100-run.py` | Bounded coding bench |

## URLs
`http://127.0.0.1:3000` WebUI · `:11435` fleet · `:11434` local · `:8188` Comfy  

House backends (roster): biomeGate `192.168.4.114:11434` · eastGate `192.168.4.248:11436`

## Evidence (ITERATION_007 chair)
- Qwen3.6 + Qwen4 nest LIVE · Aider rust fixture PASS  
- Fleet `:11435` loopback · multi-provider failover VALIDATE  
- Results stamps under `results/*.json` (weights excluded)
