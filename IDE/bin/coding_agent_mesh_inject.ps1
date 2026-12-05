# Inject coding-agent card across LAN fleet + mesh announce · HUD organ already serves /api/coding-agent
$ErrorActionPreference = 'Continue'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$card = Get-Content (Join-Path $Repo 'data\gut\coding-agent-mesh.json') -Raw | ConvertFrom-Json

# ensure tower + fleet
try { Invoke-RestMethod 'http://127.0.0.1:11435/health' -TimeoutSec 3 | Out-Null } catch {
  & (Join-Path $Repo 'scripts\gaian\water_fleet_enmesh.ps1')
}
try {
  Invoke-WebRequest 'http://127.0.0.1:7780/v1/models' -Headers @{ Authorization = 'Bearer ollama' } -TimeoutSec 3 -UseBasicParsing | Out-Null
} catch {
  & (Join-Path $Repo 'scripts\gaian\water_tower_interphase.ps1') -NoNanowire
}

# mesh crosstalk announce (HUD)
$body = @{
  from_gate = 'POLARIS'
  agent = 'coding-agent'
  to_gate = 'all-gates'
  topic = 'water-pass'
  msg = 'CODING AGENT LIVE · Continue+squirrel · LEFT foot :7780 → fleet → heart · HUD /api/coding-agent · WAN hud.primals.eco#coding-agent advertises · Cursor=BIG BROTHER'
} | ConvertTo-Json
try {
  Invoke-RestMethod 'http://127.0.0.1:8795/api/mesh/crosstalk' -Method Post -Body $body -ContentType 'application/json' -TimeoutSec 8 | Out-Null
  Write-Host 'mesh crosstalk announced'
} catch {
  Write-Host "mesh crosstalk skip: $($_.Exception.Message)"
}

# copy LAN continue seed for other gates / USB
$lan = Join-Path $Repo 'runtime\continue-gaia-lan-fleet.config.json'
Write-Host "LAN Continue seed: $lan"
Write-Host "HUD card: $($card.mouths.hud_card_lan)"
Write-Host "ATOMIC LAN: $($card.mouths.atomic_lan)"
Write-Host 'From any gate: point Continue/aider at http://192.168.4.147:7780/v1 key ollama'
