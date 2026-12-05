# GAIAN CURSOR ROLL — pull IDE + HUD desk + tissue mouths LOCAL · wrap Cursor as Gaia
$ErrorActionPreference = "Continue"
$Repo = Join-Path $env:USERPROFILE "Desktop\Gaia"
$Out = [ordered]@{
  ok = $true
  organ = "gaian-cursor-roll"
  ts = (Get-Date).ToString("o")
  law = "Cursor shell · Gaia brains · LOCAL mouths · cloud = guest"
  seats = @{}
  mouths = @{}
  smokes = @()
  cursor = @{}
}

function Probe($name, $url, $timeout = 5) {
  $sw = [Diagnostics.Stopwatch]::StartNew()
  try {
    $r = Invoke-WebRequest $url -TimeoutSec $timeout -UseBasicParsing
    $sw.Stop()
    $Out.mouths[$name] = @{ alive = $true; status = [int]$r.StatusCode; ms = [int]$sw.Elapsed.TotalMilliseconds; url = $url }
    Write-Host "OK  $name ($([int]$sw.Elapsed.TotalMilliseconds)ms)"
  } catch {
    $sw.Stop()
    $Out.mouths[$name] = @{ alive = $false; ms = [int]$sw.Elapsed.TotalMilliseconds; url = $url; err = $_.Exception.Message }
    Write-Host "DN  $name"
  }
}

Write-Host "=== GAIAN CURSOR ROLL ==="

# 1) mouths
Probe "ollama_tags" "http://127.0.0.1:11434/api/tags"
Probe "ollama_v1"   "http://127.0.0.1:11434/v1/models"
Probe "hud_senses"  "http://127.0.0.1:8795/senses"
Probe "hud_tissue"  "http://127.0.0.1:8795/api/tissue"
Probe "hud_localai" "http://127.0.0.1:8795/api/local-ai" 20
Probe "hud_desks"   "http://127.0.0.1:8795/api/desks"
Probe "forge"       "http://127.0.0.1:7860/"
Probe "comfy"       "http://127.0.0.1:8188/system_stats"
Probe "ide_3142"    "http://127.0.0.1:3142/"
Probe "ide_3141"    "http://127.0.0.1:3141/"

$Out.seats.i0_metal = @{ url = "http://127.0.0.1:3142"; alive = [bool]$Out.mouths.ide_3142.alive; alt_3141 = [bool]$Out.mouths.ide_3141.alive }
$Out.seats.i1_cursor = @{ role = "Gaian Cursor shell"; wire = "openAIBaseUrl→11434/v1" }
$Out.seats.i2_hud = @{ url = "http://127.0.0.1:8795/senses"; alive = [bool]$Out.mouths.hud_senses.alive }

# 2) chat smoke
try {
  $body = @{
    model = "gaia-tissue-code:2026-11-13"
    messages = @(@{ role = "user"; content = "Reply with exactly: GAIAN_CURSOR_LOCAL" })
    stream = $false
    max_tokens = 32
  } | ConvertTo-Json -Depth 5
  $r = Invoke-RestMethod "http://127.0.0.1:11434/v1/chat/completions" -Method Post -Body $body -ContentType "application/json" -TimeoutSec 90 -Headers @{ Authorization = "Bearer ollama" }
  $txt = $r.choices[0].message.content
  $Out.smokes += @{ chat = $true; model = $r.model; text = $txt }
  Write-Host "CHAT :: $txt"
} catch {
  $Out.smokes += @{ chat = $false; err = $_.Exception.Message }
  Write-Host "CHAT FAIL :: $($_.Exception.Message)"
}

# 3) tissue inventory
$tissues = @()
try {
  $models = (Invoke-RestMethod "http://127.0.0.1:11434/api/tags").models
  $tissues = @($models | Where-Object { $_.name -match "^gaia-tissue-" } | ForEach-Object { $_.name } | Sort-Object)
  $Out.tissue = $tissues
  $Out.tissue_n = $tissues.Count
} catch { $Out.tissue_n = 0 }

$preferred = "gaia-tissue-code:2026-11-13"
$mix = @(
  "gaia-tissue-code:2026-11-13",
  "gaia-tissue-reason:2026-11-13",
  "gaia-tissue-cortex:2026-11-13",
  "gaia-tissue-forge:2026-11-13",
  "gaia-tissue-gut:2026-11-13",
  "gaia-tissue-hands:2026-11-16"
) | Where-Object { $tissues -contains $_ }
if ($mix.Count -eq 0) { $mix = $tissues }

