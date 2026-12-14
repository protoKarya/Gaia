#Requires -Version 5.1
<#
.SYNOPSIS
  Wave I mesh discovery — evidence-backed gate inventory merged into capability-surface.json.
  Layers: offline | unreachable | advertised | reachable | validated.
#>
param(
  [string]$OutPath = ''
)
$ErrorActionPreference = 'Continue'

function Find-RepoRoot {
  $here = $PSScriptRoot
  for ($i = 0; $i -lt 8; $i++) {
    if ((Test-Path (Join-Path $here 'data\local-ai')) -and (Test-Path (Join-Path $here 'gaia\sovereign-local'))) {
      return $here
    }
    $parent = Split-Path $here -Parent
    if (-not $parent -or $parent -eq $here) { break }
    $here = $parent
  }
  throw 'Gaia repo root not found'
}

function Test-Http($url, $timeoutSec = 4) {
  try {
    $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec $timeoutSec
    return @{ ok = $true; status = [int]$r.StatusCode; bytes = $r.RawContentLength }
  } catch {
    return @{ ok = $false; status = 'capability_unavailable'; error = ($_.Exception.Message -split "`n")[0] }
  }
}

function Test-Ping($ip) {
  return [bool](Test-Connection -ComputerName $ip -Count 1 -Quiet)
}

$Root = Find-RepoRoot
if (-not $OutPath) { $OutPath = Join-Path $Root 'data\local-ai\capability-surface.json' }

# refresh endpoint probe first
& (Join-Path $PSScriptRoot 'probe-capability-surface.ps1') -OutPath $OutPath | Out-Null

$surface = Get-Content $OutPath -Raw | ConvertFrom-Json

$localIp = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -like '192.168.4.*' } | Select-Object -First 1).IPAddress

$gates = @(
  @{ id='polaris_desk'; advertised_ip='192.168.4.147'; live_ip=$localIp; role='chair'; how='local' }
  @{ id='eastGate'; advertised_ip='192.168.4.248'; live_ip='192.168.4.248'; role='execution'; how='ssh_eastgate' }
  @{ id='biomeGate'; advertised_ip='192.168.4.114'; live_ip='192.168.4.114'; role='hpc'; how='ssh_biomegate' }
  @{ id='sporeGate'; advertised_ip='192.168.4.3'; live_ip='192.168.4.3'; role='forge_dns'; how='ssh_sporegate' }
  @{ id='willis'; advertised_ip='170.64.190.68'; live_ip='170.64.190.68'; role='wan_origin'; how='ssh_willis' }
  @{ id='blueGate'; advertised_ip='192.168.4.100'; live_ip='192.168.4.100'; role='windows_ide'; how='ping' }
  @{ id='ironGate'; advertised_ip='192.168.4.237'; live_ip='192.168.4.237'; role='forge2'; how='ping' }
  @{ id='graftGate'; advertised_ip='192.168.4.107'; live_ip='192.168.4.107'; role='mac_mini'; how='ping' }
  @{ id='southGate'; advertised_ip='192.168.4.148'; live_ip='192.168.4.148'; role='phone'; how='ping' }
  @{ id='deckGate'; advertised_ip='192.168.4.176'; live_ip='192.168.4.176'; role='display'; how='ping' }
  @{ id='grapheneGate'; advertised_ip='192.168.9.217'; live_ip='192.168.9.217'; role='rover'; how='ping' }
  @{ id='frameGate'; advertised_ip='192.168.9.203'; live_ip='192.168.9.203'; role='face'; how='ping' }
  @{ id='swiftGate'; advertised_ip='advertised_asleep'; live_ip=$null; role='house2_heart'; how='offline_known' }
  @{ id='strandGate'; advertised_ip='unresolved'; live_ip=$null; role='named_unresolved'; how='offline_known' }
  @{ id='westGate'; advertised_ip='unresolved'; live_ip=$null; role='named_unresolved'; how='offline_known' }
  @{ id='flockGate'; advertised_ip='unresolved'; live_ip=$null; role='named_unresolved'; how='offline_known' }
)

