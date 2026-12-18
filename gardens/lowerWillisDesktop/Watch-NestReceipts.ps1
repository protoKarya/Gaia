# SPDX-License-Identifier: AGPL-3.0-or-later
# One read-only HUD pull loop tied to the lifetime of the primary native client.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][int]$ClientId,
    [string]$Workspace = 'N:\Gaia',
    [switch]$CaptureHttps
)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $Workspace).Path
$release = Join-Path $root 'primals\petalTongue\target\release'
$client = Get-Process -Id $ClientId
if ($client.Path -ne (Join-Path $release 'petaltongue.exe')) { throw 'Unexpected client' }
$importer = Join-Path $release 'examples\sync_hud.exe'
if (!(Test-Path -LiteralPath $importer -PathType Leaf)) { throw 'Build the native importer first' }
$guard = [Threading.Mutex]::new($false, "Local\LowerWillisHud$ClientId")
if (!$guard.WaitOne(0)) { $guard.Dispose(); throw 'Already watching this client' }
try {
    while (!$client.HasExited) {
        try {
            if ($CaptureHttps) {
                & (Join-Path $PSScriptRoot 'Refresh-HudReceipts.ps1') -Workspace $root -Importer $importer
            } else {
                & $importer $root
                if ($LASTEXITCODE) { throw 'SongBird import unavailable' }
            }
            Write-Output ([DateTimeOffset]::UtcNow.ToString('o'))
        } catch {
            Write-Warning 'HUD refresh failed. Check the last successful import time.'
        }
        if ($client.WaitForExit(300000)) { break }
    }
} finally {
    $guard.ReleaseMutex()
    $guard.Dispose()
}
