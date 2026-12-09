#Requires -Version 5.1
<#
.SYNOPSIS
  LOCAL-ONLY AUDIT · FREE house law (IDE/ready/free-only-law.json)
  Scans the repo's wiring (settings, MCP, lane scripts, ready configs) for
  non-local endpoints + paid/cloud violations. Emits receipt →
  data/gut/local-only-audit.json. Exit code 0 = clean, 1 = violations.
.EXAMPLE
  powershell -File IDE/bin/local-only-audit.ps1 [-VerboseReport]
#>
param(
  [string]$Repo = (Join-Path $env:USERPROFILE 'Desktop\Gaia'),
  [switch]$VerboseReport
)
$ErrorActionPreference = 'Continue'
$utf8 = New-Object System.Text.UTF8Encoding $false

# ---- law ----
$LocalOk = @('127\.0\.0\.1', 'localhost', '0\.0\.0\.0')
$Law = Join-Path $Repo 'IDE\ready\free-only-law.json'
$lawObj = $null
try { $lawObj = Get-Content $Law -Raw -Encoding UTF8 | ConvertFrom-Json } catch { }

# deprecated paid ids → regex fragments to flag anywhere in wiring files.
# (Copilot extension ids like GitHub.copilot are skipped: house law allows
# builtin Copilot chat as an Opilot HOST for LOCAL :7780 — see free-only-law.json)
$paidFlags = @()
$paidSkip = [regex]::new('copilot', 'IgnoreCase')
if ($lawObj.deprecated_paid) {
  foreach ($d in $lawObj.deprecated_paid) {
    if ($paidSkip.IsMatch($d.id)) { continue }
    $frag = [regex]::Escape($d.id)
    $paidFlags += [regex]::new($frag, 'IgnoreCase')
  }
}

# ---- target files (wiring only — not runtime logs / gut history) ----
$targets = @(
  'GaiaIDE.code-workspace',
  '.vscode\settings.json',
  '.vscode\mcp.json',
  '.cursor\mcp.json',
  'IDE\bin\gaia_lane_selector.ps1',
  'IDE\bin\start-squirrel-atomic.ps1',
  'IDE\ready\continue.atomic.json',
  'IDE\ready\opilot.settings.json',
  'IDE\ready\mouths.json'
) | ForEach-Object { Join-Path $Repo $_ } | Where-Object { Test-Path $_ }

$violations = @()
$localHits = 0
foreach ($t in $targets) {
  $content = [IO.File]::ReadAllText($t)
  $rel = $t.Substring($Repo.Length + 1)

  # 1) any IP/hostname URL that is NOT local (skip MCP entries already disabled — inert leftovers per law)
  $contentLive = [regex]::Replace($content, '(?i)\{\s*"url"\s*:\s*"[^"]*"\s*,\s*"disabled"\s*:\s*true\s*\}', '')
  $urls = [regex]::Matches($contentLive, '(?i)(?:https?|ws|wss)://([\w.\-]+(?::\d+)?|[\d.]+(?::\d+)?)')
  foreach ($m in $urls) {
    $h = $m.Groups[1].Value.ToLower()
    $isLocal = $false
    foreach ($ok in $LocalOk) { if ([regex]::IsMatch($h, $ok)) { $isLocal = $true; break } }
    if (-not $isLocal) {
      $violations += [pscustomobject]@{
        file = $rel; kind = 'NON-LOCAL-ENDPOINT'; host = $h
        detail = 'must be 127.0.0.1 / localhost / 0.0.0.0 (LAN coliseum .114:11434 + LAN atomics .147:7780/.147:8795 allowed)'
      }
    } else { $localHits++ }
  }

  # 2) deprecated paid / vendor cloud ids
  foreach ($rx in $paidFlags) {
    foreach ($m in $rx.Matches($content)) {
      $violations += [pscustomobject]@{
        file = $rel; kind = 'PAID-LANE'; host = $m.Value
        detail = 'deprecated by free-only-law.json — local Gaia ATOMIC only'
      }
    }
  }
}

# known LAN house endpoints + free house web (free-only-law.json online_free_ok) — downgrade, not violations
$knownLan = [regex]::new('192\.168\.4\.114:11434|192\.168\.4\.147:(7780|8795)|ecoprimals\.github\.io|nestgate\.io')
$violations = @($violations | Where-Object { -not $knownLan.IsMatch([string]$_.host) })
$lanSeen = 0
foreach ($t in $targets) {
  $lanSeen += ([regex]::Matches([IO.File]::ReadAllText($t), '192\.168\.4\.114:11434|192\.168\.4\.147:(7780|8795)')).Count
}

$clean = ($violations.Count -eq 0)
$receipt = [pscustomobject]@{
  organ = 'local-only-audit'
  ts = (Get-Date -Format 'yyyy-MM-ddTHH:mm:ssK')
  clean = $clean
  law = $lawObj.law
  files_scanned = @($targets | ForEach-Object { $_.Substring($Repo.Length + 1) })
  local_endpoints_ok = $localHits
  lan_house_refs = $lanSeen
  violations = @($violations)
  verdict = $(if ($clean) { 'HOUSE CLEAN · LOCAL ONLY' } else { 'VIOLATIONS · fix before dogfood' })
}
$receiptPath = Join-Path $Repo 'data\gut\local-only-audit.json'
[IO.File]::WriteAllText($receiptPath, ($receipt | ConvertTo-Json -Depth 8), $utf8)

Write-Host "GAIA LOCAL-ONLY AUDIT · $(if ($clean) { 'CLEAN' } else { "VIOLATIONS=$($violations.Count)" })"
foreach ($v in $violations) { Write-Host "  [$(if ($VerboseReport) { $v.kind } else { 'X' })] $($v.file) → $($v.host)" }
if ($verboseReport) { foreach ($v in $violations) { Write-Host "      $($v.detail)" } }
Write-Host "receipt → $receiptPath"
if (-not $clean) { exit 1 } else { exit 0 }