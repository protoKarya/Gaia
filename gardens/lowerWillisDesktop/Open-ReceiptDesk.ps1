# SPDX-License-Identifier: AGPL-3.0-or-later
# Optional foreground Windows launcher. Poll only while this companion is open.
[CmdletBinding()]
param([string]$Workspace = 'N:\Gaia', [switch]$CaptureHttps)
$ErrorActionPreference = 'Stop'
$importer = Join-Path $PSScriptRoot 'sync_hud.exe'
$app = Join-Path $PSScriptRoot 'lower-willis-desktop.exe'
$root = (Resolve-Path -LiteralPath $Workspace).Path
if (!(Test-Path -LiteralPath $importer -PathType Leaf)) { throw 'Missing importer' }
$client = Start-Process -FilePath $app -ArgumentList ('"' + $root + '"') -PassThru
while (!$client.HasExited) {
    try {
        if ($CaptureHttps) {
            & (Join-Path $PSScriptRoot 'Refresh-HudReceipts.ps1') -Workspace $root -Importer $importer
        } else {
            & $importer $root
            if ($LASTEXITCODE) { throw 'SongBird import unavailable' }
        }
    } catch {
        Write-Warning 'Refresh failed. Keeping the previous disk receipts.'
    }
    if ($client.WaitForExit(300000)) { break }
}
