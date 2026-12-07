# lithospore_dual_pack.ps1 — ADD Windows + handshake layer to LITHOSPORE USB (no full remelt)
# Linux musl stays in D:\biomeOS\primals\ · Windows PE → D:\biomeOS\windows\primals\
# LAN2 / swiftgate-style Windows gates can run handshake + primals from the stick.
param([string]$Drive = 'D')
$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$vol = Get-Volume -DriveLetter $Drive -ErrorAction Stop
if ($vol.FileSystemLabel -notin @('LITHOSPORE','LITHOSP')) {
  throw "Drive ${Drive}: label='$($vol.FileSystemLabel)' — want LITHOSPORE"
}
$peSrc = Join-Path $Root 'primals\biomeOS\plasmidBin\primals'
$win = "${Drive}:\biomeOS\windows\primals"
$hs = "${Drive}:\handshake"
New-Item -ItemType Directory -Force -Path $win,$hs,"${Drive}:\biomeOS\deploy" | Out-Null

$need = @('beardog.exe','songbird.exe','nestgate.exe','squirrel.exe','toadstool.exe','biomeos.exe','skunkbat.exe','loamspine.exe','rhizocrypt.exe')
foreach ($n in $need) {
  $from = Join-Path $peSrc $n
  if (-not (Test-Path $from)) { Write-Warning "missing $n"; continue }
  Copy-Item $from (Join-Path $win $n) -Force
  Write-Host "WIN $n"
}

# peers / heartbeat destinations (WAN later · LAN now)
$peers = @{
  stamp = (Get-Date).ToString('o')
  spore = 'lithospore-biomegate-deploy'
  heart = @{ host = '192.168.4.114'; ollama = 'http://192.168.4.114:11434'; ssh = 'biomegate'; role = 'BEATING_HEART' }
  lan = @(
    @{ id = 'eastgate'; host = '192.168.4.248'; ollama = 'http://192.168.4.248:11436' },
    @{ id = 'northgate'; host = '192.168.4.147'; ollama = 'http://192.168.4.147:11434' },
    @{ id = 'irongate'; host = '192.168.4.237'; ollama = 'http://192.168.4.237:11434' },
    @{ id = 'polaris'; host = '127.0.0.1'; ollama = 'http://127.0.0.1:11434' }
  )
  wan_note = 'Spine/WAN handshake: once tunnels up, hit heart :11434 and fleet :11435; USB carries the same peer list'
  windows_path = 'biomeOS\windows\primals'
  linux_path = 'biomeOS\primals'
}
($peers | ConvertTo-Json -Depth 6) | Set-Content "${Drive}:\handshake\peers.json" -Encoding utf8

@'
# Gaia lithoSpore handshake — Windows (swiftgate / LAN2 style)
$ErrorActionPreference = "Continue"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$usb = Split-Path -Parent $here
$peers = Get-Content (Join-Path $here "peers.json") -Raw | ConvertFrom-Json
Write-Host "=== LITHOSPORE HANDSHAKE (Windows) ==="
Write-Host "heart $($peers.heart.ollama)"
try {
  $hu = ($peers.heart.ollama.TrimEnd('/')) + '/api/tags'
  $t = Invoke-RestMethod $hu -TimeoutSec 5
  Write-Host ("HEART_OK models={0}" -f @($t.models).Count)
} catch { Write-Host "HEART_DN (LAN/spine later) $_" }
foreach ($p in $peers.lan) {
  try {
    $u = ($p.ollama.TrimEnd('/')) + '/api/tags'
    $t = Invoke-RestMethod $u -TimeoutSec 3
    Write-Host ("OK {0} models={1}" -f $p.id, @($t.models).Count)
  } catch { Write-Host ("DN {0}" -f $p.id) }
}
$winPrimals = Join-Path $usb "biomeOS\windows\primals"
Write-Host "Windows primals: $winPrimals"
Get-ChildItem $winPrimals -Filter *.exe | Select-Object -ExpandProperty Name
Write-Host "Copy to C:\Gaia\primals or run from stick. WAN: re-run when spine tunnels up."
'@ | Set-Content "${Drive}:\handshake\handshake.ps1" -Encoding utf8

@'
#!/bin/sh
# Gaia lithoSpore handshake — Linux gates
HERE=$(CDPATH= cd -- "$(dirname "$0")" && pwd)
USB=$(dirname "$HERE")
echo "=== LITHOSPORE HANDSHAKE (Linux) ==="
HEART=$(sed -n 's/.*"ollama": "\(http:\/\/192.168.4.114:11434\)".*/\1/p' "$HERE/peers.json" | head -1)
[ -z "$HEART" ] && HEART=http://192.168.4.114:11434
if curl -fsS --max-time 5 "$HEART/api/tags" >/tmp/litho_tags.json 2>/dev/null; then
  echo "HEART_OK $HEART"
else
  echo "HEART_DN $HEART (LAN/spine later)"
fi
echo "Linux primals: $USB/biomeOS/primals"
ls "$USB/biomeOS/primals" 2>/dev/null | head
echo "sudo cp -a $USB/biomeOS /opt/ && systemctl enable --now ollama"
'@ | Set-Content "${Drive}:\handshake\handshake.sh" -Encoding utf8

@'
# LITHOSPORE · dual pack

- **Linux musl ELF** → `biomeOS/primals/` (biomegate · Alpine · any Linux gate)
- **Windows PE** → `biomeOS/windows/primals/*.exe` (swiftgate · LAN2 Windows deploy)
- **Handshake** → `handshake/handshake.ps1` | `handshake.sh` · peers include **biomeGate HEART** `.114:11434`

Plug into LAN2 Windows box → run `handshake\handshake.ps1` → feel the heart over LAN (WAN when spine up).
'@ | Set-Content "${Drive}:\README_DUAL.md" -Encoding utf8

# refresh spore stamp
$spore = @{
  spore_id = 'lithospore-dual-lan2-heart'
  spore_type = 'lithoSpore'
  dual = $true
  windows = $true
  linux_musl = $true
  heart = '192.168.4.114:11434'
  stamp = (Get-Date).ToString('o')
} | ConvertTo-Json
[IO.File]::WriteAllText("${Drive}:\biomeOS\.spore.json", $spore)
Write-Host "DUAL PACK OK → ${Drive}:\"
Get-ChildItem $win | Measure-Object -Property Length -Sum | ForEach-Object { "windows_exe_bytes=$($_.Sum) count=$($_.Count)" }
Get-ChildItem "${Drive}:\biomeOS\primals" -ErrorAction SilentlyContinue | Measure-Object | ForEach-Object { "linux_elf_count=$($_.Count)" }
