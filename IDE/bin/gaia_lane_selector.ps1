#Requires -Version 5.1
<#
.SYNOPSIS
  Cost optimizer / lane selector — FREE Gaia vs TURBO Cursor Ultra vs AUTO.
  Amalgams Cursor ↔ VS Code mouths + MCP onto Tower ATOMIC.
.PARAMETER Lane
  free | turbo | auto
#>
param(
  [ValidateSet('free', 'turbo', 'auto')]
  [string]$Lane = 'free',
  [switch]$NoWireMcp,
  [switch]$WireOverrideFerry
)
$ErrorActionPreference = 'Stop'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$Model = 'gaia-tissue-code:2026-12-07'
$Atomic = 'http://127.0.0.1:7780'
$AtomicV1 = 'http://127.0.0.1:7780/v1'
$utf8 = New-Object System.Text.UTF8Encoding $false

function Set-JsonProps {
  param([string]$Path, [hashtable]$Props)
  $dir = Split-Path $Path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $o = [pscustomobject]@{}
  if (Test-Path $Path) {
    try { $o = Get-Content $Path -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $o = [pscustomobject]@{} }
  }
  if ($null -eq $o) { $o = [pscustomobject]@{} }
  foreach ($k in $Props.Keys) {
    $o | Add-Member -NotePropertyName $k -NotePropertyValue $Props[$k] -Force
  }
  [IO.File]::WriteAllText($Path, ($o | ConvertTo-Json -Depth 20), $utf8)
}

Write-Host "GAIA LANE SELECTOR → $Lane"

# prove ATOMIC for free/auto
if ($Lane -in @('free', 'auto')) {
  try {
    $n = @( (Invoke-RestMethod "$Atomic/api/tags" -TimeoutSec 4).models ).Count
    Write-Host "ATOMIC ok · api/tags=$n"
  } catch {
    Write-Host 'ATOMIC down — raising tower'
    & (Join-Path $Repo 'scripts\gaian\water_tower_interphase.ps1')
  }
}

# tip files
Set-Content (Join-Path $Repo 'runtime\gaia-lane.txt') $Lane -Encoding ascii
Set-Content (Join-Path $Repo 'runtime\gaia-tower-atomic.txt') $AtomicV1 -Encoding utf8
Set-Content (Join-Path $Repo 'runtime\gaia-tower-atomic-base.txt') $Atomic -Encoding utf8
if ($Lane -eq 'free' -and -not $WireOverrideFerry) {
  # LOCAL free tip — Cursor Override still banned on private IP; FREE uses local-models path
  Set-Content (Join-Path $Repo 'runtime\gaia-openai-base.txt') $AtomicV1 -Encoding utf8
}

$cursorSettings = Join-Path $env:APPDATA 'Cursor\User\settings.json'
$codeSettings = Join-Path $env:APPDATA 'Code\User\settings.json'

$commonGaia = @{
  'gaia.lane'            = $Lane
  'gaia.towerAtomic'     = $AtomicV1
  'gaia.selfProviderBase'= $AtomicV1
  'gaia.costOptimizer'   = $true
  'gaia.tissueTagLaw'    = 'YYYY-MM-DD · never latest'
  'gaia.hudDesk'         = 'http://127.0.0.1:8795/senses'
  'gaia.dogfoodDesk'     = 'http://127.0.0.1:3142'
}

