#Requires -Version 5.1
<#
.SYNOPSIS
  Deploy flyBrain + compound-eye HUD: Polaris nest → eastGate (+ Willis WAN).
#>
param(
  [string]$Repo = 'N:\Gaia',
  [switch]$SkipWillis,
  [switch]$SkipBuild
)

$ErrorActionPreference = 'Stop'
$Key = Join-Path $env:USERPROFILE '.ssh\id_ed25519_vps'
$sshE = @('-o', 'BatchMode=yes', '-o', 'ConnectTimeout=20', 'eastgate')
$sshW = @('-o', 'BatchMode=yes', '-o', 'ConnectTimeout=25', '-i', $Key, 'root@170.64.190.68')

function Scp-To($RemoteSpec, [string[]]$LocalFiles, [string]$RemoteDir) {
  ssh @RemoteSpec "mkdir -p `"$RemoteDir`""
  scp -o BatchMode=yes @($RemoteSpec | Where-Object { $_ -ne $RemoteSpec[-1] }) -i $(if ($RemoteSpec -contains '-i') { $Key } else { $null }) @LocalFiles "${($RemoteSpec[-1])}:$RemoteDir/" 2>$null
}

# Build scp arg sets carefully
function Invoke-ScpEast([string[]]$Files, [string]$DestDir) {
  Write-Host "scp → eastgate:$DestDir ($($Files.Count) files)"
  ssh @sshE "mkdir -p $DestDir"
  & scp.exe -o BatchMode=yes -o ConnectTimeout=20 @Files "eastgate:$DestDir/"
  if ($LASTEXITCODE -ne 0) { throw "scp eastgate failed → $DestDir" }
}
function Invoke-ScpWillis([string[]]$Files, [string]$DestDir) {
  Write-Host "scp → willis:$DestDir ($($Files.Count) files)"
  ssh @sshW "mkdir -p $DestDir"
  & scp.exe -o BatchMode=yes -o ConnectTimeout=25 -i $Key @Files "root@170.64.190.68:$DestDir/"
  if ($LASTEXITCODE -ne 0) { throw "scp willis failed → $DestDir" }
}

$src = @(
  (Join-Path $Repo 'primals\gaia-hud-rs\src\living_shells.rs'),
  (Join-Path $Repo 'primals\gaia-hud-rs\src\nest_unify.rs')
)
$js = @(
  (Join-Path $Repo 'static\js\redox\emitted\compound-eye.js'),
  (Join-Path $Repo 'static\js\redox\emitted\senses-boot.js'),
  (Join-Path $Repo 'static\js\redox\emitted\flybrain-live.js'),
  (Join-Path $Repo 'static\js\redox\emitted\bingocube-live.js')
)
$gut = @(
  (Join-Path $Repo 'data\gut\flybrain-hud-eyeball.json'),
  (Join-Path $Repo 'data\gut\head-totality.json')
)
$stampSh = Join-Path $Repo 'scripts\gaian\stamp-fly-hud-remote.sh'
foreach ($f in ($src + $js + $gut + @($stampSh))) {
  if (-not (Test-Path $f)) { throw "missing $f" }
}

Write-Host '=== EASTGATE sync ==='
Invoke-ScpEast $src '/opt/Gaia/primals/gaia-hud-rs/src'
Invoke-ScpEast $js '/opt/Gaia/static/js/redox/emitted'
Invoke-ScpEast $gut '/opt/Gaia/data/gut'
Invoke-ScpEast @($stampSh) '/tmp'

if (-not $SkipBuild) {
  Write-Host '=== EASTGATE build+restart ==='
  ssh @sshE 'bash /tmp/stamp-fly-hud-remote.sh'
  if ($LASTEXITCODE -ne 0) { throw "eastgate stamp failed ($LASTEXITCODE)" }
}

if (-not $SkipWillis) {
  Write-Host '=== WILLIS sync ==='
  Invoke-ScpWillis $src '/opt/Gaia/primals/gaia-hud-rs/src'
  Invoke-ScpWillis $js '/opt/Gaia/static/js/redox/emitted'
  Invoke-ScpWillis $gut '/opt/Gaia/data/gut'
  Invoke-ScpWillis @($stampSh) '/tmp'
  # Prefer copying eastgate linux binary if build landed; else build on Willis
  Write-Host '=== WILLIS binary ferry from eastgate (or local build) ==='
  ssh @sshE 'test -x /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud && scp -o BatchMode=yes -i ~/.ssh/id_ed25519_vps /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud root@170.64.190.68:/tmp/gaia-hud-fly && echo FERRY_OK || echo FERRY_SKIP'
  ssh @sshW @'
bash -lc '
set -e
mkdir -p /opt/Gaia/primals/gaia-hud-rs/target/release
if [ -x /tmp/gaia-hud-fly ]; then
  install -m 755 /tmp/gaia-hud-fly /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
  install -m 755 /tmp/gaia-hud-fly /usr/local/bin/gaia-hud
  systemctl restart gaia-hud
  sleep 1
  systemctl is-active gaia-hud
  curl -sS -m 6 -H "Host: hud.primals.eco" http://127.0.0.1:8095/senses | grep -c fly-compound || true
  curl -sS -m 6 -o /dev/null -w "flybrain:%{http_code}\n" -H "Host: hud.primals.eco" http://127.0.0.1:8095/flybrain
  echo WILLIS_BINARY_OK
else
  bash /tmp/stamp-fly-hud-remote.sh
fi
'
'@
  if ($LASTEXITCODE -ne 0) { throw "willis stamp failed ($LASTEXITCODE)" }
}

Write-Host '=== WAN prove ==='
$markers = @('fly-compound','COMPOUND EYE','compound-eye.js','data-fly','fb-body','fly BODY')
try {
  $s = (Invoke-WebRequest -Uri 'https://hud.primals.eco/senses' -UseBasicParsing -TimeoutSec 25).Content
  $f = (Invoke-WebRequest -Uri 'https://hud.primals.eco/flybrain' -UseBasicParsing -TimeoutSec 20).Content
  Write-Host ("senses len={0}" -f $s.Length)
  foreach ($m in $markers) { Write-Host ("senses {0}={1}" -f $m, ($s -match [regex]::Escape($m))) }
  Write-Host ("flybrain len={0}" -f $f.Length)
  foreach ($m in @('fb-body','flyBrain','compound-eye','nestgate')) { Write-Host ("flybrain {0}={1}" -f $m, ($f -match [regex]::Escape($m))) }
  $ce = Invoke-WebRequest -Uri 'https://hud.primals.eco/static/js/redox/emitted/compound-eye.js' -UseBasicParsing -TimeoutSec 15
  Write-Host ("compound-eye.js ct={0} len={1}" -f $ce.Headers['Content-Type'], $ce.Content.Length)
  $g = Invoke-RestMethod -Uri 'https://hud.primals.eco/data/gut/flybrain-hud-eyeball.json' -TimeoutSec 15
  Write-Host ("gut law={0}" -f $g.law)
} catch {
  Write-Host "WAN prove soft-fail: $_"
}

Write-Host DONE
