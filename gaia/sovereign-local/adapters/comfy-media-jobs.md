# Adapter — ComfyUI media jobs (lab)

**Substrate:** ComfyUI Desktop `127.0.0.1:8188` · RTX 5090  
**Consumers:** petalTongue / HUD (canonical) · Open WebUI Images (lab mouth only)

## API surface

| Action | Method |
|---|---|
| Health | `GET /system_stats` |
| Submit | `POST /prompt` `{ "prompt": <workflow>, "client_id": "…" }` |
| Status | `GET /history/{prompt_id}` · `GET /queue` |
| Cancel | `POST /interrupt` · `POST /queue` clear |
| Artifacts | `GET /view?filename=&subfolder=&type=output` |

## Validation ladder (status)

| Step | Status |
|---|---|
| 1 Text-to-image | **API sealed** · Realistic Vision 512² · seed 42 · ~22s · `gaia_t2i_002_00001_.png` |
| 2 Image-to-image | **API sealed** · denoise 0.45 · ~2.0s · `gaia_i2i_002_00001_.png` · `workflows/i2i-realisticvision-512.json` |
| 2b Gallery remake | **API sealed** · `paintings/124-…` → `paintings/remakes/124-…remake-007.png` · ~22s · `gallery-remake-007.json` |
| 3 Inpainting | pending |
| 4 LoRA load | pending |
| 5 Wan 5B short | pending |
| 6–10 Wan14B / LTX / identity / train | hold |

Workflow JSON: `workflows/t2i-realisticvision-512.json` · evidence `results/comfy-t2i-002.json`.  
WebUI conversation→image path still needs Kevin admin — **not** claimed here.

## Job metadata to persist (when sealed)

workflow JSON · custom node versions · input mappings · model revision/hash · seed · elapsed · peak VRAM · artifact path.

No paid partner nodes on local-only path. Async jobs + explicit cancel + durable status before HUD absorption.
