#Requires -Version 5.1
<#
.SYNOPSIS
  Execute OSINT steal: Cline/Kilo agent → ATOMIC, Continue → FIM-only, Aider+OpenCode wrappers.
#>
$ErrorActionPreference = 'Stop'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$Pack = Join-Path $Repo 'IDE'
$Modules = Join-Path $Pack 'modules'
$openai = 'http://127.0.0.1:7780/v1'
$native = 'http://127.0.0.1:7780'
$agentModel = 'gaia-tissue-code:2026-12-07'
$fimModel = 'qwen2.5-coder:1.5b'
$utf8 = New-Object System.Text.UTF8Encoding $false

Write-Host '=== wire GaiaIDE agents (OSINT steal) ==='

# Prove ATOMIC
Invoke-RestMethod "$openai/models" -Headers @{ Authorization = 'Bearer ollama' } -TimeoutSec 8 | Out-Null
Write-Host "ATOMIC OK $openai"

# --- Continue = FIM only ---
$contHome = Join-Path $env:USERPROFILE '.continue'
New-Item -ItemType Directory -Force -Path $contHome | Out-Null
$fimYaml = Join-Path $Modules 'continue\config.fim-only.yaml'
Copy-Item -Force $fimYaml (Join-Path $contHome 'config.yaml')
Copy-Item -Force $fimYaml (Join-Path $Pack 'ready\continue.config.yaml')
$contJson = @{
  models = @(
    @{ title = 'GaiaIDE FIM'; provider = 'openai'; model = $fimModel; apiBase = $openai; apiKey = 'ollama' }
  )
  tabAutocompleteModel = @{
    title = 'GaiaIDE FIM'
    provider = 'openai'
    model = $fimModel
    apiBase = $openai
    apiKey = 'ollama'
  }
  allowAnonymousTelemetry = $false
}
[IO.File]::WriteAllText((Join-Path $contHome 'config.json'), ($contJson | ConvertTo-Json -Depth 8), $utf8)
Write-Host "Continue -> FIM-only ($fimModel via ATOMIC)"

# --- VS Code user + workspace settings ---
$codeUser = Join-Path $env:APPDATA 'Code\User\settings.json'
$s = if (Test-Path $codeUser) { Get-Content $codeUser -Raw -Encoding UTF8 | ConvertFrom-Json } else { [pscustomobject]@{} }
$merge = @{
  'gaia.shellRole' = 'gaiaide'
  'gaia.lane' = 'nucleus-atomic-agents'
  'gaia.backend' = 'songbird-atomic'
  'gaia.openaiBase' = $openai
  'gaia.towerAtomic' = $openai
  'gaia.coliseum' = 'http://192.168.4.114:11434/v1'
  'gaia.preferredModel' = $agentModel
  'gaia.waterModel' = $agentModel
  'gaia.agentPrimary' = 'cline'
  'gaia.agentSecondary' = 'kilo'
  'gaia.autocomplete' = 'continue-fim'
  'gaia.clineOpenAiBase' = $openai
  'gaia.clineApiKey' = 'ollama'
  'gaia.clineModel' = $agentModel
  'gaia.clineCompactPrompt' = $true
  'gaia.rooOpenAiBase' = $openai
  'opilot.host' = $native
  'opilot.completionModel' = $fimModel
  'opilot.enableInlineCompletions' = $true
  'github.copilot.enable' = @{ '*' = $false }
  'github.copilot.chat.enabled' = $false
  'chat.agent.enabled' = $true
  'chat.mcp.access' = 'all'
  'window.title' = 'GaiaIDE — ${dirty}${activeEditorShort}${separator}${rootName}'
  'gaia.gaianCursorLaw' = 'AGENT=Cline/Kilo→ATOMIC · FIM=Continue · Aider/OpenCode=terminal · Copilot OFF'
}
foreach ($k in $merge.Keys) { $s | Add-Member -NotePropertyName $k -NotePropertyValue $merge[$k] -Force }
[IO.File]::WriteAllText($codeUser, ($s | ConvertTo-Json -Depth 20), $utf8)

$ws = Join-Path $Repo '.vscode\settings.json'
$w = if (Test-Path $ws) { Get-Content $ws -Raw -Encoding UTF8 | ConvertFrom-Json } else { [pscustomobject]@{} }
foreach ($k in @(
  'opilot.host','opilot.completionModel','gaia.openaiBase','gaia.towerAtomic','gaia.preferredModel',
  'gaia.clineOpenAiBase','gaia.clineModel','gaia.agentPrimary','gaia.lane','gaia.gaianCursorLaw',
  'github.copilot.enable','github.copilot.chat.enabled'
)) {
  if ($null -ne $merge[$k]) { $w | Add-Member -NotePropertyName $k -NotePropertyValue $merge[$k] -Force }
}
$w | Add-Member -NotePropertyName 'extensions.autoUpdate' -NotePropertyValue $false -Force
[IO.File]::WriteAllText($ws, ($w | ConvertTo-Json -Depth 20), $utf8)
Write-Host 'VS Code settings → agent=Cline · FIM=Continue · Copilot OFF'

