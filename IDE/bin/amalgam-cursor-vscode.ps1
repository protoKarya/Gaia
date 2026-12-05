# Bidirectional amalgam: Cursor ↔ VS Code · then apply lane (default FREE)
param(
  [ValidateSet('free', 'turbo', 'auto')]
  [string]$Lane = 'free'
)
$ErrorActionPreference = 'Stop'
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
& (Join-Path $Here 'gaia_lane_selector.ps1') -Lane $Lane
Write-Host 'AMALGAM OK · Cursor local Gaia FREE ↔ VS Code Continue/Opilot/MCP · same Tower ATOMIC'
