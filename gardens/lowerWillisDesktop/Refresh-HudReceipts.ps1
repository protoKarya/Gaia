# SPDX-License-Identifier: AGPL-3.0-or-later
# Explicit operator capture for a desk without SongBird HTTPS. No direct network in the UI.
[CmdletBinding()]
param(
    [string]$Workspace = 'N:\Gaia',
    [string]$Importer = (Join-Path $PSScriptRoot 'sync_hud.exe')
)
$ErrorActionPreference = 'Stop'
if (!(Test-Path -LiteralPath $Importer -PathType Leaf)) { throw 'Missing native receipt importer' }
$labs = 'anderson-lab','gonzales','ltee','gps-molsearch','gps-zenodo','gps-rcl','gps4drug',
        'lithium-bioinformatics','lithium-suite','lithium-thesis','lithium-pages',
        'tideglass','tideglass-human','tideglass-dog','tideglass-cat'
$dir = New-Item -ItemType Directory -Path (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString()))
$handler = [Net.Http.HttpClientHandler]::new()
$handler.AllowAutoRedirect = $false
$handler.UseCookies = $false
$client = [Net.Http.HttpClient]::new($handler)
$client.MaxResponseContentBufferSize = 2097152
$client.Timeout = [TimeSpan]::FromSeconds(20)
try {
    foreach ($lab in $labs) {
        $url = "https://hud.primals.eco/api/experiments/runs/$lab/500"
        $bytes = $client.GetByteArrayAsync($url).GetAwaiter().GetResult()
        [IO.File]::WriteAllBytes((Join-Path $dir.FullName "$lab.json"), $bytes)
    }
    & $Importer $Workspace $dir.FullName
    if ($LASTEXITCODE) { throw 'Native receipt validation failed' }
} finally {
    $client.Dispose()
    foreach ($lab in $labs) {
        $file = Join-Path $dir.FullName "$lab.json"
        if (Test-Path -LiteralPath $file -PathType Leaf) { Remove-Item -LiteralPath $file }
    }
    [IO.Directory]::Delete($dir.FullName)
}
