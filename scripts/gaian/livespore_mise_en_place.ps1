# livespore_mise_en_place.ps1 — stage LiveSpore pack for biomeGate USB amalgam
# Does NOT flash USB. Does NOT wipe disks. Safe to re-run.
$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$Src  = Join-Path $Root 'primals\biomeOS\livespore-usb\x86_64'
$Stage = Join-Path $Root 'runtime\livespore-stage'
$MuslScraps = Join-Path $Root 'wateringHole\compute-sharing\configs\primals\x86_64-unknown-linux-musl'
$Core = @('beardog','songbird','nestgate','squirrel','toadstool','biomeos')

New-Item -ItemType Directory -Force -Path (Join-Path $Stage 'genome') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $Stage 'primals') | Out-Null

# genome metadata
foreach ($d in @('graphs','scripts','config')) {
  $from = Join-Path $Src $d
  $to   = Join-Path $Stage "genome\$d"
  if (Test-Path $from) {
    if (Test-Path $to) { Remove-Item $to -Recurse -Force }
    Copy-Item $from $to -Recurse -Force
  }
}
foreach ($f in @('manifest.toml','checksums.toml')) {
  $from = Join-Path $Src $f
  if (Test-Path $from) { Copy-Item $from (Join-Path $Stage "genome\$f") -Force }
}

# ELF scraps (prove magic / non-core)
function Get-Magic([string]$path) {
  if (-not (Test-Path $path)) { return 'MISSING' }
  $b = [System.IO.File]::ReadAllBytes($path)[0..3]
  return ('{0:X2}{1:X2}{2:X2}{3:X2}' -f $b[0],$b[1],$b[2],$b[3])
}

$stagedElf = @()
if (Test-Path $MuslScraps) {
  Get-ChildItem $MuslScraps -File | ForEach-Object {
    $mag = Get-Magic $_.FullName
    if ($mag -eq '7F454C46') {
      Copy-Item $_.FullName (Join-Path $Stage "primals\$($_.Name)") -Force
      $stagedElf += $_.Name
    }
  }
}

# purge non-ELF drops sitting on core names (HTML SPA / PE)
foreach ($n in $Core) {
  $p = Join-Path $Stage "primals\$n"
  if (Test-Path $p) {
    $mag = Get-Magic $p
    if ($mag -ne '7F454C46') {
      Remove-Item $p -Force
      Write-Host "purged non-ELF $n magic=$mag"
    }
  }
}

$drop = Join-Path $Stage 'primals\.drop-elf-here'
@"
Drop x86_64-linux-musl ELF here (no extension):
  $($Core -join ', ')

Reject PE (4D5A) and HTML (3C21). Magic must be 7F454C46.
Then re-run this script; when all core present, copy into:
  primals/biomeOS/livespore-usb/x86_64/primals/
"@ | Set-Content -Path $drop -Encoding utf8

$coreStatus = [ordered]@{}
foreach ($n in $Core) {
  $p = Join-Path $Stage "primals\$n"
  $mag = Get-Magic $p
  $ok = ($mag -eq '7F454C46')
  $len = 0
  if (Test-Path $p) { $len = (Get-Item $p).Length }
  $coreStatus[$n] = @{ magic = $mag; elf = $ok; bytes = $len }
}

$ready = ($Core | ForEach-Object { $coreStatus[$_].elf }) -notcontains $false
$stamp = Get-Date -Format 'yyyy-MM-ddTHH:mm:ssK'

$status = @"
# livespore-stage board — generated $stamp
ready_for_create_livespore = $($ready.ToString().ToLower())
flash_authorized = false

[source]
livespore_usb = "primals/biomeOS/livespore-usb/x86_64"
musl_scraps = "wateringHole/compute-sharing/configs/primals/x86_64-unknown-linux-musl"
create_script = "primals/biomeOS/scripts/create_livespore.sh"

[staged_scraps]
elf = [$(($stagedElf | ForEach-Object { "`"$_`"" }) -join ', ')]

[core_nucleus]
"@
foreach ($n in $Core) {
  $c = $coreStatus[$n]
  $status += "`n$n = { magic = `"$($c.magic)`", elf = $($c.elf.ToString().ToLower()), bytes = $($c.bytes) }"
}
$status | Set-Content (Join-Path $Stage 'STATUS.toml') -Encoding utf8

$coreLines = ($Core | ForEach-Object { "- $_ · magic=$($coreStatus[$_].magic) · elf=$($coreStatus[$_].elf)" }) -join "`n"
if ($stagedElf.Count -gt 0) {
  $scrapLines = ($stagedElf | ForEach-Object { "- $_" }) -join "`n"
} else {
  $scrapLines = '- (none)'
}
$readme = @"
# LiveSpore stage · biomeGate

Stamp: $stamp
Ready for create_livespore: **$ready**
Flash authorized: **false**

## Core NUCLEUS (need ELF musl)
$coreLines

## Staged ELF scraps
$scrapLines

See: wateringHole/handoffs/BIOMEGATE_MISE_EN_PLACE_2026-12-05.md
"@
$readme | Set-Content (Join-Path $Stage 'README.md') -Encoding utf8

# optional: mirror empty primals dir under livespore-usb so path exists
$livePrimals = Join-Path $Src 'primals'
New-Item -ItemType Directory -Force -Path $livePrimals | Out-Null
'# Drop musl ELF genomes here before create_livespore.sh' | Set-Content (Join-Path $livePrimals 'README.stage.md') -Encoding utf8

Write-Host "STAGE=$Stage ready=$ready scraps=$($stagedElf -join ',')"
Write-Host "STATUS=$(Join-Path $Stage 'STATUS.toml')"
if (-not $ready) {
  Write-Host 'HOLD: need musl ELF for core NUCLEUS before Rufus / create_livespore'
  exit 2
}
exit 0
