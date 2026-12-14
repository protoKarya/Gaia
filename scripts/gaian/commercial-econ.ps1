#Requires -Version 5.1
<#
.SYNOPSIS
  Estimate electricity + net revenue for a commercial job (local inference preferred).
.EXAMPLE
  .\commercial-econ.ps1 -Watts 450 -Hours 3 -GrossUsd 400 -HumanHours 2 -HumanRateUsd 75
#>
param(
  [Parameter(Mandatory=$true)][double]$Watts,
  [Parameter(Mandatory=$true)][double]$Hours,
  [double]$UsdPerKwh = 0,          # 0 = missing — refuse silent invent
  [double]$GrossUsd = 0,
  [double]$FeesUsd = 0,
  [double]$ExternalUsd = 0,
  [double]$HumanHours = 0,
  [double]$HumanRateUsd = 0,
  [string]$Seat = 'unspecified',
  [string]$OutGut = 'N:\Gaia\data\gut\commercial-economics.json'
)

$ErrorActionPreference = 'Stop'

if ($UsdPerKwh -le 0) {
  Write-Warning 'UsdPerKwh missing/zero — electricity_usd marked unverified (capability: fill local rate).'
}

$kwh = ($Watts * $Hours) / 1000.0
$elec = if ($UsdPerKwh -gt 0) { [math]::Round($kwh * $UsdPerKwh, 4) } else { $null }
$human = [math]::Round($HumanHours * $HumanRateUsd, 2)
$net = $null
if ($GrossUsd -gt 0) {
  $sub = $GrossUsd - $FeesUsd - $ExternalUsd - $(if ($null -ne $elec) { $elec } else { 0 }) - $human
  $net = [math]::Round($sub, 2)
}

$row = [ordered]@{
  ts = (Get-Date).ToUniversalTime().ToString('o')
  seat = $Seat
  watts = $Watts
  hours = $Hours
  kwh = [math]::Round($kwh, 4)
  usd_per_kwh = $(if ($UsdPerKwh -gt 0) { $UsdPerKwh } else { $null })
  electricity_usd = $elec
  electricity_verified = ($UsdPerKwh -gt 0)
  gross_usd = $GrossUsd
  fees_usd = $FeesUsd
  external_usd = $ExternalUsd
  human_hours = $HumanHours
  human_opportunity_usd = $human
  net_revenue_usd_est = $net
  prefer = 'sell_compute_output_over_raw_availability'
}

Write-Host ($row | ConvertTo-Json -Compress)

if (Test-Path $OutGut) {
  $doc = Get-Content -Raw $OutGut | ConvertFrom-Json
  if (-not $doc.ledger) { $doc | Add-Member -NotePropertyName ledger -NotePropertyValue @() -Force }
  $doc.ledger = @($doc.ledger) + @($row)
  $doc.ts = $row.ts
  [IO.File]::WriteAllText($OutGut, ($doc | ConvertTo-Json -Depth 8))
  Write-Host "appended ledger -> $OutGut"
}
