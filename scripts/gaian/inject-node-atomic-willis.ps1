#Requires -Version 5.1
<#
.SYNOPSIS
  Inject persistent NODE ATOMICS onto reachable Willis VPS faces.
#>
param(
  [string]$Repo = $(if (Test-Path 'N:\Gaia') { 'N:\Gaia' } else { Join-Path $env:USERPROFILE 'Desktop\Gaia' }),
  [string]$Key = $(Join-Path $env:USERPROFILE '.ssh\id_ed25519_vps'),
  [string]$BinSrc = ''
)

$ErrorActionPreference = 'Continue'
if (-not $BinSrc) { $BinSrc = Join-Path $Repo 'depot\ecoprimal-nucleus\linux-x86_64' }
$setup = Join-Path $Repo 'scripts\gaian\_remote_node_atomic_setup.sh'
foreach ($b in @('toadstool', 'barracuda', 'coralreef')) {
  if (-not (Test-Path (Join-Path $BinSrc $b))) { throw "missing $BinSrc\$b" }
}
if (-not (Test-Path $setup)) { throw "missing $setup" }

$Faces = @(
  @{ name = 'golgiHetzner'; ip = '2.28.141.35' },
  @{ name = 'golgiBody'; ip = '40.160.96.29' },
  @{ name = 'golgiVultrAtl'; ip = '155.138.203.137' }
)
$sshBase = @('-o', 'BatchMode=yes', '-o', 'IdentitiesOnly=yes', '-o', 'StrictHostKeyChecking=accept-new', '-o', 'ConnectTimeout=14', '-i', $Key)

$results = @()
foreach ($f in $Faces) {
  $name = $f.name; $ip = $f.ip
  Write-Host "===== INJECT NODE ATOMIC → $name ($ip) ====="
  $probe = & ssh @sshBase "root@$ip" "mkdir -p /tmp/node-atomic-bins /opt/Gaia/data/gut; echo OK" 2>&1
  if ("$probe" -notmatch 'OK') {
    Write-Host "SKIP $name · $probe"
    $results += [ordered]@{ name = $name; ip = $ip; ok = $false; error = 'ssh_fail' }
    continue
  }
  & scp @sshBase `
    (Join-Path $BinSrc 'toadstool') `
    (Join-Path $BinSrc 'barracuda') `
    (Join-Path $BinSrc 'coralreef') `
    "root@${ip}:/tmp/node-atomic-bins/" 2>&1 | Out-Host
  & scp @sshBase $setup "root@${ip}:/tmp/node-atomic-setup.sh" 2>&1 | Out-Host
  $out = & ssh @sshBase "root@$ip" "FAMILY_ID=$name bash /tmp/node-atomic-setup.sh" 2>&1
  Write-Host $out
  $ok = ("$out" -match 'node-atomic-willis') -or (("$out" -match 'active') -and ("$out" -match '779'))
  $results += [ordered]@{
    name = $name; ip = $ip; ok = [bool]$ok
    snippet = ("$out".Substring(0, [Math]::Min(400, "$out".Length)))
  }
}

$stamp = [ordered]@{
  organ = 'node-atomic-willis-fanout'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  law = 'Inject NODE ATOMICS to Willis · systemd Restart=always'
  trio = @('coralReef:7794', 'toadStool:7792', 'barraCuda:7793')
  faces = $results
  ok = (@($results | Where-Object { $_.ok }).Count -ge 1)
}
$outPath = Join-Path $Repo 'data\gut\node-atomic-willis-fanout.json'
$stamp | ConvertTo-Json -Depth 8 | Set-Content $outPath -Encoding utf8
Write-Host "stamp → $outPath"
exit $(if ($stamp.ok) { 0 } else { 1 })
