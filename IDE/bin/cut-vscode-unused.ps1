# Cut VS Code (GaiaIDE) down to house law:
# AGENT=Cline/Kilo → ATOMIC · FIM=Continue · Aider/OpenCode=terminal · Copilot OFF
$ErrorActionPreference = 'Continue'
$KEEP = @(
  'saoudrizwan.claude-dev',          # Cline
  'kilocode.kilo-code',              # Kilo
  'continue.continue',               # FIM only
  'rust-lang.rust-analyzer',
  'vadimcn.vscode-lldb',
  'ms-python.python',
  'ms-python.debugpy',
  'ms-python.vscode-pylance',
  'ms-vscode.powershell',
  'tamasfe.even-better-toml',
  'redhat.vscode-yaml',
  'editorconfig.editorconfig',
  'ms-vscode-remote.remote-ssh',
  'ms-vscode-remote.remote-ssh-edit',
  'ms-vscode.remote-explorer',
  'esbenp.prettier-vscode',
  'dbaeumer.vscode-eslint',
  'mhutchie.git-graph',
  'ms-azuretools.vscode-docker',
  'ms-azuretools.vscode-containers'
)

$installed = @(code --list-extensions 2>$null)
$cut = @()
$kept = @()
foreach ($ext in $installed) {
  if ($KEEP -contains $ext) {
    $kept += $ext
  } else {
    Write-Host "CUT $ext"
    & code --uninstall-extension $ext --force 2>&1 | Out-Null
    $cut += $ext
  }
}

# Lean GaiaIDE settings — drop opilot / xgrok / gitlens / roo orphans / cloud chat
$lean = [ordered]@{
  'window.title' = 'GaiaIDE — ${dirty}${activeEditorShort}${separator}${rootName}'
  'window.titleBarStyle' = 'custom'
  'workbench.colorTheme' = 'Dark Modern'
  'workbench.startupEditor' = 'none'
  'gaia.shellRole' = 'gaiaide'
  'gaia.vscodeReplacement' = $true
  'gaia.role' = 'subagent'
  'gaia.overAgent' = 'cursor-cloud'
  'gaia.waterSubagent' = 'mcp:gaia_agent'
  'gaia.agentPrimary' = 'cline'
  'gaia.agentSecondary' = 'kilo'
  'gaia.autocomplete' = 'continue-fim'
  'gaia.gaianCursorLaw' = 'AGENT=Cline/Kilo→ATOMIC · FIM=Continue · Aider/OpenCode=terminal · Copilot OFF · Opilot CUT'
  'gaia.backend' = 'songbird-atomic'
  'gaia.openaiBase' = 'http://127.0.0.1:7780/v1'
  'gaia.towerAtomic' = 'http://127.0.0.1:7780/v1'
  'gaia.selfProviderBase' = 'http://127.0.0.1:7780/v1'
  'gaia.clineOpenAiBase' = 'http://127.0.0.1:7780/v1'
  'gaia.clineApiKey' = 'ollama'
  'gaia.apiKey' = 'ollama'
  'gaia.clineModel' = 'qwen3.8:27b'
  'gaia.actModel' = 'qwen3.8:27b'
  'gaia.planModel' = 'gaia-tissue-code:2026-12-07'
  'gaia.preferredModel' = 'gaia-tissue-code:2026-12-07'
  'gaia.waterModel' = 'gaia-tissue-code:2026-12-07'
  'gaia.forge' = 'http://127.0.0.1:11434/v1'
  'gaia.coliseum' = 'http://coliseum.gaia:11434/v1'
  'gaia.publicMouth' = 'https://ai.primals.eco/v1'
  'gaia.hudDesk' = 'http://127.0.0.1:8795/senses'
  'gaia.freeOnly' = $true
  'gaia.localOnly' = $true
  'gaia.paidDeprecated' = $true
  'gaia.lane' = 'free'
  'gaia.mcpOn' = $true
  'gaia.ideGrade' = 'FULL'
  'gaia.tissueTagLaw' = 'YYYY-MM-DD · never latest · tip=2026-12-07'
  'gaia.clineCompactPrompt' = $true
  'gaia.costOptimizer' = $true
  'cursor.general.enableLocalModels' = $true
  'cursor.local.defaultModel' = 'gaia-tissue-code:2026-12-07'
  'cursor.local.ollamaUrl' = 'http://127.0.0.1:7780'
  'github.copilot.enable' = @{ '*' = $false }
  'github.copilot.chat.enabled' = $false
  'chat.agent.enabled' = $false
  'chat.mcp.access' = 'all'
  'cline.vsCodeLmModelSelector' = $null
  'terminal.integrated.commandsToSkipShell' = @(
    'kilo-code.new.agentManagerOpen',
    'kilo-code.new.agentManager.showTerminal',
    'kilo-code.new.agentManager.previousTerminal',
    'kilo-code.new.agentManager.nextTerminal'
  )
  'yaml.schemas' = @{
    'file:///c%3A/Users/mokke/.vscode/extensions/continue.continue-2.0.0-win32-x64/config-yaml-schema.json' = @('.continue/**/*.yaml')
  }
}

$path = Join-Path $env:APPDATA 'Code\User\settings.json'
$bak = "$path.bak.cut-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
Copy-Item $path $bak -Force
[System.IO.File]::WriteAllText($path, ($lean | ConvertTo-Json -Depth 10))

# Continue stays FIM — kill chat/agent if present in config
$contDirs = @(
  (Join-Path $env:USERPROFILE '.continue'),
  (Join-Path $env:APPDATA 'Code\User\globalStorage\continue.continue')
)

$receipt = [ordered]@{
  organ = 'vscode-cut-unused'
  ts = (Get-Date).ToString('o')
  law = 'AGENT=Cline/Kilo · FIM=Continue · terminal=Aider/OpenCode · Copilot/Opilot/GitLens/xgrok CUT'
  kept = $kept
  cut = $cut
  settingsBak = $bak
  settings = $path
  remaining = @(code --list-extensions 2>$null)
}
$out = 'C:\Users\mokke\Desktop\Gaia\data\gut\vscode-cut-unused-2026-12-07.json'
[System.IO.File]::WriteAllText($out, ($receipt | ConvertTo-Json -Depth 10))
Write-Host "KEPT $($kept.Count) · CUT $($cut.Count)"
Write-Host "receipt → $out"
Write-Host "Reload VS Code window."
