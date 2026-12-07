#Requires -Version 5.1
# Wait until no ollama.exe pull is running, then continue budget-gated hobbyist fill.
$ErrorActionPreference = 'Continue'
$env:OLLAMA_MODELS = 'N:\ollama\models'
$Log = Join-Path $env:USERPROFILE 'Desktop\Gaia\data\gut\model-diaspora-ingest.log'
function Log([string]$m) {
  Add-Content -Path $Log -Value "$(Get-Date -Format o) $m" -Encoding utf8
}
Log 'WATCHER armed — waiting for active ollama pull to finish'
while ($true) {
  $pulls = Get-CimInstance Win32_Process -Filter "Name='ollama.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -match '\bpull\b' }
  if (-not $pulls) { break }
  Start-Sleep -Seconds 45
}
Log 'WATCHER: pulls clear — launching sequential ingest'
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $env:USERPROFILE 'Desktop\Gaia\IDE\bin\ingest-model-diaspora.ps1')
Log 'WATCHER: ingest returned'
