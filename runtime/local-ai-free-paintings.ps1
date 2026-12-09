# Free Gaia-made images INTO Comfy + LOCAL forge (no cloud filter).
# Junctions only — originals stay in repo. Comfy reads them as inputs.
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$Paint = Join-Path $Root 'paintings'
$Static = Join-Path $Root 'static\paintings'
$GutImg = Join-Path $Root 'data\gut\images'
$ComfyIn = 'C:\Users\mokke\AppData\Local\Comfy-Desktop\ComfyUI-Shared\input'
$Forge = Join-Path $Root 'data\local-ai\freed'
$Vault = Join-Path $Root 'data\local-ai\input'

New-Item -ItemType Directory -Force -Path $ComfyIn, $Forge, $Vault | Out-Null

function Ensure-Junction($Link, $Target) {
  if (-not (Test-Path $Target)) { Write-Host "SKIP missing $Target"; return }
  if (Test-Path $Link) {
    $item = Get-Item $Link -Force
    if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
      Write-Host "OK junction $Link"
      return
    }
    Write-Host "WARN exists non-junction $Link — leave alone"
    return
  }
  cmd /c mklink /J "$Link" "$Target" | Out-Host
}

Ensure-Junction (Join-Path $ComfyIn 'gaia-paintings') $Paint
Ensure-Junction (Join-Path $ComfyIn 'gaia-static-paintings') $Static
Ensure-Junction (Join-Path $ComfyIn 'gaia-gut-images') $GutImg
Ensure-Junction (Join-Path $Vault 'paintings') $Paint

$n = @(Get-ChildItem $Paint -File -ErrorAction SilentlyContinue).Count
$ns = @(Get-ChildItem $Static -File -ErrorAction SilentlyContinue).Count
$ng = @(Get-ChildItem $GutImg -File -ErrorAction SilentlyContinue).Count
$manifest = [ordered]@{
  ok = $true
  organ = 'local-forge-freed'
  law = 'Gaia-made images are FREE on LOCAL disk · Comfy input · no provider veil'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  counts = @{ paintings = $n; static_paintings = $ns; gut_images = $ng; total = ($n + $ns + $ng) }
  comfy_input = $ComfyIn
  junctions = @(
    "$ComfyIn\gaia-paintings",
    "$ComfyIn\gaia-static-paintings",
    "$ComfyIn\gaia-gut-images"
  )
  video_path = 'LOCAL Wan/LTXV/SVD weights on RTX 5090 — not Kling/ByteDance/Grok API nodes (those still wear provider rules)'
}
$manifest | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $Forge 'manifest.json') -Encoding utf8
Write-Host "FREED paintings=$n static=$ns gut=$ng → Comfy input + $Forge\manifest.json"
