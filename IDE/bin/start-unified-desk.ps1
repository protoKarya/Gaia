# One chair desktop: Lower Willis window, HUD paint, one desk mouth.
# Does not restart ATOMIC, eastGate HUD, dromedary, or a live gaia-ide.
$ErrorActionPreference = 'Stop'
$nest = 'N:\Gaia'
$hud = Join-Path $nest 'primals\gaia-hud-rs\target\release\gaia-hud.exe'
$desk = Join-Path $nest 'runtime\desk_feet_server.py'
$ide = Join-Path $env:LOCALAPPDATA 'Gaia\bin\gaia-ide.exe'
$window = Join-Path $nest 'primals\petalTongue\target\release\petaltongue.exe'
if (-not (Test-Path $window)) {
  $window = Join-Path $env:LOCALAPPDATA 'Gaia\bin\petaltongue.exe'
}

function Test-Listen([int]$Port) {
  return [bool](Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
}

if (-not (Test-Path $hud)) { throw "gaia-hud.exe missing: $hud" }
if (-not (Test-Path $desk)) { throw "desk mouth missing: $desk" }
if (-not (Test-Path $window)) { throw "petaltongue.exe missing" }

if (-not (Test-Listen 8095)) {
  Start-Process -FilePath $hud -ArgumentList @('--bind', '127.0.0.1', '--port', '8095', '--repo', $nest) -WorkingDirectory $nest -WindowStyle Hidden
  Start-Sleep -Seconds 1
}
if (-not (Test-Listen 8097)) {
  Start-Process -FilePath 'python' -ArgumentList @($desk) -WorkingDirectory $nest -WindowStyle Hidden
  Start-Sleep -Seconds 1
}
if (-not (Test-Listen 3142)) {
  if (-not (Test-Path $ide)) { throw "gaia-ide.exe missing: $ide" }
  $env:GAIA_IDE_NO_BROWSER = '1'
  Start-Process -FilePath $ide -WorkingDirectory $nest -WindowStyle Hidden
  Start-Sleep -Seconds 1
}

$windowRoot = $nest
$tokenCandidates = @(
  (Join-Path $env:TEMP 'biomeos\gaia-ide.token'),
  (Join-Path $env:TEMP 'gaia-ide.token'),
  (Join-Path $env:USERPROFILE 'Desktop\Gaia\runtime\biomeos\gaia-ide.token'),
  (Join-Path $nest 'runtime\biomeos\gaia-ide.token')
)
if ($env:XDG_RUNTIME_DIR) {
  $tokenCandidates = @(
    (Join-Path $env:XDG_RUNTIME_DIR 'biomeos\gaia-ide.token'),
    (Join-Path $env:XDG_RUNTIME_DIR 'gaia-ide.token')
  ) + $tokenCandidates
}
$tokenFile = $tokenCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
try {
  $headers = @{}
  if ($tokenFile) {
    $headers['X-Gaia-Token'] = (Get-Content -Raw -Path $tokenFile).Trim()
  }
  $boot = Invoke-RestMethod 'http://127.0.0.1:3142/api/boot' -Headers $headers -TimeoutSec 5
  if ($boot.roots -and $boot.roots.Count -ge 1) {
    $live = [string]$boot.roots[0]
    $live = $live -replace '^\\\\\?\\', ''
    if ($live -and (Test-Path $live)) { $windowRoot = $live }
  }
} catch {
  $windowRoot = $nest
}

$already = Get-Process petaltongue -ErrorAction SilentlyContinue
if (-not $already) {
  Start-Process -FilePath $window -ArgumentList @('ide', '--workspace', $windowRoot) -WorkingDirectory $windowRoot
}

Write-Host 'UNIFIED DESK'
Write-Host "  window   Lower Willis  petaltongue ide --workspace $windowRoot"
Write-Host '  board    http://127.0.0.1:8097/desk/'
Write-Host '  left     http://127.0.0.1:8097/left-foot/'
Write-Host '  right    http://127.0.0.1:8097/footprint/?view=globe'
Write-Host '  detroit  http://127.0.0.1:8097/detroit/'
Write-Host '  clutch   http://127.0.0.1:8097/clutch/'
Write-Host '  pages    http://127.0.0.1:8097/page-clutch/'
Write-Host '  walk     http://127.0.0.1:8097/walk.json'
Write-Host '  HUD      http://127.0.0.1:8095/'
Write-Host '  editor   http://127.0.0.1:3142/'
