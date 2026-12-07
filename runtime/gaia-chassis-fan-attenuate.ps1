# Gaia chassis fan attenuator — ARMOURY LEVERAGE (2026-12-07).
# Do NOT kill Armoury / AsusFanControl. Do NOT recreate FanApply/FanStore.
# gpu-watch may call this on idle; keep it a status stamp only.
$ErrorActionPreference = 'SilentlyContinue'
New-Item -ItemType Directory -Force -Path C:\ProgramData\Gaia | Out-Null

Disable-ScheduledTask -TaskName GaiaChassisFanApply -ErrorAction SilentlyContinue | Out-Null
Unregister-ScheduledTask -TaskName GaiaChassisFanApply -Confirm:$false -ErrorAction SilentlyContinue

$plane = 'quiet'
try {
  $j = Get-Content -Raw C:\ProgramData\Gaia\chassis-fan-plane.json | ConvertFrom-Json
  if ($j.plane) { $plane = [string]$j.plane }
} catch {}

@{
  ok = $true
  plane = $plane
  src = 'armoury-leverage'
  note = 'attenuate noop; Armoury Fan Xpert owns quiet; FanApply stays dead'
  ts = [int][double]::Parse((Get-Date -UFormat %s))
} | ConvertTo-Json -Compress | Set-Content C:\ProgramData\Gaia\chassis-fan-status.json -Encoding utf8

Write-Output '{"ok":true,"src":"armoury-leverage","note":"attenuate-noop-keep-crate"}'