# --- Cline / Kilo human tip (UI still owns secrets) ---
$tip = @"
# GaiaIDE · Cline (PRIMARY AGENT) · OpenAI Compatible
API Provider: OpenAI Compatible
Base URL: $openai
API Key: ollama
Model: $agentModel
Features: Use Compact Prompt = ON
MCP: enable squirrel + gaia only (allowlist)
Law: Plan → Act → approve diffs. Short tasks. New chat when context fills.

# Kilo (SECONDARY) — same Base URL / Key / Model

# Continue — AUTOCOMPLETE ONLY (do not use for agent)
FIM model: $fimModel via $openai

# Copilot / Auto / MAI — DISABLED in GaiaIDE
"@
[IO.File]::WriteAllText((Join-Path $Pack 'ready\cline-roo-atomic.txt'), $tip, $utf8)
[IO.File]::WriteAllText((Join-Path $Modules 'agents\CLINE_KILO_TIP.txt'), $tip, $utf8)

# --- Aider wrapper ---
$bin = Join-Path $env:LOCALAPPDATA 'Gaia\bin'
New-Item -ItemType Directory -Force -Path $bin | Out-Null
$aiderCmd = @"
@echo off
set OPENAI_API_BASE=$openai
set OPENAI_API_KEY=ollama
set OPENAI_MODEL=$agentModel
aider --model openai/$agentModel %*
"@
[IO.File]::WriteAllText((Join-Path $bin 'gaia-aider.cmd'), $aiderCmd, $utf8)
[IO.File]::WriteAllText((Join-Path $Pack 'bin\gaia-aider.cmd'), $aiderCmd, $utf8)
Write-Host "Aider wrapper → $bin\gaia-aider.cmd"

# --- OpenCode config (if present) ---
$ocDir = Join-Path $env:USERPROFILE '.config\opencode'
New-Item -ItemType Directory -Force -Path $ocDir | Out-Null
$oc = @"
{
  "`$schema": "https://opencode.ai/config.json",
  "provider": {
    "openai": {
      "npm": "@ai-sdk/openai",
      "options": {
        "baseURL": "$openai",
        "apiKey": "ollama"
      },
      "models": {
        "$agentModel": { "name": "GaiaIDE ATOMIC Code" }
      }
    }
  },
  "model": "openai/$agentModel"
}
"@
[IO.File]::WriteAllText((Join-Path $ocDir 'opencode.json'), $oc, $utf8)
Write-Host "OpenCode → $ocDir\opencode.json"

# --- MCP ensure squirrel+gaia on ATOMIC ---
$mcpPath = Join-Path $env:APPDATA 'Code\User\mcp.json'
if (Test-Path $mcpPath) {
  $mcp = Get-Content $mcpPath -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($name in @('gaia', 'squirrel', 'squirrel-hub')) {
    if (-not $mcp.mcpServers.$name) { continue }
    if (-not $mcp.mcpServers.$name.env) {
      $mcp.mcpServers.$name | Add-Member env ([pscustomobject]@{}) -Force
    }
    $e = $mcp.mcpServers.$name.env
    $e | Add-Member OPENAI_BASE_URL $openai -Force
    $e | Add-Member LOCAL_AI_ENDPOINT $native -Force
    $e | Add-Member OPENAI_API_KEY ollama -Force
    $e | Add-Member GAIA_MODEL $agentModel -Force
  }
  [IO.File]::WriteAllText($mcpPath, ($mcp | ConvertTo-Json -Depth 16), $utf8)
  Write-Host 'MCP squirrel/gaia → ATOMIC'
}

# Stamp
$stamp = @{
  ok = $true
  organ = 'gaiaide-agents-wire'
  ts = (Get-Date).ToString('o')
  atomic = $openai
  agent = @{ primary = 'cline'; secondary = 'kilo'; model = $agentModel; compact = $true }
  fim = @{ tool = 'continue'; model = $fimModel }
  terminal = @{ aider = "$bin\gaia-aider.cmd"; opencode = "$ocDir\opencode.json" }
  copilot = 'disabled'
  law = 'OSINT steal executed · Cline agent · Continue FIM · Aider/OpenCode terminal'
}
$stamp | ConvertTo-Json -Depth 6 | Set-Content (Join-Path $Repo 'data\gut\gaiaide-agents-wire.json') -Encoding utf8
$stamp | ConvertTo-Json -Depth 6 | Set-Content (Join-Path $Modules 'last-agents-wire.json') -Encoding utf8
Write-Host '=== DONE · Reload GaiaIDE · Cline → OpenAI Compatible → :7780/v1 ==='
