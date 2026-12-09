#Requires -Version 5.1
<#
.SYNOPSIS
  Mise en place Zed (GPL-3 Rust) -> Gaia ATOMIC mouth. Cline stays primary on GaiaIDE.
#>
param(
  [switch]$Open,
  [string]$Root = (Join-Path $env:USERPROFILE 'Desktop\Gaia')
)

$ErrorActionPreference = 'Stop'
$zedExe = Join-Path $env:LOCALAPPDATA 'Programs\Zed\Zed.exe'
$settings = Join-Path $env:APPDATA 'Zed\settings.json'
$tip = 'gaia-tissue-code:2026-12-07'
$act = 'qwen3.8:27b'
$seed = Join-Path $Root 'IDE\ready\zed.settings.json'

Write-Host '=== mise Zed (sovereign Cursor-class probe) ==='

if (-not (Test-Path $zedExe)) {
  Write-Host 'winget install ZedIndustries.Zed ...'
  winget install --id ZedIndustries.Zed -e --accept-package-agreements --accept-source-agreements
}

$mouths = @()
foreach ($u in @('http://127.0.0.1:7780/v1/models', 'http://127.0.0.1:11434/v1/models')) {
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
Copy-Item -Force $seed $settings

[Environment]::SetEnvironmentVariable('GAIA_ATOMIC_API_KEY', 'ollama', 'User')
[Environment]::SetEnvironmentVariable('GAIA_COLISEUM_API_KEY', 'ollama', 'User')
$env:GAIA_ATOMIC_API_KEY = 'ollama'
$env:GAIA_COLISEUM_API_KEY = 'ollama'

$bin = Join-Path $env:LOCALAPPDATA 'Gaia\bin'
New-Item -ItemType Directory -Force -Path $bin | Out-Null
$shim = Join-Path $bin 'gaia-zed.cmd'
$shimBody = "@echo off`r`nset GAIA_ATOMIC_API_KEY=ollama`r`nset GAIA_COLISEUM_API_KEY=ollama`r`nstart `"`" `"$zedExe`" %*`r`n"
[IO.File]::WriteAllText($shim, $shimBody)

$tipPath = Join-Path $Root 'IDE\ready\zed-atomic.txt'
$tipText = @"
# Zed · Gaia mise · GPL-3 Rust Cursor-class probe

Binary: %LOCALAPPDATA%\Programs\Zed\Zed.exe
Settings: %APPDATA%\Zed\settings.json
Launch:  gaia-zed   OR   .\IDE\bin\mise-zed.ps1 -Open

Providers (Agent panel model picker):
  gaia_atomic   -> http://127.0.0.1:7780/v1   (PRIMARY)
    models: $tip · $act · qwen2.5-coder:14b
  gaia_coliseum -> http://192.168.4.114:11434/v1
  ollama        -> http://127.0.0.1:11434 (auto_discover)

API key: Agent Settings for gaia_atomic = ollama
  (User env GAIA_ATOMIC_API_KEY already set)

Law: Cline remains GaiaIDE primary until Zed proves better.
Dogfood: one multi-file task in Zed Agent vs Cline Act.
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
  law = 'Cline primary · Zed probe GPL-3 Rust · ATOMIC mouth'
}
[IO.File]::WriteAllText(
  (Join-Path $Root 'data\gut\mise-zed-2026-12-07.json'),
  ($receipt | ConvertTo-Json -Depth 6)
)

Write-Host "settings -> $settings"
Write-Host "shim     -> $shim"
Write-Host 'receipt  -> data\gut\mise-zed-2026-12-07.json'
Write-Host 'In Zed Agent panel: pick Gaia tissue code tip. Key=ollama if prompted.'

if ($Open) {
  Start-Process $zedExe -ArgumentList @($Root)
}
