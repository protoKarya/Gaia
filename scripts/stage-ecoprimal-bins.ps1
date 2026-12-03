# stage-ecoprimal-bins.ps1 — FULL NUCLEUS atomics → deployable depot
# Daily driver (polaris / GAIA@HOME) + gate follow packs.
# Prefers Windows .exe; refuses stub bins (<512 KiB) except skin micros.
# Usage: powershell -NoProfile -File scripts\stage-ecoprimal-bins.ps1 [-AlsoRefreshPlasmid]

param(
  [switch]$AlsoRefreshPlasmid
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
if (-not (Test-Path (Join-Path $Root 'primals'))) { $Root = (Get-Location).Path }

$Depot = Join-Path $Root 'depot\ecoprimal-nucleus\windows-x86_64'
$Plasmid = Join-Path $Root 'primals\biomeOS\plasmidBin\primals'
$Sourdough = Join-Path $Root 'data\sourdough-ball\northgate-plasmid\primals'

# FULL NUCLEUS (13 ecosystem primals + supervisors / skin)
$Need = @(
  'biomeos',
  'beardog',
  'songbird',
  'skunkbat',
  'swarmvine',
  'toadstool',
  'coralreef',
  'barracuda',
  'nestgate',
  'rhizocrypt',
  'loamspine',
  'sweetgrass',
  'squirrel',
  'petaltongue',
  'gaia-hud',
  'membrane-lens',
  'gaia-hands',
  'gaia-pin',
  'gaia-gpu-watch',
  'bingocube',
  'sourdough'
)

# Real skin micros are <512 KiB (not the old 166KB plasmid stubs)
$AllowSmall = @{
  'gaia-pin'       = 64KB
  'gaia-gpu-watch' = 64KB
  'gaia-hands'     = 64KB
}

$SearchRoots = @(
  # Prefer workspace target/release first (fresh redox builds), then plasmid/sourdough
  (Join-Path $Root 'primals\biomeOS\target\release'),
  (Join-Path $Root 'primals\songBird\target\release'),
  (Join-Path $Root 'primals\swarmVine\target\release'),
  (Join-Path $Root 'primals\gaia-hud-rs\target\release'),
  (Join-Path $Root 'primals\squirrel\target\release'),
  (Join-Path $Root 'primals\bingoCube\target\release'),
  (Join-Path $Root 'primals\bearDog\target\release'),
  (Join-Path $Root 'primals\skunkBat\target\release'),
  (Join-Path $Root 'primals\toadStool\target\release'),
  (Join-Path $Root 'primals\coralReef\target\release'),
  (Join-Path $Root 'primals\barRacuda\target\release'),
  (Join-Path $Root 'primals\barraCuda\target\release'),
  (Join-Path $Root 'primals\nestGate\target\release'),
  (Join-Path $Root 'primals\rhizoCrypt\target\release'),
  (Join-Path $Root 'primals\loamSpine\target\release'),
  (Join-Path $Root 'primals\sweetGrass\target\release'),
  (Join-Path $Root 'primals\petalTongue\target\release'),
  $Plasmid,
  $Sourdough
)

# Prefer target/release over plasmid when ages are close: sort already uses LastWriteTime.

function Get-MinBytes([string]$name) {
  if ($AllowSmall.ContainsKey($name)) { return [int64]$AllowSmall[$name] }
  return [int64](512KB)
}

function Find-BestBin([string]$name) {
  $min = Get-MinBytes $name
  $cands = @()
  foreach ($r in $SearchRoots) {
    if (-not (Test-Path $r)) { continue }
    foreach ($n in @("$name.exe", $name)) {
      $p = Join-Path $r $n
      if (Test-Path $p -PathType Leaf) {
        $i = Get-Item $p
        if ($i.Length -ge $min) { $cands += $i }
      }
    }
  }
  # Prefer .exe, then target\release (fresh builds), then newest, then largest
  $cands |
    Sort-Object @{ Expression = { if ($_.Name -like '*.exe') { 0 } else { 1 } } },
                @{ Expression = { if ($_.FullName -match '[\\/]target[\\/]release[\\/]') { 0 } else { 1 } } },
                @{ Expression = { $_.LastWriteTime }; Descending = $true },
                @{ Expression = { $_.Length }; Descending = $true } |
    Select-Object -First 1
}

New-Item -ItemType Directory -Force -Path $Depot | Out-Null
$rows = @()
$miss = @()

foreach ($name in $Need) {
  $best = Find-BestBin $name
  if (-not $best) {
    $miss += $name
    Write-Host "MISS  $name" -ForegroundColor Red
    continue
  }
  $destName = if ($best.Name -like '*.exe') { $best.Name } else { "$name.exe" }
  $dest = Join-Path $Depot $destName
  Copy-Item -Force $best.FullName $dest
  # also extensionless sibling for nucleus launcher parity on Windows
  $destBare = Join-Path $Depot $name
  Copy-Item -Force $best.FullName $destBare
  if ($AlsoRefreshPlasmid -and (Test-Path $Plasmid)) {
    foreach ($plasDest in @((Join-Path $Plasmid $destName), (Join-Path $Plasmid $name))) {
      try {
        Copy-Item -Force $best.FullName $plasDest -ErrorAction Stop
      } catch {
        # Running primal locks its own image — depot still gets the bin; plasmid refresh later
        Write-Host ("LOCK  {0} (in use) — depot has copy; re-run when stopped" -f (Split-Path $plasDest -Leaf)) -ForegroundColor Yellow
      }
    }
  }
  $mb = [math]::Round($best.Length / 1MB, 2)
  Write-Host ("OK    {0,-16} {1,7} MB  <- {2}" -f $name, $mb, $best.FullName) -ForegroundColor Green
  $rows += [ordered]@{
    name       = $name
    dest       = $destName
    bytes      = $best.Length
    mb         = $mb
    source     = $best.FullName
    written    = $best.LastWriteTimeUtc.ToString('o')
  }
}

$manifest = [ordered]@{
  law          = 'FULL NUCLEUS atomics · deployable ecoPrimals bins · gates follow polaris'
  generated    = (Get-Date).ToUniversalTime().ToString('o')
  host         = $env:COMPUTERNAME
  family       = 'gaia-pi'
  node         = 'polaris'
  target       = 'windows-x86_64'
  depot        = $Depot
  min_bytes    = 524288
  note_windows = 'PRIMAL_BIND_MODE=tcp · .sock timeout WARN is expected · ACTIVE via pid/TCP'
  count_ok     = $rows.Count
  count_miss   = $miss.Count
  missing      = $miss
  bins         = $rows
}
$jsonPath = Join-Path $Depot 'NUCLEUS_BINS.json'
$manifest | ConvertTo-Json -Depth 6 | Set-Content -Encoding utf8 $jsonPath

$md = @()
$md += '# FULL NUCLEUS — ecoPrimals deployable bins'
$md += ''
$md += "- generated: $($manifest.generated)"
$md += "- depot: ``$Depot``"
$md += "- ok: $($rows.Count) · miss: $($miss.Count)"
$md += "- Windows: TCP bind · socket-timeout WARN ≠ dead"
$md += ''
$md += '| primal | MB | source |'
$md += '|--------|----|--------|'
foreach ($r in $rows) {
  $md += "| $($r.name) | $($r.mb) | ``$($r.source)`` |"
}
if ($miss.Count) {
  $md += ''
  $md += '## Missing (build before gate deploy)'
  foreach ($m in $miss) { $md += "- ``$m``" }
}
$md += ''
$md += '## Gate follow'
$md += '1. Copy ``depot/ecoprimal-nucleus/windows-x86_64/`` → gate ``plasmidBin/primals/``'
$md += '2. Or ``AlsoRefreshPlasmid`` to sync local plasmidBin'
$md += '3. Boot: ``biomeos.exe`` Full NUCLEUS · family ``gaia-pi``'
$md += '4. Daily driver: Ollama CUDA + Neural API ``:31415`` + Steam water + AMOEBA'
$mdPath = Join-Path $Depot 'README.md'
$md -join "`n" | Set-Content -Encoding utf8 $mdPath

Write-Host ""
Write-Host "depot → $Depot" -ForegroundColor Cyan
Write-Host "manifest → $jsonPath"
if ($miss.Count) {
  Write-Host "MISSING: $($miss -join ', ')" -ForegroundColor Yellow
  exit 2
}
Write-Host 'FULL NUCLEUS bins staged · ready to deploy' -ForegroundColor Green
exit 0
