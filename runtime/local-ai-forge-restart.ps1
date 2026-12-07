# Restart Forge with --api + Gaia Helper extension
$ErrorActionPreference = 'Continue'
$Forge = 'C:\Users\mokke\Downloads\webui_forge_cu121_torch231'
$Run = Join-Path $Forge 'run.bat'

Write-Host 'Stopping Forge on :7860...'
Get-NetTCPConnection -LocalPort 7860 -ErrorAction SilentlyContinue |
  ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
Get-CimInstance Win32_Process -Filter "Name='python.exe'" -ErrorAction SilentlyContinue |
  Where-Object { $_.CommandLine -match 'webui_forge_cu121_torch231' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep 2

Write-Host "Starting $Run"
Start-Process -FilePath $Run -WorkingDirectory $Forge -WindowStyle Normal

Write-Host 'Waiting for Forge...'
$ok = $false
for ($i = 0; $i -lt 90; $i++) {
  Start-Sleep 2
  try {
    $null = Invoke-WebRequest 'http://127.0.0.1:7860/internal/ping' -UseBasicParsing -TimeoutSec 2
    $ok = $true
    Write-Host "ping ok after $($i*2)s"
    break
  } catch {}
}
if (-not $ok) { Write-Host 'Forge ping timeout — check the Forge window'; exit 1 }

# API may come up slightly later
for ($i = 0; $i -lt 30; $i++) {
  try {
    $m = Invoke-RestMethod 'http://127.0.0.1:7860/sdapi/v1/sd-models' -TimeoutSec 3
    Write-Host ("API ok models=" + @($m).Count)
    $m | Select-Object -First 3 title | ForEach-Object { Write-Host "  ckpt $($_.title)" }
    exit 0
  } catch {
    Start-Sleep 2
  }
}
Write-Host 'UI up but /sdapi still 404 — confirm webui-user.bat has --api and look at Forge console'
exit 2