switch ($Lane) {
  'free' {
    $cursorProps = $commonGaia + @{
      'cursor.general.enableLocalModels' = $true
      'cursor.local.ollamaUrl'           = $Atomic
      'cursor.local.defaultModel'        = $Model
      'gaia.localOnly'                   = $true
      'gaia.bigBrother'                  = 'Cursor Ultra · optional turbo (not this lane)'
      'gaia.gaianCursorLaw'              = 'FREE house=Gaia ATOMIC · Ultra=BIG BROTHER when selected'
      'gaia.beatingHeart'                = 'http://192.168.4.114:11434'
      'gaia.backend'                     = 'tower-atomic'
    }
    $codeProps = $commonGaia + @{
      'opilot.host'                      = $Atomic
      'opilot.completionModel'           = $Model
      'opilot.enableInlineCompletions'   = $true
      'chat.mcp.enabled'                 = $true
      'chat.agent.enabled'               = $true
    }
    Write-Host 'FREE · Cursor local models → :7780 · VS Code Continue/Opilot → :7780 · cost=0'
  }
  'turbo' {
    $cursorProps = $commonGaia + @{
      'cursor.general.enableLocalModels' = $true
      'cursor.local.ollamaUrl'           = $Atomic
      'cursor.local.defaultModel'        = $Model
      'gaia.localOnly'                   = $false
      'gaia.bigBrother'                  = 'ACTIVE · pick Ultra cloud models in composer'
      'gaia.gaianCursorLaw'              = 'TURBO=Ultra BIG BROTHER · FREE Gaia still on local models'
      'gaia.backend'                     = 'cursor-ultra+tower-atomic'
    }
    $codeProps = $commonGaia + @{
      'opilot.host'                    = $Atomic
      'opilot.completionModel'         = $Model
      'opilot.enableInlineCompletions' = $true
    }
    Write-Host 'TURBO · Cursor Ultra BIG BROTHER · FREE Gaia remains available as local model'
  }
  'auto' {
    $cursorProps = $commonGaia + @{
      'cursor.general.enableLocalModels' = $true
      'cursor.local.ollamaUrl'           = $Atomic
      'cursor.local.defaultModel'        = $Model
      'gaia.localOnly'                   = $true
      'gaia.bigBrother'                  = 'AUTO escalate · hard seats may use Ultra'
      'gaia.gaianCursorLaw'              = 'AUTO · FREE first · TURBO for plan/background/deep-search'
      'gaia.backend'                     = 'auto-free-first'
      'gaia.autoHouseSeats'              = @('composer', 'cmd-k', 'quick-agent', 'composer-ensemble')
      'gaia.autoTurboSeats'              = @('background-composer', 'plan-execution', 'deep-search')
    }
    $codeProps = $commonGaia + @{
      'opilot.host'                    = $Atomic
      'opilot.completionModel'         = $Model
      'opilot.enableInlineCompletions' = $true
      'chat.mcp.enabled'               = $true
    }
    Write-Host 'AUTO · FREE first · escalate TURBO only for hard seats'
  }
}

Set-JsonProps -Path $cursorSettings -Props $cursorProps
Set-JsonProps -Path $codeSettings -Props $codeProps

# soft state.vscdb: FREE does NOT force useOpenAIKey (avoids Bad Request) — only optional ferry wire
if ($WireOverrideFerry -and $Lane -eq 'free') {
  Write-Host 'WireOverrideFerry · gaian_cursor_wire_db.py (loca tip must be public)'
  $env:GAIA_OPENAI_BASE = (Get-Content (Join-Path $Repo 'runtime\gaia-openai-base.txt') -Raw).Trim()
  python (Join-Path $Repo 'scripts\gaian\gaian_cursor_wire_db.py')
} elseif ($Lane -in @('free', 'auto')) {
  # ensure Override stays off for FREE local path
  python -c @"
import json,os,sqlite3
db=os.path.expandvars(r'%APPDATA%\Cursor\User\globalStorage\state.vscdb')
KEY='src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage.applicationUser'
con=sqlite3.connect(db)
row=con.execute('select value from ItemTable where key=?',(KEY,)).fetchone()
if row:
  v=json.loads(row[0]); v['useOpenAIKey']=False
  # keep openAIBaseUrl tip but disabled — FREE uses local models
  v['openAIBaseUrl']=os.environ.get('GAIA_OPENAI_BASE','http://127.0.0.1:7780/v1')
  con.execute('update ItemTable set value=? where key=?',(json.dumps(v),KEY)); con.commit()
  print('state.vscdb: useOpenAIKey=false · FREE local models lane')
else:
  print('state.vscdb: key missing — settings.json local models still set')
con.close()
"@
}

# amalgam MCP Cursor ↔ VS Code
if (-not $NoWireMcp) {
  $wire = Join-Path $Repo 'IDE\bin\wire-vscode-amalgam.ps1'
  if (Test-Path $wire) { & $wire }
  $inj = Join-Path $Repo 'IDE\bin\inject-continue-squirrel-mcp.ps1'
  if (Test-Path $inj) { & $inj }
}

# receipt
$receipt = [pscustomobject]@{
  ok = $true
  ts = (Get-Date -Format 'yyyy-MM-ddTHH:mm:ssK')
  lane = $Lane
  cost = $(if ($Lane -eq 'turbo') { 'plan' } else { 0 })
  free_mouth = $AtomicV1
  cursor_local = $Atomic
  model = $Model
  amalgam = 'Cursor ↔ VS Code MCP+mouths'
  how_in_cursor = 'Model picker → Local / Ollama → gaia-tissue-code:2026-12-07 (FREE). Ultra models = TURBO.'
}
$receiptPath = Join-Path $Repo 'runtime\gaia-lane-receipt.json'
[IO.File]::WriteAllText($receiptPath, ($receipt | ConvertTo-Json -Depth 6), $utf8)
[IO.File]::WriteAllText((Join-Path $Repo 'data\gut\cost-optimizer-lane.json'), ($receipt | ConvertTo-Json -Depth 6), $utf8)

Write-Host "receipt → $receiptPath"
Write-Host 'Reload Cursor + VS Code windows · pick Gaia FREE local model OR Ultra TURBO'
