#Requires -Version 5.1
<#
.SYNOPSIS
  Minimal commercial opportunity CLI — import / list / set auth (human gate).
.EXAMPLE
  .\commercial-opp.ps1 -Action list
  .\commercial-opp.ps1 -Action import -Path .\opp.json
  .\commercial-opp.ps1 -Action auth -Id demo-1 -Status approved
#>
param(
  [ValidateSet('list','import','auth','show','new')]
  [string]$Action = 'list',
  [string]$Path,
  [string]$Id,
  [ValidateSet('pending_review','approved','rejected','submitted','paid','blocked')]
  [string]$Status,
  [string]$Store = 'N:\Gaia\data\gut\commercial-opportunities.json'
)

$ErrorActionPreference = 'Stop'

function Load-Store {
  if (-not (Test-Path $Store)) {
    return @{ ok = $true; organ = 'commercial-opportunities'; opportunities = @() }
  }
  return (Get-Content -Raw -Path $Store | ConvertFrom-Json)
}

function Save-Store($doc) {
  $doc.ts = (Get-Date).ToUniversalTime().ToString('o')
  $json = $doc | ConvertTo-Json -Depth 12
  [IO.File]::WriteAllText($Store, $json)
}

switch ($Action) {
  'list' {
    $doc = Load-Store
    $doc.opportunities | ForEach-Object {
      [pscustomobject]@{
        id = $_.id
        title = $_.title
        platform = $_.source.platform
        auth = $_.human_auth_status
        net = $_.net_revenue_usd_est
      }
    } | Format-Table -AutoSize
  }
  'show' {
    if (-not $Id) { throw '-Id required' }
    $doc = Load-Store
    $doc.opportunities | Where-Object { $_.id -eq $Id } | ConvertTo-Json -Depth 12
  }
  'import' {
    if (-not $Path) { throw '-Path required' }
    $opp = Get-Content -Raw -Path $Path | ConvertFrom-Json
    if (-not $opp.id) { throw 'opportunity.id required' }
    if (-not $opp.human_auth_status) { $opp | Add-Member -NotePropertyName human_auth_status -NotePropertyValue 'pending_review' -Force }
    $doc = Load-Store
    $doc.opportunities = @($doc.opportunities | Where-Object { $_.id -ne $opp.id }) + @($opp)
    Save-Store $doc
    Write-Host "imported $($opp.id) auth=$($opp.human_auth_status)"
  }
  'auth' {
    if (-not $Id -or -not $Status) { throw '-Id and -Status required' }
    $doc = Load-Store
    $hit = $false
    foreach ($o in $doc.opportunities) {
      if ($o.id -eq $Id) {
        $o.human_auth_status = $Status
        $hit = $true
      }
    }
    if (-not $hit) { throw "id not found: $Id" }
    Save-Store $doc
    Write-Host "auth $Id -> $Status"
  }
  'new' {
    $template = [ordered]@{
      id = "opp-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
      source = @{ platform = 'manual'; url = 'https://example.invalid/listing'; listing_id = $null }
      discovered_at = (Get-Date).ToUniversalTime().ToString('o')
      title = 'REPLACE'
      description = $null
      compensation = @{ currency = 'USD'; amount_min = $null; amount_max = $null; structure = 'unknown'; verified = $false }
      required_capabilities = @()
      effort = @{ human_hours_est = $null; compute_hours_est = $null; hardware = $null; verified = $false }
      costs = @{ electricity_usd_est = $null; inference_usd_est = 0; external_usd_est = $null; verified = $false }
      deadline = $null
      ai_assistance = @{ platform_policy = $null; client_allows = $null; local_only_required = $true; verified = $false }
      confidentiality = $null
      ip_terms = $null
      licensing_compat = $null
      acceptance_criteria = $null
      capability_gaps = @()
      net_revenue_usd_est = $null
      human_auth_status = 'pending_review'
      fields = @{
        title = 'missing'; compensation = 'missing'; ai_assistance = 'missing'; acceptance_criteria = 'missing'
      }
      notes = 'Fill verified fields; leave unknowns null. Local inference only unless authorized.'
    }
    $out = if ($Path) { $Path } else { "N:\Gaia\data\gut\commercial-opp-draft.json" }
    [IO.File]::WriteAllText($out, ($template | ConvertTo-Json -Depth 8))
    Write-Host "draft -> $out"
  }
}
