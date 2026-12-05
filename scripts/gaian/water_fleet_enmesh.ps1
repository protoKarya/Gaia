# Water fleet enmesh — LAN peers only by default (does NOT stomp eastgate CF / SSH workflows)
# Optional: -SshEastForward if you explicitly want 127.0.0.1:11436 → eastgate (avoid while eastgate CF is reconnecting)
param([switch]$SshEastForward)
$ErrorActionPreference = "Continue"
$Repo = Join-Path $env:USERPROFILE "Desktop\Gaia"
Write-Host "=== WATER FLEET ENMESH (LAN-first · eastgate CF safe) ==="

# fleet proxy :11435 — local process only
$px = $false
try { Invoke-WebRequest "http://127.0.0.1:11435/api/tags" -TimeoutSec 2 -UseBasicParsing | Out-Null; $px = $true } catch {}
if (-not $px) {
  $log = Join-Path $Repo "data\gut\fleet-proxy.log"
  Start-Process python -ArgumentList @("-u",(Join-Path $Repo "ollama-fleet-proxy.py")) -WorkingDirectory $Repo -RedirectStandardOutput $log -RedirectStandardError "$log.err" -WindowStyle Hidden
  Start-Sleep 3
}

# OPTIONAL only — do not open SSH -L while eastgate named tunnels are recovering
if ($SshEastForward) {
  $tunUp = $false
  try { Invoke-WebRequest "http://127.0.0.1:11436/api/tags" -TimeoutSec 2 -UseBasicParsing | Out-Null; $tunUp = $true } catch {}
  if (-not $tunUp) {
    Write-Host "starting optional SSH -L 11436 (explicit)"
    Start-Process ssh -ArgumentList @("-NT","-o","ExitOnForwardFailure=yes","-o","ServerAliveInterval=30","-L","127.0.0.1:11436:127.0.0.1:11436","eastgate") -WindowStyle Hidden
    Start-Sleep 2
  }
} else {
  Write-Host "skip SSH east forward — use LAN http://192.168.4.248:11436 (nanowire/fleet)"
}

$out = [ordered]@{ ts = (Get-Date).ToString("o"); mouths = @{}; law = "LAN-first · no eastgate CF disruption" }
foreach ($pair in @(
  @{n="heart"; u="http://192.168.4.114:11434/api/tags"},
  @{n="house"; u="http://127.0.0.1:11434/api/tags"},
  @{n="fleet"; u="http://127.0.0.1:11435/api/tags"},
  @{n="east_lan"; u="http://192.168.4.248:11436/api/tags"},
  @{n="east_tun"; u="http://127.0.0.1:11436/api/tags"},
  @{n="north"; u="http://192.168.4.147:11434/api/tags"}
)) {
  try {
    $j = (Invoke-RestMethod $pair.u -TimeoutSec 4)
    $out.mouths[$pair.n] = @{ alive = $true; models = @($j.models).Count }
    Write-Host ("OK {0} models={1}" -f $pair.n, @($j.models).Count)
  } catch {
    $out.mouths[$pair.n] = @{ alive = $false }
    Write-Host ("DN {0}" -f $pair.n)
  }
}
$out | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $Repo "data\gut\water-fleet-boot.json") -Encoding UTF8
Write-Host "fleet openai: http://127.0.0.1:11435/v1 · Cursor public: runtime/gaia-openai-base.txt (nanowire)"
