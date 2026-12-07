# WATER NANOWIRE — Cursor-only public mouth. Does NOT touch eastgate cloudflared / nestgate workflows.
# Path: Cursor Override → https://….loca.lt/v1 → songBird drawbridge :7780 → fleet :11435 → biomeGate
# Prefer: scripts/gaian/water_tower_interphase.ps1 (wires Tower ATOMIC first).
# Eastgate stays on its own CF named tunnel. We only *read* eastgate Ollama over LAN (.248:11436).
param(
  [switch]$Stop,
  [int]$Port = 7780
)
$ErrorActionPreference = 'Continue'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$tip = Join-Path $Repo 'runtime\gaia-openai-base.txt'
$pidFile = Join-Path $Repo 'runtime\water-nanowire.pid'
$log = Join-Path $Repo 'data\gut\water-nanowire.log'

if ($Stop) {
  if (Test-Path $pidFile) {
    $old = Get-Content $pidFile -ErrorAction SilentlyContinue
    if ($old) { Stop-Process -Id ([int]$old) -Force -ErrorAction SilentlyContinue }
    Remove-Item $pidFile -Force -ErrorAction SilentlyContinue
  }
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue | Where-Object {
    $_.CommandLine -match 'localtunnel' -and ($_.CommandLine -match '11435' -or $_.CommandLine -match '7780')
  } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Write-Host 'nanowire stopped (eastgate untouched)'
  exit 0
}

# fleet must be local only — no SSH into eastgate required
try { Invoke-RestMethod 'http://127.0.0.1:11435/api/tags' -TimeoutSec 3 | Out-Null } catch {
  $flog = Join-Path $Repo 'data\gut\fleet-proxy.log'
  Start-Process python -ArgumentList @('-u',(Join-Path $Repo 'ollama-fleet-proxy.py')) -WorkingDirectory $Repo -RedirectStandardOutput $flog -RedirectStandardError "$flog.err" -WindowStyle Hidden
  Start-Sleep 3
}

# stop prior nanowire only (not system cloudflared)
& $PSCommandPath -Stop | Out-Null

Remove-Item $log,"$log.err" -Force -ErrorAction SilentlyContinue
$npx = $null
foreach ($c in @(
  (Join-Path $env:ProgramFiles 'nodejs\npx.cmd'),
  (Join-Path ${env:ProgramFiles(x86)} 'nodejs\npx.cmd'),
  (Get-Command npx.cmd -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source)
)) { if ($c -and (Test-Path $c)) { $npx = $c; break } }
if (-not $npx) { Write-Error 'npx.cmd not found'; exit 1 }
# cmd.exe wrapper — Start-Process cannot run npx.ps1 / bare npx on Win32
$p = Start-Process -FilePath 'cmd.exe' -ArgumentList @('/c', "`"$npx`" --yes localtunnel --port $Port") -PassThru -RedirectStandardOutput $log -RedirectStandardError "$log.err" -WindowStyle Hidden
Set-Content $pidFile $p.Id -Encoding ascii

$url = $null
for ($i = 0; $i -lt 40; $i++) {
  Start-Sleep -Seconds 1
  $txt = ''
  if (Test-Path $log) { $txt += Get-Content $log -Raw -EA SilentlyContinue }
  if (Test-Path "$log.err") { $txt += Get-Content "$log.err" -Raw -EA SilentlyContinue }
  if ($txt -match 'https://[a-z0-9-]+\.loca\.lt') { $url = $Matches[0]; break }
}
if (-not $url) { Write-Error 'nanowire URL missing'; exit 1 }

$base = "$url/v1"
Set-Content $tip $base -Encoding utf8
$env:GAIA_OPENAI_BASE = $base
python (Join-Path $Repo 'scripts\gaian\gaian_cursor_wire_db.py')

Write-Host "NANOWIRE $base"
Write-Host "law: Cursor→nanowire→drawbridge:$Port→fleet→heart · eastgate CF workflows UNTOUCHED"
Write-Host 'Override OpenAI Base URL = that URL · key ollama · model gaia-tissue-code:2026-12-07 · Reload Window'
