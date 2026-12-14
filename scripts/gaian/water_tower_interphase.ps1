# WATER TOWER INTERPHASE — songBird drawbridge :7780 → fleet :11435 → biomeGate
# ATOMIC mouth = :7780 (stable). loca.lt = FERRY only (Cursor private-IP ban).
# Named face when live: https://ai.primals.eco/v1 (dromedary) — not catch-release HTML.
# Eastgate CF nest untouched.
# Default: Phase A ATOMIC only. Pass -Ferry to also raise loca.lt→7780.
param(
  [switch]$Stop,
  [switch]$NoNanowire,  # legacy alias = default ATOMIC-only
  [switch]$Ferry        # explicit floating public relay (loca.lt)
)
$ErrorActionPreference = 'Continue'
# Prefer nest N:\Gaia · fall back to Desktop Gaia · then script-relative
$Repo = if (Test-Path 'N:\Gaia\scripts\gaian\water_tower_interphase.ps1') { 'N:\Gaia' }
  elseif (Test-Path (Join-Path $env:USERPROFILE 'Desktop\Gaia\scripts\gaian\water_tower_interphase.ps1')) { Join-Path $env:USERPROFILE 'Desktop\Gaia' }
  else { Split-Path (Split-Path $PSScriptRoot -Parent) -Parent }
$tip = Join-Path $Repo 'runtime\gaia-openai-base.txt'
$songbird = $null
foreach ($c in @(
  (Join-Path $Repo 'primals\biomeOS\plasmidBin\primals\songbird.exe'),
  (Join-Path $Repo 'primals\biomeOS\plasmidBin\primals\songbird'),
  (Join-Path $env:LOCALAPPDATA 'Gaia\bin\songbird.exe'),
  (Join-Path $Repo 'depot\ecoprimal-nucleus\windows-x86_64\songbird.exe'),
  (Join-Path $Repo 'plasmidBin\primals\songbird.exe')
)) { if (Test-Path $c) { $songbird = $c; break } }
$pidFile = Join-Path $Repo 'runtime\water-tower-interphase.pid'
$log = Join-Path $Repo 'data\gut\water-tower-interphase.log'
Write-Host "tower repo=$Repo songbird=$songbird"

function Set-TowerEnv {
  # ATOMIC mouth dissolves transport: clients only see :7780 HTTP.
  # songBird picks UDS (unix IPC) or TCP --listen (Windows) underneath.
  $env:SONGBIRD_DRAWBRIDGE_ADDR = '0.0.0.0:7780'
  $env:SONGBIRD_DRAWBRIDGE_ROUTES = '/v1=gaia-fleet!public,/api=gaia-fleet-api!public'
  $env:SONGBIRD_PROXY_ROUTES = 'gaia-fleet=http://127.0.0.1:11435/v1,gaia-fleet-api=http://127.0.0.1:11435/api'
  $env:SONGBIRD_DRAWBRIDGE_PUBLIC_PATHS = '/v1,/api,/jsonrpc'
  $env:SONGBIRD_SECURITY_PROVIDER = 'beardog'
  $env:BEARDOG_MODE = 'direct'
  # Windows: songBird already dissolves IPC → TCP :9901 (UDS on unix). Pin it.
  $env:SONGBIRD_IPC_PORT = '9901'
}

if ($Stop) {
  if (Test-Path $pidFile) {
    $old = Get-Content $pidFile -EA SilentlyContinue
    if ($old) { Stop-Process -Id ([int]$old) -Force -EA SilentlyContinue }
    Remove-Item $pidFile -Force -EA SilentlyContinue
  }
  Write-Host 'tower interphase stop note: biomeOS may respawn songbird - re-run without -Stop to re-wire'
  exit 0
}

# fleet must be up
try {
  Invoke-RestMethod 'http://127.0.0.1:11435/health' -TimeoutSec 4 | Out-Null
} catch {
  $flog = Join-Path $Repo 'data\gut\fleet-proxy.log'
  Start-Process -FilePath 'C:\Users\mokke\AppData\Local\Programs\Python\Python312\python.exe' `
    -ArgumentList @('-u', (Join-Path $Repo 'ollama-fleet-proxy.py')) `
    -WorkingDirectory $Repo -RedirectStandardOutput $flog -RedirectStandardError "$flog.err" -WindowStyle Hidden
  Start-Sleep 3
}

Set-TowerEnv

# restart songBird with Tower env (kill current drawbridge holder)
Get-CimInstance Win32_Process -EA SilentlyContinue | Where-Object {
  $_.CommandLine -match 'plasmidBin\\primals\\songbird' -or $_.CommandLine -match 'plasmidBin/primals/songbird'
} | ForEach-Object {
  Write-Host "stopping songbird pid=$($_.ProcessId) for Tower rewire"
  Stop-Process -Id $_.ProcessId -Force -EA SilentlyContinue
}
Start-Sleep 2

