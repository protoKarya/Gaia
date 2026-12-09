# Phase 2: true reclaim — index regenerable fossil clones, then crush them;
# keep ISO + bak stamps; sweep leftover Temp build scrap.

$ErrorActionPreference = 'Continue'
$Fossil = 'C:\Users\mokke\Desktop\Gaia\fossilRecord\crush-2026-12-03'
$Report = 'C:\Users\mokke\Desktop\Gaia\data\gut\crush-cdrive-report.json'

function GB([long]$b) { [math]::Round($b / 1GB, 3) }
function Size-Of([string]$p) {
  if (-not (Test-Path $p)) { return [int64]0 }
  if (Test-Path $p -PathType Leaf) { return (Get-Item $p).Length }
  return [int64]((Get-ChildItem $p -Recurse -File -Force -ea 0 | Measure-Object Length -Sum).Sum)
}

Write-Host ("C free before phase2: {0} GB" -f (GB (Get-PSDrive C).Free))

# --- leftover TEMP heavies ---
Write-Host 'TEMP remaining heavies (>50MB):'
$sum = [int64]0
$cut = (Get-Date).AddHours(-6)
Get-ChildItem $env:TEMP -Force -ea 0 | ForEach-Object {
  if ($_.PSIsContainer) {
    $b = [int64]((Get-ChildItem $_.FullName -Recurse -File -Force -ea 0 | Measure-Object Length -Sum).Sum)
  } else {
    $b = [int64]$_.Length
  }
  $sum += $b
  if ($b -gt 50MB) {
    Write-Host ("{0,8:N0} MB  age={1:N1}h  {2}" -f ($b / 1MB), (((Get-Date) - $_.LastWriteTime).TotalHours), $_.Name)
    # crush leftover build scrap older than 6h
    if ($_.LastWriteTime -lt $cut) {
      try {
        Remove-Item -LiteralPath $_.FullName -Recurse -Force -ErrorAction Stop
        Write-Host ("  DELETED leftover temp scrap")
        $sum -= $b
      } catch {
        Write-Host ("  LOCK {0}" -f $_.Exception.Message)
      }
    }
  }
}
Write-Host ("TEMP after sweep ~ {0:N1} GB" -f ($sum / 1GB))

# --- index + crush regenerable clone mirrors (git already compressed — zip worthless) ---
$freed = [int64]0
$index = New-Object System.Collections.Generic.List[object]
foreach ($name in @('forgejo-clones', 'github-clones')) {
  $p = Join-Path $Fossil "data-gut\$name"
  if (-not (Test-Path $p)) { Write-Host "skip $name"; continue }
  $bytes = Size-Of $p
  $kids = @(Get-ChildItem $p -Force -ea 0 | Select-Object Name, @{n='mb';e={
      if ($_.PSIsContainer) {
        [math]::Round(((Get-ChildItem $_.FullName -Recurse -File -Force -ea 0 | Measure-Object Length -Sum).Sum)/1MB,1)
      } else { [math]::Round($_.Length/1MB,1) }
    }})
  $index.Add([pscustomobject]@{
    fossil = $name
    bytes  = $bytes
    gb     = (GB $bytes)
    entries = $kids
  }) | Out-Null
  Write-Host ("CRUSH regenerable mirror {0}: {1:N1} MB ({2} entries)" -f $name, ($bytes/1MB), $kids.Count)
  try {
    Remove-Item -LiteralPath $p -Recurse -Force -ErrorAction Stop
    $freed += $bytes
    Write-Host '  crushed'
  } catch {
    Write-Host ("  LOCK {0}" -f $_.Exception.Message)
  }
}

$indexPath = Join-Path $Fossil 'FOSSIL_CLONE_INDEX.json'
$index | ConvertTo-Json -Depth 5 | Set-Content $indexPath -Encoding utf8
Write-Host ("index → {0}" -f $indexPath)

# archaeology keep (small) — optional zip
$arch = Join-Path $Fossil 'data-eaten\archaeology'
if (Test-Path $arch) {
  Write-Host ("keep archaeology fossil tree {0:N1} MB" -f ((Size-Of $arch)/1MB))
}

$iso = Join-Path $Fossil 'downloads\ubuntu-26.04.1-desktop-amd64.iso'
if (Test-Path $iso) {
  Write-Host ("ISO fossil kept: {0:N1} MB" -f ((Get-Item $iso).Length / 1MB))
}

# prune empty parents
@(
  (Join-Path $Fossil 'data-gut'),
  (Join-Path $Fossil 'data-eaten')
) | ForEach-Object {
  if ((Test-Path $_) -and -not (Get-ChildItem $_ -Force -ea 0 | Select-Object -First 1)) {
    Remove-Item $_ -Force -ea 0
  }
}

$freeAfter = (Get-PSDrive C).Free
$phase = [ordered]@{
  ts                 = (Get-Date).ToUniversalTime().ToString('o')
  phase              = 2
  crushed_clones_gb  = (GB $freed)
  c_free_gb          = (GB $freeAfter)
  temp_remain_gb     = [math]::Round($sum / 1GB, 2)
  fossil_dir         = $Fossil
  kept               = @('ubuntu ISO', 'bak biomeos stamps', 'archaeology', 'FOSSIL_CLONE_INDEX.json')
  law                = 'Steam/NUCLEUS/Ollama untouched · clone mirrors crushed after index'
}
$phase | ConvertTo-Json -Depth 4 | Set-Content ($Report -replace '\.json$', '-phase2.json') -Encoding utf8

if (-not (Test-Path $Report)) {
  @{
    ts = (Get-Date).ToUniversalTime().ToString('o')
    phase1_booked_gb = 85.791
    phase1_c_free_gb = 158.847
    note = 'phase1 temp+debug+fossil; phase2 crush regenerable mirrors'
  } | ConvertTo-Json | Set-Content $Report -Encoding utf8
}

Write-Host ''
Write-Host ("PHASE2 DONE · crushed {0} GB clones · C free {1} GB" -f (GB $freed), (GB $freeAfter))
exit 0
