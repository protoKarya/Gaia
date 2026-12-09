# Stage mise-en-place pack: linux primal bins + sovereign scripts for inject
$ErrorActionPreference = 'Stop'
$Root = if (Test-Path 'N:\Gaia') { 'N:\Gaia' } else { Join-Path $env:USERPROFILE 'Desktop\Gaia' }
$Pack = Join-Path $Root 'gaia\sovereign-local\inject\mise-en-place-004'
$Stage = Join-Path $Pack 'staging'
$Bin = Join-Path $Stage 'primals-linux'
$Sov = Join-Path $Stage 'sovereign-local'
New-Item -ItemType Directory -Force -Path $Bin, $Sov, (Join-Path $Stage 'results-sample') | Out-Null

$names = @(
  'biomeos','songbird','beardog','nestgate','petaltongue','sweetgrass','rhizocrypt',
  'toadstool','barracuda','coralreef','loamspine','squirrel','skunkbat','sourdough',
  'swarmvine','bingocube','dromedary'
)
$src = Join-Path $Root 'plasmidBin\primals'
$board = [ordered]@{ stamp = 'mise-en-place-004'; when = (Get-Date).ToUniversalTime().ToString('o'); primals = @() }

foreach ($n in $names) {
  $linux = Join-Path $src $n
  $win = Join-Path $src ($n + '.exe')
  $entry = [ordered]@{
    name = $n
    linux_bin = (Test-Path $linux)
    win_exe = (Test-Path $win)
    staged = $false
  }
  if (Test-Path $linux) {
    Copy-Item $linux (Join-Path $Bin $n) -Force
    $entry.staged = $true
    $entry.size = (Get-Item $linux).Length
  }
  $board.primals += $entry
}

# sovereign scripts + adapters (no secrets)
$copy = @(
  'scripts\ingest-nest-qdrant-003.py',
  'scripts\memory-loop-004.py',
  'scripts\retrieve-cas-003.py',
  'scripts\sovereign-provider-policy-004.py',
  'scripts\gcb100-run.py',
  'scripts\rerank-ettin-baseline-003.py',
  'scripts\boot-sovereign.ps1',
  'adapters\memory-identities.md',
  'adapters\memory-ownership.md',
  'adapters\squirrel-fleet.md',
  'LAW.md',
  'STATUS.md'
)
foreach ($rel in $copy) {
  $from = Join-Path $Root "gaia\sovereign-local\$rel"
  if (Test-Path $from) {
    $dest = Join-Path $Sov $rel
    New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
    Copy-Item $from $dest -Force
  }
}

# fleet proxy (loopback default)
Copy-Item (Join-Path $Root 'ollama-fleet-proxy.py') (Join-Path $Stage 'ollama-fleet-proxy.py') -Force

# sample evidence (no secrets)
Get-ChildItem (Join-Path $Root 'gaia\sovereign-local\results') -Filter '*004*.json' -EA SilentlyContinue |
  Select-Object -First 12 | ForEach-Object { Copy-Item $_.FullName (Join-Path $Stage 'results-sample') -Force }

$board | ConvertTo-Json -Depth 6 | Set-Content (Join-Path $Pack 'PRIMALS_BOARD.json') -Encoding utf8
$board | ConvertTo-Json -Depth 6 | Set-Content (Join-Path $Stage 'PRIMALS_BOARD.json') -Encoding utf8

# tarball for scp
$tar = Join-Path $Pack 'mise-en-place-004.tgz'
if (Test-Path $tar) { Remove-Item $tar -Force }
Push-Location $Pack
tar -czf mise-en-place-004.tgz staging MANIFEST.md PRIMALS_BOARD.json scripts
Pop-Location
Write-Host "staged=$Stage"
Write-Host "tarball=$tar size=$((Get-Item $tar).Length)"
$board.primals | ForEach-Object { Write-Host ("{0,-12} linux={1} staged={2}" -f $_.name, $_.linux_bin, $_.staged) }
