# HANDOFF — Sulphur-3 pull + Nano Banana wiring
## 2026-12-08 · Northgate chair · EXECUTED

### Sulphur-3 (LOCAL · nest)
Pulled to `N:\comfy\models\` (~30.4 GB kit):

| Piece | File | Size |
|---|---|---|
| DiT | `diffusion_models/Sulphur-3-Q4_K_M.gguf` | 10.77 GB |
| TE | `text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors` | 14.61 GB |
| Video VAE | `vae/minimax_h3_video_vae_int8_convrot.safetensors` | 2.62 GB |
| Audio VAE | `vae/minimax_h3_audio_vae_fp32.safetensors` | 0.56 GB |
| Turbo LoRA | `loras/minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors` | 1.82 GB |

Evidence: `gaia/sovereign-local/results/sulphur3-pull-008.json`  
Script: `gaia/sovereign-local/scripts/pull-sulphur3-comfy.py`

### Wiring
- Desktop Shared model dirs **junctioned → nest** (diffusion_models, text_encoders, vae, loras, unet, latent_upscale_models, embeddings, model_patches).
- Installed `ComfyUI-GGUF` (city96) + `gguf` pip into Comfy standalone-env.
- Workflows deposited:
  - `workflows/minimax-h3-t2v-template.json` (+ user `minimax-h3-t2v-sulphur.json`)
  - `workflows/sulphur3-h3-wiring.md`
  - `workflows/sulphur3-loader.api.json`
- **Kevin: restart Comfy Desktop** so `UnetLoaderGGUF` loads, then open H3 T2V template → swap UNET → **Unet Loader (GGUF)** = `Sulphur-3-Q4_K_M.gguf`.

### Nano Banana (API Partner · NOT local)
- Nodes already live: `GeminiNanoBanana2`, `GeminiNanoBanana2V2` (Desktop 0.47).
- Workflows: `workflows/nano-banana-2.1.json` + `.api.json` (also under Comfy user workflows).
- **No weights to pull** — Gemini image API via Comfy Partner. Needs Desktop sign-in / credits. Prompts leave the nest.
- Adapter: `gaia/sovereign-local/adapters/comfy-sulphur-banana.md`

### Verify after restart
```text
dir N:\comfy\models\diffusion_models\Sulphur-3-Q4_K_M.gguf
# Comfy object_info should list UnetLoaderGGUF
# Template library / user workflows: minimax-h3-t2v-sulphur · nano-banana-2.1
```