if (-not (Test-Path $songbird)) { Write-Error "songbird binary missing: $songbird"; exit 1 }
Remove-Item $log, "$log.err" -Force -EA SilentlyContinue
$p = Start-Process -FilePath $songbird -ArgumentList @('server') -WorkingDirectory $Repo `
  -PassThru -RedirectStandardOutput $log -RedirectStandardError "$log.err" -WindowStyle Hidden
Set-Content $pidFile $p.Id -Encoding ascii
Write-Host "songbird Tower start pid=$($p.Id)"

$ok = $false
for ($i = 0; $i -lt 25; $i++) {
  Start-Sleep 1
  try {
    $r = Invoke-WebRequest -Uri 'http://127.0.0.1:7780/v1/models' -Headers @{ Authorization = 'Bearer ollama' } -TimeoutSec 3 -UseBasicParsing
    if ($r.StatusCode -eq 200) { $ok = $true; break }
  } catch { }
}
if (-not $ok) {
  Write-Host 'WARN: drawbridge /v1/models not 200 yet - see data/gut/water-tower-interphase.log'
  if (Test-Path $log) { Get-Content $log -Tail 20 }
  if (Test-Path "$log.err") { Get-Content "$log.err" -Tail 20 }
} else {
  Write-Host 'PHASE A OK: ATOMIC drawbridge http://127.0.0.1:7780/v1 -> fleet'
  $atomicTip = Join-Path $Repo 'runtime\gaia-tower-atomic.txt'
  Set-Content $atomicTip 'http://127.0.0.1:7780/v1' -Encoding utf8
  Write-Host "ATOMIC tip file: $atomicTip"
}

# Phase B FERRY (optional): nanowire → drawbridge :7780 — NOT the identity of the tower
$wantFerry = $Ferry -and (-not $NoNanowire)
if ($wantFerry) {
  $nw = Join-Path $Repo 'scripts\gaian\water_nanowire.ps1'
  # patch tip path: temporary env for nanowire script port — call specialized block
  & {
    $ErrorActionPreference = 'Continue'
    & $nw -Stop | Out-Null
    $nlog = Join-Path $Repo 'data\gut\water-nanowire.log'
    $npid = Join-Path $Repo 'runtime\water-nanowire.pid'
    Remove-Item $nlog, "$nlog.err" -Force -EA SilentlyContinue
    $npx = $null
    foreach ($c in @(
      (Join-Path $env:ProgramFiles 'nodejs\npx.cmd'),
      (Join-Path ${env:ProgramFiles(x86)} 'nodejs\npx.cmd'),
      (Get-Command npx.cmd -EA SilentlyContinue | Select-Object -ExpandProperty Source)
    )) { if ($c -and (Test-Path $c)) { $npx = $c; break } }
    if (-not $npx) { Write-Error 'npx.cmd missing'; return }
    $lt = Start-Process -FilePath 'cmd.exe' -ArgumentList @('/c', "`"$npx`" --yes localtunnel --port 7780") `
      -PassThru -RedirectStandardOutput $nlog -RedirectStandardError "$nlog.err" -WindowStyle Hidden
    Set-Content $npid $lt.Id -Encoding ascii
    $url = $null
    for ($j = 0; $j -lt 40; $j++) {
      Start-Sleep 1
      $txt = ''
      if (Test-Path $nlog) { $txt += Get-Content $nlog -Raw -EA SilentlyContinue }
      if (Test-Path "$nlog.err") { $txt += Get-Content "$nlog.err" -Raw -EA SilentlyContinue }
      if ($txt -match 'https://[a-z0-9-]+\.loca\.lt') { $url = $Matches[0]; break }
    }
    if (-not $url) { Write-Host 'WARN: nanowire URL missing'; return }
    $base = "$url/v1"
    Set-Content $tip $base -Encoding utf8
    $env:GAIA_OPENAI_BASE = $base
    python (Join-Path $Repo 'scripts\gaian\gaian_cursor_wire_db.py')
    Write-Host "PHASE B FERRY OK: $base (loca->:7780) - ephemeral - not ATOMIC identity"
    Write-Host 'Named face target: https://ai.primals.eco/v1 when origin serves drawbridge JSON'
    Write-Host 'Override ferry tip - key ollama - gaia-tissue-code:2026-12-07'
  }
} else {
  Write-Host 'FERRY skipped (default). ATOMIC only. Pass -Ferry for loca.lt Override bridge.'
}

Write-Host 'law: ATOMIC=:7780 songBird - fleet - heart - ferry=loca optional - CF nest UNTOUCHED'
