# fossilize-crush-cdrive.ps1 — dedup · crush · fossilize old code/data on polaris C:
# NEVER kills Steam · never deletes live plasmidBin primals · never touches Ollama models
# Usage:
#   powershell -NoProfile -File scripts\fossilize-crush-cdrive.ps1 [-WhatIf] [-Aggressive]

param(
  [switch]$WhatIf,
  [switch]$Aggressive  # also cargo-clean debug targets + move gut clones into fossil zip
)

$ErrorActionPreference = 'Continue'
$Root = 'C:\Users\mokke\Desktop\Gaia'
$Fossil = Join-Path $Root 'fossilRecord\crush-2026-12-03'
$Manifest = Join-Path $Fossil 'CRUSH_MANIFEST.jsonl'
$Report = Join-Path $Root 'data\gut\crush-cdrive-report.json'

function GB([long]$b) { [math]::Round($b / 1GB, 3) }
function MB([long]$b) { [math]::Round($b / 1MB, 1) }

New-Item -ItemType Directory -Force -Path $Fossil | Out-Null
$freed = [int64]0
$actions = New-Object System.Collections.Generic.List[object]

function Log-Act([string]$kind, [string]$path, [long]$bytes, [string]$note) {
  $row = [ordered]@{
    ts     = (Get-Date).ToUniversalTime().ToString('o')
    kind   = $kind
    path   = $path
    mb     = (MB $bytes)
    note   = $note
    whatif = [bool]$WhatIf
  }
  ($row | ConvertTo-Json -Compress) | Add-Content -Path $Manifest -Encoding utf8
  $actions.Add([pscustomobject]$row) | Out-Null
  Write-Host ("[{0}] {1,8} MB  {2}  {3}" -f $kind, (MB $bytes), $note, $path)
}

function Size-Of([string]$p) {
  if (-not (Test-Path $p)) { return [int64]0 }
  if (Test-Path $p -PathType Leaf) { return (Get-Item $p).Length }
  return [int64]((Get-ChildItem $p -Recurse -File -Force -ea 0 | Measure-Object Length -Sum).Sum)
}

function Remove-PathSafe([string]$p, [string]$note) {
  if (-not (Test-Path $p)) { return }
  $bytes = Size-Of $p
  if ($WhatIf) {
    Log-Act 'WHATIF-DEL' $p $bytes $note
    return
  }
  try {
    Remove-Item -LiteralPath $p -Recurse -Force -ErrorAction Stop
    $script:freed += $bytes
    Log-Act 'DELETE' $p $bytes $note
  } catch {
    Log-Act 'LOCK' $p $bytes ("locked: $($_.Exception.Message)")
  }
}

function Move-ToFossil([string]$src, [string]$relName, [string]$note) {
  if (-not (Test-Path $src)) { return }
  $bytes = Size-Of $src
  $dest = Join-Path $Fossil $relName
  if ($WhatIf) {
    Log-Act 'WHATIF-FOSSIL' $src $bytes $note
    return
  }
  try {
    $parent = Split-Path $dest -Parent
    New-Item -ItemType Directory -Force -Path $parent | Out-Null
    if (Test-Path $dest) { Remove-Item -LiteralPath $dest -Recurse -Force -ea 0 }
    Move-Item -LiteralPath $src -Destination $dest -Force -ErrorAction Stop
    $script:freed += $bytes  # space reclaimed from live tree (still on disk in fossil)
    Log-Act 'FOSSIL' $src $bytes ("→ $dest · $note")
  } catch {
    Log-Act 'LOCK' $src $bytes ("fossil move failed: $($_.Exception.Message)")
  }
}

Write-Host '========================================' -ForegroundColor Cyan
Write-Host '== FOSSILIZE · CRUSH · DEDUP C:       ==' -ForegroundColor Cyan
Write-Host ("== free before: {0} GB" -f (GB (Get-PSDrive C).Free)) -ForegroundColor Cyan
Write-Host '========================================' -ForegroundColor Cyan

# --- 1. TEMP crush (biggest win) — files older than 2 days, skip in-use ---
Write-Host "`n[1] TEMP crush (>2d)…" -ForegroundColor Yellow
$cut = (Get-Date).AddDays(-2)
Get-ChildItem $env:TEMP -Force -ea 0 | Where-Object { $_.LastWriteTime -lt $cut } | ForEach-Object {
  Remove-PathSafe $_.FullName 'temp>2d'
}

# Windows Temp
$winTemp = 'C:\Windows\Temp'
if (Test-Path $winTemp) {
  Get-ChildItem $winTemp -Force -ea 0 | Where-Object { $_.LastWriteTime -lt $cut } | ForEach-Object {
    try {
      if (-not $WhatIf) {
        $b = Size-Of $_.FullName
        Remove-Item -LiteralPath $_.FullName -Recurse -Force -ea Stop
        $script:freed += $b
        Log-Act 'DELETE' $_.FullName $b 'Windows\Temp>2d'
      } else {
        Log-Act 'WHATIF-DEL' $_.FullName (Size-Of $_.FullName) 'Windows\Temp>2d'
      }
    } catch {
      Log-Act 'LOCK' $_.FullName 0 'Windows\Temp locked'
    }
  }
}

