# Wire biomeGate as OUR Cursor/Gaia backend (fleet :11435 → heart .114)
$ErrorActionPreference = "Continue"
$Repo = Join-Path $env:USERPROFILE "Desktop\Gaia"
Write-Host "=== BACKEND = BIOMEGATE HEART ==="

# 1) fleet enmesh
& (Join-Path $Repo "scripts\gaian\water_fleet_enmesh.ps1")

# 2) Cursor settings → fleet + heart
$settingsPath = Join-Path $env:APPDATA "Cursor\User\settings.json"
if (Test-Path $settingsPath) {
  $raw = Get-Content $settingsPath -Raw -Encoding UTF8
  if ($raw.Length -gt 0 -and [int][char]$raw[0] -eq 0xFEFF) { $raw = $raw.Substring(1) }
  $j = $raw | ConvertFrom-Json
  $j | Add-Member -NotePropertyName "cursor.general.enableLocalModels" -NotePropertyValue $true -Force
  $j | Add-Member -NotePropertyName "cursor.local.ollamaUrl" -NotePropertyValue "http://192.168.4.114:11434" -Force
  $j | Add-Member -NotePropertyName "cursor.local.defaultModel" -NotePropertyValue "gaia-tissue-code:2026-12-07" -Force
  $j | Add-Member -NotePropertyName "gaia.selfProvider" -NotePropertyValue $true -Force
  $j | Add-Member -NotePropertyName "gaia.selfProviderBase" -NotePropertyValue "http://127.0.0.1:11435/v1" -Force
  $j | Add-Member -NotePropertyName "gaia.beatingHeart" -NotePropertyValue "http://192.168.4.114:11434" -Force
  $j | Add-Member -NotePropertyName "gaia.backend" -NotePropertyValue "biomeGate" -Force
  $j | Add-Member -NotePropertyName "gaia.tissueTagLaw" -NotePropertyValue "YYYY-MM-DD · never latest" -Force
  $utf8 = New-Object System.Text.UTF8Encoding $false
  [IO.File]::WriteAllText($settingsPath, ($j | ConvertTo-Json -Depth 20), $utf8)
  Write-Host "CURSOR settings → heart/fleet"
}

# 3) reactiveStorage DB
$wire = Join-Path $Repo "scripts\gaian\gaian_cursor_wire_db.py"
python $wire

# 4) smoke: fleet → heart code tissue
$body = @{
  model = "gaia-tissue-code:2026-12-07"
  messages = @(@{ role = "user"; content = "Reply with exactly: BACKEND_HEART_OK" })
  stream = $false
  max_tokens = 32
} | ConvertTo-Json -Depth 5
try {
  $r = Invoke-RestMethod "http://127.0.0.1:11435/v1/chat/completions" -Method Post -Body $body -ContentType "application/json" -TimeoutSec 180 -Headers @{ Authorization = "Bearer ollama" }
  Write-Host ("SMOKE_FLEET :: {0}" -f $r.choices[0].message.content)
} catch {
  Write-Host "SMOKE_FLEET FAIL — try direct heart"
  try {
    $r = Invoke-RestMethod "http://192.168.4.114:11434/v1/chat/completions" -Method Post -Body $body -ContentType "application/json" -TimeoutSec 180 -Headers @{ Authorization = "Bearer ollama" }
    Write-Host ("SMOKE_HEART :: {0}" -f $r.choices[0].message.content)
  } catch { Write-Host "SMOKE_HEART FAIL $_" }
}

$gut = [ordered]@{
  ts = (Get-Date).ToString('o')
  backend = 'biomeGate'
  openAIBaseUrl = 'http://127.0.0.1:11435/v1'
  heart = 'http://192.168.4.114:11434'
  preferred = 'gaia-tissue-code:2026-12-07'
  law = 'Ultra = BIG BROTHER · heart = OUR backend'
}
($gut | ConvertTo-Json) | Set-Content (Join-Path $Repo "data\gut\backend-heart-wire.json") -Encoding UTF8
Write-Host "stamped data/gut/backend-heart-wire.json"
Write-Host "=== RELOAD CURSOR: Ctrl+Shift+P → Reload Window ==="
