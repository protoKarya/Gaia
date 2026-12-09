# Unified Gaia terminal prompt — source from $PROFILE
#   . "$env:USERPROFILE\Desktop\Gaia\runtime\gaia-prompt.ps1"
# Or:  . C:\Users\mokke\Desktop\Gaia\runtime\gaia-prompt.ps1

$GaiaRoot = if ($env:GAIA_ROOT) { $env:GAIA_ROOT } else { 'C:\Users\mokke\Desktop\Gaia' }
$env:GAIA_ROOT = $GaiaRoot
$Host.UI.RawUI.WindowTitle = 'GAIA · GAIA@HOME (lub-DUB)'

function prompt {
  $leaf = Split-Path -Leaf (Get-Location)
  $beat = if ((Get-Date).Second % 2 -eq 0) { 'lub' } else { 'DUB' }
  "GAIA@$leaf ($beat)> "
}

Write-Host "gaia-prompt · slot=pcie · root=$GaiaRoot" -ForegroundColor DarkGreen
