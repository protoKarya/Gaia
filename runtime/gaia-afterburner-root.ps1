# Gaia root — ingest/install MSI Afterburner + unlock + hand fan plane to MACM bridge.
# No manual clicks. Run elevated (GaiaGpuEnvelope altitude).
$ErrorActionPreference = 'Stop'
$Gaia = if ($env:GAIA_ROOT) { $env:GAIA_ROOT } else { 'C:\Users\mokke\Desktop\Gaia' }
$Ingest = Join-Path $Gaia 'ingested\msi-afterburner'
$Setup = Join-Path $Ingest 'setup-extract\MSIAfterburnerInstaller466_20260922.exe'
$AbDir = 'C:\Program Files (x86)\MSI Afterburner'
$AbExe = Join-Path $AbDir 'MSIAfterburner.exe'
$AbCfg = Join-Path $AbDir 'MSIAfterburner.cfg'
$Stamp = 'C:\ProgramData\Gaia\afterburner-root.json'

New-Item -ItemType Directory -Force -Path 'C:\ProgramData\Gaia' | Out-Null
New-Item -ItemType Directory -Force -Path $Ingest | Out-Null

# 1) ensure zip ingested
$Zip = 'C:\Users\mokke\Downloads\MSIAfterburnerSetup.zip'
if ((Test-Path $Zip) -and -not (Test-Path $Setup)) {
  Expand-Archive -Path $Zip -DestinationPath (Join-Path $Ingest 'setup-extract') -Force
}

if (-not (Test-Path $Setup)) { throw "missing installer: $Setup" }

# 2) silent install / upgrade (NSIS /S)
Get-Process MSIAfterburnerSetup466, MSIAfterburner -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep 1
$p = Start-Process -FilePath $Setup -ArgumentList '/S' -PassThru -Wait -WindowStyle Hidden
$installExit = $p.ExitCode

# 3) patch cfg — unlock voltage + start with windows (fan ACT via MACM, not SwAuto curve alone)
if (-not (Test-Path $AbCfg)) { throw "AB cfg missing after install: $AbCfg" }
$cfg = Get-Content -Raw $AbCfg
function Set-Ini([string]$text, [string]$key, [string]$val) {
  if ($text -match "(?m)^$key\s*=") {
    return [regex]::Replace($text, "(?m)^$key\s*=.*$", "$key`t`t`t= $val")
  }
  return $text.TrimEnd() + "`r`n$key`t`t`t= $val`r`n"
}
$cfg = Set-Ini $cfg 'UnlockVoltageControl' '1'
$cfg = Set-Ini $cfg 'UnlockVoltageMonitoring' '1'
$cfg = Set-Ini $cfg 'StartWithWindows' '1'
$cfg = Set-Ini $cfg 'StartMinimized' '1'
$cfg = Set-Ini $cfg 'ShowFanTab' '1'
# keep AB from owning PL % — Gaia watch owns watts via nvidia-smi
$cfg = Set-Ini $cfg 'RememberSettings' '0'
Set-Content -Path $AbCfg -Value $cfg -Encoding ASCII

# 4) launch AB headless-ish
Start-Process -FilePath $AbExe -WindowStyle Minimized
Start-Sleep 4

# 5) install MACM fan bridge scheduled task (SYSTEM / 5s via short loop service-ish)
$Bridge = Join-Path $Gaia 'runtime\gaia-macm-fan-bridge.ps1'
$TaskName = 'GaiaMacmFanBridge'
schtasks /Delete /TN $TaskName /F 2>$null | Out-Null
# run at logon + every minute wrapper that loops; bridge self-loops 2s for 55s then exits (watchdog)
$tr = "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$Bridge`""
schtasks /Create /TN $TaskName /SC ONLOGON /RL HIGHEST /RU "$env:USERNAME" /IT /TR $tr /F | Out-Null
schtasks /Run /TN $TaskName | Out-Null

$ver = if (Test-Path $AbExe) { (Get-Item $AbExe).VersionInfo.FileVersion } else { 'missing' }
@{
  ok = $true
  ingest = $Ingest
  setup = $Setup
  install_exit = $installExit
  ab_exe = $AbExe
  ab_version = $ver
  unlock_voltage = $true
  macm_task = $TaskName
  doctrine = 'pcie_slot_gaia_root'
  ts = [int][double]::Parse((Get-Date -UFormat %s))
} | ConvertTo-Json | Set-Content -Path $Stamp -Encoding utf8

Write-Host "AFTERBURNER_ROOT_OK version=$ver task=$TaskName"
Get-Content $Stamp
