# local-ai-boot.ps1 — LOCAL water brain boot · ComfyUI + Ollama + llama.cpp → Cursor
# Ports: Ollama 11434 · ComfyUI 8188 · llama-server 8741 (NOT 8080 — gaia_gate)
$ErrorActionPreference = 'Continue'
$Root = Split-Path -Parent $PSScriptRoot
if (-not (Test-Path "$Root\data\gut")) { $Root = (Get-Location).Path }

Write-Host "== LOCAL AI / WATER =="
Write-Host "GPU:"; nvidia-smi --query-gpu=name,memory.total,memory.used --format=csv,noheader 2>$null

# --- Ollama (Cursor primary) ---
$ollama = Get-Command ollama -ErrorAction SilentlyContinue
if ($ollama) {
  $listening = netstat -ano | Select-String ':11434.*LISTENING'
  if (-not $listening) {
    Write-Host "starting ollama serve..."
    Start-Process -FilePath $ollama.Source -ArgumentList 'serve' -WindowStyle Hidden
    Start-Sleep 2
  }
  try {
    $tags = Invoke-RestMethod -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 5
    Write-Host ("OLLAMA ok models=" + @($tags.models).Count)
  } catch { Write-Host "OLLAMA down: $_" }
} else { Write-Host "OLLAMA missing — install from https://ollama.com" }

# --- ComfyUI Desktop already self-hosts :8188 ---
try {
  $c = Invoke-RestMethod -Uri 'http://127.0.0.1:8188/system_stats' -TimeoutSec 3
  Write-Host ("COMFY ok v=" + $c.system.comfyui_version)
} catch { Write-Host "COMFY not on :8188 — open Comfy Desktop" }

# --- llama.cpp via winget if absent ---
$llamaPkg = winget list --id ggml.llamacpp 2>$null | Select-String 'llamacpp'
if (-not $llamaPkg) {
  Write-Host "installing ggml.llamacpp (winget)..."
  winget install --id ggml.llamacpp -e --accept-package-agreements --accept-source-agreements
}

# Prefer llama-server on PATH after install
$server = Get-Command llama-server -ErrorAction SilentlyContinue
if (-not $server) {
  $hit = Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Recurse -Filter 'llama-server.exe' -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($hit) { $server = $hit }
}
$gguf = Get-ChildItem "$env:USERPROFILE\.llama","$env:USERPROFILE\.ollama","$Root" -Recurse -Filter '*.gguf' -ErrorAction SilentlyContinue |
  Sort-Object Length -Descending | Select-Object -First 1

$llamaPort = 8741
$llamaListen = netstat -ano | Select-String ":$llamaPort.*LISTENING"
if ($server -and $gguf -and -not $llamaListen) {
  Write-Host "starting llama-server $($gguf.Name) :$llamaPort"
  $exe = if ($server.Source) { $server.Source } else { $server.FullName }
  Start-Process -FilePath $exe -ArgumentList @(
    '-m', $gguf.FullName,
    '--port', "$llamaPort",
    '--host', '127.0.0.1',
    '-c', '8192',
    '-ngl', '99'
  ) -WindowStyle Minimized
  Start-Sleep 2
} elseif (-not $gguf) {
  Write-Host "no .gguf yet — Ollama tissues cover Cursor; drop GGUF under ~/.llama/models for llama-server"
} elseif ($llamaListen) {
  Write-Host "llama-server already :$llamaPort"
}

# --- refresh living catalog ---
$models = @()
try {
  $models = @( (Invoke-RestMethod 'http://127.0.0.1:11434/api/tags' -TimeoutSec 5).models | ForEach-Object { $_.name } )
} catch {}
$tissue = @($models | Where-Object { $_ -like 'gaia-tissue*' })
$live = [ordered]@{
  ok = $true
  organ = 'tissue'
  gate = 'polaris'
  ts = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
  ollama = 'http://127.0.0.1:11434'
  openai = 'http://127.0.0.1:11434/v1'
  comfyui = 'http://127.0.0.1:8188'
  llamacpp = "http://127.0.0.1:$llamaPort/v1"
  count = $models.Count
  tissue_count = $tissue.Count
  models = $models
  tissue = $tissue
  preferred = @{
    cursor = 'gaia-tissue-code:latest'
    gut = 'gaia-tissue-gut:latest'
    hands = 'gaia-tissue-hands:latest'
    triage = 'gaia-tissue-triage:latest'
  }
  cursor = @{
    base_url = 'http://127.0.0.1:11434/v1'
    api_key = 'ollama'
    model = 'gaia-tissue-code:latest'
  }
  water = '/api/water'
  local_ai = '/api/local-ai'
}
$live | ConvertTo-Json -Depth 6 | Set-Content -Path "$Root\data\gut\tissue-live.json" -Encoding utf8
Write-Host "wrote data/gut/tissue-live.json models=$($models.Count) tissue=$($tissue.Count)"

Write-Host ""
Write-Host "CURSOR: Settings → Models → OpenAI Compatible"
Write-Host "  Base URL = http://127.0.0.1:11434/v1"
Write-Host "  API Key  = ollama"
Write-Host "  Model    = gaia-tissue-code:latest"
Write-Host "WATER:    /api/local-ai  /api/tissue  /api/water"
Write-Host "DONE local-ai-boot"