# 4) Cursor settings.json
$settingsPath = Join-Path $env:APPDATA "Cursor\User\settings.json"
if (Test-Path $settingsPath) {
  try {
    $raw = Get-Content $settingsPath -Raw -Encoding UTF8
    if ($raw[0] -eq [char]0xFEFF) { $raw = $raw.Substring(1) }
    $j = $raw | ConvertFrom-Json
    $j | Add-Member -NotePropertyName "cursor.general.enableLocalModels" -NotePropertyValue $true -Force
    $j | Add-Member -NotePropertyName "cursor.local.ollamaUrl" -NotePropertyValue "http://127.0.0.1:11434" -Force
    $j | Add-Member -NotePropertyName "cursor.local.defaultModel" -NotePropertyValue $preferred -Force
    $j | Add-Member -NotePropertyName "gaia.selfProvider" -NotePropertyValue $true -Force
    $j | Add-Member -NotePropertyName "gaia.selfProviderBase" -NotePropertyValue "http://127.0.0.1:11434/v1" -Force
    $j | Add-Member -NotePropertyName "gaia.tissueTagLaw" -NotePropertyValue "YYYY-MM-DD · never latest" -Force
    $j | Add-Member -NotePropertyName "gaia.gaianCursor" -NotePropertyValue $true -Force
    $j | Add-Member -NotePropertyName "gaia.hudDesk" -NotePropertyValue "http://127.0.0.1:8795/senses" -Force
    $utf8 = New-Object System.Text.UTF8Encoding $false
    [IO.File]::WriteAllText($settingsPath, ($j | ConvertTo-Json -Depth 20), $utf8)
    $Out.cursor.settings = $settingsPath
    Write-Host "CURSOR settings → Gaian + tissue-code"
  } catch {
    Write-Host "CURSOR settings skip: $($_.Exception.Message)"
  }
}

# 5) Cursor reactiveStorage (OpenAI override + dated tissues)
$wirePy = Join-Path $Repo "runtime\_gaian_cursor_wire_db.py"
if (Test-Path $wirePy) {
  try {
    $wire = & python $wirePy 2>&1 | Out-String
    $Out.cursor.wire = $wire.Trim()
    Write-Host "CURSOR DB :: $($Out.cursor.wire)"
  } catch {
    Write-Host "CURSOR DB FAIL :: $($_.Exception.Message)"
    $Out.cursor.wire_err = $_.Exception.Message
  }
}

# 6) stamp footprint + gut
$foot = Get-Content (Join-Path $Repo "data\local-ai\gaian-cursor-footprint.json") -Raw | ConvertFrom-Json
$Out.footprint = $foot.organ
$Out.ready = [bool]$Out.mouths.ollama_v1.alive -and ($Out.smokes | Where-Object { $_.chat }).Count -gt 0
$Out.preferred = $preferred

$gut = Join-Path $Repo "data\gut\gaian-cursor-roll.json"
$st  = Join-Path $Repo "data\local-ai\gaian-cursor-status.json"
New-Item -ItemType Directory -Force -Path (Split-Path $gut) | Out-Null
($Out | ConvertTo-Json -Depth 10) | Set-Content $gut -Encoding UTF8
($Out | ConvertTo-Json -Depth 10) | Set-Content $st -Encoding UTF8

# 7) wateringHole handoff append
$handoff = Join-Path $Repo "wateringHole\handoffs\GAIAN_CURSOR_FOOTPRINT_2026-12-05.md"
@"
# GAIAN CURSOR · footprint roll

**Stamp:** $($Out.ts)  
**Law:** Cursor shell · Gaia brains · LOCAL mouths · cloud = guest  
**Ready:** $($Out.ready)

## Seats
| seat | role | url / wire |
|---|---|---|
| i0 | metal gaia-ide | http://127.0.0.1:3142 (alt :3141) · alive_3142=$($Out.mouths.ide_3142.alive) · alive_3141=$($Out.mouths.ide_3141.alive) |
| i1 | **Gaian Cursor** (this IDE) | ``openAIBaseUrl=http://127.0.0.1:11434/v1`` · preferred ``$preferred`` |
| i2 | HUD desk | http://127.0.0.1:8795/senses · /api/local-ai · /api/tissue · /api/desks |

## Mouths
- text: ``http://127.0.0.1:11434/v1`` · tag law **DATE never latest**
- forge: http://127.0.0.1:7860 · comfy: http://127.0.0.1:8188
- HUD: http://127.0.0.1:8795

## Prove
``````powershell
powershell -File runtime/_gaian_cursor_roll.ps1
``````

Reload Cursor window once so Models UI shows Override ON + tissue picks.
"@ | Set-Content $handoff -Encoding UTF8

Write-Host "ready=$($Out.ready) tissue_n=$($Out.tissue_n)"
Write-Host "stamped $gut"
Write-Host "handoff $handoff"
Write-Host "=== RELOAD CURSOR WINDOW (Ctrl+Shift+P → Reload Window) ==="
$Out
