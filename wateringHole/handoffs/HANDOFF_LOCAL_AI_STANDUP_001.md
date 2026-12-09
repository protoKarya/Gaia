# HANDOFF — Local AI stand-up kit · 001
## 2026-12-08 · Northgate chair → every gate

**Ship:** [protoKarya/Gaia](https://github.com/protoKarya/Gaia)  
**Path:** `gaia/sovereign-local/` + `data/local-ai/` + `ollama-fleet-proxy.py`

### Why
Chair local-AI work (Fleet, Qwen3.6/4, Aider, failover, law) lived on nest disk untracked.  
Now packaged so **any gate** can `git pull` and stand up inference without rediscovery.

### Boot
```powershell
powershell -ExecutionPolicy Bypass -File .\gaia\sovereign-local\scripts\standup-local-ai.ps1
```
```bash
bash gaia/sovereign-local/scripts/standup-local-ai.sh
```

Weights are **not** in git → `pull-core-models.ps1` / `.sh` after boot.

### Validated tags (pull when VRAM allows)
- `qwen3.6:35b-a3b` — fast coding  
- `qwen4:35b-a3b` — agent (needs Ollama ≥0.40.21)  
- embeds: `nomic-embed-text`, `mxbai-embed-large`

### Excluded from git (on purpose)
- Model weights / `OLLAMA_MODELS` blobs  
- `inject/**` primal binaries + mise tgz  
- Piper onnx voices  
- Noisy `results/*.err` / pull logs (JSON evidence stamps kept)

### biomeGate
Still eastGate’s execution lane. This kit does not require biome to boot desk AI.

See `gaia/sovereign-local/STANDUP.md`.
