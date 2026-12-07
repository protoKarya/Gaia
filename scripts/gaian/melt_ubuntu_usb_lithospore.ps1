# melt_ubuntu_usb_lithospore.ps1
# FULLY MELT Ubuntu installer USB → lithoSpore deployment seed (ColdSpore-class data stick).
# Target locked: USB PHYSICALDRIVE3 / Disk 3 / D: label UBUNTU 26_0 (~62GB).
# Does NOT touch C: M: N: or fixed disks. Does NOT flash biomeGate internal disks.
# LiveSpore (Alpine+GRUB boot) is a later upgrade once musl ELF + Rufus/ISO ready.
param(
  [switch]$ConfirmMelt,
  [string]$SporeName = 'lithospore-biomegate-deploy',
  [ValidateSet('exFAT','FAT32')][string]$FileSystem = 'exFAT'
)
$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$Stage = Join-Path $Root 'runtime\livespore-stage'
$ExpectDisk = 3
$ExpectLetter = 'D'
$ExpectModel = 'USB DISK 3.0'
$ExpectLabel = 'UBUNTU 26_0'

function Fail($m) { Write-Error $m; exit 1 }

$disk = Get-Disk -Number $ExpectDisk -ErrorAction Stop
$bus = (Get-CimInstance Win32_DiskDrive | Where-Object { $_.Index -eq $ExpectDisk })
if (-not $bus -or $bus.InterfaceType -ne 'USB') { Fail "Disk $ExpectDisk is not USB" }
if ($bus.Model -notmatch 'USB DISK') { Fail "Model mismatch: $($bus.Model) (want $ExpectModel)" }
$vol = Get-Volume -DriveLetter $ExpectLetter -ErrorAction Stop
if ($vol.DriveType -ne 'Removable') { Fail "D: is not Removable" }
if ($vol.FileSystemLabel -ne $ExpectLabel -and $vol.FileSystemLabel -ne 'LITHOSPORE' -and $vol.FileSystemLabel -ne 'LITHOSP') {
  Fail "Label is '$($vol.FileSystemLabel)' — refuse melt unless UBUNTU 26_0 or already LITHOSPORE"
}

Write-Host "TARGET Disk$ExpectDisk $($bus.Model) size=$([math]::Round($bus.Size/1GB,2))GB letter=$ExpectLetter label=$($vol.FileSystemLabel)"
Write-Host "SporeName=$SporeName FS=$FileSystem"

if (-not $ConfirmMelt) {
  Write-Host 'DRY RUN. Re-run with -ConfirmMelt to WIPE Ubuntu installer and write lithoSpore.'
  exit 0
}

# --- WIPE + FORMAT ---
Write-Host 'MELTING: format volume…'
Format-Volume -DriveLetter $ExpectLetter -FileSystem $FileSystem -NewFileSystemLabel 'LITHOSPORE' -Full:$false -Confirm:$false -Force | Out-Null
Start-Sleep -Seconds 2
$vol2 = Get-Volume -DriveLetter $ExpectLetter
Write-Host "Formatted label=$($vol2.FileSystemLabel) fs=$($vol2.FileSystemType)"

$dest = "${ExpectLetter}:\biomeOS"
$dirs = @(
  "$dest\primals",
  "$dest\graphs",
  "$dest\scripts",
  "$dest\config",
  "$dest\deploy",
  "${ExpectLetter}:\lithoSpore"
)
foreach ($d in $dirs) { New-Item -ItemType Directory -Force -Path $d | Out-Null }

