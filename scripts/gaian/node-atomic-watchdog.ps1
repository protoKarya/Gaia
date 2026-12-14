#Requires -Version 5.1
<#
.SYNOPSIS
  Watchdog for NODE ATOMICS (coralReef :7794 · toadStool :7792 · barraCuda :7793).
  If fewer than 2 ports listen, re-inject. Stamp gut.
#>
param(
  [string]$Repo = $(if (Test-Path 'N:\Gaia') { 'N:\Gaia' } else { Join-Path $env:USERPROFILE 'Desktop\Gaia' }),
  [int]$MinListening = 2
)

$ErrorActionPreference = 'Continue'
$inject = Join-Path $Repo 'scripts\gaian\inject-node-atomic-polaris.ps1'
$stamp = Join-Path $Repo 'data\gut\node-atomic-watchdog.json'

function Test-Port([int]$Port) {
  try {
    $c = New-Object System.Net.Sockets.TcpClient
    $iar = $c.BeginConnect('127.0.0.1', $Port, $null, $null)
    $ok = $iar.AsyncWaitHandle.WaitOne(600)
    if ($ok -and $c.Connected) { $c.Close(); return $true }
    try { $c.Close() } catch {}
    return $false
  } catch { return $false }
}

$ports = @{ coralreef = 7794; toadstool = 7792; barracuda = 7793 }
$listen = @{}
foreach ($k in $ports.Keys) { $listen[$k] = Test-Port $ports[$k] }
$n = @($listen.Values | Where-Object { $_ }).Count

$action = 'ok'
if ($n -lt $MinListening) {
  $action = 'reinject'
  if (Test-Path $inject) {
    Start-Process -FilePath 'powershell.exe' -WindowStyle Hidden -Wait -ArgumentList @(
      '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', $inject
    ) | Out-Null
    Start-Sleep 3
    foreach ($k in $ports.Keys) { $listen[$k] = Test-Port $ports[$k] }
    $n = @($listen.Values | Where-Object { $_ }).Count
  } else {
    $action = 'miss_inject_script'
  }
}

$report = [ordered]@{
  organ = 'node-atomic-watchdog'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  law = 'NODE ATOMICS persist · Restart via watchdog · coral:7794 toad:7792 barra:7793'
  action = $action
  listening = $n
  ports = $listen
  ok = ($n -ge $MinListening)
}
New-Item -ItemType Directory -Force -Path (Split-Path $stamp) | Out-Null
$report | ConvertTo-Json -Depth 5 | Set-Content $stamp -Encoding utf8
Write-Host ("watchdog action={0} listening={1}/3" -f $action, $n)
exit $(if ($report.ok) { 0 } else { 1 })
