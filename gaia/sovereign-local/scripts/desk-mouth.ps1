# Desk mouth. Loopback songbird, /v1 on the desk Ollama.
# A listen that is not 127.0.0.1 or ::1 is reseated.
# A pid file whose process is gone is released.
# This does not open 0.0.0.0 and does not use the fleet proxy.
param()

$ErrorActionPreference = 'Stop'
$exe = Join-Path $env:LOCALAPPDATA 'Gaia\bin\songbird.exe'
$pidFile = 'C:\ProgramData\songbird\songbird.pid'
$logDir = 'C:\Users\mokke\Desktop\Gaia\runtime'

function Get-DeskSongbird {
    Get-CimInstance Win32_Process -Filter "Name = 'songbird.exe'" -ErrorAction SilentlyContinue |
        Where-Object { $_.ExecutablePath -and ($_.ExecutablePath -like '*\Gaia\bin\songbird.exe') }
}

function Get-DeskListens([int]$ProcessId) {
    Get-NetTCPConnection -OwningProcess $ProcessId -State Listen -ErrorAction SilentlyContinue
}

function Test-Loopback([string]$Address) {
    $Address -eq '127.0.0.1' -or $Address -eq '::1'
}

function Test-MouthReady {
    try {
        $r = Invoke-WebRequest -Uri 'http://127.0.0.1:7780/v1/models' -UseBasicParsing -TimeoutSec 4
        return $r.StatusCode -eq 200
    } catch {
        return $false
    }
}

function Test-SeatIsDesk {
    $procs = @(Get-DeskSongbird)
    if ($procs.Count -ne 1) { return $false }
    if (-not (Test-MouthReady)) { return $false }
    $listens = @(Get-DeskListens -ProcessId $procs[0].ProcessId)
    if ($listens.Count -eq 0) { return $false }
    foreach ($row in $listens) {
        if (-not (Test-Loopback $row.LocalAddress)) { return $false }
    }
    return $true
}

function Release-DeadPid {
    if (-not (Test-Path $pidFile)) { return }
    $raw = (Get-Content $pidFile -ErrorAction SilentlyContinue | Select-Object -First 1)
    $alive = $false
    if ($raw -match '^\d+$') {
        $alive = [bool](Get-Process -Id ([int]$raw) -ErrorAction SilentlyContinue)
    }
    if (-not $alive) {
        Remove-Item $pidFile -Force
        Write-Output "released dead pid file"
    }
}

function Stop-DeskSongbird {
    $procs = @(Get-DeskSongbird)
    foreach ($proc in $procs) {
        Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
    }
    for ($i = 0; $i -lt 20; $i++) {
        if (-not (Get-DeskSongbird)) { return }
        Start-Sleep -Milliseconds 250
    }
    throw 'songbird did not leave'
}

function Wait-PortsClear {
    $ports = 7780, 7700, 8091, 9901
    for ($i = 0; $i -lt 20; $i++) {
        $busy = $false
        foreach ($port in $ports) {
            $row = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
            if ($row) { $busy = $true; break }
        }
        if (-not $busy) { return }
        Start-Sleep -Milliseconds 250
    }
}

function Start-DeskMouth {
    if (-not (Test-Path $exe)) { throw "songbird is not at $exe" }
    New-Item -ItemType Directory -Force -Path $logDir | Out-Null
    $env:SONGBIRD_DRAWBRIDGE_ADDR = '127.0.0.1:7780'
    $env:SONGBIRD_DRAWBRIDGE_ROUTES = '/v1=desk!public'
    $env:SONGBIRD_PROXY_ROUTES = 'desk=http://127.0.0.1:11434/v1'
    $env:SONGBIRD_DRAWBRIDGE_PUBLIC_PATHS = '/v1'
    $env:SONGBIRD_FEDERATION_BIND = '127.0.0.1'
    $env:SONGBIRD_TARPC_BIND = '127.0.0.1'
    # nestgate already keeps the binary RPC door on 127.0.0.1:8091.
    $env:SONGBIRD_TARPC_ENABLED = 'false'
    # --listen keeps this binary from deriving 0.0.0.0:7700 when no listen is named.
    # The IPC door inside the process already holds 127.0.0.1:9901; this one loses
    # that race and logs it, and the wide door stays shut.
    $out = Join-Path $logDir 'songbird-desk.log'
    $err = Join-Path $logDir 'songbird-desk.err'
    if (Test-Path $out) { Remove-Item $out -Force -ErrorAction SilentlyContinue }
    if (Test-Path $err) { Remove-Item $err -Force -ErrorAction SilentlyContinue }
    Start-Process -FilePath $exe -ArgumentList @('server', '--bind', '127.0.0.1:7780', '--listen', '127.0.0.1:9901') `
        -WindowStyle Hidden -RedirectStandardOutput $out -RedirectStandardError $err | Out-Null
}

if (Test-SeatIsDesk) {
    $seated = @(Get-DeskSongbird)[0]
    Write-Output "desk mouth already seated pid=$($seated.ProcessId)"
    exit 0
}

Stop-DeskSongbird
Release-DeadPid
Wait-PortsClear
Start-DeskMouth

$ready = $false
for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Seconds 1
    if (Test-MouthReady) { $ready = $true; break }
    $procs = @(Get-DeskSongbird)
    if ($procs.Count -eq 0 -and $i -ge 2) { break }
}

if (-not $ready) {
    Release-DeadPid
    $still = @(Get-DeskSongbird)
    if ($still.Count -eq 0) {
        Start-DeskMouth
        for ($i = 0; $i -lt 25; $i++) {
            Start-Sleep -Seconds 1
            if (Test-MouthReady) { $ready = $true; break }
        }
    }
}

$procs = @(Get-DeskSongbird)
if (-not $ready -or $procs.Count -ne 1) {
    $err = Join-Path $logDir 'songbird-desk.err'
    if (Test-Path $err) { Get-Content $err -Tail 30 }
    throw 'desk mouth did not answer /v1/models'
}

$pidNow = $procs[0].ProcessId
$listens = @(Get-DeskListens -ProcessId $pidNow)
$wide = @($listens | Where-Object { -not (Test-Loopback $_.LocalAddress) })
foreach ($row in $listens) {
    Write-Output ("listen {0}:{1}" -f $row.LocalAddress, $row.LocalPort)
}
if ($wide.Count -gt 0) {
    throw "desk mouth pid=$pidNow still has a listen that is not loopback"
}
Write-Output "desk mouth seated pid=$pidNow"
