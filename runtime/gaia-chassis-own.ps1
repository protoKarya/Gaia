# Gaia chassis own — SUIT OF ARMOR redox (2026-12-07).
# Controllers we KEEP: Armoury (chassis) + MSI Afterburner (GPU).
# FanControl: SHELVED — same EC as Armoury; duel kills awareness and quiet.
# NEVER recreate GaiaChassisFanApply / FanStore stomper.
$ErrorActionPreference = 'SilentlyContinue'
$Log = 'C:\ProgramData\Gaia\chassis-own.log'
$OwnerFile = 'C:\ProgramData\Gaia\chassis-owner.json'
$AwareFile = 'C:\ProgramData\Gaia\chassis-awareness.json'
$Stamp = (Get-Date).ToString('o')
function Log([string]$m) { Add-Content -Path $Log -Value "$Stamp $m" -Encoding utf8 }

New-Item -ItemType Directory -Force -Path C:\ProgramData\Gaia | Out-Null

# FanStore stomper stays dead
Disable-ScheduledTask -TaskName GaiaChassisFanApply -ErrorAction SilentlyContinue | Out-Null
Unregister-ScheduledTask -TaskName GaiaChassisFanApply -Confirm:$false -ErrorAction SilentlyContinue

# Suit UP
foreach ($svc in @('ArmouryCrateService', 'AsSysCtrlService', 'ROG Live Service', 'AsusFanControlService')) {
  Set-Service -Name $svc -StartupType Automatic -ErrorAction SilentlyContinue
  Start-Service -Name $svc -ErrorAction SilentlyContinue
}

# Shelve FanControl — do not let it fight the armor
# FanControl.Service runs as LocalSystem → toast shows as POLARIS$ overlapping the UI
Stop-Service FanControl.Service -Force -ErrorAction SilentlyContinue
Set-Service FanControl.Service -StartupType Disabled -ErrorAction SilentlyContinue
Get-Process FanControl -ErrorAction SilentlyContinue | Stop-Process -Force
# Keep MSI Afterburner living for GPU (start if missing)
if (-not (Get-Process MSIAfterburner -ErrorAction SilentlyContinue)) {
  $msi = 'C:\Program Files (x86)\MSI Afterburner\MSIAfterburner.exe'
  if (Test-Path $msi) { Start-Process $msi -ArgumentList '/s' }
}

$pol = '?'
$fans = @()
try {
  $i = Get-CimInstance -Namespace root\WMI -ClassName ASUSManagement
  foreach ($ft in 0..3) {
    try {
      $p = Invoke-CimMethod -CimInstance $i -MethodName GetFanPolicy -Arguments @{ FanType = [byte]$ft }
      $fans += @{ fanType = $ft; mode = [string]$p.Mode; profile = [string]$p.Profile }
      if ($ft -eq 0) { $pol = "$($p.Mode)/$($p.Profile)" }
    } catch {}
  }
} catch { Log "WMI $($_.Exception.Message)" }

$gpu = @{ temp_c = $null; fan_pct = $null; util = $null; watts = $null }
try {
  $line = & nvidia-smi --query-gpu=temperature.gpu,fan.speed,utilization.gpu,power.draw --format=csv,noheader,nounits 2>$null
  if ($line) {
    $p = ($line -split ',').ForEach({ $_.Trim() })
    $gpu = @{ temp_c = [double]$p[0]; fan_pct = [double]$p[1]; util = [double]$p[2]; watts = [double]$p[3] }
  }
} catch {}

$procs = @{
  ArmouryCrate   = [bool](Get-Process ArmouryCrate -EA SilentlyContinue)
  MSIAfterburner = [bool](Get-Process MSIAfterburner -EA SilentlyContinue)
  FanControl     = [bool](Get-Process FanControl -EA SilentlyContinue)
  RTSS           = [bool](Get-Process RTSS -EA SilentlyContinue)
}

@{
  ok = $true
  owner = 'armoury'
  identity = 'suit_of_armor'
  law = 'Armoury=chassis · MSI=GPU · FanControl=shelved (no EC duel)'
  controllers = @{
    chassis = 'Armoury Fan Xpert'
    gpu     = 'MSI Afterburner / MACM'
    shelved = 'FanControl'
  }
  ts = $Stamp
} | ConvertTo-Json -Depth 5 | Set-Content $OwnerFile -Encoding utf8

@{
  ok = $true
  ts = $Stamp
  owner = 'armoury'
  cpu_wmi = $pol
  fan_policies = $fans
  gpu = $gpu
  processes = $procs
  services = @{
    ArmouryCrateService   = [string](Get-Service ArmouryCrateService).Status
    AsusFanControlService = [string](Get-Service AsusFanControlService).Status
    AsSysCtrlService      = [string](Get-Service AsSysCtrlService).Status
    ROGLive               = [string](Get-Service 'ROG Live Service').Status
  }
  note = 'awareness only — quiet via Fan Xpert Silent; GPU via Afterburner'
} | ConvertTo-Json -Depth 6 | Set-Content $AwareFile -Encoding utf8

$ac = (Get-Service ArmouryCrateService).Status
$af = (Get-Service AsusFanControlService).Status
Log "armor redox owner=armoury cpuWmi=$pol Armoury=$ac AsusFan=$af FanControl=shelved GPU=$($gpu.fan_pct)%"
Write-Output "armor cpuWmi=$pol FanControl=shelved MSI=$($procs.MSIAfterburner) GPU_fan=$($gpu.fan_pct)"
