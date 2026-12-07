# self-redox-reboot.ps1 — FULL NUCLEUS soft reboot on polaris
# Steam = water (never kill) · Ollama stays · primals recycle onto redox biomeos
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File scripts\self-redox-reboot.ps1

$ErrorActionPreference = 'Continue'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
if (-not (Test-Path (Join-Path $Root 'primals'))) { $Root = (Get-Location).Path }

$Gut = Join-Path $Root 'data\gut'
$Neutron = Join-Path $Root 'data\neutron'
$Membrane = Join-Path $Root 'runtime\membrane'
$Depot = Join-Path $Root 'depot\ecoprimal-nucleus\windows-x86_64'
$Plasmid = Join-Path $Root 'primals\biomeOS\plasmidBin\primals'
$Release = Join-Path $Root 'primals\biomeOS\target\release\biomeos.exe'
$Bat = Join-Path $Root 'start-nucleus-full.bat'

New-Item -ItemType Directory -Force -Path $Gut,$Neutron | Out-Null

$ts = Get-Date -Format 'yyyy-MM-ddTHH:mm:ssK'
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "== SELF REDOX + NUCLEUS REBOOT       ==" -ForegroundColor Cyan
Write-Host "== $ts" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# --- 1. snapshot ---
$primals = @(
  'biomeos','beardog','songbird','skunkbat','swarmvine','toadstool','coralreef',
  'barracuda','nestgate','rhizocrypt','loamspine','sweetgrass','squirrel','petaltongue'
)
$before = @{
  ts = $ts
  phase = 'pre-self-redox'
  steam = [bool](Get-Process steam -ErrorAction SilentlyContinue)
  ollama = [bool](Get-Process ollama -ErrorAction SilentlyContinue)
  primals = @{}
}
foreach ($n in $primals) {
  $p = Get-Process $n -ErrorAction SilentlyContinue
  $before.primals[$n] = if ($p) { @($p.Id) } else { @() }
}
$before | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $Gut 'self-redox-pre.json') -Encoding utf8
Write-Host "[1] snapshot → data\gut\self-redox-pre.json  steam=$($before.steam) ollama=$($before.ollama)"

# --- 2. stop NUCLEUS only (never Steam) ---
Write-Host "[2] stopping NUCLEUS primals (Steam untouched)…"
foreach ($n in $primals) {
  Get-Process $n -ErrorAction SilentlyContinue | ForEach-Object {
    try {
      Stop-Process -Id $_.Id -Force -ErrorAction Stop
      Write-Host "  stop $n PID $($_.Id)"
    } catch {
      Write-Host "  lock $n — $($_.Exception.Message)" -ForegroundColor Yellow
    }
  }
}
Start-Sleep -Seconds 2

# clean stale sockets/pids so dual bind is clean
if (Test-Path $Membrane) {
  Get-ChildItem $Membrane -Filter '*-gaia-pi.sock' -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue
  Get-ChildItem $Membrane -Filter '*-gaia-pi.pid' -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue
  Get-ChildItem $Membrane -Filter '*.tarpc.port' -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue
  Write-Host "  membrane sockets cleared"
}

# --- 3. refresh plasmid from depot + release ---
Write-Host "[3] refresh plasmid / stage depot…"
if (Test-Path $Release) {
  Copy-Item -Force $Release (Join-Path $Plasmid 'biomeos.exe') -ErrorAction SilentlyContinue
  Copy-Item -Force $Release (Join-Path $Plasmid 'biomeos') -ErrorAction SilentlyContinue
  Write-Host "  biomeos ← target\release ($([math]::Round((Get-Item $Release).Length/1MB,2)) MB)"
}
if (Test-Path (Join-Path $Root 'scripts\stage-ecoprimal-bins.ps1')) {
  & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $Root 'scripts\stage-ecoprimal-bins.ps1') -AlsoRefreshPlasmid
}

