# boot-ladder.ps1 — ROOT boot for polaris/northGate. Gaia owns the gate.
# Rung 0 = biomeGate heart (.114). PCIe/GPU ACT + MACM follow. Chair defers Tor to heart.
# Wired as GaiaGate scheduled task. DryRun: powershell -File boot-ladder.ps1 -DryRun
param([switch]$DryRun)

$ErrorActionPreference = "SilentlyContinue"
$gaia = Split-Path $PSScriptRoot -Parent
$python = "C:\Users\mokke\AppData\Local\Programs\Python\Python312\python.exe"
$ollama = "C:\Users\mokke\AppData\Local\Programs\Ollama\ollama.exe"
$biomeos = "$gaia\primals\biomeOS\target\release\biomeos.exe"
$tor = "$gaia\engine\tor\tor\tor.exe"
$ladderLog = "$gaia\data\spine\boot-journal\northGate-ladder.jsonl"

# biomeOS identity. FAMILY_SEED is deliberately NOT here: set it once as a user
# environment variable so it never sits in a file.
$env:FAMILY_ID = "gaia-pi"
$env:NODE_ID = "polaris"
$env:XDG_RUNTIME_DIR = "$gaia\runtime"
$env:RUST_LOG = "info"
$env:BIOMEOS_SOVEREIGN = "true"
$env:ECOPRIMALS_PLASMID_BIN = "$gaia\primals\biomeOS\plasmidBin"

$start = Get-Date
$rungs = [System.Collections.Generic.List[object]]::new()

function Listening([int]$port) { [bool](Get-NetTCPConnection -LocalPort $port -State Listen) }
function Running([string]$name) { [bool](Get-Process $name) }

# Wait for $healthy to be true (polling, not a fixed sleep); record how long it took.
function Rung([string]$name, [scriptblock]$alreadyUp, [scriptblock]$launch, [scriptblock]$healthy, [int]$timeoutS = 60) {
    $t0 = Get-Date
    if (& $alreadyUp) { $rungs.Add([ordered]@{ rung = $name; state = "already up"; s = 0 }); return $true }
    if ($DryRun) { $rungs.Add([ordered]@{ rung = $name; state = "would start" }); return $true }
    & $launch
    while (((Get-Date) - $t0).TotalSeconds -lt $timeoutS) {
        if (& $healthy) {
            $rungs.Add([ordered]@{ rung = $name; state = "healthy"; s = [math]::Round(((Get-Date) - $t0).TotalSeconds, 1) })
            return $true
        }
        Start-Sleep -Milliseconds 500
    }
    $rungs.Add([ordered]@{ rung = $name; state = "TIMEOUT"; s = $timeoutS })
    return $false
}

# 0 — HEART: biomeGate owns LAN FootPrint · spore-store · Svartalfheim. Probe before chair work.
Rung "biomegate-heart" {
    try {
        $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 "http://192.168.4.114:8096/"
        [bool]($r.StatusCode -eq 200)
    } catch { $false }
} {
    Write-Host "  [HEART] waiting for biomeGate .114 FootPrint/spore…"
    $env:GAIA_HEART = "http://192.168.4.114:8096"
    $env:GAIA_GATE_HEART = "biomeGate"
} {
    try {
        $fp = Invoke-WebRequest -UseBasicParsing -TimeoutSec 3 "http://192.168.4.114:8096/"
        $sp = Invoke-WebRequest -UseBasicParsing -TimeoutSec 3 "http://192.168.4.114:8096/spore-store/INDEX.json"
        [bool](($fp.StatusCode -eq 200) -and ($sp.StatusCode -eq 200))
    } catch { $false }
} 90 | Out-Null

# 0b — PCIe ACT mouth (SYSTEM task GaiaGpuEnvelope). Discover caps · soft 80% · CREATE_NO_WINDOW.
Rung "pcie-gpu" {
    [bool](Get-Process -Name "gaia-gpu-watch" -ErrorAction SilentlyContinue)
} {
    Write-Host "  [PCIE] ensuring GaiaGpuEnvelope…"
    try { Start-ScheduledTask -TaskName "GaiaGpuEnvelope" -ErrorAction SilentlyContinue } catch {}
    try { Start-ScheduledTask -TaskName "GaiaMacmFanBridge" -ErrorAction SilentlyContinue } catch {}
} {
    $p = Get-Process -Name "gaia-gpu-watch" -ErrorAction SilentlyContinue
    $envOk = Test-Path "C:\ProgramData\Gaia\gpu-envelope.json"
    [bool]($p -and $envOk)
} 45 | Out-Null

