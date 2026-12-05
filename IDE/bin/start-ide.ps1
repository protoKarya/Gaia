param(
  [string]$FleetNative = $(if ($env:GAIA_IDE_OLLAMA) { $env:GAIA_IDE_OLLAMA } else { 'http://127.0.0.1:11435' }),
  [string]$Bind = $(if ($env:GAIA_IDE_BIND) { $env:GAIA_IDE_BIND } else { '127.0.0.1' }),
  [int]$Port = $(if ($env:GAIA_IDE_PORT) { [int]$env:GAIA_IDE_PORT } else { 3142 }),
  [string]$Roots = $(if ($env:GAIA_IDE_ROOTS) { $env:GAIA_IDE_ROOTS } else { Join-Path $env:USERPROFILE 'Desktop\Gaia' }),
  [string]$Vendor = $(if ($env:GAIA_IDE_VENDOR) { $env:GAIA_IDE_VENDOR } else { Join-Path $env:USERPROFILE '.local\share\gaia-ide\vendor' })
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
Start-Sleep -Milliseconds 500

$env:GAIA_IDE_BIND = $Bind
$env:GAIA_IDE_PORT = "$Port"
$env:GAIA_IDE_OLLAMA = $FleetNative
$env:GAIA_IDE_ROOTS = $Roots
$env:GAIA_IDE_VENDOR = $Vendor
$env:GAIA_IDE_NO_BROWSER = '1'
# prefer squirrel brain when socket exists (unix / Win AF_UNIX); else engine=fleet
if (-not $env:GAIA_IDE_BRAIN) { $env:GAIA_IDE_BRAIN = 'squirrel' }

Start-Process -FilePath $exe -WorkingDirectory $Roots -WindowStyle Hidden
Start-Sleep 1
try {
  $boot = Invoke-RestMethod "http://${Bind}:${Port}/api/boot" -TimeoutSec 5
  Write-Host "gaia-ide LIVE http://${Bind}:${Port}/ ollama=$FleetNative roots=$Roots"
  Write-Host ("  vendor xterm={0} monaco={1} engine={2}" -f $boot.xterm,$boot.monaco,$boot.ollama)
} catch {
  try {
    $r = Invoke-WebRequest "http://${Bind}:${Port}/" -UseBasicParsing -TimeoutSec 5
    Write-Host "gaia-ide LIVE http://${Bind}:${Port}/ status=$($r.StatusCode) ollama=$FleetNative"
  } catch {
    Write-Host "gaia-ide started; probe later ($($_.Exception.Message))"
  }
}
