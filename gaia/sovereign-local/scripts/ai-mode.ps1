# Desk AI routing: -Pilot (local first) | -Gaming (biomeGate LAN backend)
param([switch]$Pilot, [switch]$Gaming)
$ErrorActionPreference = 'Stop'

$here = $PSScriptRoot
$Root = $here
for ($i = 0; $i -lt 8; $i++) {
  if (Test-Path (Join-Path $Root 'data\local-ai\fleet-gates.json')) { break }
  $Root = Split-Path $Root -Parent
}
$Gates = Join-Path $Root 'data\local-ai\fleet-gates.json'
if (-not (Test-Path $Gates)) { throw "roster missing: $Gates" }

$utf8 = New-Object System.Text.UTF8Encoding $false
$j = [IO.File]::ReadAllText($Gates) | ConvertFrom-Json
if (-not $j.gates.polarisLocal -or -not $j.gates.biomeGate) { throw 'roster missing polarisLocal/biomeGate' }

if ($Gaming) {
  $j.gates.polarisLocal.priority = 9
  $j.gates.biomeGate.priority = 0
  $mode = 'GAMING -> biomeGate LAN backend'
} elseif ($Pilot) {
  $j.gates.polarisLocal.priority = 0
  $j.gates.biomeGate.priority = 1
  $mode = 'PILOT -> local first (nest models)'
} else {
  Write-Host 'Usage: -Pilot | -Gaming'
  exit 1
}

[IO.File]::WriteAllText($Gates, ($j | ConvertTo-Json -Depth 8), $utf8)
Write-Host $mode
Write-Host 'pilot  http://127.0.0.1:11434/v1'
Write-Host 'gaming http://192.168.4.114:11434/v1'
Write-Host "roster $Gates"
