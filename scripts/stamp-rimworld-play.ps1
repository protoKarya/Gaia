# stamp-rimworld-play.ps1 — write live RimWorld play pulse for HUD COLONY view
$ErrorActionPreference = 'Continue'
$out = 'C:\Users\mokke\Desktop\Gaia\runtime\membrane\rimworld-play.json'
$p = Get-Process RimWorldWin64 -ea 0 | Select-Object -First 1
$cim = $null
if ($p) {
  $cim = Get-CimInstance Win32_Process -Filter ("ProcessId={0}" -f $p.Id) -ea 0
}
$row = [ordered]@{
  playing = [bool]$p
  process = if ($p) { $p.ProcessName } else { $null }
  pid     = if ($p) { $p.Id } else { $null }
  appid   = '294100'
  exe     = if ($cim) { $cim.ExecutablePath } else { $null }
  host    = $env:COMPUTERNAME
  ts      = (Get-Date).ToUniversalTime().ToString('o')
  law     = 'live play feeds HUD grammar · never kill Steam'
  note    = if ($p) { 'session open — colony chrome is the teacher' } else { 'RimWorld not running' }
}
$row | ConvertTo-Json | Set-Content -Path $out -Encoding utf8
Write-Host ("rimworld-play → playing={0} pid={1}" -f $row.playing, $row.pid)
Write-Host $out
