# LOCAL video freedom = weights on disk. Provider *Api nodes still bind you.
# RTX 5090 32GB can hold Wan 2.1 / LTX-Video. Put files under Comfy shared models.
$Shared = 'C:\Users\mokke\AppData\Local\Comfy-Desktop\ComfyUI-Shared\models'
New-Item -ItemType Directory -Force -Path "$Shared\diffusion_models","$Shared\text_encoders","$Shared\vae","$Shared\checkpoints" | Out-Null
Write-Host @"
LOCAL VIDEO PULL (libre — no Kling/ByteDance/Grok API):

1. In Comfy Desktop → Manager / model browser, download LOCAL packs:
   - Wan 2.1 Image-to-Video (diffusion_models + vae + text encoders)
   - OR LTX-Video / HunyuanVideo local (not *Api nodes)

2. Target folders:
   $Shared\diffusion_models
   $Shared\text_encoders
   $Shared\vae

3. Workflow: LoadImage → gaia-paintings/<any>.jpg → WanImageToVideo / LTXVImgToVideo → SaveVideo
   Prompt whatever you want. Desk law. No provider veil.

4. Verify:  runtime\local-ai-comfy-status.ps1   (heavy_weights should be > 0)

Cursor text stays on Ollama :11434/v1. Pixels/motion stay on Comfy :8188.
"@
Get-ChildItem $Shared -Recurse -File -ErrorAction SilentlyContinue | Where-Object Length -gt 50MB | Select-Object Name,@{N='MB';E={[math]::Round($_.Length/1MB)}}
