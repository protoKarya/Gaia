# Basalt · experimental Blackwell provider (Northgate)

Isolated install. Does **not** replace Ollama. Loopback only: `http://127.0.0.1:18080`.

- Engine: Basalt **v0.7.3** (MIT)
- Pack: `Qwen3.6-35B-A3B-NVFP4.basalt` (Apache-2.0 · SHA verified)
- cuBLAS: bundled redistributable under `cuda-redist/` (prepended by start script)
- Start: `.\start-basalt.ps1`
- Handoff: `wateringHole/handoffs/HANDOFF_BLACKWELL_INFERENCE_FRONTIER_PROGRESS_001.md`

Stop / stream before gaming / Comfy / large Ollama — same 5090 VRAM pool.  
**Gaming stream:** `.\basalt-gpu-stream.ps1 -Action game-on` then after play `-Action game-off` · see `STREAM.md`.
