# Adapter — OpenAI-compatible clients → Fleet / ATOMIC

**Preferred tip (Tower ATOMIC):** `http://127.0.0.1:7780/v1`  
**Direct Fleet (Ollama OpenAI):** `http://127.0.0.1:11435/v1`  
**Chair Ollama (agent tools):** `http://127.0.0.1:11434` native `/api/chat`  
**Basalt (Blackwell coding tip · Node Atomic GPU tongue):** `http://127.0.0.1:18080/v1` · models `qwen4` (PCIe expert spill) / `qwen3.6` (resident) · start `engines/basalt/start-basalt.ps1` · stream `engines/basalt/basalt-gpu-stream.ps1`  
**Infernix (Blackwell alt · experimental):** `http://127.0.0.1:18081/v1` · same model id · start `engines/infernix/start-infernix.ps1`  
**GPU law:** one heavy tip (Basalt XOR Infernix XOR large Ollama XOR Comfy) — `scripts/gpu-lease.ps1`  
**PCIe law:** Basalt MoE keeps cold experts in RAM / hot on 5090 — prefer Basalt for heavy act while Node Atomic (`:7792–7794`) stays the Rust compute peer mesh. Discovery: `runtime/xdg/ecoPrimals/basalt-polaris.json`.

**Preferred open models (2026-12-09):**  
- Agent / tools: `hermes4:14b`  
- Coding act: `qwen3.6:35b-a3b` or `qwen4:35b-a3b`  
- Fast: `qwen3:8b`  

**Law:** open models only. Custom `gaia-tissue-*` melted — see `MODEL_CATALOG.md`.

```
ATOMIC :7780  (songBird tip · OpenAI shape)
    → Fleet :11435
        → Polaris :11434 / east :11436 / biomeGate :11434
```

| Client | Wire |
|---|---|
| GaiaIDE / Cline | OpenAI Compatible → `:7780/v1` · open tag above |
| Aider | `OPENAI_API_BASE=http://127.0.0.1:7780/v1` · `AIDER_MODEL=openai/hermes4:14b` (or qwen coder) |
| OpenCode | provider tip `:7780/v1` |
| Zed | `gaia_atomic` / `ollama` · open tags |
| Cursor over-agent | cloud strategy; water subtasts via MCP `gaia_agent` → Polaris `hermes4:14b` |
| gaia-hands CLI | `OLLAMA_HOST=http://127.0.0.1:11434` · model `hermes4:14b` |

Inject: `scripts/gaian/inject-node-atomic-polaris.ps1` · Tower: `scripts/gaian/water_tower_interphase.ps1`
