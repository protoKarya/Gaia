# Wire SD WebUI Forge into LOCAL Gaia AI · enable --api · free paintings · CUDA note
$ErrorActionPreference = 'Continue'
$Root = Split-Path -Parent $PSScriptRoot
$ForgeRoot = 'C:\Users\mokke\Downloads\webui_forge_cu121_torch231'
$Webui = Join-Path $ForgeRoot 'webui'
$UserBat = Join-Path $Webui 'webui-user.bat'
$Paint = Join-Path $Root 'paintings'

if (-not (Test-Path $Webui)) { Write-Host "MISS forge $Webui"; exit 1 }

# Enable API + bind loopback (Cursor/Gaia talk HTTP; no LAN paint of secrets)
$bat = @"
@echo off
set PYTHON=
set GIT=
set VENV_DIR=
REM --api = Gaia/Cursor can POST txt2img · --listen 127.0.0.1 only
REM RTX 5090 (sm_120) needs torch cu128+/cu130 — this pack is cu121 (warn). Prefer Comfy :8188 for GPU pixels until upgraded.
set COMMANDLINE_ARGS=--api --port 7860 --cors-allow-origins http://127.0.0.1:8095,http://192.168.4.147:8095 --autolaunch
call webui.bat
"@
Set-Content -Path $UserBat -Value $bat -Encoding ASCII
Write-Host "wrote $UserBat"


# Inputs / outputs + free Gaia paintings
$in = Join-Path $Webui 'inputs'
$out = Join-Path $Webui 'outputs'
New-Item -ItemType Directory -Force -Path $in, $out | Out-Null
$link = Join-Path $in 'gaia-paintings'
if (-not (Test-Path $link)) {
  cmd /c mklink /J "$link" "$Paint" | Out-Host
} else { Write-Host "OK $link" }

# Catalog for Gaia gut
$ckpt = Get-ChildItem (Join-Path $Webui 'models\Stable-diffusion') -File -ErrorAction SilentlyContinue |
  Where-Object { $_.Extension -match 'safetensors|ckpt' } |
  ForEach-Object { @{ name = $_.Name; mb = [math]::Round($_.Length/1MB) } }
$alive = $false
try { $null = Invoke-WebRequest 'http://127.0.0.1:7860/internal/ping' -UseBasicParsing -TimeoutSec 2; $alive = $true } catch {}
$api = $false
try { $null = Invoke-RestMethod 'http://127.0.0.1:7860/sdapi/v1/sd-models' -TimeoutSec 2; $api = $true } catch {}

$cat = [ordered]@{
  ok = $true
  organ = 'webui-forge'
  law = '3rd LOCAL mouth · Forge pixels · Ollama tissue text · Comfy workflows · provider rules do not bind desk'
  path = $ForgeRoot
  url = 'http://127.0.0.1:7860'
  sdapi = 'http://127.0.0.1:7860/sdapi/v1'
  alive = $alive
  api_enabled = $api
  cuda_note = 'Pack is torch 2.3.1+cu121 — RTX 5090 sm_120 unsupported. Upgrade Forge torch to cu128/cu130 OR use Comfy :8188 (already cu130) for GPU.'
  checkpoints = $ckpt
  inputs = $in
  gaia_paintings = $link
  restart = 'Re-launch Forge after webui-user.bat change so /sdapi/v1/* appears'
}
$dir = Join-Path $Root 'data\local-ai'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$cat | ConvertTo-Json -Depth 6 | Set-Content (Join-Path $dir 'webui-forge.json') -Encoding utf8
Write-Host ("Forge alive={0} api={1} ckpts={2}" -f $alive, $api, @($ckpt).Count)
Write-Host "CURSOR TEXT ready now via Ollama :11434/v1 · Forge = pixels (after --api restart + CUDA upgrade)"
