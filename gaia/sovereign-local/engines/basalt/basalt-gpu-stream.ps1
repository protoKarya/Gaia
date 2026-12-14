#Requires -Version 5.1
<#
.SYNOPSIS
  Basalt GPU stream: onload / offload between VRAM ↔ process ↔ N: pack (for gaming).

.DESCRIPTION
  Qwen3.6 Basalt pack is GPU-resident (no mid-serve RAM expert spill on this pack).
  Windows cannot use idle-sleep/park. Practical stream:

    soft-off  POST /v1/unload {confirm:true}  → ~1.8 GiB VRAM, process stays, pack on N:
    hard-off  kill :18080                     → ~1.3 GiB VRAM, full reclaim for games
    onload    POST /v1/load  OR start-basalt  → ~25 GiB VRAM, ~3–5 s from N: SSD

  Law: one heavy seat · game > basalt · never silent cloud offload.
#>
param(
  [ValidateSet('status', 'offload', 'soft-off', 'hard-off', 'game-on', 'onload', 'game-off', 'load', 'stop', 'restart', 'smoke')]
  [string]$Action = 'status',
  [string]$Model = 'qwen4',
  [string]$HostUrl = 'http://127.0.0.1:18080',
  [int]$WaitSec = 120,
  [string]$Repo = 'N:\Gaia'
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$StartPs1 = Join-Path $Root 'start-basalt.ps1'
$LeasePs1 = Join-Path $Repo 'gaia\sovereign-local\scripts\gpu-lease.ps1'
$Gut = Join-Path $Repo 'data\gut\basalt-gpu-stream.json'
$LeaseGut = Join-Path $Repo 'data\gut\gpu-lease.json'

function Get-Vram {
  (nvidia-smi --query-gpu=memory.used,memory.free,utilization.gpu,temperature.gpu,power.draw --format=csv,noheader).Trim()
}

function Get-Health {
  try { return Invoke-RestMethod "$HostUrl/health" -TimeoutSec 4 }
  catch { return $null }
}

function Get-BasaltPid {
  $c = Get-NetTCPConnection -LocalPort 18080 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($c) { return [int]$c.OwningProcess }
  return $null
}

function Write-StreamGut([string]$phase, [hashtable]$extra) {
  New-Item -ItemType Directory -Force -Path (Split-Path $Gut) | Out-Null
  $obj = [ordered]@{
    ok      = $true
    organ   = 'basalt-gpu-stream'
    phase   = $phase
    ts      = (Get-Date).ToUniversalTime().ToString('o')
    model   = $Model
    tip     = "$HostUrl/v1"
    pack    = 'N:/Gaia/gaia/sovereign-local/engines/basalt/models/Qwen3.6-35B-A3B-NVFP4.basalt'
    vram    = Get-Vram
    pid     = (Get-BasaltPid)
    health  = (Get-Health)
    law     = 'soft-off=unload confirm · hard-off=kill for games · onload=load from N: · no Linux idle-sleep on Windows'
  }
  foreach ($k in $extra.Keys) { $obj[$k] = $extra[$k] }
  ($obj | ConvertTo-Json -Depth 6) | Set-Content $Gut -Encoding utf8
  Write-Host ("stamp → {0}" -f $Gut)
}

function Invoke-Lease([string]$Seat) {
  if (Test-Path $LeasePs1) {
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $LeasePs1 -Action acquire -Seat $Seat | Out-Null
  }
}

function Wait-Loaded([bool]$WantLoaded) {
  $deadline = (Get-Date).AddSeconds($WaitSec)
  do {
    $h = Get-Health
    if ($null -eq $h) { Start-Sleep 1; continue }
    if ($WantLoaded -and $h.loaded -eq $true -and -not $h.loading) { return $h }
    if (-not $WantLoaded -and $h.loaded -eq $false -and -not $h.loading) { return $h }
    if ($h.loading) { Write-Host ("  loading {0}%" -f $h.percent) }
    Start-Sleep 1
  } while ((Get-Date) -lt $deadline)
  throw "timeout waiting loaded=$WantLoaded ($WaitSec s)"
}

function Soft-Offload {
  $pidB = Get-BasaltPid
  if (-not $pidB) {
    Write-Host 'Basalt not listening — already off process'
    Invoke-Lease 'idle'
    Write-StreamGut 'soft-off-noop' @{ note = 'no process' }
    return
  }
  $h = Get-Health
  if ($h -and $h.loaded -eq $false -and -not $h.loading) {
    Write-Host 'already unloaded (soft) · VRAM should be ~1–2 GiB'
    Invoke-Lease 'idle'
    Write-StreamGut 'soft-off-already' @{}
    return
  }
  if ($h -and $h.loading) {
    Write-Host 'model mid-load — waiting before unload…'
    try { Wait-Loaded $true } catch { Write-Host 'load wait soft-fail · proceeding to unload/kill path' }
  }
  Write-Host 'POST /v1/unload confirm=true …'
  $body = (@{ model = $Model; confirm = $true } | ConvertTo-Json -Compress)
  try {
    $r = Invoke-RestMethod "$HostUrl/v1/unload" -Method POST -Body $body -ContentType 'application/json' -TimeoutSec 60
    Write-Host ("unload status={0}" -f $r.status)
  } catch {
    Write-Host ("unload API: {0}" -f $_.Exception.Message)
    $r = @{ status = 'error' }
  }
  Start-Sleep 2
  $h2 = Get-Health
  if ($h2 -and $h2.loaded -eq $true) {
    Write-Host 'still loaded after unload — hard-killing process for reclaim'
    $pidB = Get-BasaltPid
    if ($pidB) { Stop-Process -Id $pidB -Force -ErrorAction SilentlyContinue }
    Get-Process -Name 'basalt' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep 2
    $h2 = $null
  }
  Write-Host ("VRAM now: {0}" -f (Get-Vram))
  Write-Host 'WARN: soft-off keeps process when API succeeds · auto_load=true may reload · use game-on before gaming'
  Invoke-Lease 'idle'
  Write-StreamGut 'soft-off' @{
    unload = $r.status
    loaded = $(if ($h2) { $h2.loaded } else { $false })
    warn   = 'auto_load may reclaim VRAM on next request · game-on for real gaming reclaim'
  }
}

function Hard-Offload {
  Soft-Offload
  $pidB = Get-BasaltPid
  if ($pidB) {
    Write-Host "Stop-Process basalt pid=$pidB"
    Stop-Process -Id $pidB -Force -ErrorAction SilentlyContinue
    Start-Sleep 2
  }
  # also kill orphan basalt.exe if port dropped but process lingered
  Get-Process -Name 'basalt' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  Write-Host ("VRAM now: {0}" -f (Get-Vram))
  Invoke-Lease 'game'
  Write-StreamGut 'hard-off' @{ note = 'process killed · pack remains on N: · ready for games' }
}

function Onload-Model {
  $pidB = Get-BasaltPid
  if (-not $pidB) {
    Write-Host 'starting Basalt serve…'
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $StartPs1
    $deadline = (Get-Date).AddSeconds(30)
    do {
      Start-Sleep 1
      $pidB = Get-BasaltPid
    } while (-not $pidB -and (Get-Date) -lt $deadline)
    if (-not $pidB) { throw 'Basalt failed to bind :18080' }
  }
  $h = Get-Health
  if ($h -and $h.loaded -eq $true) {
    Write-Host 'already loaded'
    Invoke-Lease 'basalt'
    Write-StreamGut 'onload-already' @{}
    return
  }
  Write-Host 'POST /v1/load … (SSD → RAM pin → CUDA)'
  $body = (@{ model = $Model } | ConvertTo-Json -Compress)
  try {
    $null = Invoke-RestMethod "$HostUrl/v1/load" -Method POST -Body $body -ContentType 'application/json' -TimeoutSec ($WaitSec)
  } catch {
    # load may 202/timeout while streaming weights; wait on health
    Write-Host ("load call: {0}" -f $_.Exception.Message)
  }
  $h2 = Wait-Loaded $true
  Write-Host ("VRAM now: {0}" -f (Get-Vram))
  Invoke-Lease 'basalt'
  Write-StreamGut 'onload' @{ loaded = $h2.loaded; model = $h2.model }
}

function Restart-ApplyConfig {
  Write-Host '=== restart (apply basalt_config.json) ==='
  Hard-Offload
  Start-Sleep 2
  & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $StartPs1
  $deadline = (Get-Date).AddSeconds(45)
  do { Start-Sleep 1 } while (-not (Get-BasaltPid) -and (Get-Date) -lt $deadline)
  if (-not (Get-BasaltPid)) { throw 'Basalt failed to bind after restart' }
  Onload-Model
  Write-StreamGut 'restart' @{ note = 'config reloaded · idle-unload/disk cache active if in basalt_config.json' }
}

function Smoke-Chat {
  $h = Get-Health
  if (-not $h -or $h.loaded -ne $true) { Onload-Model }
  $body = @{
    model = $Model
    messages = @(@{ role = 'user'; content = 'Reply with exactly: ready' })
    max_tokens = 32
    temperature = 0
    reasoning_effort = 'none'
  } | ConvertTo-Json -Depth 5
  Write-Host 'POST /v1/chat/completions (reasoning_effort=none) …'
  $r = Invoke-RestMethod "$HostUrl/v1/chat/completions" -Method POST -Body $body -ContentType 'application/json' -TimeoutSec 90
  $msg = $r.choices[0].message
  $text = [string]$msg.content
  if (-not $text -and $msg.reasoning) { $text = [string]$msg.reasoning }
  Write-Host ("smoke content={0}" -f $text)
  $ok = ($text -match 'ready')
  Write-StreamGut 'smoke' @{ content = $text; ok = $ok }
  if (-not $ok) { throw "smoke failed: $text" }
}

switch ($Action) {
  'status' {
    Write-Host ("vram: {0}" -f (Get-Vram))
    $pidB = Get-BasaltPid
    Write-Host ("basalt pid: {0}" -f $(if ($pidB) { $pidB } else { '(none)' }))
    $h = Get-Health
    if ($h) { Write-Host ($h | ConvertTo-Json -Compress) } else { Write-Host 'health: unreachable' }
    if (Test-Path $Gut) { Write-Host "last stream: $Gut"; Get-Content $Gut | Select-Object -First 20 }
    if (Test-Path $LeaseGut) { Write-Host 'lease:'; Get-Content $LeaseGut }
  }
  'soft-off' { Soft-Offload }
  'offload'  { Soft-Offload }
  'hard-off' { Hard-Offload }
  'game-on'  { Hard-Offload }
  'stop'     { Hard-Offload }
  'onload'   { Onload-Model }
  'game-off' { Onload-Model }
  'load'     { Onload-Model }
  'restart'  { Restart-ApplyConfig }
  'smoke'    { Smoke-Chat }
}
