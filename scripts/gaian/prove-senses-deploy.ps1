$ErrorActionPreference = 'Continue'
Write-Host '==== dromedary hud lines ===='
ssh eastgate "grep -nE 'hud|8095|primals' /home/eastgate/Development/ecoPrimals/primals/dromedary/dromedary.toml | head -50"

Write-Host '==== LAN :8095 senses scripts ===='
$r = (Invoke-WebRequest 'http://192.168.4.248:8095/senses' -UseBasicParsing -TimeoutSec 12).Content
[regex]::Matches($r, "src=['""]([^'""]+)['""]") | ForEach-Object { $_.Groups[1].Value }

Write-Host '==== LAN capability head ===='
(Invoke-WebRequest 'http://192.168.4.248:8095/api/senses/capability' -UseBasicParsing -TimeoutSec 12).Content.Substring(0, 180)

Write-Host '==== :8443 chassis sizes ===='
foreach ($p in @(
  '/static/js/gaia-orrery.js',
  '/static/js/gaia-globe-core.js',
  '/static/js/redox/emitted/senses-larval-gate.js',
  '/static/js/redox/orrery-orbits.js'
)) {
  $c = (Invoke-WebRequest ("http://192.168.4.248:8443" + $p) -UseBasicParsing -TimeoutSec 12).Content
  $kind = if ($c -match 'thin-2026|RETIRED') { 'JELLY' } elseif ($c -match 'LARVAL|senses-larval') { 'GATE' } elseif ($c -match 'compat shim') { 'SHIM' } elseif ($c -match '<!DOCTYPE') { 'HTML' } else { 'OTHER' }
  "{0,6} {1} {2}" -f $c.Length, $kind, $p
}

Write-Host '==== WAN hud.primals.eco ===='
foreach ($u in @(
  'https://hud.primals.eco/api/senses/capability',
  'https://hud.primals.eco/senses',
  'https://hud.primals.eco/static/js/gaia-orrery.js',
  'https://hud.primals.eco/static/js/redox/emitted/senses-larval-gate.js'
)) {
  try {
    $c = (Invoke-WebRequest $u -UseBasicParsing -TimeoutSec 15).Content
    $kind = if ($c -match 'senses-larval-gate|LARVAL = protective') { 'NEW' } elseif ($c -match 'thin-2026|RETIRED') { 'JELLY' } elseif ($c -match '<!DOCTYPE') { 'HTML' } else { 'OLD' }
    "OK len=$($c.Length) $kind $u"
  } catch {
    "FAIL $u"
  }
}

Write-Host '==== eastgate public IP ===='
ssh eastgate "curl -sS -m 5 https://ifconfig.me; echo"
