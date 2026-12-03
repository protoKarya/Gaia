# deploy-ecoprimal-gate.ps1 — push FULL NUCLEUS atomics pack to another gate
# Usage:
#   powershell -NoProfile -File scripts\deploy-ecoprimal-gate.ps1 -GatePath D:\gates\eastGate
#   powershell -NoProfile -File scripts\deploy-ecoprimal-gate.ps1 -GatePath \\ironGate\Gaia -WhatIf

param(
  [Parameter(Mandatory = $true)]
  [string]$GatePath,
  [switch]$WhatIf
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
if (-not (Test-Path (Join-Path $Root 'depot'))) { $Root = (Get-Location).Path }

$Depot = Join-Path $Root 'depot\ecoprimal-nucleus\windows-x86_64'
$Manifest = Join-Path $Depot 'NUCLEUS_BINS.json'
if (-not (Test-Path $Manifest)) {
  Write-Host "Depot missing — run stage-ecoprimal-bins.ps1 first" -ForegroundColor Red
  exit 1
}

$man = Get-Content $Manifest -Raw | ConvertFrom-Json
if ($man.count_miss -gt 0) {
  Write-Host "Depot incomplete (miss=$($man.count_miss): $($man.missing -join ', '))" -ForegroundColor Yellow
  Write-Host "Stage again before gate deploy." -ForegroundColor Yellow
  exit 2
}

$destPrimals = Join-Path $GatePath 'primals\biomeOS\plasmidBin\primals'
if (-not (Test-Path $destPrimals)) {
  $alt = Join-Path $GatePath 'plasmidBin\primals'
  if (Test-Path $alt) { $destPrimals = $alt }
  else {
    New-Item -ItemType Directory -Force -Path $destPrimals | Out-Null
  }
}

Write-Host "source: $Depot ($($man.count_ok) bins)" -ForegroundColor Cyan
Write-Host "dest:   $destPrimals" -ForegroundColor Cyan

$copied = 0
Get-ChildItem $Depot -File | Where-Object {
  $_.Extension -in @('.exe', '') -or $_.Name -notmatch '\.(json|md)$'
} | ForEach-Object {
  $target = Join-Path $destPrimals $_.Name
  if ($WhatIf) {
    Write-Host "WHATIF $($_.Name) → $target"
  } else {
    try {
      Copy-Item -Force $_.FullName $target -ErrorAction Stop
      $copied++
    } catch {
      Write-Host "LOCK  $($_.Name) — $($_.Exception.Message)" -ForegroundColor Yellow
    }
  }
}

# Always stamp the manifest + README for gate audit
if (-not $WhatIf) {
  Copy-Item -Force $Manifest (Join-Path $destPrimals 'NUCLEUS_BINS.json') -ErrorAction SilentlyContinue
  $readme = Join-Path $Depot 'README.md'
  if (Test-Path $readme) {
    Copy-Item -Force $readme (Join-Path $destPrimals 'NUCLEUS_BINS.md') -ErrorAction SilentlyContinue
  }
}

Write-Host "gate follow: $copied files → $destPrimals" -ForegroundColor Green
Write-Host "boot on gate: biomeos.exe Full · family gaia-pi · Neural :31415"
exit 0
