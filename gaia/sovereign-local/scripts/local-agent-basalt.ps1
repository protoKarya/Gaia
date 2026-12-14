# Point Aider (local coding agent) at Basalt on Northgate loopback.
# Requires Basalt loaded: ..\engines\basalt\start-basalt.ps1
param(
  [string]$Message = "",
  [string[]]$Files = @(),
  [switch]$Chat
)

$ErrorActionPreference = "Stop"
$h = curl.exe -s -m 3 http://127.0.0.1:18080/health 2>$null
try { $j = $h | ConvertFrom-Json } catch { throw "Basalt not reachable on :18080 — start-basalt.ps1 first" }
if (-not $j.loaded) { throw "Basalt loading — wait for /health loaded=true (now loading=$($j.loading))" }

$env:OPENAI_API_BASE = "http://127.0.0.1:18080/v1"
$env:OPENAI_API_KEY = "sk-local"
Write-Host "tip: $($env:OPENAI_API_BASE)  model: openai/qwen3.6  (Basalt · lease heavy)"
Write-Host "HUD explore (browser): https://hud.primals.eco/  · land: https://primals.eco/"

$aiderArgs = @(
  "--model", "openai/qwen3.6",
  "--no-show-model-warnings",
  "--no-fancy",
  "--no-browser",
  "--subtree-only",
  "--map-tokens", "0"
)
if ($Chat -or -not $Message) {
  & aider @aiderArgs @Files
} else {
  & aider @aiderArgs --yes-always --message $Message @Files
}
