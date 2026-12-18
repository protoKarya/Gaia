# SPDX-License-Identifier: AGPL-3.0-or-later
#Requires -Version 7.2
# Default mode is read-only. Each recovery role runs in its own foreground terminal.
[CmdletBinding()]
param(
    [ValidateSet('Status','BearDog','SongBird','IDE','GIS','Watcher')]
    [string]$Role='Status'
)
$ErrorActionPreference='Stop'
$root='N:\Gaia'
$release=Join-Path $root 'primals\petalTongue\target\release'
$programs=@{
    BearDog=Join-Path $env:LOCALAPPDATA 'Gaia\bin\beardog.exe'
    SongBird=Join-Path $root 'runtime\lower-willis\songbird.exe'
    IDE=Join-Path $root 'primals\biomeOS\target\release\gaia-ide.exe'
    GIS='C:\Program Files\nodejs\node.exe'
}
$ports=[ordered]@{BearDog=@(7717);SongBird=@(9901,7700,7780);IDE=@(3142);GIS=@(3002)}
$birdHash='4732F16F977F633A7DF627A2F0A3B68E142C0AD9A960CEE64CDC57A8D2CDBFB6'
$hint='N:\var\run\biomeos\neural-api.sock.port'
$listeners=@(Get-NetTCPConnection -State Listen)
$primary=@(Get-Process petaltongue -ErrorAction Ignore | Where-Object Path -eq (Join-Path $release 'petaltongue.exe'))

function Get-SeatState([string]$Name) {
    $expected=$ports[$Name]
    $rows=@($listeners|Where-Object {$_.LocalPort -in $expected})
    if(!$rows.Count){return 'missing'}
    $owners=@($rows.OwningProcess|Sort-Object -Unique)
    if($owners.Count -ne 1 -or $rows.Count -ne $expected.Count){return 'partial or conflicting listeners'}
    foreach($port in $expected){if($port -notin $rows.LocalPort){return 'port missing'}}
    $owner=Get-Process -Id $owners[0] -ErrorAction Ignore
    if(!$owner){return 'process changed'}
    if($listeners|Where-Object {$_.OwningProcess -eq $owner.Id -and $_.LocalAddress -notin '127.0.0.1','::1'}){return 'check bind address'}
    if($Name -eq 'SongBird'){
        if($owner.Path -notin $programs.SongBird,(Join-Path $root 'primals\songBird\target\debug\songbird.exe')){return 'unexpected SongBird path'}
        if((Get-FileHash -LiteralPath $owner.Path).Hash -ne $birdHash){return 'unverified SongBird build'}
    } elseif($owner.Path -ne $programs[$Name]){return 'unexpected owner'}
    if($Name -eq 'BearDog' -and (!(Test-Path -LiteralPath $hint) -or (Get-Content $hint -Raw).Trim() -ne '7717')){return 'provider hint missing or changed'}
    if($Name -in 'IDE','GIS'){
        try{
            $url=if($Name -eq 'IDE'){'http://127.0.0.1:3142/api/boot'}else{'http://127.0.0.1:3002/gis'}
            $want=if($Name -eq 'IDE'){401}else{200}
            $reply=Invoke-WebRequest -Uri $url -NoProxy -SkipHttpErrorCheck -MaximumRedirection 0 -TimeoutSec 4
            if($reply.StatusCode -ne $want){return 'unexpected local HTTP status'}
        } catch {return 'local HTTP unavailable'}
    }
    return 'ready'
}

if($Role -eq 'Status'){
    $state=[ordered]@{}
    foreach($name in $ports.Keys){$state[$name]=Get-SeatState $name}
    $state.PrimaryClients=$primary.Count
    $state.WatcherPresent=$false
    if($primary.Count -eq 1){
        try {
            $guard=[Threading.Mutex]::OpenExisting("Local\LowerWillisHud$($primary[0].Id)")
            $guard.Dispose()
            $state.WatcherPresent=$true
        }catch [Threading.WaitHandleCannotBeOpenedException] {}
    }
    $state.LinkedFeeds=0
    $state.Mirror='unknown'
    $state.ImportAgeSeconds=$null
    $state.InvalidJournals=$null
    $state.LastTrialCheck='unknown'
    $state.UpperConfirmed=0
    try{
        $report=Get-Content (Join-Path $root 'data\gut\hud-check.json') -Raw | ConvertFrom-Json -AsHashtable
        $state.LinkedFeeds=@($report.cursors.Values | Where-Object {$_.complete -eq $true}).Count
        $state.ImportAgeSeconds=[DateTimeOffset]::UtcNow.ToUnixTimeSeconds()-[long]$report.imported
        $state.Mirror=$report.source
        $summary=Get-Content (Join-Path $root 'data\gut\lower-trials\summary.json') -Raw|ConvertFrom-Json -AsHashtable
        if($summary.schema -ne 1 -or $summary.labs.Count -ne 15 -or $null -eq $summary.invalid){throw 'Incomplete summary'}
        $state.InvalidJournals=$summary.invalid
        $state.LastTrialCheck=if($summary.unavailable){'incomplete'}else{'available'}
        foreach($lab in $summary.labs.Keys){
            if(!$report.cursors.Contains($lab)){throw 'Missing cursor'}
            $state.UpperConfirmed+=$summary.labs[$lab].verified
        }
    }catch{$state.LastTrialCheck='check local reports'}
    $state.Ready=($state.BearDog -eq 'ready' -and $state.SongBird -eq 'ready' -and $state.IDE -eq 'ready' -and
        $state.GIS -eq 'ready' -and $state.PrimaryClients -eq 1 -and $state.WatcherPresent -and
        $state.LinkedFeeds -eq 15 -and $state.Mirror -eq 'songbird' -and $state.ImportAgeSeconds -ge 0 -and
        $state.ImportAgeSeconds -lt 720 -and $state.InvalidJournals -eq 0 -and $state.LastTrialCheck -eq 'available')
    [pscustomobject]$state
    return
}

