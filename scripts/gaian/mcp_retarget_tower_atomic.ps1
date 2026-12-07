# Retarget squirrel + gaia MCP env → left foot Tower ATOMIC :7780
# Does not disable OpenRouter online lane file — only local endpoint.
$ErrorActionPreference = 'Stop'
$atomic = 'http://127.0.0.1:7780'
$atomicV1 = 'http://127.0.0.1:7780/v1'
$model = 'gaia-tissue-code:2026-12-07'
$files = @(
  (Join-Path $env:USERPROFILE '.cursor\mcp.json'),
  (Join-Path $env:USERPROFILE 'Desktop\Gaia\.cursor\mcp.json')
)
foreach ($f in $files) {
  if (-not (Test-Path $f)) { Write-Host "skip missing $f"; continue }
  $j = Get-Content $f -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($name in @('gaia', 'squirrel')) {
    if (-not $j.mcpServers.$name) { continue }
    $envMap = $j.mcpServers.$name.env
    if (-not $envMap) {
      $j.mcpServers.$name | Add-Member -NotePropertyName env -NotePropertyValue ([pscustomobject]@{}) -Force
      $envMap = $j.mcpServers.$name.env
    }
    $envMap | Add-Member -NotePropertyName LOCAL_AI_ENDPOINT -NotePropertyValue $atomic -Force
    $envMap | Add-Member -NotePropertyName OPENAI_BASE_URL -NotePropertyValue $atomicV1 -Force
    $envMap | Add-Member -NotePropertyName OPENAI_API_KEY -NotePropertyValue 'ollama' -Force
    $envMap | Add-Member -NotePropertyName GAIA_MODEL -NotePropertyValue $model -Force
    Write-Host "retargeted $name in $f → $atomicV1"
  }
  $utf8 = New-Object System.Text.UTF8Encoding $false
  [IO.File]::WriteAllText($f, ($j | ConvertTo-Json -Depth 12), $utf8)
}
Write-Host 'Reload MCP / window in Cursor (BIG BROTHER) or VS Code Continue host.'
Write-Host 'Continue seed: runtime/continue-gaia-atomic.config.json → ~/.continue/config.json'
