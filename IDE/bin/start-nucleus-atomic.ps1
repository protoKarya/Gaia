#Requires -Version 5.1
<#
.SYNOPSIS
  Bring up GaiaIDE nucleus: fleet(:11435) → songBird ATOMIC(:7780) → squirrel MCP hub
  Backend HEART = biomegate COLISEUM .114:11434 (stable ollama).
#>
param(
  [string]$Heart = $(if ($env:HEART_IP) { "http://$($env:HEART_IP):11434" } else { 'http://192.168.4.114:11434' }),
  [string]$Model = $(if ($env:GAIA_MODEL) { $env:GAIA_MODEL } else { 'gaia-tissue-code:2026-12-07' })
)

$ErrorActionPreference = 'Continue'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$py = 'C:\Users\mokke\AppData\Local\Programs\Python\Python312\python.exe'
$logDir = Join-Path $Repo 'data\gut'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null

Write-Host "=== NUCLEUS ATOMIC ==="
Write-Host "  HEART $Heart"
Write-Host "  MODEL $Model"

# 0) Prove coliseum
try {
  Invoke-RestMethod "$Heart/api/tags" -TimeoutSec 8 | Out-Null
  Write-Host '  COLISEUM OK'
} catch {
  throw "COLISEUM down ($Heart) — biomegate ollama must be up first. $_"
}

# 1) Fleet proxy :11435 (points at heart via ollama-fleet-proxy seed)
$fleetUp = $false
try {
  Invoke-RestMethod 'http://127.0.0.1:11435/api/tags' -TimeoutSec 3 | Out-Null
  $fleetUp = $true
  Write-Host '  FLEET already up'
} catch {}
if (-not $fleetUp) {
  $flog = Join-Path $logDir 'fleet-proxy.log'
  Get-CimInstance Win32_Process -EA SilentlyContinue | Where-Object {
    $_.CommandLine -match 'ollama-fleet-proxy'
  } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -EA SilentlyContinue }
  Start-Process -FilePath $py `
    -ArgumentList @('-u', (Join-Path $Repo 'ollama-fleet-proxy.py')) `
    -WorkingDirectory $Repo `
    -RedirectStandardOutput $flog -RedirectStandardError "$flog.err" `
    -WindowStyle Hidden
  for ($i = 0; $i -lt 15; $i++) {
    Start-Sleep 1
    try { Invoke-RestMethod 'http://127.0.0.1:11435/api/tags' -TimeoutSec 2 | Out-Null; $fleetUp = $true; break } catch {}
  }
  if ($fleetUp) { Write-Host '  FLEET started :11435 → heart' } else { Write-Host '  WARN fleet not ready — see data/gut/fleet-proxy.log' }
}

# 2) songBird Tower ATOMIC :7780
& (Join-Path $Repo 'scripts\gaian\water_tower_interphase.ps1')
try {
  Invoke-RestMethod 'http://127.0.0.1:7780/v1/models' -Headers @{ Authorization = 'Bearer ollama' } -TimeoutSec 5 | Out-Null
  Write-Host '  ATOMIC OK :7780/v1'
} catch {
  Write-Host '  WARN ATOMIC /v1 not ready yet'
}

# 3) squirrel hub TCP (behind tower; MCP stdio still primary for GaiaIDE)
$sq = Join-Path $env:LOCALAPPDATA 'Gaia\bin\squirrel.exe'
if (Test-Path $sq) {
  Get-Process squirrel -EA SilentlyContinue | Stop-Process -Force
  $env:GAIA_ROOT = $Repo
  $env:OPENAI_BASE_URL = 'http://127.0.0.1:7780/v1'
  $env:OPENAI_API_KEY = 'ollama'
  $env:LOCAL_AI_ENDPOINT = $Heart
  $env:OLLAMA_HOST = $Heart
  $env:GAIA_MODEL = $Model
  $env:SQUIRREL_PORT = '11438'
  $env:SQUIRREL_BIND = '127.0.0.1'
  Start-Process -FilePath $sq -ArgumentList @('server','--port','11438','--bind','127.0.0.1') `
    -WorkingDirectory $Repo -WindowStyle Hidden
  'tcp:127.0.0.1:11438' | Set-Content (Join-Path $Repo 'runtime\squirrel-ipc-port') -Encoding ascii -NoNewline
  Write-Host '  SQUIRREL hub :11438 (LOCAL_AI=coliseum)'
} else {
  Write-Host '  WARN squirrel.exe missing'
}

# 4) Tip files for clients
$atomic = 'http://127.0.0.1:7780/v1'
Set-Content (Join-Path $Repo 'runtime\gaia-openai-base.txt') $atomic -Encoding utf8
Set-Content (Join-Path $Repo 'runtime\gaia-atomic-tip.txt') $atomic -Encoding utf8

@{
  ok = $true
  organ = 'nucleus-atomic'
  ts = (Get-Date).ToString('o')
  heart = $Heart
  fleet = 'http://127.0.0.1:11435'
  atomic = $atomic
  squirrel = 'tcp:127.0.0.1:11438'
  model = $Model
  law = 'GaiaIDE → ATOMIC :7780 → fleet → COLISEUM · squirrel/gaia MCP = rust primals'
} | ConvertTo-Json | Set-Content (Join-Path $logDir 'nucleus-atomic.json') -Encoding utf8

Write-Host '=== NUCLEUS READY · GaiaIDE tip http://127.0.0.1:7780/v1 ==='
