# LOCAL AI · WATER · Cursor overtime

**Gate:** polaris (desk RTX 5090)  
**Stamp:** 2026-12-04

## Live now
| engine | port | role |
|---|---|---|
| **Ollama** | `:11434` · `/v1` | tissue MoE · **Cursor primary** |
| **ComfyUI Desktop** | `:8188` | vision · image · agent workflows |
| **llama.cpp** | winget `ggml.llamacpp` · serve `:8741` | GGUF when weights land (not `:8080`) |

## Cursor → LOCAL
Settings → Models → **OpenAI Compatible**
- Base URL: `http://127.0.0.1:11434/v1`
- API Key: `ollama`
- Model: `gaia-tissue-code:latest`

Alt when `llama-server` has a GGUF: `http://127.0.0.1:8741/v1`

## WATER mouths
- `/api/local-ai` — live probe Comfy + Ollama + llama.cpp
- `/api/tissue` — tissue roster + Cursor hints
- `/api/water` — LAN water inject (LOCAL digest in the flow)
- boot: `runtime/local-ai-boot.ps1`

## Law
LOCAL water digests on the desk. Cloud is not the brain. `:8080` stays `gaia_gate`.

## Continues →
**2026-12-05 SELF provider · community mesh:**  
`handoffs/SELF_PROVIDER_COMMUNITY_MESH_2026-12-05.md`  
`protocols/LOCAL_AI_SELF_PROVIDER_STANDARD.md`  

Gaia is now the LOCAL AI provider for SELF — dogfooded primals + enrolled externals — so other gates can mesh without guessing.
