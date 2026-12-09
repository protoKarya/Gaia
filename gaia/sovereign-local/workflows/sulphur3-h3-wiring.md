# Sulphur-3 wiring (Comfy Desktop)

## Weights (nest)
| File | Folder |
|---|---|
| `Sulphur-3-Q4_K_M.gguf` | `N:\comfy\models\diffusion_models\` |
| `qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors` | `N:\comfy\models\text_encoders\` |
| `minimax_h3_video_vae_int8_convrot.safetensors` | `N:\comfy\models\vae\` |
| `minimax_h3_audio_vae_fp32.safetensors` | `N:\comfy\models\vae\` |
| `minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors` | `N:\comfy\models\loras\` (optional) |

Desktop Shared folders are **junctions** → nest for checkpoints/diffusion/text_encoders/vae/loras/unet/…

## Nodes
1. Install: `custom_nodes/ComfyUI-GGUF` (city96) — **done**
2. **Restart Comfy Desktop** so `UnetLoaderGGUF` appears
3. Open template `minimax-h3-t2v-template.json`
4. Replace **UNETLoader** diffusion file with **Unet Loader (GGUF)** → `Sulphur-3-Q4_K_M.gguf`
5. Keep CLIPLoader TE + both VAE loaders as MiniMax-H3 companions
6. Optional: stack turbo LoRA for 6–8 steps

## Law
Sulphur = local video+audio weather on 5090. Not Ollama.
