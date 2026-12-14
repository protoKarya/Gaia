#Requires -Version 5.1
<#
.SYNOPSIS
  Probe live local-AI / media / memory hands; write discovery-truth JSON for toadStool/squirrel consumers.
  Selection pressure law: capability_unavailable explicit — no silent cloud substitute.
#>
param(
  [string]$OutPath = ''
)
$ErrorActionPreference = 'Continue'

function Find-RepoRoot {
  $here = $PSScriptRoot
  for ($i = 0; $i -lt 8; $i++) {
    if ((Test-Path (Join-Path $here 'data\local-ai')) -and (Test-Path (Join-Path $here 'ollama-fleet-proxy.py'))) {
      return $here
    }
    $parent = Split-Path $here -Parent
    if (-not $parent -or $parent -eq $here) { break }
    $here = $parent
  }
  throw 'Gaia repo root not found'
}

function Test-Http($url, $timeoutSec = 4) {
  try {
    $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec $timeoutSec
    return @{ ok = $true; status = [int]$r.StatusCode; body_snip = (($r.Content | Out-String).Substring(0, [Math]::Min(120, ($r.Content | Out-String).Length))) }
  } catch {
    return @{ ok = $false; status = 'capability_unavailable'; error = $_.Exception.Message.Split([char]10)[0] }
  }
}

$Root = Find-RepoRoot
if (-not $OutPath) { $OutPath = Join-Path $Root 'data\local-ai\capability-surface.json' }

$gpu = $null
try {
  $raw = nvidia-smi --query-gpu=name,power.draw,power.limit,utilization.gpu,memory.used,memory.total --format=csv,noheader 2>$null
  if ($raw) {
    $p = ($raw -split ',') | ForEach-Object { $_.Trim() }
    $gpu = @{
      name = $p[0]
      power_draw_w = ($p[1] -replace '[^0-9.]', '') -as [double]
      power_limit_w = ($p[2] -replace '[^0-9.]', '') -as [double]
      util_pct = ($p[3] -replace '[^0-9.]', '') -as [double]
      mem_used_mib = ($p[4] -replace '[^0-9.]', '') -as [double]
      mem_total_mib = ($p[5] -replace '[^0-9.]', '') -as [double]
    }
  }
} catch { $gpu = $null }

$comfyWeights = Test-Path 'N:\comfy\models'
$comfyApp = (Test-Path 'N:\comfy\main.py') -or (Test-Path (Join-Path $Root 'ComfyUI\main.py'))

$caps = [ordered]@{
  ok = $true
  organ = 'capability-surface'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  law = 'commercial-as-evolution · discover truth · capability_unavailable explicit'
  seat = 'northgate_polaris'
  gpu = $gpu
  endpoints = [ordered]@{
    ollama_local = Test-Http 'http://127.0.0.1:11434/api/tags'
    fleet        = Test-Http 'http://127.0.0.1:11435/api/tags'
    atomic       = Test-Http 'http://127.0.0.1:7780/v1/models'
    basalt       = Test-Http 'http://127.0.0.1:18080/v1/models'
    qdrant       = Test-Http 'http://127.0.0.1:6333/readyz'
    comfyui      = Test-Http 'http://127.0.0.1:8188/system_stats'
    east_pulse   = Test-Http 'http://192.168.4.248:8443/pulse'
    east_ollama  = Test-Http 'http://192.168.4.248:11436/api/tags'
    biome_ollama = Test-Http 'http://192.168.4.114:11434/api/tags'
  }
  media_hand = [ordered]@{
    comfy_weights_nest = $comfyWeights
    comfy_app_present  = $comfyApp
    status = $(if ((Test-Http 'http://127.0.0.1:8188/system_stats').ok) { 'ready' } else { 'capability_unavailable' })
    unblock = 'Install ComfyUI app bound to N:\comfy\models; prove :8188'
  }
  memory_hand = [ordered]@{
    qdrant_status = $(if ((Test-Http 'http://127.0.0.1:6333/readyz').ok) { 'ready' } else { 'capability_unavailable' })
    compose = 'gaia/sovereign-local/configs/docker-compose.sovereign.yml service qdrant'
  }
  cost_surface = [ordered]@{
    idle_power_draw_w = $gpu.power_draw_w
    power_limit_w = $gpu.power_limit_w
    usd_per_kwh = $null
    usd_per_kwh_verified = $false
    note = 'Fill usd_per_kwh from utility rate; watts from nvidia-smi feed toadStool cost routing'
  }
  consumers = @('toadStool', 'squirrel', 'standup-local-ai', 'commercial-opp matching')
}

$dir = Split-Path $OutPath -Parent
New-Item -ItemType Directory -Force -Path $dir | Out-Null
[IO.File]::WriteAllText($OutPath, ($caps | ConvertTo-Json -Depth 8))
Write-Host "wrote $OutPath"

# mirror gut stamp for organism pulse readers
$gut = Join-Path $Root 'data\gut\commercial-capability-stamp.json'
$stamp = [ordered]@{
  ok = $true
  organ = 'commercial-capability-stamp'
  ts = $caps.ts
  source = 'gaia/sovereign-local/scripts/probe-capability-surface.ps1'
  comfyui = @{ status = $caps.media_hand.status; detail = $caps.media_hand.unblock }
  qdrant = @{ status = $caps.memory_hand.qdrant_status; detail = 'see data/local-ai/capability-surface.json' }
  local_ai_core = @{
    status = $(if ($caps.endpoints.ollama_local.ok) { 'ready' } else { 'capability_unavailable' })
    ollama = $caps.endpoints.ollama_local.ok
    fleet = $caps.endpoints.fleet.ok
    atomic = $caps.endpoints.atomic.ok
  }
  gpu = $gpu
}
[IO.File]::WriteAllText($gut, ($stamp | ConvertTo-Json -Depth 6))
Write-Host "mirrored $gut"

# console summary
$caps.endpoints.GetEnumerator() | ForEach-Object {
  $s = if ($_.Value.ok) { "OK $($_.Value.status)" } else { 'capability_unavailable' }
  Write-Host ("  {0,-12} {1}" -f $_.Key, $s)
}
