# FREE-only house · uninstall/disable paid subscription surfaces
$ErrorActionPreference = 'Continue'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$code = Join-Path $env:LOCALAPPDATA 'Programs\Microsoft VS Code\bin\code.cmd'
$utf8 = New-Object System.Text.UTF8Encoding $false

$uninstall = @(
  'andrewbutson.github-copilot-llm-gateway',
  'anunknownartist.xgrok',
  'GitHub.copilot'
)

Write-Host '=== uninstall paid / vendor-leash extensions ==='
if (Test-Path $code) {
  foreach ($id in $uninstall) {
    Write-Host "UNINSTALL $id"
    & $code --uninstall-extension $id 2>&1 | Select-Object -Last 2
  }
}

function Disable-McpPaid {
  param([string]$Path)
  if (-not (Test-Path $Path)) { return }
  $j = Get-Content $Path -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($name in @('cloudflare')) {
    if ($j.mcpServers.$name) {
      $j.mcpServers.$name | Add-Member -NotePropertyName disabled -NotePropertyValue $true -Force
      Write-Host "MCP disabled: $name in $Path"
    }
  }
  # squirrel: keep LOCAL; mark OpenRouter deprecated (don't delete key file — just stop advertising)
  if ($j.mcpServers.squirrel -and $j.mcpServers.squirrel.env) {
    $e = $j.mcpServers.squirrel.env
    $e | Add-Member -NotePropertyName SQUIRREL_ONLINE_DEPRECATED -NotePropertyValue '1' -Force
    $e | Add-Member -NotePropertyName SQUIRREL_DOGFOOD -NotePropertyValue '1' -Force
    $e | Add-Member -NotePropertyName LOCAL_AI_ENDPOINT -NotePropertyValue 'http://127.0.0.1:7780' -Force
    $e | Add-Member -NotePropertyName OPENAI_BASE_URL -NotePropertyValue 'http://127.0.0.1:7780/v1' -Force
    # soft: empty OpenRouter base so house won't spend
    $e | Add-Member -NotePropertyName OPENROUTER_BASE_URL -NotePropertyValue '' -Force
    Write-Host "squirrel MCP → LOCAL only (OpenRouter deprecated) in $Path"
  }
  [IO.File]::WriteAllText($Path, ($j | ConvertTo-Json -Depth 16), $utf8)
}

Disable-McpPaid (Join-Path $env:APPDATA 'Code\User\mcp.json')
Disable-McpPaid (Join-Path $env:USERPROFILE '.cursor\mcp.json')
Disable-McpPaid (Join-Path $Repo '.cursor\mcp.json')

# settings: deprecate paid, stamp FREE law
foreach ($settingsPath in @(
  (Join-Path $env:APPDATA 'Code\User\settings.json'),
  (Join-Path $env:APPDATA 'Cursor\User\settings.json')
)) {
  if (-not (Test-Path $settingsPath)) { continue }
  $o = Get-Content $settingsPath -Raw -Encoding UTF8 | ConvertFrom-Json
  $o | Add-Member -NotePropertyName 'gaia.freeOnly' -NotePropertyValue $true -Force
  $o | Add-Member -NotePropertyName 'gaia.paidDeprecated' -NotePropertyValue $true -Force
  $o | Add-Member -NotePropertyName 'gaia.lane' -NotePropertyValue 'free' -Force
  $o | Add-Member -NotePropertyName 'github.copilot.enable' -NotePropertyValue (@{ '*' = $false }) -Force
  $o | Add-Member -NotePropertyName 'github.copilot.chat.enabled' -NotePropertyValue $false -Force
  $o | Add-Member -NotePropertyName 'gaia.bigBrother' -NotePropertyValue 'DEPRECATED for house · optional TURBO only' -Force
  # Opilot stays — FREE local Ollama via :7780 (needs chat UI host; Copilot *subscription* not required for local)
  $o | Add-Member -NotePropertyName 'opilot.host' -NotePropertyValue 'http://127.0.0.1:7780' -Force
  [IO.File]::WriteAllText($settingsPath, ($o | ConvertTo-Json -Depth 20), $utf8)
  Write-Host "FREE law stamped → $settingsPath"
}

# Cursor state: keep useOpenAIKey false
python -c @"
import json,os,sqlite3
db=os.path.expandvars(r'%APPDATA%\Cursor\User\globalStorage\state.vscdb')
KEY='src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage.applicationUser'
con=sqlite3.connect(db)
row=con.execute('select value from ItemTable where key=?',(KEY,)).fetchone()
if row:
  v=json.loads(row[0]); v['useOpenAIKey']=False
  con.execute('update ItemTable set value=? where key=?',(json.dumps(v),KEY)); con.commit()
  print('Cursor Override OFF (FREE local)')
con.close()
"@

# lane free
& (Join-Path $Repo 'IDE\bin\gaia_lane_selector.ps1') -Lane free -NoWireMcp

# receipt
@{
  ok = $true
  ts = (Get-Date -Format 'yyyy-MM-ddTHH:mm:ssK')
  law = 'FREE house · paid deprecated'
  uninstalled = $uninstall
  mcp_disabled = @('cloudflare')
  openrouter = 'deprecated for dogfood'
  house = 'ATOMIC :7780 · Continue · Opilot · Cline · Kilo · GitLens free · GitLab · aider'
  turbo = 'Cursor Ultra optional only — not default'
} | ConvertTo-Json | Set-Content (Join-Path $Repo 'data\gut\paid-deprecated-free-house.json') -Encoding UTF8

Write-Host 'DONE · paid surfaces deprecated · FREE LOCAL house on :7780'
Write-Host 'Reload VS Code + Cursor'
