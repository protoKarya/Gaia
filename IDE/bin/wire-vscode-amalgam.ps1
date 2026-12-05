# Wire VS Code outer shell → same squirrel/gaia MCP as Cursor (primals ∪ outer)
$ErrorActionPreference = 'Stop'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$src = Join-Path $env:USERPROFILE '.cursor\mcp.json'
if (-not (Test-Path $src)) { $src = Join-Path $Repo '.cursor\mcp.json' }
if (-not (Test-Path $src)) { throw "no mcp.json seed at $src" }

$destDir = Join-Path $env:APPDATA 'Code\User'
New-Item -ItemType Directory -Force -Path $destDir | Out-Null
$dest = Join-Path $destDir 'mcp.json'

# seed from Cursor; ensure LOCAL mouths + add squirrel-hub (binary mcp) if missing
$j = Get-Content $src -Raw -Encoding UTF8 | ConvertFrom-Json
# FREE law: keep cloudflare disabled if present
if ($j.mcpServers.cloudflare) {
  $j.mcpServers.cloudflare | Add-Member -NotePropertyName disabled -NotePropertyValue $true -Force
}
$sqExe = Join-Path $env:LOCALAPPDATA 'Gaia\bin\squirrel.exe'
if ((Test-Path $sqExe) -and -not $j.mcpServers.'squirrel-hub') {
  $j.mcpServers | Add-Member -NotePropertyName 'squirrel-hub' -NotePropertyValue ([pscustomobject]@{
    command = $sqExe
    args = @('mcp')
    env = [pscustomobject]@{
      LOCAL_AI_ENDPOINT = 'http://127.0.0.1:7780'
      OPENAI_BASE_URL = 'http://127.0.0.1:7780/v1'
      OPENAI_API_KEY = 'ollama'
      GAIA_MODEL = 'gaia-tissue-code:2026-12-05'
      GAIA_ROOT = $Repo
    }
    disabled = $false
  }) -Force
  Write-Host 'added squirrel-hub (squirrel.exe mcp)'
}
# retarget known servers to ATOMIC
foreach ($name in @('gaia','squirrel','squirrel-hub')) {
  if (-not $j.mcpServers.$name) { continue }
  if (-not $j.mcpServers.$name.env) {
    $j.mcpServers.$name | Add-Member -NotePropertyName env -NotePropertyValue ([pscustomobject]@{}) -Force
  }
  $e = $j.mcpServers.$name.env
  $e | Add-Member -NotePropertyName LOCAL_AI_ENDPOINT -NotePropertyValue 'http://127.0.0.1:7780' -Force
  $e | Add-Member -NotePropertyName OPENAI_BASE_URL -NotePropertyValue 'http://127.0.0.1:7780/v1' -Force
  $e | Add-Member -NotePropertyName OPENAI_API_KEY -NotePropertyValue 'ollama' -Force
  $e | Add-Member -NotePropertyName GAIA_MODEL -NotePropertyValue 'gaia-tissue-code:2026-12-05' -Force
}
$utf8 = New-Object System.Text.UTF8Encoding $false
[IO.File]::WriteAllText($dest, ($j | ConvertTo-Json -Depth 16), $utf8)
# also refresh Cursor seed mouths (keep amalgam in sync)
[IO.File]::WriteAllText($src, ($j | ConvertTo-Json -Depth 16), $utf8)
$ws = Join-Path $Repo '.cursor\mcp.json'
if (Test-Path $ws) { [IO.File]::WriteAllText($ws, ($j | ConvertTo-Json -Depth 16), $utf8) }

Write-Host "VS Code MCP → $dest"
Write-Host 'Reload VS Code window · Enable MCP in Copilot/Continue host · Cursor=BIG BROTHER same squirrel'
