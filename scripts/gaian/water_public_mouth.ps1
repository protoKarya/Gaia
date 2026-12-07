# Public mouth for Cursor Override — Cursor cloud blocks 127/LAN (HTTP 403 private networks)
# Starts localtunnel → fleet :11435 → biomeGate heart, writes runtime/gaia-openai-base.txt, rewires Cursor DB
$ErrorActionPreference = 'Continue'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$tip = Join-Path $Repo 'runtime\gaia-openai-base.txt'
$log = Join-Path $Repo 'data\gut\loca-water-tunnel.log'

# ensure fleet up
try { Invoke-RestMethod 'http://127.0.0.1:11435/api/tags' -TimeoutSec 3 | Out-Null } catch {
  & (Join-Path $Repo 'scripts\gaian\water_fleet_enmesh.ps1')
}

Write-Host 'Starting localtunnel on :11435 …'
Remove-Item $log -Force -ErrorAction SilentlyContinue
$p = Start-Process -FilePath 'npx' -ArgumentList @('--yes','localtunnel','--port','11435') -PassThru -RedirectStandardOutput $log -RedirectStandardError "$log.err" -WindowStyle Hidden
$url = $null
for ($i = 0; $i -lt 30; $i++) {
  Start-Sleep -Seconds 1
  $txt = ''
  if (Test-Path $log) { $txt += Get-Content $log -Raw -ErrorAction SilentlyContinue }
  if (Test-Path "$log.err") { $txt += Get-Content "$log.err" -Raw -ErrorAction SilentlyContinue }
  if ($txt -match 'https://[a-z0-9-]+\.loca\.lt') { $url = $Matches[0]; break }
}
if (-not $url) { Write-Error 'localtunnel URL not found — see data/gut/loca-water-tunnel.log'; exit 1 }

$base = "$url/v1"
Set-Content -Path $tip -Value $base -Encoding utf8
Write-Host "PUBLIC MOUTH $base"
$env:GAIA_OPENAI_BASE = $base
python (Join-Path $Repo 'scripts\gaian\gaian_cursor_wire_db.py')

# settings marker
$sp = Join-Path $env:APPDATA 'Cursor\User\settings.json'
if (Test-Path $sp) {
  $raw = Get-Content $sp -Raw -Encoding UTF8
  if ($raw.Length -and [int][char]$raw[0] -eq 0xFEFF) { $raw = $raw.Substring(1) }
  $j = $raw | ConvertFrom-Json
  $j | Add-Member -NotePropertyName 'gaia.selfProviderBase' -NotePropertyValue $base -Force
  $j | Add-Member -NotePropertyName 'gaia.publicMouth' -NotePropertyValue $url -Force
  $j | Add-Member -NotePropertyName 'gaia.beatingHeart' -NotePropertyValue 'http://192.168.4.114:11434' -Force
  $utf8 = New-Object System.Text.UTF8Encoding $false
  [IO.File]::WriteAllText($sp, ($j | ConvertTo-Json -Depth 20), $utf8)
}

Write-Host '=== In Cursor Settings → Override OpenAI Base URL set to: ==='
Write-Host $base
Write-Host 'Key: ollama'
Write-Host 'Model: gaia-tissue-code:2026-12-07'
Write-Host 'Then Reload Window'
Write-Host "tunnel pid=$($p.Id)"
