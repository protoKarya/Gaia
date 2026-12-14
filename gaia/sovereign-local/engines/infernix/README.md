# Infernix · experimental Blackwell provider (Northgate)

Isolated install. Loopback only: `http://127.0.0.1:18081/v1`.

- Engine: Infernix **windows-2026.12.11** (Apache-2.0)
- Pack: `qwen3_6_35b_a3b.ninfer` from `neroued/Qwen3.6-35B-A3B-NInfer` (Apache-2.0 · SHA verified)
- Start: `.\start-infernix.ps1`
- Lease: refuses if Basalt `:18080` is up
- Handoff: `wateringHole/handoffs/HANDOFF_BLACKWELL_INFERENCE_FRONTIER_PROGRESS_003.md`

Do not co-reside with Basalt / large Ollama / Comfy on the 5090.
