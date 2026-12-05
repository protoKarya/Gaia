# Dissolve the line between VS Code and Cursor · load VS Code as Cursor-class · then local water on Cursor
param(
  [switch]$SkipExt,
  [switch]$SkipAider,
  [ValidateSet('free', 'turbo', 'auto')]
  [string]$Lane = 'free'
)
$ErrorActionPreference = 'Continue'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$code = Join-Path $env:LOCALAPPDATA 'Programs\Microsoft VS Code\bin\code.cmd'
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host '=== 1. Tower ATOMIC live ==='
try {
  Invoke-RestMethod 'http://127.0.0.1:7780/v1/models' -Headers @{ Authorization = 'Bearer ollama' } -TimeoutSec 4 | Out-Null
  Write-Host 'ATOMIC OK'
} catch {
  & (Join-Path $Repo 'scripts\gaian\water_tower_interphase.ps1')
}

Write-Host '=== 2. VS Code Cursor-replacement extensions (OSINT) ==='
if (-not $SkipExt -and (Test-Path $code)) {
  $extra = @(
    'gitlab.gitlab-workflow',
    'saoudrizwan.claude-dev',   # Cline — OpenAI base → ATOMIC
    'rooveterinaryinc.roo-cline',
    'GitKraken.gitkraken',      # may no-op / rename — GitLens already = GK surface
    'cweijan.vscode-office',
    'bierner.markdown-mermaid',
    'gruntfuggly.todo-tree',
    'oderwat.indent-rainbow',
    'aaron-bond.better-comments',
    'ms-vscode.vscode-github-issue-notebooks'
  )
  $have = & $code --list-extensions 2>$null
  foreach ($id in $extra) {
    if ($have -contains $id) { Write-Host "HAVE $id"; continue }
    Write-Host "INSTALL $id"
    & $code --install-extension $id --force 2>&1 | Select-Object -Last 3
  }
  # refresh required set too
  & (Join-Path $Here 'install-vscode-extensions.ps1') -Optional
}

Write-Host '=== 3. Cline / Roo → Tower ATOMIC (user settings hints) ==='
$codeSettings = Join-Path $env:APPDATA 'Code\User\settings.json'
$o = [pscustomobject]@{}
if (Test-Path $codeSettings) {
  try { $o = Get-Content $codeSettings -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $o = [pscustomobject]@{} }
}
# Cline stores API in secrets UI; seed openable defaults where keys exist
$o | Add-Member -NotePropertyName 'cline.vsCodeLmModelSelector' -NotePropertyValue $null -Force
$o | Add-Member -NotePropertyName 'gaia.clineOpenAiBase' -NotePropertyValue 'http://127.0.0.1:7780/v1' -Force
$o | Add-Member -NotePropertyName 'gaia.clineApiKey' -NotePropertyValue 'ollama' -Force
$o | Add-Member -NotePropertyName 'gaia.clineModel' -NotePropertyValue 'gaia-tissue-code:2026-12-05' -Force
$o | Add-Member -NotePropertyName 'gaia.rooOpenAiBase' -NotePropertyValue 'http://127.0.0.1:7780/v1' -Force
$o | Add-Member -NotePropertyName 'gaia.shellRole' -NotePropertyValue 'vscode-cursor-replacement' -Force
$o | Add-Member -NotePropertyName 'gitlens.ai.experimental.provider' -NotePropertyValue 'openai' -Force
$utf8 = New-Object System.Text.UTF8Encoding $false
[IO.File]::WriteAllText($codeSettings, ($o | ConvertTo-Json -Depth 20), $utf8)

# Cline global state tip file for humans
@"
# Cline / Roo · point at Tower ATOMIC (in extension settings UI)
API Provider: OpenAI Compatible
Base URL: http://127.0.0.1:7780/v1
API Key: ollama
Model: gaia-tissue-code:2026-12-05
"@ | Set-Content (Join-Path $Repo 'IDE\ready\cline-roo-atomic.txt') -Encoding UTF8