if($Role -eq 'Watcher'){
    if($primary.Count -ne 1){throw 'Expected one primary nest client'}
    & (Join-Path $PSScriptRoot 'Watch-NestReceipts.ps1') -ClientId $primary[0].Id
    return
}
$condition=Get-SeatState $Role
if($condition -eq 'ready'){Write-Output "$Role is already running";return}
if($condition -ne 'missing'){throw "$Role refused. $condition"}
$bin=$programs[$Role]
if(!(Test-Path -LiteralPath $bin -PathType Leaf)){throw "Missing $Role executable"}
if($Role -ne 'GIS' -and (Get-Process -Name ([IO.Path]::GetFileNameWithoutExtension($bin)) -ErrorAction Ignore)){
    throw "A $Role process exists without the expected listeners. Inspect it before starting another."
}
Push-Location $root
try {
    switch($Role){
        'BearDog' {
            if(!(Test-Path -LiteralPath $hint) -or (Get-Content $hint -Raw).Trim() -ne '7717'){throw 'Check the existing provider hint before startup'}
            & $bin server --bind-mode tcp --listen 127.0.0.1:7717
        }
        'SongBird' {
            if((Get-SeatState BearDog) -ne 'ready'){throw 'Bring up the local provider first'}
            if((Get-FileHash -LiteralPath $bin).Hash -ne $birdHash){throw 'Unexpected build. Check compatibility first.'}
            $pidFile=Join-Path $env:ProgramData 'songbird\songbird.pid'
            if(Test-Path -LiteralPath $pidFile){
                $stale=Get-Item -LiteralPath $pidFile
                $boot=(Get-CimInstance Win32_OperatingSystem).LastBootUpTime
                if($stale.LastWriteTime -ge $boot){throw 'Current-boot SongBird PID file needs inspection'}
                Rename-Item -LiteralPath $pidFile -NewName ('songbird.pid.prior-boot-'+[guid]::NewGuid().ToString('N'))
            }
            $env:SONGBIRD_DRAWBRIDGE_ADDR='127.0.0.1:7780'
            $env:SONGBIRD_DRAWBRIDGE_ROUTES='/v1=desk!public'
            $env:SONGBIRD_PROXY_ROUTES='desk=http://127.0.0.1:11434/v1'
            $env:SONGBIRD_DRAWBRIDGE_PUBLIC_PATHS='/v1'
            $env:SONGBIRD_FEDERATION_BIND='127.0.0.1'
            $env:SONGBIRD_TARPC_BIND='127.0.0.1'
            $env:SONGBIRD_TARPC_ENABLED='false'
            & $bin server --bind 127.0.0.1:7780 --listen 127.0.0.1:9901
        }
        'IDE' {
            $env:GAIA_IDE_ROOTS=$root
            $env:GAIA_ROOT=$root
            $env:GAIA_IDE_BIND='127.0.0.1'
            $env:GAIA_IDE_PORT='3142'
            $env:GAIA_IDE_NO_BROWSER='1'
            $env:GAIA_IDE_OLLAMA='http://127.0.0.1:7780'
            $env:GAIA_IDE_SHELL='powershell.exe'
            $env:GAIA_TOWER_ATOMIC='1'
            $env:GAIA_IDE_BRAIN='engine'
            & $bin
        }
        'GIS' {
            Set-Location (Join-Path $root 'gardens\proto\footPrint')
            $env:HOST='127.0.0.1'
            $env:PORT='3002'
            $env:FOOTPRINT_TRUE_LOCAL='1'
            $env:FOOTPRINT_OFFLINE='1'
            & $bin --input-type=module -e 'import {startServer} from "./dist/server.js"; await startServer({port:3002,enableAgentBridge:false})'
        }
    }
}finally{Pop-Location}

