# Water = SUBAGENT · Cursor cloud = OVER-agent
# Local Tower for subtasts via MCP gaia_agent; do not make Gaia the main chat model.
$ErrorActionPreference = 'Stop'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$Model = 'gaia-tissue-code:2026-12-07'
$Atomic = 'http://127.0.0.1:7780'
$AtomicV1 = 'http://127.0.0.1:7780/v1'
$utf8 = New-Object System.Text.UTF8Encoding $false

# ensure ATOMIC
try {
  Invoke-RestMethod "$Atomic/api/tags" -TimeoutSec 4 | Out-Null
} catch {
  & (Join-Path $Repo 'scripts\gaian\water_tower_interphase.ps1')
}

# settings: role stamp (both shells)
foreach ($settingsPath in @(
  (Join-Path $env:APPDATA 'Cursor\User\settings.json'),
  (Join-Path $env:APPDATA 'Code\User\settings.json')
)) {
  if (-not (Test-Path $settingsPath)) { continue }
  $o = Get-Content $settingsPath -Raw -Encoding UTF8 | ConvertFrom-Json
  $o | Add-Member -NotePropertyName 'gaia.role' -NotePropertyValue 'subagent' -Force
  $o | Add-Member -NotePropertyName 'gaia.overAgent' -NotePropertyValue 'cursor-cloud' -Force
  $o | Add-Member -NotePropertyName 'gaia.waterSubagent' -NotePropertyValue 'mcp:gaia_agent' -Force
  $o | Add-Member -NotePropertyName 'gaia.waterModel' -NotePropertyValue $Model -Force
  $o | Add-Member -NotePropertyName 'gaia.lane' -NotePropertyValue 'free-subagent' -Force
  $o | Add-Member -NotePropertyName 'gaia.freeOnly' -NotePropertyValue $true -Force
  $o | Add-Member -NotePropertyName 'cursor.general.enableLocalModels' -NotePropertyValue $true -Force
  $o | Add-Member -NotePropertyName 'cursor.local.ollamaUrl' -NotePropertyValue $Atomic -Force
  $o | Add-Member -NotePropertyName 'cursor.local.defaultModel' -NotePropertyValue $Model -Force
  $o | Add-Member -NotePropertyName 'gaia.towerAtomic' -NotePropertyValue $AtomicV1 -Force
  $o | Add-Member -NotePropertyName 'gaia.gaianCursorLaw' -NotePropertyValue 'OVER=Cursor cloud · WATER=subagent MCP gaia_agent · FREE :7780' -Force
  [IO.File]::WriteAllText($settingsPath, ($o | ConvertTo-Json -Depth 20), $utf8)
}

# MCP: force gaia/squirrel to ATOMIC tissue for subtasts
function Set-McpWater {
  param([string]$Path)
  if (-not (Test-Path $Path)) { return }
  $j = Get-Content $Path -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($name in @('gaia', 'squirrel', 'squirrel-hub')) {
    if (-not $j.mcpServers.$name) { continue }
    if (-not $j.mcpServers.$name.env) {
      $j.mcpServers.$name | Add-Member -NotePropertyName env -NotePropertyValue ([pscustomobject]@{}) -Force
    }
    $e = $j.mcpServers.$name.env
    $e | Add-Member -NotePropertyName LOCAL_AI_ENDPOINT -NotePropertyValue $Atomic -Force
    $e | Add-Member -NotePropertyName OPENAI_BASE_URL -NotePropertyValue $AtomicV1 -Force
    $e | Add-Member -NotePropertyName OPENAI_API_KEY -NotePropertyValue 'ollama' -Force
    $e | Add-Member -NotePropertyName GAIA_MODEL -NotePropertyValue $Model -Force
    $e | Add-Member -NotePropertyName GAIA_ROLE -NotePropertyValue 'subagent' -Force
  }
  if ($j.mcpServers.cloudflare) {
    $j.mcpServers.cloudflare | Add-Member -NotePropertyName disabled -NotePropertyValue $true -Force
  }
  [IO.File]::WriteAllText($Path, ($j | ConvertTo-Json -Depth 16), $utf8)
  Write-Host "MCP water-subagent → $Path"
}
Set-McpWater (Join-Path $env:USERPROFILE '.cursor\mcp.json')
Set-McpWater (Join-Path $Repo '.cursor\mcp.json')
Set-McpWater (Join-Path $env:APPDATA 'Code\User\mcp.json')

