# Deploy · any gate

```powershell
# from clone of github.com/protoKarya/Gaia
powershell -ExecutionPolicy Bypass -File .\gaia\sovereign-local\scripts\standup-local-ai.ps1
```

```bash
bash gaia/sovereign-local/scripts/standup-local-ai.sh
```

Full notes: [STANDUP.md](./STANDUP.md)

| Service | Bind |
|---|---|
| Open WebUI | `127.0.0.1:3000` → fleet `:11435` + Comfy |
| SearXNG | `127.0.0.1:8888` |
| Qdrant | `127.0.0.1:6333` |
| Nest Ollama | `127.0.0.1:11434` · `$OLLAMA_MODELS` |
| Fleet | `127.0.0.1:11435` |
| Comfy | `127.0.0.1:8188` |

Compose: `configs/docker-compose.sovereign.yml`  
Stop: `docker compose -f ... down` · quit Comfy/Ollama  

First WebUI visit: create local admin · Images → Comfy `http://host.docker.internal:8188/` + API workflow.

Weights: `pull-core-models.ps1` / `.sh` after boot.
