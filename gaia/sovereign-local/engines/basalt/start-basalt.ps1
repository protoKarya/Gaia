# Gaia · Basalt experimental start (Northgate loopback only)
# Requires: RTX 50-series, cuBLAS 13 on PATH (bundled redist), Python venv
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Cur = Join-Path $Root "current"
$CublasBin = Join-Path $Root "cuda-redist\cublas\libcublas-windows-x86_64-13.11.0.59-archive\bin\x64"
$Config = Join-Path $Cur "basalt_config.json"
$Python = Join-Path $Cur ".venv\Scripts\python.exe"
$LogDir = Join-Path $Root "logs"
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null

if (-not (Test-Path (Join-Path $CublasBin "cublas64_13.dll"))) {
  throw "cuBLAS 13 DLL missing under cuda-redist — see HANDOFF_BLACKWELL_INFERENCE_FRONTIER_PROGRESS_001.md"
}
if (-not (Test-Path $Config)) { throw "missing $Config" }
if (-not (Test-Path $Python)) { throw "missing venv python at $Python" }

$existing = Get-NetTCPConnection -LocalPort 18080 -State Listen -ErrorAction SilentlyContinue
if ($existing) {
  Write-Host "Basalt already listening on 127.0.0.1:18080 (pid=$($existing.OwningProcess))"
  exit 0
}

$env:PATH = "$CublasBin;" + $env:PATH
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$out = Join-Path $LogDir "serve-$stamp.log"
$err = Join-Path $LogDir "serve-$stamp.log.err"
$p = Start-Process -FilePath (Join-Path $Cur "bin\basalt.exe") `
  -ArgumentList @("serve", "--config", $Config, "--python", $Python) `
  -WorkingDirectory $Cur `
  -RedirectStandardOutput $out `
  -RedirectStandardError $err `
  -PassThru `
  -WindowStyle Hidden

Write-Host "started pid=$($p.Id) log=$out"
Write-Host "health: http://127.0.0.1:18080/health"
Write-Host "openai: http://127.0.0.1:18080/v1"
Write-Host "NOTE: competes with Ollama/Comfy/games for VRAM."
Write-Host "Stream: .\basalt-gpu-stream.ps1 -Action soft-off|game-on|game-off  (see STREAM.md)"
