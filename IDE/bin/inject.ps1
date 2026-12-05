#Requires -Version 5.1
<#
.SYNOPSIS
  Inject Gaia IDE pack on any gate (Windows).
.PARAMETER PolarisIp
  LAN IP of polaris / tower host. Default 192.168.4.147. On polaris itself, loopback mouths are preferred.
.PARAMETER HeartIp
  biomeGate HEART. Default 192.168.4.114.
.PARAMETER StartIde
  Start gaia-ide after install.
.PARAMETER SkipContinue
  Do not write ~/.continue/config.json
.PARAMETER SkipOpilot
  Do not merge opilot.* into VS Code user settings.
#>
param(
  [string]$PolarisIp = $(if ($env:POLARIS_IP) { $env:POLARIS_IP } else { '192.168.4.147' }),
  [string]$HeartIp = $(if ($env:HEART_IP) { $env:HEART_IP } else { '192.168.4.114' }),
  [switch]$StartIde,
  [switch]$SkipContinue,
  [switch]$SkipOpilot,
  [switch]$ForceLan
)

$ErrorActionPreference = 'Stop'
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$Pack = Split-Path -Parent $Here
$Ready = Join-Path $Pack 'ready'
$Model = 'gaia-tissue-code:2026-12-05'

function Test-LocalPolaris {
  param([string]$Ip)
  try {
    $addrs = Get-NetIPAddress -AddressFamily IPv4 -EA SilentlyContinue | Select-Object -ExpandProperty IPAddress
    return $addrs -contains $Ip
  } catch { return $false }
}

$onPolaris = (Test-LocalPolaris $PolarisIp) -and -not $ForceLan
# ONE mouth — Tower ATOMIC (songBird). Dissolves UDS/TCP/fleet behind :7780.
$atomicBase = if ($onPolaris) { 'http://127.0.0.1:7780' } else { "http://${PolarisIp}:7780" }
$atomic = "$atomicBase/v1"
$atomicApi = $atomicBase
$fleetV1 = $atomic
$fleetNative = $atomicApi
$heartV1 = "http://${HeartIp}:11434/v1"
$heartNative = "http://${HeartIp}:11434"

Write-Host "IDE inject · polaris=$PolarisIp onPolaris=$onPolaris"
Write-Host "  ATOMIC_V1=$atomic  (songBird drawbridge)"
Write-Host "  ATOMIC_API=$atomicApi  (native shape via tower — not raw fleet)"
Write-Host "  behind: fleet/heart/UDS/TCP dissolved by songBird"

# 1) install binary
$destBin = Join-Path $env:LOCALAPPDATA 'Gaia\bin'
New-Item -ItemType Directory -Force -Path $destBin | Out-Null
$srcExe = Join-Path $Here 'gaia-ide.exe'
if (-not (Test-Path $srcExe)) { throw "missing $srcExe — restore IDE/bin/gaia-ide.exe" }
Copy-Item -Force $srcExe (Join-Path $destBin 'gaia-ide.exe')
Write-Host "bin → $destBin\gaia-ide.exe"

# 2) Continue
if (-not $SkipContinue) {
  $contDir = Join-Path $env:USERPROFILE '.continue'
  New-Item -ItemType Directory -Force -Path $contDir | Out-Null
  $seed = if ($onPolaris) {
    Get-Content (Join-Path $Ready 'continue.atomic.json') -Raw
  } else {
    (Get-Content (Join-Path $Ready 'continue.lan.json') -Raw) `
      -replace '192\.168\.4\.147', $PolarisIp `
      -replace '192\.168\.4\.114', $HeartIp
  }
  if ($onPolaris) {
    # keep loopback atomic; still rewrite heart if needed
    $seed = $seed -replace '192\.168\.4\.114', $HeartIp
  }
  $outJson = Join-Path $contDir 'config.json'
  Set-Content -Path $outJson -Value $seed -Encoding UTF8
  # Continue also reads yaml — drop a thin yaml pointer if missing
  $yaml = Join-Path $contDir 'config.yaml'
  if (-not (Test-Path $yaml)) {
    @"
name: Gaia LOCAL
version: 1.0.0
schema: v1
models:
  - name: Gaia Tower ATOMIC
    provider: openai
    model: $Model
    apiBase: $atomic
    apiKey: ollama
"@ | Set-Content $yaml -Encoding UTF8
  }
  Write-Host "Continue → $outJson"
}

# 3) Opilot user settings (VS Code)
if (-not $SkipOpilot) {
  $vsUser = Join-Path $env:APPDATA 'Code\User\settings.json'
  $dir = Split-Path $vsUser
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  $obj = [pscustomobject]@{}
  if (Test-Path $vsUser) {
    try { $obj = Get-Content $vsUser -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $obj = [pscustomobject]@{} }
  }
  if ($null -eq $obj) { $obj = [pscustomobject]@{} }
  $obj | Add-Member -NotePropertyName 'opilot.host' -NotePropertyValue $fleetNative -Force
  $obj | Add-Member -NotePropertyName 'opilot.completionModel' -NotePropertyValue $Model -Force
  $obj | Add-Member -NotePropertyName 'opilot.enableInlineCompletions' -NotePropertyValue $true -Force
  $utf8 = New-Object System.Text.UTF8Encoding $false
  [IO.File]::WriteAllText($vsUser, ($obj | ConvertTo-Json -Depth 20), $utf8)
  Write-Host "Opilot → $vsUser host=$fleetNative"
}

# 4) mouth stamp (local, no secrets)
$stampDir = Join-Path $env:LOCALAPPDATA 'Gaia\IDE'
New-Item -ItemType Directory -Force -Path $stampDir | Out-Null
@{
  ok = $true
  ts = (Get-Date -Format 'yyyy-MM-ddTHH:mm:ssK')
  polaris = $PolarisIp
  onPolaris = $onPolaris
  atomic = $atomic
  fleetNative = $fleetNative
  heart = $heartNative
  model = $Model
  gaiaIde = 'http://127.0.0.1:3142'
} | ConvertTo-Json | Set-Content (Join-Path $stampDir 'inject-receipt.json') -Encoding UTF8

# 5) vendor (Monaco + xterm) if missing
$vendor = Join-Path $env:USERPROFILE '.local\share\gaia-ide\vendor'
if (-not (Test-Path (Join-Path $vendor 'xterm\xterm.js'))) {
  Write-Host 'vendor missing — fetch monaco/xterm once (npm)'
  $fetch = Join-Path $Here 'fetch-vendor.ps1'
  if (Test-Path $fetch) { & $fetch } else {
    Write-Host "run IDE/bin/fetch-vendor.ps1 or crates/gaia-ide/scripts/fetch-vendor.sh"
  }
}

# 6) amalgam outer VS Code MCP ← primals squirrel
$wire = Join-Path $Here 'wire-vscode-amalgam.ps1'
if (Test-Path $wire) {
  try { & $wire } catch { Write-Host "wire-vscode skip: $($_.Exception.Message)" }
}

# 7) optional start
if ($StartIde) {
  & (Join-Path $Here 'start-ide.ps1') -FleetNative $fleetNative
}

Write-Host 'DONE · gate IDE ready · primals∪outer: gaia-ide :3142 · Continue · Opilot · squirrel MCP'
Write-Host 'Cursor stays BIG BROTHER (do not fight Override).'