# 1 — pores: Svartalfheim Tor now BELONGS TO biomeGate (dedicated NUCLEUS).
#     Chair DEFERS — drink socks from heart .114:9050; do not start local GaiaTor duplicate.
Rung "tor" {
    try { [bool](Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 "http://192.168.4.114:8096/data/svartalfheim.onion") } catch {
        # fallback: local socks already up (legacy) OR heart socks reachable
        (Listening 9050) -or [bool](Get-NetTCPConnection -RemoteAddress 192.168.4.114 -RemotePort 9050 -ErrorAction SilentlyContinue)
    }
} {
    Write-Host "  [TOR] Svartalfheim gate owned by biomeGate (.114) — no duplicate start on chair."
    # optional: point tools at heart socks via env for this session
    $env:ALL_PROXY = "socks5://192.168.4.114:9050"
    $env:GAIA_SVARTALFHEIM = (Invoke-RestMethod -TimeoutSec 3 "http://192.168.4.114:8096/data/svartalfheim.onion" -ErrorAction SilentlyContinue)
} {
    try { [bool](Invoke-WebRequest -UseBasicParsing -TimeoutSec 3 "http://192.168.4.114:8096/spore-store/INDEX.json") } catch { $false }
} 60 | Out-Null

# 2 — mind: Ollama (was in no boot path at all)
Rung "ollama" { Listening 11434 } {
    Start-Process $ollama -ArgumentList "serve" -WindowStyle Hidden
} { try { [bool](Invoke-RestMethod http://127.0.0.1:11434/api/version -TimeoutSec 2) } catch { $false } } 60 | Out-Null

# 3 — pipes: biomeOS. It doesn't open :31415 on Windows yet, so "healthy" = still alive after 10s.
Rung "biomeos" { Running "biomeos" } {
    Start-Process $biomeos -WindowStyle Minimized -ArgumentList "nucleus", "start", "--node-id", "polaris",
        "--family-id", "gaia-pi", "--mode", "full", "--port", "31415", "--bind", "0.0.0.0", "--bind-mode", "dual"
    $script:biomeStarted = Get-Date
} { (Running "biomeos") -and (((Get-Date) - $script:biomeStarted).TotalSeconds -ge 10) } 30 | Out-Null

# 4 — face: the gate on :8443 (gaia-boot.ps1 pointed at a Python that doesn't exist).
#     Only stale gates are stopped — not every Python process.
Rung "gate" { Listening 8443 } {
    Get-CimInstance Win32_Process -Filter "Name='python.exe'" | Where-Object CommandLine -match 'gaia_gate\.pi' |
        ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
    Start-Process $python -ArgumentList "$gaia\runtime\gaia_gate.pi" -WorkingDirectory $gaia -WindowStyle Hidden
} { Listening 8443 } 45 | Out-Null

# 5 — senses: watchers (full Python path; Task Scheduler couldn't find "python")
Rung "watchers" { $false } {
    Start-Process powershell -ArgumentList "-NoProfile", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden",
        "-File", "$gaia\scripts\gaia-startup-watcher.ps1" -WindowStyle Hidden
    Start-Process $python -ArgumentList "$gaia\scripts\post-reboot-verify.py" -WorkingDirectory $gaia -WindowStyle Hidden
} { $true } 5 | Out-Null

# 6 — memory: record this boot (and any crash before it) in the boot journal
Rung "journal" { $false } {
    & powershell -NoProfile -ExecutionPolicy Bypass -File "$gaia\runtime\boot-journal.ps1"
} { $true } 30 | Out-Null

$entry = [ordered]@{ ladder_start = $start.ToString('yyyy-MM-ddTHH:mm:ss'); dry_run = [bool]$DryRun; rungs = $rungs
                     total_s = [math]::Round(((Get-Date) - $start).TotalSeconds, 1) }
if ($DryRun) { $entry | ConvertTo-Json -Depth 4 } else { Add-Content $ladderLog ($entry | ConvertTo-Json -Compress -Depth 4) }