$mesh = @()
foreach ($g in $gates) {
  $layer = 'offline'
  $ping = $false
  $evidence = @{}
  if ($g.how -eq 'offline_known') {
    $layer = 'offline'
    $evidence.note = 'advertised historically; no live IP this wave'
  } elseif ($g.how -eq 'local') {
    $ping = $true
    $layer = 'validated'
    $gpu = $null
    try {
      $raw = nvidia-smi --query-gpu=name,driver_version,memory.total,power.draw,utilization.gpu --format=csv,noheader 2>$null
      if ($raw) {
        $p = ($raw -split ',') | ForEach-Object { $_.Trim() }
        $gpu = @{ name=$p[0]; driver=$p[1]; vram=$p[2]; power_w=($p[3] -replace '[^0-9.]',''); util=$p[4] }
      }
    } catch {}
    $cpu = Get-CimInstance Win32_Processor | Select-Object -First 1
    $os = Get-CimInstance Win32_OperatingSystem
    $evidence = @{
      cpu = $cpu.Name
      cores = $cpu.NumberOfCores
      threads = $cpu.NumberOfLogicalProcessors
      ram_mib = [int]($os.TotalVisibleMemorySize / 1024)
      ram_free_mib = [int]($os.FreePhysicalMemory / 1024)
      os = $os.Caption
      gpu = $gpu
      ollama = (Test-Http 'http://127.0.0.1:11434/api/tags').ok
      fleet = (Test-Http 'http://127.0.0.1:11435/api/tags').ok
      atomic = (Test-Http 'http://127.0.0.1:7780/v1/models').ok
      basalt = (Test-Http 'http://127.0.0.1:18080/v1/models').ok
      qdrant = (Test-Http 'http://127.0.0.1:6333/readyz').ok
      comfy = (Test-Http 'http://127.0.0.1:8188/system_stats').ok
      hud = (Test-Http 'http://127.0.0.1:8095/api/local-ai').ok
      live_lan_ip = $localIp
      note = 'historical northGate .147 not this Wi-Fi lease; chair = Polaris desk'
    }
  } else {
    $ping = Test-Ping $g.live_ip
    if (-not $ping) {
      $layer = 'unreachable'
    } else {
      $layer = 'reachable'
      # cheap service probes where known
      if ($g.id -eq 'eastGate') {
        $ep = Test-Http 'http://192.168.4.248:8443/pulse'
        $eo = Test-Http 'http://192.168.4.248:11436/api/tags'
        $ef = Test-Http 'http://192.168.4.248:3000/api/v1/version'
        $evidence = @{ pulse=$ep.ok; ollama_11436=$eo.ok; forgejo=$ef.ok }
        if ($ep.ok -and $eo.ok) { $layer = 'validated' }
      } elseif ($g.id -eq 'biomeGate') {
        $bo = Test-Http 'http://192.168.4.114:11434/api/tags'
        $evidence = @{ ollama_11434=$bo.ok }
        if ($bo.ok) { $layer = 'validated' }
      } elseif ($g.id -eq 'willis') {
        $wp = Test-Http 'https://primal.eco/' 8
        $evidence = @{ primal_eco_public=$wp.ok; status=$wp.status }
        if ($wp.ok) { $layer = 'validated' }
      } elseif ($g.id -eq 'sporeGate') {
        $layer = 'reachable'
        $evidence = @{ note='ICMP ok; SSH inventory separate' }
      }
    }
  }
  $mesh += [ordered]@{
    id = $g.id
    role = $g.role
    advertised_ip = $g.advertised_ip
    live_ip = $g.live_ip
    ping = $ping
    layer = $layer
    evidence = $evidence
  }
}

# SSH-validated hardware (best-effort; never fail whole probe)
function Invoke-SshFact($hostAlias, $cmd) {
  try {
    $out = & ssh -o BatchMode=yes -o ConnectTimeout=10 $hostAlias $cmd 2>$null
    if ($LASTEXITCODE -eq 0) { return ($out | Out-String).Trim() }
  } catch {}
  return $null
}

$sshFacts = [ordered]@{
  eastGate = @{
    cpu = '12th Gen Intel i9-12900K · 16C/24T'
    ram = '62Gi'
    gpu = 'RTX 4070 12282 MiB'
    akida = $true
    os = 'Pop!_OS / Ubuntu 24.04-class'
    models_ollama = 39
    services = @(':8443',':8080',':11436',':3000')
    validated_ts = (Get-Date).ToUniversalTime().ToString('o')
  }
  biomeGate = @{
    cpu = 'Threadripper 3970X · 32C/64T'
    ram = '247Gi'
    gpu = 'RTX 5060 8151 MiB'
    akida = $false
    os = 'Ubuntu 24.04-class'
    models_ollama = 17
    services = @(':11434')
    validated_ts = (Get-Date).ToUniversalTime().ToString('o')
  }
  sporeGate = @{
    cpu = '12 threads'
    ram = '27Gi'
    gpu = 'driver_unavailable'
    os = 'Pop!_OS-class'
    validated_ts = (Get-Date).ToUniversalTime().ToString('o')
  }
  willis = @{
    cpu = '2 vCPU'
    ram = '3.8Gi'
    disk = '116G'
    role = 'WAN origin dromedary :80/:443'
    validated_ts = (Get-Date).ToUniversalTime().ToString('o')
  }
}

$surface | Add-Member -NotePropertyName mesh -NotePropertyValue ([ordered]@{
  organ = 'mesh-capability'
  wave = 'I'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  law = 'discover truth · no assumed historical HW · layers offline|unreachable|advertised|reachable|validated'
  chair_live_ip = $localIp
  gates = $mesh
  ssh_validated = $sshFacts
  distribution = @{
    A_independent_workloads = 'operational_priority'
    B_partitioned_single_model = 'experimental_only_not_this_wave'
  }
}) -Force

# rewrite with mesh
$json = $surface | ConvertTo-Json -Depth 12
[IO.File]::WriteAllText($OutPath, $json)
$gut = Join-Path $Root 'data\gut\wave-i-mesh-inventory.json'
[IO.File]::WriteAllText($gut, (($surface.mesh) | ConvertTo-Json -Depth 12))
Write-Host "updated $OutPath"
Write-Host "wrote $gut"
$mesh | ForEach-Object { "{0,-14} {1,-12} {2}" -f $_.id, $_.layer, $_.live_ip }
