#Requires -Version 5.1
<#
.SYNOPSIS
  LARVAL absorb: eastGate SoT → ALL Willis faces (keep every VPS live).
  Stamps gaia-hud fly binary + compound-eye static + gut. Does NOT retire faces.

.LAW
  eastGate = SoT · Willis = WAN tips · keep all live until prove · reduce to 1 later
#>
param(
  [string]$Repo = $(if (Test-Path 'N:\Gaia') { 'N:\Gaia' } else { Join-Path $env:USERPROFILE 'Desktop\Gaia' }),
  [string]$Key = $(Join-Path $env:USERPROFILE '.ssh\id_ed25519_vps'),
  [switch]$SkipEastBuild,
  [switch]$BinaryOnly
)

$ErrorActionPreference = 'Continue'
$sshBase = @('-o', 'BatchMode=yes', '-o', 'IdentitiesOnly=yes', '-o', 'StrictHostKeyChecking=accept-new', '-o', 'ConnectTimeout=18', '-i', $Key)

# ALL faces stay live — primary tip listed first (LARVAL outer lives here today)
$Faces = @(
  @{ name = 'willisSyd';     ip = '170.64.190.68';   role = 'primary_tip' },
  @{ name = 'golgiHetzner';  ip = '2.28.141.35';    role = 'peer_hold' },
  @{ name = 'golgiBody';     ip = '40.160.96.29';    role = 'peer_hold' },
  @{ name = 'golgiVultrAtl'; ip = '155.138.203.137'; role = 'peer_hold' }
)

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
  (Join-Path $Repo 'data\gut\head-totality.json'),
  (Join-Path $Repo 'data\gut\fly-hud-wan-live.json')
)
foreach ($f in ($src + $js + $gut)) {
  if (-not (Test-Path $f)) { throw "missing $f" }
}

