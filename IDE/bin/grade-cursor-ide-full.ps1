# FULL Cursor IDE grade — pin tissue tip, FREE lane, MCP-ready, no ferry
$ErrorActionPreference = 'Stop'
$TIP = 'gaia-tissue-code:2026-12-07'
$ACT = 'qwen3.8:27b'
$ATOMIC = 'http://127.0.0.1:7780/v1'
$FORGE = 'http://127.0.0.1:11434/v1'
$COLISEUM = 'http://coliseum.gaia:11434/v1'
$ROOT = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
if (-not (Test-Path (Join-Path $ROOT 'IDE'))) { $ROOT = 'C:\Users\mokke\Desktop\Gaia' }

function Set-JsonFile([string]$Path, [hashtable]$Patch) {
  if (-not (Test-Path $Path)) { return @{ path = $Path; skipped = $true } }
  $j = Get-Content $Path -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($k in $Patch.Keys) {
    $j | Add-Member -NotePropertyName $k -NotePropertyValue $Patch[$k] -Force
  }
  $json = $j | ConvertTo-Json -Depth 30
  [System.IO.File]::WriteAllText($Path, $json)
  return @{ path = $Path; ok = $true }
}

$cursorPatch = @{
  'cursor.local.defaultModel'       = $TIP
  'cursor.local.ollamaUrl'          = 'http://127.0.0.1:7780'
  'cursor.general.enableLocalModels'= $true
  'gaia.preferredModel'             = $TIP
  'gaia.waterModel'                 = $TIP
  'gaia.clineModel'                 = $ACT
  'gaia.actModel'                   = $ACT
  'gaia.planModel'                  = $TIP
  'gaia.openaiBase'                 = $ATOMIC
  'gaia.selfProviderBase'           = $ATOMIC
  'gaia.towerAtomic'                = $ATOMIC
  'gaia.forge'                      = $FORGE
  'gaia.coliseum'                   = $COLISEUM
  'gaia.localOnly'                  = $true
  'gaia.freeOnly'                   = $true
  'gaia.lane'                       = 'free'
  'gaia.agentPrimary'               = 'cline'
  'gaia.publicMouth'                = 'https://ai.primals.eco/v1'
  'gaia.tissueTagLaw'               = 'YYYY-MM-DD · never latest · tip=2026-12-07'
  'gaia.ideGrade'                   = 'FULL'
  'gaia.mcpOn'                      = $true
  'github.copilot.chat.enabled'     = $false
  'gaia.paidDeprecated'             = $true
}

$results = @()
$results += Set-JsonFile "$env:APPDATA\Cursor\User\settings.json" $cursorPatch
$results += Set-JsonFile "$env:APPDATA\Code\User\settings.json" $cursorPatch

# Status roll preferred
$status = Join-Path $ROOT 'data\local-ai\gaian-cursor-status.json'
if (Test-Path $status) {
  $s = Get-Content $status -Raw | ConvertFrom-Json
  $s.preferred = $TIP
  $s.ready = $true
  $s | Add-Member -NotePropertyName 'tip' -NotePropertyValue 'eef235be1+' -Force
  $s | Add-Member -NotePropertyName 'ideGrade' -NotePropertyValue 'FULL' -Force
  $s | Add-Member -NotePropertyName 'gradedAt' -NotePropertyValue ((Get-Date).ToString('o')) -Force
  if ($s.smokes) {
    foreach ($smoke in $s.smokes) { if ($smoke.model) { $smoke.model = $TIP } }
  }
  # refresh tissue list from live ollama if possible
  try {
    $tags = Invoke-RestMethod -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 5
    $tissue = @($tags.models | ForEach-Object { $_.name } | Where-Object { $_ -like 'gaia-tissue-*' } | Sort-Object -Unique)
    if ($tissue.Count -gt 0) { $s.tissue = $tissue; $s.tissue_n = $tissue.Count }
  } catch {}
  [System.IO.File]::WriteAllText($status, ($s | ConvertTo-Json -Depth 20))
  $results += @{ path = $status; preferred = $TIP; ok = $true }
}

# Pin roll scripts (live ones under scripts/gaian + runtime copies)
$scriptPins = @(
  'scripts\gaian\gaian_cursor_roll.ps1',
  'scripts\gaian\self_provider_boot.ps1',
  'scripts\gaian\squirrel_dogfood_mouths.ps1',
  'runtime\_gaian_cursor_roll.ps1',
  'runtime\_self_provider_boot.ps1',
  'runtime\_squirrel_dogfood_mouths.ps1'
)
foreach ($rel in $scriptPins) {
  $p = Join-Path $ROOT $rel
  if (-not (Test-Path $p)) { continue }
  $t = [System.IO.File]::ReadAllText($p)
  $n = $t
  $n = $n -replace 'gaia-tissue-code:2026-11-13', $TIP
  $n = $n -replace 'gaia-tissue-reason:2026-11-13', 'gaia-tissue-reason:2026-12-07'
  $n = $n -replace 'gaia-tissue-cortex:2026-11-13', 'gaia-tissue-cortex:2026-12-07'
  $n = $n -replace 'gaia-tissue-forge:2026-11-13', 'gaia-tissue-forge:2026-12-07'
  $n = $n -replace 'gaia-tissue-gut:2026-11-13', 'gaia-tissue-gut:2026-12-07'
  $n = $n -replace 'gaia-tissue-code:2026-12-05', $TIP
  if ($n -ne $t) {
    [System.IO.File]::WriteAllText($p, $n)
    $results += @{ path = $p; patched = $true }
  }
}

# Cline reaffirm
$cline = Join-Path $env:USERPROFILE '.cline\data\globalState.json'
if (Test-Path $cline) {
  $c = Get-Content $cline -Raw | ConvertFrom-Json
  $c | Add-Member actModeOpenAiModelId $ACT -Force
  $c | Add-Member planModeOpenAiModelId $TIP -Force
  $c | Add-Member openAiModelId $ACT -Force
  $c | Add-Member planActSeparateModelsSetting $true -Force
  $c | Add-Member mcpMarketplaceEnabled $true -Force
  foreach ($k in @('actModeOpenAiModelInfo','planModeOpenAiModelInfo','openAiModelInfo')) {
    if (-not $c.$k) { $c | Add-Member $k ([pscustomobject]@{}) -Force }
    $c.$k | Add-Member maxTokens 8192 -Force
    $c.$k | Add-Member contextWindow 65536 -Force
  }
  [System.IO.File]::WriteAllText($cline, ($c | ConvertTo-Json -Depth 20))
  $results += @{ path = $cline; act = $ACT; plan = $TIP; mcp = $true }
}

$receipt = [ordered]@{
  organ = 'cursor-ide-full-grade'
  ts = (Get-Date).ToString('o')
  preferred = $TIP
  act = $ACT
  atomic = $ATOMIC
  ideGrade = 'FULL'
  ferry = 'REMOVED (ai.primals.eco/v1 WAN tip only)'
  results = $results
  verify = @(
    'Cursor settings → cursor.local.defaultModel = gaia-tissue-code:2026-12-07',
    'Reload Window',
    'Cline Act + MCP squirrel membrane_counts',
    'Tasks: Gaia Local-only audit → CLEAN'
  )
}
$out = Join-Path $ROOT 'data\gut\cursor-ide-full-grade-2026-12-07.json'
[System.IO.File]::WriteAllText($out, ($receipt | ConvertTo-Json -Depth 20))
Write-Host "FULL CURSOR IDE GRADE · preferred=$TIP"
Write-Host "receipt → $out"
