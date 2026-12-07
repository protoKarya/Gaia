# Retire amalgam Startup on polaris chair · install thin Gaming+AMOEBA+client
# NUCLEUS / Tor / Ollama / primals → biomeGate heart (+ Willis mirror)
$ErrorActionPreference = "Stop"
$G = "C:\Users\mokke\Desktop\Gaia"
$Home_ = "$env:LOCALAPPDATA\Gaia"
$Retired = "$Home_\retired"
$Startup = "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup"
$Bat = "$Startup\biomeOS-AMALGAM-BOOT.bat"
$ThinSrc = "$G\runtime\gaia-chair-thin.bat"
$ThinDst = "$Startup\gaia-chair-thin.bat"

New-Item -ItemType Directory -Force $Retired | Out-Null
New-Item -ItemType Directory -Force "C:\ProgramData\Gaia" | Out-Null

# Preserve identity lines (no echo of secrets) into boot.env if missing
if ((Test-Path $Bat) -and -not (Test-Path "$Home_\boot.env")) {
  Get-Content $Bat | Where-Object { $_ -match '^set (\w+)=(.*)$' } |
    ForEach-Object { "$($Matches[1])=$($Matches[2])" } |
    Set-Content "$Home_\boot.env" -Encoding ascii
}

if (Test-Path $Bat) {
  $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
  Move-Item $Bat "$Retired\biomeOS-AMALGAM-BOOT.$stamp.bat" -Force
  Write-Host "retired amalgam → $Retired"
}

Copy-Item $ThinSrc $ThinDst -Force
Write-Host "installed $ThinDst"

# Disable chair tasks that duplicate biomeGate heart load
$Disable = @(
  "GaiaGate",
  "Gaia-Startup-Watcher",
  "GaiaPostReboot",
  "GaiaLeftEyeWake",
  "GaiaTor",
  "GaiaBootLadder"
)
foreach ($t in $Disable) {
  if (Get-ScheduledTask -TaskName $t -ErrorAction SilentlyContinue) {
    Disable-ScheduledTask -TaskName $t | Out-Null
    Write-Host "disabled $t"
  }
}

# KEEP on chair: GaiaGpuEnvelope, GaiaMacmFanBridge, GaiaRedoxSense (optional)

@{
  ok = $true
  who = "Kevin Mok"
  personas = @("Tamison", "ecoPrimals", "attsi")
  chair = "polaris-thin"
  heart = "http://192.168.4.114:8096"
  willis = "https://hud.primals.eco"
  law = "chair=gaming+AMOEBA+client · biomegate=persistent NUCLEUS · Willis=WAN mirror"
  retired_amalgam = $true
  thin_startup = $ThinDst
  keep = @("GaiaGpuEnvelope", "GaiaMacmFanBridge", "RustDesk", "Steam")
  ts = [int][double]::Parse((Get-Date -UFormat %s))
} | ConvertTo-Json | Set-Content -Encoding utf8 "C:\ProgramData\Gaia\chair-thin.json"

Write-Host "CHAIR THIN ACTIVE · heart=biomeGate · reboot to prove cold path"