# --- 4. boot Full NUCLEUS ---
Write-Host "[4] starting FULL NUCLEUS (start-nucleus-full.bat)…"
if (-not (Test-Path $Bat)) { throw "missing $Bat" }
$logDir = Join-Path $Membrane 'logs'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$bootLog = Join-Path $logDir "self-redox-boot-$stamp.log"
$bootErr = Join-Path $logDir "self-redox-boot-$stamp.err.log"

$env:FAMILY_ID = 'gaia-pi'
$env:NODE_ID = 'polaris'
$env:XDG_RUNTIME_DIR = Join-Path $Root 'runtime'
$env:RUST_LOG = 'info'
$env:BIOMEOS_SOVEREIGN = 'true'
$env:ECOPRIMALS_PLASMID_BIN = Join-Path $Root 'primals\biomeOS\plasmidBin'
$env:FAMILY_SEED = '04F60FC975E7FAE36335032FA1335B33ABCA230F357807E18E9C95E7D012536E'
$env:BEARDOG_FAMILY_SEED = $env:FAMILY_SEED
$env:PRIMAL_BIND_MODE = 'tcp'

$biomeos = if (Test-Path $Release) { $Release } else { Join-Path $Plasmid 'biomeos.exe' }
$argList = @(
  'nucleus','start',
  '--node-id','polaris',
  '--family-id','gaia-pi',
  '--mode','full',
  '--port','31415',
  '--bind','0.0.0.0',
  '--bind-mode','dual',
  '--verbose'
)
$p = Start-Process -FilePath $biomeos -ArgumentList $argList -WorkingDirectory $Root `
  -RedirectStandardOutput $bootLog -RedirectStandardError $bootErr `
  -PassThru -WindowStyle Hidden
Write-Host "  biomeos PID $($p.Id)  log=$bootLog"

# --- 5. verify ---
Write-Host "[5] verify (Neural :31415 + ACTIVE)…"
$okTcp = $false
$deadline = (Get-Date).AddSeconds(90)
while ((Get-Date) -lt $deadline) {
  try {
    $c = New-Object Net.Sockets.TcpClient
    $c.Connect('127.0.0.1', 31415)
    $okTcp = $c.Connected
    $c.Close()
    if ($okTcp) { break }
  } catch {}
  Start-Sleep -Seconds 2
}

$alive = @{}
foreach ($n in $primals) {
  $alive[$n] = [bool](Get-Process $n -ErrorAction SilentlyContinue)
}
$activeCount = ($alive.Values | Where-Object { $_ }).Count
$steamOk = [bool](Get-Process steam -ErrorAction SilentlyContinue)

$after = @{
  ts = (Get-Date -Format 'yyyy-MM-ddTHH:mm:ssK')
  phase = 'post-self-redox'
  biomeos_pid = $p.Id
  neural_31415 = $okTcp
  steam_preserved = $steamOk
  primals_alive = $activeCount
  primals = $alive
  boot_log = $bootLog
  biomeos_bin = $biomeos
}
$after | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $Gut 'self-redox-post.json') -Encoding utf8

$bootLine = (@{
  ts = $after.ts
  author = 'self-redox-reboot'
  body = "FULL NUCLEUS self-redox reboot · neural=$okTcp · primals=$activeCount · steam=$steamOk · lub-DUB"
} | ConvertTo-Json -Compress)
Add-Content (Join-Path $Neutron 'boot.jsonl') $bootLine

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "== GAIA@HOME SELF-REDOX REBOOT        ==" -ForegroundColor Green
Write-Host "== Neural :31415  = $okTcp" -ForegroundColor $(if($okTcp){'Green'}else{'Yellow'})
Write-Host "== Primals alive  = $activeCount / $($primals.Count)" -ForegroundColor $(if($activeCount -ge 10){'Green'}else{'Yellow'})
Write-Host "== Steam water    = $steamOk (preserved)" -ForegroundColor $(if($steamOk){'Green'}else{'Yellow'})
Write-Host "== biomeos PID    = $($p.Id)" -ForegroundColor Green
Write-Host "== lub-DUB                          ==" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

if (-not $okTcp) {
  Write-Host "WARN: Neural API not up yet — check $bootLog" -ForegroundColor Yellow
  exit 2
}
exit 0
