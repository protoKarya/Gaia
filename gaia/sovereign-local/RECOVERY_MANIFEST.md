# Recovery / deployment manifest — ITERATION_002

**Stamp:** 2026-12-08T14:01Z · Polaris desk · git `7dcbf449b` (`northgate/redox-living-mesh-2026-11-29`)  
**Scope:** reproducible recovery after memory wipe. **No secrets.**

## 1. Gate identity

| Seat | Endpoint | Role |
|---|---|---|
| Polaris (this desk) | Wi‑Fi `192.168.4.106` · hostname `POLARIS` | Daily driver · **N:\ollama\models nest** · pilot first |
| eastGate | `192.168.4.248` | Brain · Forgejo :3000 · gate :8443 · data :8080 · **never `.244`** |
| biomeGate | `192.168.4.114:11434` | LAN backend / site / gaming offload |
| Fleet boundary | `127.0.0.1:11435` | Inference mouth (local prio0 → biomeGate prio1) |
| WAN | primals.eco · nestgate.io | Public faces (not local inference) |

Hardware (Polaris): 9950X3D · ~96GB · RTX 5090 32GB.

## 2. Runtime / service versions (observed)

| Component | Version / note |
|---|---|
| Ollama | 0.40.16 · nest `N:\ollama\models` (~133GB) |
| Docker | 28.0.4 |
| Python | 3.12.10 |
| rustc | 1.100.0 |
| Node | v22.15.0 |
| ComfyUI Desktop | 0.47.2 · cuda:0 RTX 5090 · ~1102 object_info nodes |
| Open WebUI | container `gaia-open-webui` · healthy `:3000` |
| SearXNG | `gaia-searxng` `:8888` |
| Qdrant | `gaia-qdrant` `:6333` · 0 collections (index only) |
| Aider | 0.86.x (installed) |
| OpenCode | 1.19.x (installed) |
| faster-whisper / piper | installed (round-trip not yet validated) |

## 3. Git

| Repo path | Branch | HEAD (short) |
|---|---|---|
| `N:\Gaia` | `northgate/redox-living-mesh-2026-11-29` | `7dcbf449b` |

Re-measure: `git -C N:\Gaia rev-parse HEAD`. Dirty trees expected during active redox — do not treat dirty as broken boot.

## 4. Model identifiers (nest local · 23)

Roles are **proposed from inventory**, not yet benchmark-locked.

| Role | Models (local nest) |
|---|---|
| Coding | `gaia-tissue-code:2026-12-07`, `gaia-tissue-code:2026-12-05`, `gaia-tissue-forge:2026-12-07`, `qwen2.5-coder:14b`, `qwen2.5-coder:32b`, `deepseek-coder-v2:16b`, `codestral:22b` |
| Reasoning | `gaia-tissue-reason:2026-12-07`, `gaia-tissue-cortex:2026-12-07` |
| Fast chat | `llama3.2:3b`, `gaia-tissue-heart:2026-12-05`, `qwen3:8b`, `qwen3:14b`, `phi4`, `gemma3:12b` |
| Vision | `qwen3-vl:4b`, `qwen3-vl:8b`, `minicpm-v`, `glm-ocr` |
| Embeddings | `nomic-embed-text`, `mxbai-embed-large` |
| General / heavy | `qwen3.8:27b`, `flint:40b` |

Fleet enumerates **62** (union local+biome+aliases). biomeGate **15**.  
Checksums: use `ollama show <tag>` / blob digests under `N:\ollama\models` when sealing a release; not duplicated here.

**Correction vs cloud handoff:** Polaris nest is **not empty** — local-first pilot with tissues on N:.

## 5. ComfyUI

- Binary: `C:\Program Files\Comfy Desktop\Comfy Desktop.exe`
- API: `http://127.0.0.1:8188`
- Workflows: deposit API-export JSON under `gaia/sovereign-local/workflows/` (folder ready; **image gen from chat not yet sealed**)
- Custom nodes: inventory via `/object_info` (1102 node types present)

## 6. Agent configs / permissions

| Agent | Config | Bound |
|---|---|---|
| Open WebUI | compose → `host.docker.internal:11435` | lab mouth only |
| Aider | `configs/aider.env.example` → fleet `/v1` | bounded worktrees only |
| OpenCode | `gaia-fleet` provider | same |
| Squirrel | toml may list `/v1`; **env** `LOCAL_AI_ENDPOINT=http://127.0.0.1:11435` (**no `/v1`**) | SSH biomeGate: `id_ed25519_vps` |