# state.vscdb: OVER seats stay cloud default; explore subagent slot notes local; Override OFF
python -c @"
import json, os, sqlite3, datetime as dt
db = os.path.expandvars(r'%APPDATA%\Cursor\User\globalStorage\state.vscdb')
KEY = 'src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage.applicationUser'
PREF = 'gaia-tissue-code:2026-12-07'
con = sqlite3.connect(db)
v = json.loads(con.execute('select value from ItemTable where key=?', (KEY,)).fetchone()[0])
v['useOpenAIKey'] = False
v['openAIBaseUrl'] = None
ai = v.setdefault('aiSettings', {})
# keep tissue in picker for optional direct water tab — not as over default
added = [x for x in (ai.get('userAddedModels') or []) if not str(x).endswith(':latest')]
for m in [PREF, 'gaia-tissue-heart:2026-12-05', 'gaia']:
    if m not in added:
        added.append(m)
ai['userAddedModels'] = added
ov = list(ai.get('modelOverrideEnabled') or [])
for m in [PREF, 'gaia']:
    if m not in ov:
        ov.append(m)
ai['modelOverrideEnabled'] = ov
# OVER seats = Cursor default / cloud
mc = ai.setdefault('modelConfig', {})
for seat in ('composer', 'plan-execution', 'deep-search', 'background-composer'):
    mc[seat] = {
        'modelName': 'default',
        'maxMode': False,
        'selectedModels': [{'modelId': 'default', 'parameters': []}],
    }
# light seats can still be default over; water goes through MCP
for seat in ('cmd-k', 'quick-agent', 'spec', 'composer-ensemble'):
    if seat not in mc or not (mc.get(seat) or {}).get('modelName'):
        mc[seat] = {
            'modelName': 'default',
            'maxMode': False,
            'selectedModels': [{'modelId': 'default', 'parameters': []}],
        }
# featureModelConfigs: composer stays default (over); tag explore for local-first note
fmc = v.setdefault('featureModelConfigs', {})
comp = fmc.setdefault('composer', {})
comp['defaultModel'] = 'default'
# subagent explore: keep a fast cloud slug if catalog requires it; law says MCP water for local
sub = fmc.setdefault('subagentModels', {})
explore = sub.setdefault('explore', {})
# do not force unknown ollama id into Cursor catalog — leave explore on composer-2.5 if present
if not explore.get('defaultModel'):
    explore['defaultModel'] = 'composer-2.5'
v['gaiaWaterSubagent'] = {
    'law': 'OVER=Cursor cloud · WATER=MCP gaia_agent subagent · FREE :7780',
    'over': 'composer/default',
    'water': 'mcp:gaia_agent',
    'model': PREF,
    'ts': dt.datetime.now().isoformat(),
}
con.execute('update ItemTable set value=? where key=?', (json.dumps(v), KEY))
con.commit(); con.close()
print('wired: over=default cloud · water=MCP gaia_agent · Override OFF')
"@

Set-Content (Join-Path $Repo 'runtime\gaia-lane.txt') 'free-subagent' -Encoding ascii
$receipt = @{
  ok = $true
  ts = (Get-Date -Format 'yyyy-MM-ddTHH:mm:ssK')
  law = 'OVER=Cursor cloud · WATER=subagent'
  over = 'composer / Auto / Ultra (picker)'
  water = 'MCP gaia_agent · gaia-tissue-code:2026-12-07 · :7780'
  how = @(
    'Keep main chat on Cursor cloud/Auto',
    'Ask over-agent to delegate subtasts via gaia_agent',
    'Optional: second tab Local/Ollama for direct water — still not over-agent'
  )
}
[IO.File]::WriteAllText(
  (Join-Path $Repo 'data\gut\water-subagent-not-over.json'),
  ($receipt | ConvertTo-Json -Depth 6),
  $utf8
)
Write-Host 'DONE · Reload Cursor · over-agent stays cloud · subtasts → gaia_agent (local water)'
