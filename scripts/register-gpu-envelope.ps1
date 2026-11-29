# Gaia GPU envelope at NVIDIA-App altitude (SYSTEM). Independent of HUD.
$ErrorActionPreference = "Stop"
$exe = "C:\Users\mokke\Desktop\Gaia\primals\biomeOS\plasmidBin\primals\gaia-gpu-watch.exe"
if (-not (Test-Path $exe)) { throw "missing $exe" }

$xml = @"
<?xml version="1.0" encoding="UTF-16"?>
<Task version="1.4" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
  <RegistrationInfo>
    <Description>Gaia 80% die envelope. Same altitude as NvContainerLocalSystem. Never restore 600W / 3090 MHz.</Description>
  </RegistrationInfo>
  <Triggers>
    <BootTrigger>
      <Enabled>true</Enabled>
      <Delay>PT15S</Delay>
    </BootTrigger>
    <LogonTrigger>
      <Enabled>true</Enabled>
      <Delay>PT5S</Delay>
    </LogonTrigger>
  </Triggers>
  <Principals>
    <Principal id="Author">
      <UserId>S-1-5-18</UserId>
      <RunLevel>HighestAvailable</RunLevel>
    </Principal>
  </Principals>
  <Settings>
    <MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy>
    <DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>
    <StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>
    <AllowHardTerminate>false</AllowHardTerminate>
    <StartWhenAvailable>true</StartWhenAvailable>
    <RunOnlyIfIdle>false</RunOnlyIfIdle>
    <Hidden>true</Hidden>
    <WakeToRun>false</WakeToRun>
    <ExecutionTimeLimit>PT0S</ExecutionTimeLimit>
    <Priority>2</Priority>
    <RestartOnFailure>
      <Interval>PT1M</Interval>
      <Count>999</Count>
    </RestartOnFailure>
  </Settings>
  <Actions Context="Author">
    <Exec>
      <Command>$exe</Command>
    </Exec>
  </Actions>
</Task>
"@

Unregister-ScheduledTask -TaskName "GaiaGpuEnvelope" -Confirm:$false -ErrorAction SilentlyContinue
Register-ScheduledTask -TaskName "GaiaGpuEnvelope" -Xml $xml -Force | Out-Null
Start-ScheduledTask -TaskName "GaiaGpuEnvelope"
Write-Host "[OK] GaiaGpuEnvelope SYSTEM watch armed beside NvContainerLocalSystem"
Get-ScheduledTask -TaskName "GaiaGpuEnvelope" | Format-List TaskName, State