Privileged: no unrestricted full-mesh writes from coding agents.

## 7. Canonical memory storage

| Layer | Role | Path / service |
|---|---|---|
| NestGate objects | authoritative content-addressed | nestgate / primal contracts (inspect before ownership flip) |
| Qdrant | **derived** semantic index only | `:6333` · disposable collections |
| rhizoCrypt / loamSpine | candidate persistence | primals |
| sweetGrass | provenance | primals |
| footPrint | CANONICAL product memory shelf | sporeGarden |
| Open WebUI | **not** canonical Gaia memory | lab only |

## 8. Environment variable **names** (no values)

```
OLLAMA_MODELS
OLLAMA_HOST
LOCAL_AI_ENDPOINT
OLLAMA_ENDPOINT
OLLAMA_URL
OPENAI_API_BASE
OPENAI_API_KEY
SQUIRREL_*
OPENROUTER_API_KEY   # optional online — disable for sovereignty tests
AI_HTTP_PROVIDERS
AI_PROVIDER_SOCKETS
COMPUTE_SOCKET
SQUIRREL_INFERENCE_TIMEOUT_SECS
```

Desk observation 2026-12-08: `OLLAMA_MODELS` + `OLLAMA_HOST` present; `LOCAL_AI_ENDPOINT` **not** set in User env (toml fallback exists).

## 9. Persistent volumes

| Volume | Purpose |
|---|---|
| `N:\Gaia` | organism repo |
| `N:\ollama\models` | nest weights |
| Docker volumes for `gaia-open-webui`, `gaia-qdrant`, `gaia-searxng` | lab state |
| Comfy Desktop user data | workflows / models (Desktop app paths) |

## 10. Startup dependencies

1. Nest Ollama (`ollama-nest-serve.cmd` · port 11434)  
2. `ai-mode.ps1 -Pilot`  
3. `water_fleet_enmesh.ps1` → `:11435`  
4. Comfy Desktop if media needed (`:8188`)  
5. `docker compose -f configs/docker-compose.sovereign.yml up -d`

One-shot: `scripts/boot-sovereign.ps1` (idempotent — skips listeners already up).

## 11. Recovery instructions

1. Confirm Wi‑Fi Black Mesa / IP `.106`; ping `192.168.4.114` and `192.168.4.248`.  
2. Ensure `N:\ollama\models` exists; set User `OLLAMA_MODELS`.  
3. Run `boot-sovereign.ps1`.  
4. Health: see §13.  
5. If fleet empty of local tags: restart nest serve, then re-enmesh.  
6. If WebUI unhealthy: `docker compose ... up -d --force-recreate`.  
7. Restore compose from `results/recovery-smoke-002/` if lab compose lost.

## 12. Health checks

```powershell
Invoke-RestMethod http://127.0.0.1:11434/api/tags
Invoke-RestMethod http://127.0.0.1:11435/api/tags
Invoke-WebRequest  http://127.0.0.1:3000/health
Invoke-RestMethod http://127.0.0.1:6333/collections
Invoke-RestMethod http://127.0.0.1:8188/system_stats
Invoke-RestMethod http://192.168.4.114:11434/api/tags
```

Evidence: `results/health-snap-002.json`, `results/fleet-probes.json`, `results/recovery-smoke-002.json`.

## 13. Rollback paths

| Change | Rollback |
|---|---|
| Compose lab stack | `docker compose ... down` · restore compose file from recovery-smoke backup |
| Fleet gates JSON | restore prior `fleet-gates.json` / re-run enmesh from known-good |
| Model promote to biomeGate | leave nest intact; remove tag on biome only |
| Boot script edits | git checkout path |
| Coding-agent patches | isolated worktree only — discard branch |

## 14. Validated recovery smoke (002)

- **boot-sovereign.ps1** re-run while stack live → mouths stayed up (`boot_idempotent.mouths_ok=true`).  
- **Noncritical restart:** `docker restart gaia-searxng` → healthy in ~2s.  
- **Backup/restore smoke:** compose + qdrant metadata copied under `results/recovery-smoke-002/`.

## 15. Explicit non-goals this stamp

- Do not flatten live mesh to match review prose.  
- Do not treat Open WebUI as HUD.  
- Do not pull Qwen4 / AgentWorld until inventory + VRAM verified.  
- Do not introduce LiteLLM as permanent router before Squirrel↔Fleet parity.
