# Promote selected Polaris nest models → biomeGate LAN backend (ssh host: biomegate)
param(
  [string[]]$Models = @(
    'nomic-embed-text:latest',
    'mxbai-embed-large:latest'
  )
)
$ErrorActionPreference = 'Continue'
Write-Host '=== PROMOTE → biomeGate (registry pull on heart) ==='
Write-Host 'Custom gaia-tissue-* : recreate on biomegate from configs/modelfiles (blob FROM must exist there).'
foreach ($m in $Models) {
  Write-Host "PULL $m"
  ssh -o BatchMode=yes -o ConnectTimeout=15 biomegate "ollama pull $m"
}
Write-Host '--- biome list ---'
ssh -o BatchMode=yes biomegate 'ollama list'
Write-Host 'Done. Pilot remains on N:\ollama\models; biomeGate is LAN backend.'
