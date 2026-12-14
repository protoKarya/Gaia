# Stand up Gaia local AI on this machine (any gate).
# Usage: powershell -ExecutionPolicy Bypass -File gaia/sovereign-local/scripts/standup-local-ai.ps1
param(
  [string]$ModelsDir = $env:OLLAMA_MODELS,
  [switch]$SkipFleet,
  [switch]$SkipDocker
)
$ErrorActionPreference = 'Continue'

function Find-RepoRoot {
  $here = $PSScriptRoot
  for ($i = 0; $i -lt 8; $i++) {
    if ((Test-Path (Join-Path $here 'ollama-fleet-proxy.py')) -and (Test-Path (Join-Path $here 'data\local-ai'))) {
      return $here
    }
    $parent = Split-Path $here -Parent
    if (-not $parent -or $parent -eq $here) { break }
    $here = $parent
  }
  throw 'Cannot find Gaia repo root (need ollama-fleet-proxy.py + data/local-ai). Run from a clone of protoKarya/Gaia.'
}

$Root = Find-RepoRoot
Write-Host '== GAIA LOCAL AI STANDUP =='
Write-Host "root=$Root"

if (-not $ModelsDir) {
  if (Test-Path 'N:\ollama\models') { $ModelsDir = 'N:\ollama\models' }
  elseif (Test-Path (Join-Path $Root '..\ollama\models')) { $ModelsDir = (Resolve-Path (Join-Path $Root '..\ollama\models')).Path }
  else { $ModelsDir = Join-Path $env:USERPROFILE '.ollama\models' }
}
New-Item -ItemType Directory -Force -Path $ModelsDir | Out-Null
$env:OLLAMA_MODELS = $ModelsDir
[Environment]::SetEnvironmentVariable('OLLAMA_MODELS', $ModelsDir, 'User')
Write-Host "OLLAMA_MODELS=$ModelsDir"

$ollama = $null
foreach ($c in @(
  "$env:LOCALAPPDATA\Programs\Ollama\ollama.exe",
  'C:\Program Files\Ollama\ollama.exe',
  (Get-Command ollama -EA SilentlyContinue | Select-Object -ExpandProperty Source)
)) {
  if ($c -and (Test-Path $c)) { $ollama = $c; break }
}
if (-not $ollama) {
  Write-Host 'ERROR: ollama not found. Install https://ollama.com then re-run.'
  exit 2
}

$env:OLLAMA_HOST = '127.0.0.1:11434'
if (-not (Get-NetTCPConnection -LocalPort 11434 -State Listen -EA SilentlyContinue)) {
  Write-Host 'starting ollama serve :11434 ...'
  Start-Process -FilePath $ollama -ArgumentList 'serve' -WindowStyle Hidden
  Start-Sleep 3
} else {
  Write-Host 'ollama already listening :11434'
}

if (-not $SkipFleet) {
  if (-not (Get-NetTCPConnection -LocalPort 11435 -State Listen -EA SilentlyContinue)) {
    $fleet = Join-Path $Root 'ollama-fleet-proxy.py'
    $enmesh = Join-Path $Root 'scripts\gaian\water_fleet_enmesh.ps1'
    if (Test-Path $enmesh) {
      & $enmesh
    } else {
      Write-Host 'starting fleet proxy :11435 ...'
      Start-Process -FilePath 'python' -ArgumentList "`"$fleet`"" -WorkingDirectory $Root -WindowStyle Hidden
      Start-Sleep 2
    }
  } else {
    Write-Host 'fleet already listening :11435'
  }
  $aiMode = Join-Path $Root 'gaia\sovereign-local\scripts\ai-mode.ps1'
  if (Test-Path $aiMode) { & $aiMode -Pilot }
}

if (-not $SkipDocker) {
  $compose = Join-Path $Root 'gaia\sovereign-local\configs\docker-compose.sovereign.yml'
  if ((Get-Command docker -EA SilentlyContinue) -and (Test-Path $compose)) {
    docker compose -f $compose up -d 2>&1 | Out-Host
  } else {
    Write-Host 'docker compose skipped (docker missing or compose absent)'
  }
}

Write-Host ''
Write-Host 'smoke:'
try {
  $tags = Invoke-RestMethod -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 5
  Write-Host ("  local :11434 models={0}" -f @($tags.models).Count)
} catch { Write-Host "  local :11434 FAIL $_" }
try {
  $ft = Invoke-RestMethod -Uri 'http://127.0.0.1:11435/api/tags' -TimeoutSec 5
  Write-Host ("  fleet :11435 models={0}" -f @($ft.models).Count)
} catch { Write-Host "  fleet :11435 FAIL $_" }

# Capability truth for discovery consumers (toadStool/squirrel) — no silent cloud
$probe = Join-Path $Root 'gaia\sovereign-local\scripts\probe-capability-surface.ps1'
if (Test-Path $probe) {
  Write-Host ''
  Write-Host 'capability-surface:'
  & $probe
} else {
  foreach ($pair in @(
    @{ n = 'qdrant'; u = 'http://127.0.0.1:6333/readyz' },
    @{ n = 'comfyui'; u = 'http://127.0.0.1:8188/system_stats' }
  )) {
    try {
      $null = Invoke-WebRequest -Uri $pair.u -UseBasicParsing -TimeoutSec 3
      Write-Host ("  {0} OK" -f $pair.n)
    } catch {
      Write-Host ("  {0} capability_unavailable" -f $pair.n)
    }
  }
}

Write-Host ''
Write-Host 'OpenAI  http://127.0.0.1:11435/v1'
Write-Host 'Local   http://127.0.0.1:11434'
Write-Host 'Next    pull-core-models.ps1 · see STANDUP.md · capability-surface.json'