# --- 2. Downloads dedup / obvious installers already installed ---
Write-Host "`n[2] Downloads dedup…" -ForegroundColor Yellow
$dl = 'C:\Users\mokke\Downloads'
$dlKill = @(
  'SteamLink (1).zip',
  'Grok_Bot_1.2.3_Setup.exe',           # older than 1.3.0
  'SteamSetup.exe'                      # Steam already daily-driver
)
foreach ($n in $dlKill) {
  $p = Join-Path $dl $n
  if (Test-Path $p) { Remove-PathSafe $p 'downloads-dedup' }
}

# Optional aggressive: move giant ISO to fossil (not delete — user may need)
$iso = Join-Path $dl 'ubuntu-26.04.1-desktop-amd64.iso'
if ($Aggressive -and (Test-Path $iso)) {
  Move-ToFossil $iso 'downloads\ubuntu-26.04.1-desktop-amd64.iso' 'ISO off Desktop Downloads'
}

# --- 3. Gaia bak/old binaries ---
Write-Host "`n[3] bak/old biomeos stamps → fossil…" -ForegroundColor Yellow
@(
  'primals\biomeOS\target\release\biomeos.old.exe',
  'primals\biomeOS\target\release\biomeos.exe.bak-20261113',
  'runtime\dromedary.toml.bak',
  'wateringHole\wave.toml.bak-178'
) | ForEach-Object {
  $p = Join-Path $Root $_
  if (Test-Path $p) {
    Move-ToFossil $p ($_ -replace '[\\/]', '__') 'bak-stamp'
  }
}

# --- 4. Fossilize one-shot redox archive scripts ---
Write-Host "`n[4] scripts/redox-archive-259 → fossil…" -ForegroundColor Yellow
$arch = Join-Path $Root 'scripts\redox-archive-259'
if (Test-Path $arch) {
  Move-ToFossil $arch 'scripts\redox-archive-259' 'session archive scripts'
}

# --- 5. Fossilize eaten archaeology (not live HUD) ---
Write-Host "`n[5] data/eaten archaeology → fossil…" -ForegroundColor Yellow
$archae = Join-Path $Root 'data\eaten\archaeology'
if (Test-Path $archae) {
  Move-ToFossil $archae 'data-eaten\archaeology' 'archaeology crush'
}

# --- 6. Aggressive: gut clone mirrors + cargo debug ---
if ($Aggressive) {
  Write-Host "`n[6] AGGRESSIVE: gut clones → fossil + cargo debug clean…" -ForegroundColor Yellow
  foreach ($g in @('forgejo-clones', 'github-clones')) {
    $p = Join-Path $Root "data\gut\$g"
    if (Test-Path $p) {
      Move-ToFossil $p "data-gut\$g" 'clone mirror fossilize'
    }
  }
  # cargo debug only — keep release for daily driver rebuilds
  $debugs = @(
    'primals\biomeOS\target\debug',
    'primals\songBird\target\debug',
    'primals\swarmVine\target\debug',
    'primals\esotericWebb\target\debug',
    'primals\bingoCube\target\debug',
    'primals\squirrel\target\debug',
    'primals\gaia-hud-rs\target\debug'
  )
  foreach ($rel in $debugs) {
    $p = Join-Path $Root $rel
    Remove-PathSafe $p 'cargo-debug-clean'
  }
  # incremental + fingerprint noise under release (keep .exe)
  Get-ChildItem (Join-Path $Root 'primals') -Recurse -Directory -Filter incremental -ea 0 | ForEach-Object {
    Remove-PathSafe $_.FullName 'cargo-incremental'
  }
}

# --- 7. Duplicate SteamLink / empty dirs soft pass ---
Write-Host "`n[7] empty crush dirs under fossilRecord bak-crush already fossil…" -ForegroundColor Yellow

$freeAfter = (Get-PSDrive C).Free
$report = [ordered]@{
  ts            = (Get-Date).ToUniversalTime().ToString('o')
  host          = $env:COMPUTERNAME
  whatif        = [bool]$WhatIf
  aggressive    = [bool]$Aggressive
  freed_bytes   = $freed
  freed_gb      = (GB $freed)
  c_free_gb     = (GB $freeAfter)
  fossil_dir    = $Fossil
  actions       = $actions.Count
  law           = 'dedup · crush · fossilize · Steam/NUCLEUS/Ollama untouched'
}
$report | ConvertTo-Json -Depth 4 | Set-Content -Path $Report -Encoding utf8

Write-Host ''
Write-Host '========================================' -ForegroundColor Green
Write-Host ("== CRUSH DONE · booked {0} GB" -f (GB $freed)) -ForegroundColor Green
Write-Host ("== C: free now {0} GB" -f (GB $freeAfter)) -ForegroundColor Green
Write-Host ("== fossil → {0}" -f $Fossil) -ForegroundColor Green
Write-Host ("== report → {0}" -f $Report) -ForegroundColor Green
Write-Host '========================================' -ForegroundColor Green
exit 0
