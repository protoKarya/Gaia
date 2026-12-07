# Classify Comfy nodes: LOCAL silicon vs PROVIDER API (provider = restrictions).
$ErrorActionPreference = 'Continue'
$out = Join-Path (Split-Path -Parent $PSScriptRoot) 'data\local-ai\comfy-node-map.json'
New-Item -ItemType Directory -Force -Path (Split-Path $out) | Out-Null

try {
  $oi = Invoke-RestMethod 'http://127.0.0.1:8188/object_info' -TimeoutSec 20
} catch {
  Write-Host "Comfy down: $_"; exit 1
}

$names = @($oi.PSObject.Properties.Name)
$providerRe = 'Api$|Api[A-Z]|ByteDance|Kling|Luma|Runway|Pixverse|Vidu|HeyGen|GrokVideo|Veo|Minimax|MiniMax|Pika|HappyHorse|Creatify|Bria|Topaz|Veed|SyncLip|Viggle|Pruna|ClarityCrystal|HitPaw|ComfyCloud|Wan2TextToVideoApi|Wan2ImageToVideoApi|Wan3|LtxApi|HunyuanImageTextToImageApi|HunyuanImageEditApi|Flux3|FluxVideo|GeminiVideo'
$localVideoRe = '^Wan(ImageToVideo|FirstLastFrameToVideo|Animate|Vace|Fun|Camera|Sound|HuMo|Phantom|SCAIL|InfiniteTalk|Dancer|Move|Track|Context|22)|Empty(LTXV|Hunyuan|Mochi|Cosmos|ARVideo)|LTXV|HunyuanVideo|HunyuanImageToVideo|SVD_|CreateVideo|SaveVideo|LoadVideo|FrameInterpol|ReplaceVideoLatent|TrimVideoLatent|GetVideoComponents|Video(Trim|Crop|Slice|Frame|Linear|Triangle|Random|Deflicker)'

$provider = @($names | Where-Object { $_ -match $providerRe })
$localVideo = @($names | Where-Object { $_ -match $localVideoRe -and $_ -notmatch $providerRe })
$weights = Get-ChildItem 'C:\Users\mokke\AppData\Local\Comfy-Desktop\ComfyUI-Shared\models' -Recurse -File -ErrorAction SilentlyContinue |
  Where-Object { $_.Length -gt 50MB } |
  ForEach-Object { @{ name = $_.Name; mb = [math]::Round($_.Length/1MB); path = $_.FullName } }

$map = [ordered]@{
  ok = $true
  organ = 'comfy-node-map'
  law = 'Restrictions ALWAYS come from API providers · LOCAL weights = full freedom of movement'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  comfy = 'http://127.0.0.1:8188'
  totals = @{ nodes = $names.Count; provider_api = $provider.Count; local_video_family = $localVideo.Count; heavy_weights = @($weights).Count }
  provider_api_sample = $provider | Select-Object -First 40
  local_video_family = $localVideo | Select-Object -First 60
  heavy_weights = $weights
  next = @(
    'Download LOCAL Wan 2.1 / LTX-Video / HunyuanVideo weights into ComfyUI-Shared/models',
    'Avoid *Api / Kling / ByteDance / GrokVideo nodes for libre gen',
    'Use gaia-paintings junction as LoadImage / I2V start frames',
    'Ollama :11434/v1 + llama.cpp :8741 for text · Comfy for pixels/motion'
  )
}
$map | ConvertTo-Json -Depth 6 | Set-Content $out -Encoding utf8
Write-Host ("nodes={0} provider_api={1} local_video_family={2} weights>50MB={3}" -f $names.Count, $provider.Count, $localVideo.Count, @($weights).Count)
Write-Host "wrote $out"
