#Requires -Version 5.1
<#
.SYNOPSIS
  Mise en place Zed (GPL-3 Rust) -> open models on Gaia mouths.
  Default agent: hermes4:14b (open-only pivot 2026-12-09).
#>
param(
  [switch]$Open,
  [string]$Root = 'N:\Gaia'
)

$ErrorActionPreference = 'Stop'
$zedExe = Join-Path $env:LOCALAPPDATA 'Programs\Zed\Zed.exe'
$settings = Join-Path $env:APPDATA 'Zed\settings.json'
$tip = 'qwen2.5-coder:14b'
$act = 'qwen3.6:35b-a3b'
$seed = Join-Path $Root 'IDE\ready\zed.settings.json'

Write-Host '=== mise Zed (open models · nest N:\Gaia) ==='

if (-not (Test-Path $zedExe)) {
  Write-Host 'winget install ZedIndustries.Zed ...'
  winget install --id ZedIndustries.Zed -e --accept-package-agreements --accept-source-agreements
}

$mouths = @()
foreach ($u in @('http://127.0.0.1:7780/v1/models', 'http://127.0.0.1:11434/api/tags')) {
  try {
    $code = (Invoke-WebRequest $u -Headers @{ Authorization = 'Bearer ollama' } -TimeoutSec 5 -UseBasicParsing).StatusCode
    $mouths += "$u=$code"
  } catch {
    $mouths += "$u=DOWN"
  }
}
Write-Host ('  mouths: ' + ($mouths -join ' | '))

if (-not (Test-Path $seed)) { throw "missing seed $seed" }
New-Item -ItemType Directory -Force -Path (Split-Path $settings) | Out-Null
# backup prior settings
if (Test-Path $settings) {
  $bak = Join-Path (Split-Path $settings) ("settings.json.bak." + (Get-Date -Format 'yyyyMMdd-HHmmss'))
  Copy-Item -Force $settings $bak
  Write-Host "  backup -> $bak"
}
Copy-Item -Force $seed $settings

[Environment]::SetEnvironmentVariable('GAIA_ATOMIC_API_KEY', 'ollama', 'User')
[Environment]::SetEnvironmentVariable('GAIA_COLISEUM_API_KEY', 'ollama', 'User')
$env:GAIA_ATOMIC_API_KEY = 'ollama'
$env:GAIA_COLISEUM_API_KEY = 'ollama'

$bin = Join-Path $env:LOCALAPPDATA 'Gaia\bin'
New-Item -ItemType Directory -Force -Path $bin | Out-Null
$shim = Join-Path $bin 'gaia-zed.cmd'
$shimBody = "@echo off`r`nset GAIA_ATOMIC_API_KEY=ollama`r`nset GAIA_COLISEUM_API_KEY=ollama`r`nstart `"`" `"$zedExe`" `"N:\Gaia`" %*`r`n"
[IO.File]::WriteAllText($shim, $shimBody)

$tipPath = Join-Path $Root 'IDE\ready\zed-atomic.txt'
$tipText = @"
# Zed · Gaia mise · OPEN MODELS ONLY · 2026-12-09

Binary: %LOCALAPPDATA%\Programs\Zed\Zed.exe
Settings: %APPDATA%\Zed\settings.json
Launch:  gaia-zed   OR   .\IDE\bin\mise-zed.ps1 -Open

Providers (Agent panel):
  ollama        -> http://127.0.0.1:11434   DEFAULT agent = $tip
  gaia_atomic   -> http://127.0.0.1:7780/v1  hermes / qwen3.6 / qwen4 / qwen3.8
  gaia_coliseum -> http://192.168.4.114:11434/v1  (when green)

API key for gaia_atomic / coliseum: ollama
  (User env GAIA_ATOMIC_API_KEY set)

Law: open models only (tissues melted). Cursor = capstone later.
"@
[IO.File]::WriteAllText($tipPath, $tipText)

$receipt = [ordered]@{
  organ = 'mise-zed'
  ts = (Get-Date).ToString('o')
  zed = $zedExe
  version = '1.31.0'
  settings = $settings
  tip = $tip
  act = $act
  mouths = $mouths
  shim = $shim
  root = $Root
  law = 'open-only · hermes4:14b default · ATOMIC + Polaris · nest N:\Gaia'
}
$receiptPath = Join-Path $Root 'data\gut\mise-zed-2026-12-09.json'
[IO.File]::WriteAllText($receiptPath, ($receipt | ConvertTo-Json -Depth 6))

Write-Host "settings -> $settings"
Write-Host "shim     -> $shim"
Write-Host "receipt  -> $receiptPath"
Write-Host "Agent default: ollama / $tip  (key=ollama for gaia_atomic)"

if ($Open) {
  # One window: kill prior Zed tree before launch (GPUI still may show 2 PIDs = main+helper)
  Get-Process Zed -ErrorAction SilentlyContinue | Stop-Process -Force
  Start-Sleep -Seconds 1
  Start-Process $zedExe -ArgumentList @($Root)
  Write-Host 'Zed launched on N:\Gaia (single window; 2 PIDs normal)'
}
