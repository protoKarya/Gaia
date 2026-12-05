# Water fleet enmesh — local + eastgate (+ whatever else answers)
$ErrorActionPreference = "Continue"
$Repo = Join-Path $env:USERPROFILE "Desktop\Gaia"
Write-Host "=== WATER FLEET ENMESH ==="

# eastgate tunnel :11436
$tunUp = $false
try {
  $r = Invoke-WebRequest "http://127.0.0.1:11436/api/tags" -TimeoutSec 2 -UseBasicParsing
  $tunUp = $true
} catch {}
if (-not $tunUp) {
  Start-Process ssh -ArgumentList @("-NT","-o","ExitOnForwardFailure=yes","-o","ServerAliveInterval=30","-L","127.0.0.1:11436:127.0.0.1:11436","eastgate") -WindowStyle Hidden
  Start-Sleep 2
}

# fleet proxy :11435
$px = $false
try { Invoke-WebRequest "http://127.0.0.1:11435/api/tags" -TimeoutSec 2 -UseBasicParsing | Out-Null; $px = $true } catch {}
if (-not $px) {
  $log = Join-Path $Repo "data\gut\fleet-proxy.log"
  Start-Process python -ArgumentList @("-u",(Join-Path $Repo "ollama-fleet-proxy.py")) -WorkingDirectory $Repo -RedirectStandardOutput $log -RedirectStandardError "$log.err" -WindowStyle Hidden
  Start-Sleep 3
}

$out = [ordered]@{ ts = (Get-Date).ToString("o"); mouths = @{} }
foreach ($pair in @(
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
Write-Host "fleet openai: http://127.0.0.1:11435/v1"