# remote install snippet (LF)
$install = @'
#!/bin/bash
set -euo pipefail
FACE="${FACE_NAME:-willis}"
install -m 755 /tmp/gaia-hud-fly /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
install -m 755 /tmp/gaia-hud-fly /usr/local/bin/gaia-hud
systemctl restart gaia-hud
sleep 2
systemctl is-active gaia-hud
code=$(curl -sS -m 8 -o /tmp/senses.html -w "%{http_code}" -H "Host: hud.primals.eco" http://127.0.0.1:8095/senses || echo ERR)
fly=$(grep -c fly-compound /tmp/senses.html 2>/dev/null || echo 0)
fb=$(curl -sS -m 8 -H "Host: hud.primals.eco" http://127.0.0.1:8095/flybrain 2>/dev/null | grep -c fb-body || echo 0)
ce=$(test -f /opt/Gaia/static/js/redox/emitted/compound-eye.js && echo yes || echo no)
echo "FACE=$FACE senses=$code fly=$fly fb=$fb compound=$ce"
# keep services that were already up — never stop peers
systemctl is-active gaia-dromedary >/dev/null 2>&1 && echo drom=active || echo drom=skip
systemctl is-active outer-membrane >/dev/null 2>&1 && echo outer=active || echo outer=hold
echo STAMP_OK
'@
$install = $install -replace "`r`n", "`n"
$installPath = Join-Path $env:TEMP 'larval-willis-install.sh'
[IO.File]::WriteAllText($installPath, $install)

# 1) ensure eastGate SoT binary
if (-not $SkipEastBuild) {
  Write-Host '=== EASTGATE SoT touch (reuse release if present) ==='
  scp -o BatchMode=yes @src 'eastgate:/opt/Gaia/primals/gaia-hud-rs/src/'
  scp -o BatchMode=yes @js 'eastgate:/opt/Gaia/static/js/redox/emitted/'
  ssh -o BatchMode=yes eastgate 'mkdir -p /opt/Gaia/data/gut'
  scp -o BatchMode=yes @gut 'eastgate:/opt/Gaia/data/gut/'
  $eastBuild = @'
#!/bin/bash
set -euo pipefail
export PATH="$HOME/.cargo/bin:$PATH"
cd /opt/Gaia/primals/gaia-hud-rs
if grep -q fly-compound src/living_shells.rs; then
  cargo build --release 2>&1 | tail -8
  systemctl --user restart gaia-hud
  sleep 1
  systemctl --user is-active gaia-hud
  curl -sS -m 6 -H "Host: hud.primals.eco" http://127.0.0.1:8095/senses | grep -c fly-compound
  echo EAST_SOT_OK
else
  echo EAST_MISSING_FLY; exit 2
fi
'@
  $eastBuild = $eastBuild -replace "`r`n", "`n"
  [IO.File]::WriteAllText("$env:TEMP\east-sot-build.sh", $eastBuild)
  scp -o BatchMode=yes "$env:TEMP\east-sot-build.sh" eastgate:/tmp/east-sot-build.sh
  ssh -o BatchMode=yes eastgate 'bash /tmp/east-sot-build.sh'
  if ($LASTEXITCODE -ne 0) { throw 'eastGate SoT build failed' }
}

# 2) pull linux binary via Polaris
$binLocal = Join-Path $env:TEMP 'gaia-hud-fly'
Write-Host '=== pull gaia-hud binary from eastGate ==='
scp -o BatchMode=yes 'eastgate:/opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud' $binLocal
if (-not (Test-Path $binLocal)) { throw 'binary pull failed' }
Write-Host ("binary bytes={0}" -f (Get-Item $binLocal).Length)

# 3) fan-out to ALL Willis — keep every face
$results = @()
foreach ($face in $Faces) {
  $name = $face.name; $ip = $face.ip; $role = $face.role
  Write-Host "===== ABSORB → $name ($ip) role=$role ====="
  $probe = & ssh @sshBase "root@$ip" 'mkdir -p /opt/Gaia/primals/gaia-hud-rs/src /opt/Gaia/primals/gaia-hud-rs/target/release /opt/Gaia/static/js/redox/emitted /opt/Gaia/data/gut /tmp; echo OK' 2>&1
  if ("$probe" -notmatch 'OK') {
    Write-Host "SKIP $name · $probe"
    $results += [ordered]@{ name = $name; ip = $ip; role = $role; ok = $false; error = 'ssh_fail' }
    continue
  }
  if (-not $BinaryOnly) {
    & scp @sshBase @src "root@${ip}:/opt/Gaia/primals/gaia-hud-rs/src/" 2>&1 | Out-Null
    & scp @sshBase @js "root@${ip}:/opt/Gaia/static/js/redox/emitted/" 2>&1 | Out-Null
    & scp @sshBase @gut "root@${ip}:/opt/Gaia/data/gut/" 2>&1 | Out-Null
  }
  & scp @sshBase $binLocal "root@${ip}:/tmp/gaia-hud-fly" 2>&1 | Out-Null
  & scp @sshBase $installPath "root@${ip}:/tmp/larval-willis-install.sh" 2>&1 | Out-Null
  $out = & ssh @sshBase "root@$ip" "FACE_NAME=$name bash /tmp/larval-willis-install.sh" 2>&1
  Write-Host $out
  $ok = ("$out" -match 'STAMP_OK') -and ("$out" -match 'fly=1')
  $results += [ordered]@{
    name = $name; ip = $ip; role = $role; ok = [bool]$ok
    snippet = ("$out".Substring(0, [Math]::Min(500, "$out".Length)))
  }
}

$okN = @($results | Where-Object { $_.ok }).Count
$stamp = [ordered]@{
  organ = 'larval-willis-fanout-hold'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  law = 'eastGate SoT · LARVAL absorb to ALL Willis · keep every VPS live until prove · reduce to 1 later'
  primary_tip = 'willisSyd'
  reduce_to_one = $false
  retire_none = $true
  faces = $results
  ok_count = $okN
  ok = ($okN -ge 1)
  next = @(
    'Confirm WAN hud.primals.eco fly markers for 24–72h',
    'Confirm CF origin health across peers',
    'THEN pick single tip and drain peers — do not retire yet'
  )
}
$outPath = Join-Path $Repo 'data\gut\larval-willis-fanout-hold.json'
$stamp | ConvertTo-Json -Depth 8 | Set-Content $outPath -Encoding utf8
Write-Host "stamp → $outPath · ok_count=$okN/$($Faces.Count)"
exit $(if ($stamp.ok) { 0 } else { 1 })
