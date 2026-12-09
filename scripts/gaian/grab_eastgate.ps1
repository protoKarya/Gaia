# Grab flattened eastGate (.248) + biomeGate HPC (.114)
$ErrorActionPreference = 'Continue'
Write-Host '=== MESH FLAT HOLD ==='
Write-Host 'eastGate  = 192.168.4.248  (BRAIN · was .244 DEAD)'
Write-Host 'biomeGate = 192.168.4.114  (HOUSE HPC · local AI)'
Write-Host ''

function Probe([string]$Name, [string]$Url) {
  try {
    $r = Invoke-WebRequest -Uri $Url -TimeoutSec 5 -UseBasicParsing
    "{0,-12} {1} -> {2}" -f $Name, $Url, $r.StatusCode
  } catch {
    $code = $_.Exception.Response.StatusCode.value__
    if (-not $code) { $code = 'ERR' }
    "{0,-12} {1} -> {2}" -f $Name, $Url, $code
  }
}

Probe 'pulse'   'http://192.168.4.248:8443/pulse'
Probe 'now'     'http://192.168.4.248:8080/now.json'
Probe 'forgejo' 'http://192.168.4.248:3000'
Probe 'east-ai' 'http://192.168.4.248:11436/api/tags'
Probe 'biome'   'http://192.168.4.114:11434/api/tags'

Write-Host ''
Write-Host 'SSH: eastgate@192.168.4.248  |  biomeGate @192.168.4.114'
Write-Host 'Stamp: data/gut/mesh-flat.json'
