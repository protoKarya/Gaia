# Desk mouth for both feet. Does not restart eastGate HUD, dromedary, or ATOMIC.
$ErrorActionPreference = 'Stop'
$root = 'N:\Gaia'
$hud = Join-Path $root 'primals\gaia-hud-rs\target\release\gaia-hud.exe'
$py = Join-Path $root 'runtime\desk_feet_server.py'
if (-not (Test-Path $hud)) { throw "gaia-hud.exe missing: $hud" }
if (-not (Test-Path $py)) { throw "desk feet server missing: $py" }

function Test-Listen([int]$Port) {
  return [bool](Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
}

if (-not (Test-Listen 8095)) {
  Start-Process -FilePath $hud -ArgumentList @('--bind', '127.0.0.1', '--port', '8095', '--repo', $root) -WorkingDirectory $root -WindowStyle Hidden
  Start-Sleep -Seconds 1
}
if (-not (Test-Listen 8097)) {
  Start-Process -FilePath 'python' -ArgumentList @($py) -WorkingDirectory $root -WindowStyle Hidden
  Start-Sleep -Seconds 1
}

Write-Host 'Desk board     http://127.0.0.1:8097/desk/'
Write-Host 'Left foot corpus GIS  http://127.0.0.1:8097/left-foot/'
Write-Host 'Right foot globe GIS  http://127.0.0.1:8097/footprint/?view=globe'
Write-Host 'Detroit        http://127.0.0.1:8097/detroit/'
Write-Host 'HUD            http://127.0.0.1:8095/'
Write-Host 'Earth via HUD  http://127.0.0.1:8095/as/footprint.primal.eco/'
Write-Host 'Unified desk   IDE\bin\start-unified-desk.ps1'
