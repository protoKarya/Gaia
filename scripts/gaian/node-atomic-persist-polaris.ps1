#Requires -Version 5.1
<#
.SYNOPSIS
  Register persistent NODE ATOMICS on Polaris: startup inject + 5-min watchdog.
#>
param(
  [string]$Repo = $(if (Test-Path 'N:\Gaia') { 'N:\Gaia' } else { Join-Path $env:USERPROFILE 'Desktop\Gaia' }),
  [switch]$Unregister
)

$ErrorActionPreference = 'Stop'
$inject = Join-Path $Repo 'scripts\gaian\inject-node-atomic-polaris.ps1'
$watch = Join-Path $Repo 'scripts\gaian\node-atomic-watchdog.ps1'
$user = "$env:USERDOMAIN\$env:USERNAME"

if ($Unregister) {
  foreach ($t in @('Gaia-NodeAtomic-Inject', 'Gaia-NodeAtomic-Watchdog')) {
    Unregister-ScheduledTask -TaskName $t -Confirm:$false -ErrorAction SilentlyContinue
  }
  Write-Host 'unregistered Node Atomic tasks'
  exit 0
}

if (-not (Test-Path $inject)) { throw "missing $inject" }
if (-not (Test-Path $watch)) { throw "missing $watch" }

# Immediate inject
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $inject
$injectExit = $LASTEXITCODE

$vbs = Join-Path $Repo 'scripts\gaian\run-hidden.vbs'
if (-not (Test-Path $vbs)) { throw "missing $vbs" }

function Register-GaiaTask([string]$Name, [string]$File, $Triggers, [string]$Desc) {
  Unregister-ScheduledTask -TaskName $Name -Confirm:$false -ErrorAction SilentlyContinue
  # wscript Run 0 = no console flash (powershell -WindowStyle Hidden still blinks under Task Scheduler)
  $action = New-ScheduledTaskAction -Execute 'wscript.exe' `
    -Argument "//B //nologo `"$vbs`" `"$File`""
  $settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -StartWhenAvailable -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1) `
    -ExecutionTimeLimit (New-TimeSpan -Hours 1) -MultipleInstances IgnoreNew -Hidden
  Register-ScheduledTask -TaskName $Name -Action $action -Trigger $Triggers `
    -Settings $settings -Description $Desc -User $user -RunLevel Highest -Force | Out-Null
  Write-Host "  registered $Name (silent wscript)"
}

$boot = @(
  (New-ScheduledTaskTrigger -AtStartup),
  (New-ScheduledTaskTrigger -AtLogOn -User $user)
)
Register-GaiaTask 'Gaia-NodeAtomic-Inject' $inject $boot `
  'NODE ATOMICS inject · coralReef :7794 · toadStool :7792 · barraCuda :7793 · Restart on boot/logon'

# Watchdog every 5 minutes — avoid TimeSpan.MaxValue (P99999999… rejected by Task Scheduler).
# Prefer schtasks MINUTE schedule (indefinite); fall back to 365-day Once+repeat.
function Register-WatchdogTask {
  $tr = "wscript.exe //B //nologo `"$vbs`" `"$watch`""
  Unregister-ScheduledTask -TaskName 'Gaia-NodeAtomic-Watchdog' -Confirm:$false -ErrorAction SilentlyContinue
  $sch = & schtasks.exe /Create /TN 'Gaia-NodeAtomic-Watchdog' /TR $tr /SC MINUTE /MO 5 /RL HIGHEST /F 2>&1
  if ($LASTEXITCODE -eq 0) {
    Write-Host '  registered Gaia-NodeAtomic-Watchdog (silent schtasks MINUTE/5)'
    return
  }
  Write-Host "  schtasks fallback → Once+365d ($sch)"
  $wTrig = New-ScheduledTaskTrigger -Once -At ((Get-Date).AddMinutes(1)) `
    -RepetitionInterval (New-TimeSpan -Minutes 5) `
    -RepetitionDuration (New-TimeSpan -Days 365)
  Register-GaiaTask 'Gaia-NodeAtomic-Watchdog' $watch $wTrig `
    'NODE ATOMICS watchdog · reinject if ports die'
}
Register-WatchdogTask


# Kick watchdog once
Start-ScheduledTask -TaskName 'Gaia-NodeAtomic-Watchdog' -ErrorAction SilentlyContinue

$stamp = [ordered]@{
  organ = 'node-atomic-persist-polaris'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  law = 'ScheduledTask persist · Inject@boot+logon · Watchdog@5m · RestartCount=3'
  tasks = @('Gaia-NodeAtomic-Inject', 'Gaia-NodeAtomic-Watchdog')
  inject_exit = $injectExit
  ok = ($injectExit -eq 0)
}
$out = Join-Path $Repo 'data\gut\node-atomic-persist-polaris.json'
$stamp | ConvertTo-Json -Depth 5 | Set-Content $out -Encoding utf8
Write-Host "stamp → $out"
Get-ScheduledTask -TaskName 'Gaia-NodeAtomic-*' | Format-Table TaskName, State -AutoSize
exit $(if ($stamp.ok) { 0 } else { 1 })
