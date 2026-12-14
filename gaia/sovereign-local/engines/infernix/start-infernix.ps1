# Gaia · Infernix experimental start (Northgate loopback only)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Serve = Join-Path $Root "current\infernix-serve.exe"
$Model = Join-Path $Root "models\qwen3_6_35b_a3b.ninfer"
$LogDir = Join-Path $Root "logs"
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null

if (-not (Test-Path $Serve)) { throw "missing $Serve" }
if (-not (Test-Path $Model)) { throw "missing $Model — hf download neroued/Qwen3.6-35B-A3B-NInfer" }

$existing = Get-NetTCPConnection -LocalPort 18081 -State Listen -ErrorAction SilentlyContinue
if ($existing) {
  Write-Host "Infernix already listening on 127.0.0.1:18081 (pid=$($existing.OwningProcess))"
  exit 0
}

# Refuse if Basalt already holds the card
$basalt = Get-NetTCPConnection -LocalPort 18080 -State Listen -ErrorAction SilentlyContinue
if ($basalt) {
  Write-Host "GPU_LEASE_HELD_BY=basalt — stop Basalt first (see GPU_LEASE_PROTOCOL.md)"
  exit 2
}

& "N:\Gaia\gaia\sovereign-local\scripts\gpu-lease.ps1" -Action acquire -Seat infernix | Out-Null

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$out = Join-Path $LogDir "serve-$stamp.log"
$err = Join-Path $LogDir "serve-$stamp.log.err"
$args = @(
  $Model,
  "--host", "127.0.0.1",
  "--port", "18081",
  "--max-context", "8192",
  "--max-concurrency", "1",
  "--kv-dtype", "int8",
  "--model-id", "qwen3.6"
)
$p = Start-Process -FilePath $Serve -ArgumentList $args -WorkingDirectory (Join-Path $Root "current") `
  -RedirectStandardOutput $out -RedirectStandardError $err -PassThru -WindowStyle Hidden
Write-Host "started pid=$($p.Id) log=$out"
Write-Host "openai: http://127.0.0.1:18081/v1"
Write-Host "NOTE: competes with Basalt/Ollama-large/Comfy/games for VRAM."
