param(
  [string]$FleetNative = $(if ($env:GAIA_IDE_OLLAMA) { $env:GAIA_IDE_OLLAMA } else { 'http://127.0.0.1:11435' }),
  [string]$Bind = $(if ($env:GAIA_IDE_BIND) { $env:GAIA_IDE_BIND } else { '127.0.0.1' }),
  [int]$Port = $(if ($env:GAIA_IDE_PORT) { [int]$env:GAIA_IDE_PORT } else { 3142 })
)
$ErrorActionPreference = 'Stop'
$exe = Join-Path $env:LOCALAPPDATA 'Gaia\bin\gaia-ide.exe'
if (-not (Test-Path $exe)) {
  $here = Split-Path -Parent $MyInvocation.MyCommand.Path
  $exe = Join-Path $here 'gaia-ide.exe'
}
if (-not (Test-Path $exe)) { throw 'gaia-ide.exe not found — run inject.ps1 first' }

Get-NetTCPConnection -LocalPort $Port -State Listen -EA SilentlyContinue | ForEach-Object {
  Stop-Process -Id $_.OwningProcess -Force -EA SilentlyContinue
}
Start-Sleep -Milliseconds 400

$env:GAIA_IDE_BIND = $Bind
$env:GAIA_IDE_PORT = "$Port"
$env:GAIA_IDE_OLLAMA = $FleetNative
$env:GAIA_IDE_NO_BROWSER = '1'
Start-Process -FilePath $exe -WindowStyle Hidden
Start-Sleep 1
try {
  $r = Invoke-WebRequest "http://${Bind}:${Port}/" -UseBasicParsing -TimeoutSec 5
  Write-Host "gaia-ide LIVE http://${Bind}:${Port}/ status=$($r.StatusCode) ollama=$FleetNative"
} catch {
  Write-Host "gaia-ide started; probe later: http://${Bind}:${Port}/ ($($_.Exception.Message))"
}
