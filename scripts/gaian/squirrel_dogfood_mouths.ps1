# Dogfood squirrel mouths: LOCAL tissue (intra) + OpenRouter (online Squirrel MCP key) + Ultra = big brother
$ErrorActionPreference = "Continue"
$Repo = Join-Path $env:USERPROFILE "Desktop\Gaia"
$Out = [ordered]@{
  ok = $true
  organ = "squirrel-dogfood-mouths"
  ts = (Get-Date).ToString("o")
  law = "intra=tissue · online=OpenRouter Squirrel MCP · Ultra=BIG BROTHER"
  mouths = @{}
  smokes = @()
}

function Get-OpenRouterKey {
  $candidates = @(
    (Join-Path $Repo "runtime\secrets\openrouter-squirrel.key"),
    (Join-Path $env:USERPROFILE ".cursor\openrouter-squirrel.key"),
    $env:OPENROUTER_API_KEY,
    $env:OPENROUTER_SQUIRREL_KEY
  )
  foreach ($c in $candidates) {
    if ([string]::IsNullOrWhiteSpace($c)) { continue }
    if (Test-Path $c) {
      $k = (Get-Content $c -Raw).Trim()
      if ($k) { return $k }
    } elseif ($c -match '^sk-') {
      return $c.Trim()
    }
  }
  return $null
}

Write-Host "=== SQUIRREL DOGFOOD MOUTHS ==="

# 1) LOCAL tissue chat
try {
  $body = @{
    model = "gaia-tissue-code:2026-11-13"
    messages = @(@{ role = "user"; content = "Reply with exactly: SQUIRREL_INTRA_OK" })
    stream = $false
    max_tokens = 24
  } | ConvertTo-Json -Depth 5
  $r = Invoke-RestMethod "http://127.0.0.1:11434/v1/chat/completions" -Method Post -Body $body -ContentType "application/json" -TimeoutSec 90 -Headers @{ Authorization = "Bearer ollama" }
  $txt = $r.choices[0].message.content
  $Out.smokes += @{ mouth = "intra-tissue"; ok = $true; text = $txt; model = $r.model }
  $Out.mouths.intra = @{ alive = $true; url = "http://127.0.0.1:11434/v1"; model = "gaia-tissue-code:2026-11-13" }
  Write-Host "INTRA :: $txt"
} catch {
  $Out.smokes += @{ mouth = "intra-tissue"; ok = $false; err = $_.Exception.Message }
  $Out.mouths.intra = @{ alive = $false }
  Write-Host "INTRA FAIL"
}

# 2) OpenRouter online (Squirrel MCP key)
$key = Get-OpenRouterKey
$Out.mouths.openrouter = @{
  url = "https://openrouter.ai/api/v1"
  key_present = [bool]$key
  key_name = "Squirrel MCP (openrouter.ai · key_LCTDx38azeEFhJSF)"
  drop_file = (Join-Path $Repo "runtime\secrets\openrouter-squirrel.key")
}
if ($key) {
  try {
    $body = @{
      model = "openrouter/auto"
      messages = @(@{ role = "user"; content = "Reply with exactly: SQUIRREL_ONLINE_OK" })
      max_tokens = 24
    } | ConvertTo-Json -Depth 5
    $headers = @{
      Authorization = "Bearer $key"
      "HTTP-Referer" = "https://hud.primals.eco"
      "X-Title" = "Gaia-Squirrel-Dogfood"
      "Content-Type" = "application/json"
    }
    $r = Invoke-RestMethod "https://openrouter.ai/api/v1/chat/completions" -Method Post -Body $body -Headers $headers -TimeoutSec 60
    $txt = $r.choices[0].message.content
    $Out.smokes += @{ mouth = "openrouter"; ok = $true; text = $txt; model = $r.model }
    Write-Host "ONLINE :: $txt"
  } catch {
    $Out.smokes += @{ mouth = "openrouter"; ok = $false; err = $_.Exception.Message }
    Write-Host "ONLINE FAIL :: $($_.Exception.Message)"
  }
} else {
  New-Item -ItemType Directory -Force -Path (Join-Path $Repo "runtime\secrets") | Out-Null
  $hint = Join-Path $Repo "runtime\secrets\OPENROUTER_SQUIRREL_README.txt"
  @"
Drop the OpenRouter secret for key name 'Squirrel MCP' (tracking key_LCTDx38azeEFhJSF) into:
  runtime\secrets\openrouter-squirrel.key
one line, starts with sk-
Then re-run: powershell -File runtime/_squirrel_dogfood_mouths.ps1
Or: setx OPENROUTER_API_KEY "sk-..."
"@ | Set-Content $hint -Encoding UTF8
  $Out.smokes += @{ mouth = "openrouter"; ok = $false; err = "key not on disk yet — drop into runtime/secrets/openrouter-squirrel.key" }
  Write-Host "ONLINE :: waiting for Squirrel MCP key drop"
}

# 3) membrane lens counts (direct)
try {
  $env:MEMBRANE_URL = "https://ecoprimals.github.io/nestgate.io"
  $env:MEMBRANE_LOCAL = $env:MEMBRANE_URL
  $py = @'
import json, os, importlib.util
spec = importlib.util.spec_from_file_location("lens", os.path.expandvars(r"%USERPROFILE%\Desktop\Gaia\primals\squirrel\membrane-lens.py"))
# don't exec full MCP loop — call handlers by extracting
# instead: just hit feeds + local tags
import urllib.request
def get(url):
  return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent":"dogfood"}), timeout=8))
dash=get("https://ecoprimals.github.io/nestgate.io/dashboard.json")
tags=get("http://127.0.0.1:11434/api/tags")
print(json.dumps({"dashboard_visitors": dash.get("visitors"), "gates_alive": len((dash.get("gates") or {}).get("alive") or []), "local_models": len(tags.get("models") or []), "tissues": sum(1 for m in tags.get("models") or [] if "gaia-tissue" in m.get("name",""))}))
'@
  $probe = python -c $py
  $Out.mouths.membrane = ($probe | ConvertFrom-Json)
  Write-Host "MEMBRANE :: $probe"
} catch {
  Write-Host "MEMBRANE probe skip: $($_.Exception.Message)"
}

$Out.ready = ($Out.smokes | Where-Object { $_.mouth -eq 'intra-tissue' -and $_.ok }).Count -gt 0
$gut = Join-Path $Repo "data\gut\squirrel-dogfood-mouths.json"
($Out | ConvertTo-Json -Depth 8) | Set-Content $gut -Encoding UTF8
Write-Host "ready=$($Out.ready) stamped $gut"
$Out
