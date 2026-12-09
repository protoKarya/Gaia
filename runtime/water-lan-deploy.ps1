# water-lan-deploy.ps1 — thin wrapper → runtime/_water_lan_inject.py
$Root = Split-Path -Parent $PSScriptRoot
if (-not (Test-Path "$Root\static\cf-water-down.json")) { $Root = (Get-Location).Path }
Set-Location $Root
python runtime\_water_lan_inject.py