Write-Host '=== 4. Aider CLI (OSINT) on ATOMIC ==='
if (-not $SkipAider) {
  $pip = Get-Command pip -EA SilentlyContinue
  if ($pip) {
    pip install -q 'aider-chat' 2>&1 | Select-Object -Last 5
    $aiderCmd = @"
@echo off
set OPENAI_API_BASE=http://127.0.0.1:7780/v1
set OPENAI_API_KEY=ollama
set OPENAI_MODEL=gaia-tissue-code:2026-12-05
aider %*
"@
    $bin = Join-Path $env:LOCALAPPDATA 'Gaia\bin'
    New-Item -ItemType Directory -Force -Path $bin | Out-Null
    Set-Content (Join-Path $bin 'aider-gaia.cmd') $aiderCmd -Encoding ascii
    Write-Host "aider-gaia.cmd → $bin"
  } else { Write-Host 'pip missing — skip aider' }
}

Write-Host '=== 5. Dissolve Cursor ↔ VS Code (lane + MCP + Continue) ==='
& (Join-Path $Here 'gaia_lane_selector.ps1') -Lane $Lane

# mirror Cursor settings keys into Code and vice-versa for gaia.* 
$cursorSettings = Join-Path $env:APPDATA 'Cursor\User\settings.json'
$cs = Get-Content $cursorSettings -Raw -Encoding UTF8 | ConvertFrom-Json
$code = Get-Content $codeSettings -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($k in @('gaia.lane','gaia.towerAtomic','gaia.selfProviderBase','gaia.costOptimizer','gaia.hudDesk','gaia.dogfoodDesk','gaia.bigBrother','gaia.shellRole')) {
  if ($cs.PSObject.Properties.Name -contains $k) {
    $code | Add-Member -NotePropertyName $k -NotePropertyValue $cs.$k -Force
  }
}
$code | Add-Member -NotePropertyName 'gaia.shellRole' -NotePropertyValue 'vscode-cursor-replacement' -Force
$cs | Add-Member -NotePropertyName 'gaia.shellRole' -NotePropertyValue 'cursor-local-water+big-brother' -Force
$cs | Add-Member -NotePropertyName 'gaia.vscodeReplacement' -NotePropertyValue $true -Force
[IO.File]::WriteAllText($codeSettings, ($code | ConvertTo-Json -Depth 20), $utf8)
[IO.File]::WriteAllText($cursorSettings, ($cs | ConvertTo-Json -Depth 20), $utf8)

# shared tasks for both editors
$ws = Join-Path $Repo '.vscode'
New-Item -ItemType Directory -Force -Path $ws | Out-Null
$tasks = @{
  version = '2.0.0'
  tasks = @(
    @{ label = 'Gaia: Tower ATOMIC'; type = 'shell'; command = 'powershell -File scripts/gaian/water_tower_interphase.ps1'; problemMatcher = @() }
    @{ label = 'Gaia: Lane FREE'; type = 'shell'; command = 'powershell -File IDE/bin/gaia_lane_selector.ps1 -Lane free'; problemMatcher = @() }
    @{ label = 'Gaia: Dissolve shells'; type = 'shell'; command = 'powershell -File IDE/bin/dissolve-vscode-cursor.ps1 -SkipExt -SkipAider'; problemMatcher = @() }
    @{ label = 'Gaia: Start IDE'; type = 'shell'; command = 'powershell -File IDE/bin/start-ide.ps1'; problemMatcher = @() }
  )
}
[IO.File]::WriteAllText((Join-Path $ws 'tasks.json'), ($tasks | ConvertTo-Json -Depth 8), $utf8)

Write-Host '=== 6. Cursor local WATER (FREE) ==='
# already applied by lane selector — confirm
Select-String -Path $cursorSettings -Pattern 'ollamaUrl|gaia.lane|enableLocalModels' | ForEach-Object { $_.Line.Trim() }

Write-Host '=== DONE · VS Code = Cursor-class shell · Cursor = FREE local water + Ultra turbo ==='
Write-Host 'Reload both windows. Cline/Roo: set OpenAI Compatible → :7780/v1 key ollama'
Write-Host 'Git: GitLens (GitKraken) + GitLab Workflow installed. GitKraken Desktop optional.'
