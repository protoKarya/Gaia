#Requires -Version 5.1
<#
.SYNOPSIS
  Redox local VS Code → GaiaIDE (Cline agent · Continue FIM · ATOMIC mouth).
.NOTES
  Law 2026-12-07: Cline until better shows · Copilot/Opilot OFF · Cursor cloud = turbo only.
  Prefer ATOMIC :7780; fall back to coliseum.gaia / .114:11434.
#>
param(
  [string]$Model = $(if ($env:GAIA_MODEL) { $env:GAIA_MODEL } else { 'gaia-tissue-code:2026-12-07' }),
  [string]$ActModel = 'qwen3.8:27b',
  [string]$FimModel = 'qwen2.5-coder:1.5b',
  [switch]$Open,
  [switch]$SkipCut
)

$ErrorActionPreference = 'Stop'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$Pack = Join-Path $Repo 'IDE'
$Modules = Join-Path $Pack 'modules'
$utf8 = New-Object System.Text.UTF8Encoding $false

$atomic = 'http://127.0.0.1:7780/v1'
$coliseum = 'http://127.0.0.1:11434/v1'  # chair forge; LAN heart via hostname when needed
$openai = $null
foreach ($cand in @($atomic, 'http://coliseum.gaia:11434/v1', 'http://192.168.4.114:11434/v1', $coliseum)) {
  try {
    $probe = ($cand.TrimEnd('/')) + '/models'
    Invoke-RestMethod -Uri $probe -Headers @{ Authorization = 'Bearer ollama' } -TimeoutSec 5 | Out-Null
    $openai = $cand
    break
  } catch {}
}
if (-not $openai) { throw 'No mouth up - start ATOMIC (7780) or forge/coliseum ollama.' }

Write-Host "=== GaiaIDE redox ==="
Write-Host "  MOUTH  $openai"
Write-Host "  PLAN   $Model · ACT $ActModel · FIM $FimModel"
Write-Host "  AGENT  Cline (until better) · Kilo secondary · Continue FIM"

# Lean cut (optional)
$cut = Join-Path $Pack 'bin\cut-vscode-unused.ps1'
if (-not $SkipCut -and (Test-Path $cut)) {
  & powershell -NoProfile -ExecutionPolicy Bypass -File $cut
}

# Wire agents (Cline/Kilo/Continue/Aider/OpenCode)
$wire = Join-Path $Pack 'bin\wire-gaiaide-agents.ps1'
if (Test-Path $wire) {
  & powershell -NoProfile -ExecutionPolicy Bypass -File $wire
}

# Mouth module — ATOMIC first
$mouth = [ordered]@{
  organ = 'gaiaide-mouth'
  law = 'GaiaIDE = VS Code shell · AGENT=Cline until better · FIM=Continue · mouth=ATOMIC->fleet->coliseum · Cursor=turbo only'
  tower_atomic = @{ openai = 'http://127.0.0.1:7780/v1'; status = 'PRIMARY desk tip' }
  forge = @{ openai = 'http://127.0.0.1:11434/v1'; note = '5090 L0 when ATOMIC down' }
  coliseum = @{ openai = 'http://coliseum.gaia:11434/v1'; note = 'HEART always-on' }
  models = @{
    plan = $Model
    act = $ActModel
    fim = $FimModel
    tag_law = 'YYYY-MM-DD · never latest'
  }
  modules = @('cline', 'kilo', 'continue-fim', 'mcp-squirrel', 'vscode-shell', 'aider', 'opencode')
  cut = @('opilot', 'copilot', 'gitlens')
  sovereign_watch = @(
    'Zed (GPL-3 Rust + Ollama) — best out-of-box Cursor-class; Windows OK; lose VS Code ext',
    'Unaligned IDE (GPL-3 Zed fork) — pre-release / experimental Win',
    'LocalCode (MIT Tauri+Rust) — local-only but not GPL',
    'Void — ARCHIVED · do not bet'
  )
  ts = (Get-Date).ToString('o')
}
[IO.File]::WriteAllText((Join-Path $Modules 'mouth.json'), ($mouth | ConvertTo-Json -Depth 8), $utf8)

# Continue FIM-only (authoritative)
$fimYaml = Join-Path $Modules 'continue\config.fim-only.yaml'
$contHome = Join-Path $env:USERPROFILE '.continue'
New-Item -ItemType Directory -Force -Path $contHome | Out-Null
if (Test-Path $fimYaml) {
  Copy-Item -Force $fimYaml (Join-Path $contHome 'config.yaml')
  Copy-Item -Force $fimYaml (Join-Path $Pack 'ready\continue.config.yaml')
}

# Workspace open
$ws = Join-Path $Repo 'GaiaIDE.code-workspace'
if (-not (Test-Path $ws)) { $ws = Join-Path $Modules 'vscode\GaiaIDE.code-workspace' }

$receipt = [ordered]@{
  organ = 'gaiaide-redox'
  ts = (Get-Date).ToString('o')
  mouth = $openai
  plan = $Model
  act = $ActModel
  fim = $FimModel
  agent = 'cline'
  law = 'Cline until better · Continue FIM · FREE local'
}
[IO.File]::WriteAllText((Join-Path $Repo 'data\gut\gaiaide-redox-2026-12-07.json'), ($receipt | ConvertTo-Json -Depth 6), $utf8)
Write-Host "receipt → data\gut\gaiaide-redox-2026-12-07.json"
Write-Host "Reload VS Code · Cline Act=$ActModel · Plan=$Model"

if ($Open -and (Test-Path $ws)) {
  code $ws
}
