# Adapter — Comfy Sulphur-3 + Nano Banana

## Nest model root
`N:\comfy\models\` — Desktop Shared dirs junction here (checkpoints, diffusion_models, text_encoders, vae, loras, unet, …).

## Sulphur-3 (LOCAL video+audio)
- DiT: `diffusion_models/Sulphur-3-Q4_K_M.gguf` (`Abiray/Sulphur-3-GGUF`)
- TE + VAEs + optional turbo LoRA: `Comfy-Org/MiniMax-H3`
- Node pack: `custom_nodes/ComfyUI-GGUF` → **UnetLoaderGGUF**
- Workflow: `workflows/minimax-h3-t2v-template.json` (swap UNET → GGUF Sulphur) · `workflows/sulphur3-h3-wiring.md`
- Pull script: `scripts/pull-sulphur3-comfy.py`

## Nano Banana (API / Partner — NOT local weights)
- Nodes already in Desktop 0.47: `GeminiNanoBanana2`, `GeminiNanoBanana2V2`
- Workflow: `workflows/nano-banana-2.1.json` (+ `.api.json`)
- Law: prompts + refs leave the nest via Comfy Partner / Google Gemini image API. Requires Comfy Desktop sign-in / credits. **No checkpoint to download.**
- Prefer Sulphur/H3/LTX for sovereign local media; Banana = optional weather mouth when Kevin wants Gemini stills.

## After pull
1. Restart Comfy Desktop (load GGUF nodes).
2. Confirm files under `N:\comfy\models\…`.
3. Open MiniMax H3 T2V template → UnetLoaderGGUF = Sulphur.
4. Banana: open `nano-banana-2.1.json` only when signed into Partner.

## One local seat (redox 2026-12-09)
- **Keep:** Desktop install `N:\LLama\ComfyUI (1)` — registry name **ComfyUI** (`inst-1796425433584`). GGUF + Sulphur live here. Shared models → `N:\comfy\models` junctions.
- **Dropped:** duplicate `C:\Users\mokke\AppData\Local\Comfy-Desktop\ComfyUI-Installs\ComfyUI` (~6GB fossil) + its registry row. Backups under `%AppData%\Comfy Desktop\installations.json.bak.*`
- **Cloud:** optional weather mouth only — not a second nest body.
- Sidebar should show one laptop seat + optional Comfy Cloud. If both still appear, relaunch Desktop so it reloads `installations.json`.
