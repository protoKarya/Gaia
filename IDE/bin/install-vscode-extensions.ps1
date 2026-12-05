# Install the full Gaia LOCAL VS Code extension set (PATH2 outer shell)
param(
  [switch]$Optional,
  [switch]$ListOnly
)
$ErrorActionPreference = 'Continue'
$code = $null
foreach ($c in @(
  (Get-Command code -EA SilentlyContinue | Select-Object -ExpandProperty Source -EA SilentlyContinue),
  (Join-Path $env:LOCALAPPDATA 'Programs\Microsoft VS Code\bin\code.cmd'),
  (Join-Path ${env:ProgramFiles} 'Microsoft VS Code\bin\code.cmd')
)) {
  if ($c -and (Test-Path $c)) { $code = $c; break }
}
if (-not $code) { throw 'VS Code `code` CLI not found' }

$pack = Join-Path (Split-Path (Split-Path $MyInvocation.MyCommand.Path)) 'ready\vscode-extensions.json'
$j = Get-Content $pack -Raw | ConvertFrom-Json
$want = @($j.required)
if ($Optional) { $want += @($j.optional) }

$have = & $code --list-extensions 2>$null
Write-Host "VS Code CLI: $code"
Write-Host "installed now: $(@($have).Count) · want: $(@($want).Count)"

if ($ListOnly) {
  foreach ($id in $want) {
    $ok = $have -contains $id
    "{0} {1}" -f ($(if ($ok) { 'HAVE' } else { 'NEED' }), $id)
  }
  return
}

$paidBlock = @(
  'GitHub.copilot', 'GitHub.copilot-chat',
  'andrewbutson.github-copilot-llm-gateway', 'anunknownartist.xgrok'
)
$installed = @(); $failed = @(); $skipped = @(); $blocked = @()
foreach ($id in $want) {
  if ($paidBlock -contains $id) { $blocked += $id; Write-Host "BLOCK paid/deprecated $id"; continue }
  if ($have -contains $id) { $skipped += $id; continue }
  Write-Host "INSTALL $id ..."
  & $code --install-extension $id --force 2>&1 | Out-Host
  if ($LASTEXITCODE -eq 0) { $installed += $id } else { $failed += $id }
}

# workspace recommendations (local; .vscode may be gitignored)
$ws = Join-Path $env:USERPROFILE 'Desktop\Gaia\.vscode'
New-Item -ItemType Directory -Force -Path $ws | Out-Null
$rec = [pscustomobject]@{ recommendations = @($j.required) }
$utf8 = New-Object System.Text.UTF8Encoding $false
[IO.File]::WriteAllText((Join-Path $ws 'extensions.json'), ($rec | ConvertTo-Json -Depth 5), $utf8)

# ensure settings: Opilot + Continue mouths + MCP-friendly
$settingsPath = Join-Path $env:APPDATA 'Code\User\settings.json'
$o = [pscustomobject]@{}
if (Test-Path $settingsPath) {
  try { $o = Get-Content $settingsPath -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $o = [pscustomobject]@{} }
}
$o | Add-Member -NotePropertyName 'opilot.host' -NotePropertyValue 'http://127.0.0.1:7780' -Force
$o | Add-Member -NotePropertyName 'opilot.completionModel' -NotePropertyValue 'gaia-tissue-code:2026-12-05' -Force
$o | Add-Member -NotePropertyName 'opilot.enableInlineCompletions' -NotePropertyValue $true -Force
$o | Add-Member -NotePropertyName 'github.copilot.enable' -NotePropertyValue (@{ '*' = $true }) -Force
$o | Add-Member -NotePropertyName 'chat.mcp.enabled' -NotePropertyValue $true -Force
$o | Add-Member -NotePropertyName 'chat.agent.enabled' -NotePropertyValue $true -Force
[IO.File]::WriteAllText($settingsPath, ($o | ConvertTo-Json -Depth 20), $utf8)

# squirrel MCP into Continue if injector present
$inj = Join-Path (Split-Path $MyInvocation.MyCommand.Path) 'inject-continue-squirrel-mcp.ps1'
if (Test-Path $inj) {
  Write-Host 'retarget Continue squirrel MCP ...'
  & $inj
}

Write-Host ''
Write-Host "DONE · installed=$($installed.Count) skipped=$($skipped.Count) failed=$($failed.Count)"
if ($installed.Count) { Write-Host ("  new: " + ($installed -join ', ')) }
if ($failed.Count) { Write-Host ("  FAIL: " + ($failed -join ', ')) }
Write-Host 'Reload VS Code window (Developer: Reload Window) · Continue agent + Opilot @ollama + MCP squirrel'
& $code --list-extensions 2>$null | Sort-Object
