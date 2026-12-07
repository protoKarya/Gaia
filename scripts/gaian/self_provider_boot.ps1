# SELF provider boot — prove LOCAL mouths · stamp gut · align Cursor defaults
$ErrorActionPreference = "Continue"
$Repo = Join-Path $env:USERPROFILE "Desktop\Gaia"
$Out = [ordered]@{ ok = $true; organ = "self-provider-boot"; ts = (Get-Date).ToString("o"); mouths = @{}; smokes = @() }

function Probe($name, $url, $timeout = 4) {
  $sw = [Diagnostics.Stopwatch]::StartNew()
  try {
    $r = Invoke-WebRequest $url -TimeoutSec $timeout -UseBasicParsing
    $sw.Stop()
    $Out.mouths[$name] = @{ alive = $true; status = [int]$r.StatusCode; ms = [int]$sw.Elapsed.TotalMilliseconds; url = $url }
    "OK $name"
  } catch {
    $sw.Stop()
    $Out.mouths[$name] = @{ alive = $false; ms = [int]$sw.Elapsed.TotalMilliseconds; url = $url; err = $_.Exception.Message }
    "DOWN $name"
  }
}

Write-Host "=== SELF PROVIDER BOOT ==="
Probe "ollama_tags" "http://127.0.0.1:11434/api/tags"
Probe "ollama_v1" "http://127.0.0.1:11434/v1/models"
Probe "forge_ping" "http://127.0.0.1:7860/internal/ping"
Probe "comfy" "http://127.0.0.1:8188/system_stats"
Probe "hud_fleet" "http://127.0.0.1:8795/api/fleet" 8
Probe "polaris_ollama" "http://192.168.4.147:11434/api/tags"

# chat smoke
try {
  $body = @{
    model = "gaia-tissue-code:2026-12-07"
    messages = @(@{ role = "user"; content = "Reply with exactly: LOCAL_SELF_PROVIDER_OK" })
    stream = $false
  } | ConvertTo-Json -Depth 5
  $r = Invoke-RestMethod "http://127.0.0.1:11434/v1/chat/completions" -Method Post -Body $body -ContentType "application/json" -TimeoutSec 90
  $txt = $r.choices[0].message.content
  $Out.smokes += @{ chat = $true; model = $r.model; text = $txt }
  Write-Host "CHAT :: $txt"
} catch {
  $Out.smokes += @{ chat = $false; err = $_.Exception.Message }
  Write-Host "CHAT FAIL"
}

# model inventory
try {
  $models = (Invoke-RestMethod "http://127.0.0.1:11434/api/tags").models
  $Out.models = @($models | ForEach-Object { $_.name })
  $Out.tissue_n = @($models | Where-Object { $_.name -match "gaia-tissue" }).Count
} catch {}

# Cursor settings align
$settingsPath = Join-Path $env:APPDATA "Cursor\User\settings.json"
if (Test-Path $settingsPath) {
  try {
    $j = Get-Content $settingsPath -Raw | ConvertFrom-Json
    $j | Add-Member -NotePropertyName "cursor.general.enableLocalModels" -NotePropertyValue $true -Force
    $j | Add-Member -NotePropertyName "cursor.local.ollamaUrl" -NotePropertyValue "http://127.0.0.1:11434" -Force
    $j | Add-Member -NotePropertyName "cursor.local.defaultModel" -NotePropertyValue "gaia-tissue-code:2026-12-07" -Force
    # keep a clear self-provider marker
    $j | Add-Member -NotePropertyName "gaia.selfProvider" -NotePropertyValue $true -Force
    $j | Add-Member -NotePropertyName "gaia.selfProviderBase" -NotePropertyValue "http://127.0.0.1:11434/v1" -Force
    ($j | ConvertTo-Json -Depth 20) | Set-Content $settingsPath -Encoding UTF8
    $Out.cursor_settings = $settingsPath
    Write-Host "CURSOR settings aligned → tissue-code + :11434"
  } catch {
    Write-Host "CURSOR settings skip: $($_.Exception.Message)"
  }
}

$Out.law = "Restrictions = API providers · LOCAL = full freedom · SELF is the provider"
$Out.ready = [bool]$Out.mouths.ollama_v1.alive -and ($Out.smokes | Where-Object { $_.chat }).Count -gt 0
$gut = Join-Path $Repo "data\gut\self-provider.json"
$cat = Join-Path $Repo "data\local-ai\self-provider-status.json"
New-Item -ItemType Directory -Force -Path (Split-Path $gut) | Out-Null
($Out | ConvertTo-Json -Depth 8) | Set-Content $gut -Encoding UTF8
($Out | ConvertTo-Json -Depth 8) | Set-Content $cat -Encoding UTF8
Write-Host "ready=$($Out.ready) tissue_n=$($Out.tissue_n)"
Write-Host "stamped $gut"
return $Out