# genome metadata from stage (or livespore-usb)
$genomeSrc = Join-Path $Stage 'genome'
if (-not (Test-Path $genomeSrc)) { $genomeSrc = Join-Path $Root 'primals\biomeOS\livespore-usb\x86_64' }
Copy-Item (Join-Path $genomeSrc 'manifest.toml') "$dest\" -Force -ErrorAction SilentlyContinue
Copy-Item (Join-Path $genomeSrc 'checksums.toml') "$dest\" -Force -ErrorAction SilentlyContinue
if (Test-Path (Join-Path $genomeSrc 'graphs')) { Copy-Item (Join-Path $genomeSrc 'graphs\*') "$dest\graphs\" -Recurse -Force }
if (Test-Path (Join-Path $genomeSrc 'scripts')) { Copy-Item (Join-Path $genomeSrc 'scripts\*') "$dest\scripts\" -Recurse -Force }
if (Test-Path (Join-Path $genomeSrc 'config')) { Copy-Item (Join-Path $genomeSrc 'config\*') "$dest\config\" -Recurse -Force }

# ELF scraps + any core ELF already on stage
$primSrc = Join-Path $Stage 'primals'
$elfCount = 0
if (Test-Path $primSrc) {
  Get-ChildItem $primSrc -File | Where-Object { $_.Name -notlike '.*' } | ForEach-Object {
    $b = [System.IO.File]::ReadAllBytes($_.FullName)[0..3]
    $mag = '{0:X2}{1:X2}{2:X2}{3:X2}' -f $b[0],$b[1],$b[2],$b[3]
    if ($mag -eq '7F454C46') {
      Copy-Item $_.FullName "$dest\primals\$($_.Name)" -Force
      $elfCount++
    }
  }
}

$batch = Get-Date -Format 'yyyy-MM-dd'
$stamp = Get-Date -Format 'yyyy-MM-ddTHH:mm:ssZ'
$spore = @{
  spore_id = $SporeName
  spore_type = 'lithoSpore'
  spore_format = 'deployment-usb'
  bootable = $false
  bootable_upgrade = 'LiveSpore Alpine+GRUB via create_livespore.sh / Rufus when musl NUCLEUS ELF ready'
  generation = 1
  parent_id = 'polaris-tower'
  family_id = '8ff3b864a4bc589a'
  deployment_batch = $batch
  birth_timestamp = $stamp
  melted_from = 'Ubuntu 26.04 installer USB (UBUNTU 26_0)'
  hardware_destiny = 'biomeGate Threadripper · 3090 · +GPU · 128→256GB'
  capabilities = @('deploy','federate','stage-genomes','melt-host')
  requires_host_os = $true
  elf_primals_staged = $elfCount
  core_nucleus_complete = $false
} | ConvertTo-Json -Depth 5
[System.IO.File]::WriteAllText("$dest\.spore.json", $spore)

$readme = @"
# lithoSpore · melted from Ubuntu USB · $batch

**Spore:** $SporeName
**Kind:** deployment seed (ColdSpore-class) — plug into a living Linux host to deploy genomes / stage biomeGate.
**Not yet** Alpine LiveSpore boot (GRUB+NUCLEUS). Upgrade path in wateringHole BIOMEGATE_MISE_EN_PLACE.

## Layout
- biomeOS/primals/   musl ELF (partial until NUCLEUS complete)
- biomeOS/graphs/    NUCLEUS deploy graphs
- biomeOS/scripts/   start_tower / start_node / start_nest
- biomeOS/.spore.json

## Deploy onto biomeGate (once host boots Linux)
``````
sudo mkdir -p /opt/biomeOS
sudo cp -a /media/*/biomeOS/* /opt/biomeOS/
cd /opt/biomeOS/scripts && FAMILY_ID=biomegate ./start_nest.sh
``````

ELF staged this melt: $elfCount
"@
[System.IO.File]::WriteAllText("${ExpectLetter}:\README_LITHOSPORE.md", $readme)
[System.IO.File]::WriteAllText("${ExpectLetter}:\lithoSpore\MELTED.txt", "melted $stamp from UBUNTU 26_0 on polaris Disk$ExpectDisk")

# wateringHole receipt
$receipt = Join-Path $Root 'wateringHole\handoffs\BIOMEGATE_USB_MELT_RECEIPT_2026-12-05.md'
@"
# lithoSpore melt receipt · Ubuntu USB → deployment seed

**Stamp:** $stamp
**Device:** Disk $ExpectDisk · $($bus.Model) · D: · was ``UBUNTU 26_0``
**Now:** label LITHOSPORE · FS $FileSystem
**Spore:** ``$SporeName``
**ELF primals copied:** $elfCount
**Bootable LiveSpore:** false (upgrade when musl NUCLEUS ready)

Script: ``scripts/gaian/melt_ubuntu_usb_lithospore.ps1 -ConfirmMelt``
"@ | Set-Content $receipt -Encoding utf8

Write-Host "MELT COMPLETE → D:\biomeOS  elf=$elfCount  receipt=$receipt"
Get-ChildItem "${ExpectLetter}:\" | Format-Table Name,Mode,Length
Get-ChildItem "$dest\primals" -ErrorAction SilentlyContinue | Format-Table Name,Length
