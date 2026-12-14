#Requires -Version 5.1
<#
.SYNOPSIS
  Inject Node ATOMICS on Polaris chair: toadStool + barraCuda + coralReef
  as the Rust COMPUTE backend for all local AI (Ollama=tongue, Comfy=media).

.DESCRIPTION
  Starts coralReef → toadStool → barraCuda with peer env + discovery manifests.
  Windows = tcp_only. Does NOT mutate biomeGate.
#>
param(
  [switch]$Stop,
  [switch]$Persist,
  [string]$BinDir = $(Join-Path $env:LOCALAPPDATA 'Gaia\bin'),
  [string]$Repo = $(if (Test-Path 'N:\Gaia') { 'N:\Gaia' } else { Join-Path $env:USERPROFILE 'Desktop\Gaia' })
)

$ErrorActionPreference = 'Continue'
$env:TOADSTOOL_SECURITY_WARNING_ACKNOWLEDGED = '1'
$env:PRIMAL_BIND_MODE = 'tcp_only'
$env:FAMILY_ID = 'polaris'

$logDir = Join-Path $Repo 'data\gut'
$runDir = Join-Path $Repo 'runtime\node-atomic'
$xdg = Join-Path $Repo 'runtime\xdg'
$eco = Join-Path $xdg 'ecoPrimals'
New-Item -ItemType Directory -Force -Path $logDir, $runDir, $eco, (Join-Path $eco 'discovery') | Out-Null

# Windows discovery root (barraCuda scans $XDG_RUNTIME_DIR/ecoPrimals/*.json)
$env:XDG_RUNTIME_DIR = $xdg
$env:ECOPRIMALS_DISCOVERY_DIR = 'ecoPrimals'
$env:BARRACUDA_SHADER_COMPILER_ADDR = '127.0.0.1:7794'
$env:BARRACUDA_SHADER_COMPILER_PORT = '7794'
$env:BARRACUDA_DISPATCH_ADDR = '127.0.0.1:7792'
$env:BARRACUDA_GPU_ADAPTER = 'NVIDIA'
$env:BARRACUDA_REQUIRE_GPU = '1'

# Capability manifests so discovery works without UDS
@(
  @{
    file = 'coralreef-polaris.json'
    body = @{
      primal = 'coralreef'
      family = 'polaris'
      provides = @('shader.compile', 'shader.compile.wgsl', 'shader.compile.cpu', 'shader.validate', 'shader.compile.gemm')
      transports = @{ jsonrpc = '127.0.0.1:7794' }
    }
  },
  @{
    file = 'toadstool-polaris.json'
    body = @{
      primal = 'toadstool'
      family = 'polaris'
      provides = @('compute.dispatch', 'compute.dispatch.submit', 'compute.dispatch.result')
      transports = @{ jsonrpc = '127.0.0.1:7792' }
    }
  },
  @{
    file = 'barracuda-polaris.json'
    body = @{
      primal = 'barracuda'
      family = 'polaris'
      provides = @('gpu_compute', 'tensor_ops', 'ml', 'math')
      transports = @{ jsonrpc = '127.0.0.1:7793' }
    }
  }
) | ForEach-Object {
  $path = Join-Path $eco $_.file
  ($_.body | ConvertTo-Json -Depth 6) | Set-Content $path -Encoding utf8
  Copy-Item $path (Join-Path $eco "discovery\$($_.file)") -Force
}

$nodes = @(
  @{ name = 'coralreef'; exe = 'coralreef.exe'; port = 7794; args = @('server', '--bind-mode', 'tcp_only', '--port', '7794') },
  @{ name = 'toadstool'; exe = 'toadstool.exe'; port = 7792; args = @('server', '--bind', '127.0.0.1:7792', '--register') },
  @{ name = 'barracuda'; exe = 'barracuda.exe'; port = 7793; args = @('server', '--bind-mode', 'tcp_only', '--port', '7793') }
)

function Stop-NodeAtomic {
  foreach ($n in $nodes) {
    $pidFile = Join-Path $runDir "$($n.name).pid"
    if (Test-Path $pidFile) {
      $old = Get-Content $pidFile -EA SilentlyContinue
      if ($old) { Stop-Process -Id ([int]$old) -Force -EA SilentlyContinue }
      Remove-Item $pidFile -Force -EA SilentlyContinue
    }
    Get-CimInstance Win32_Process -EA SilentlyContinue | Where-Object {
      $_.Name -eq $n.exe -and $_.CommandLine -match "$($n.port)"
    } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -EA SilentlyContinue }
  }
}

function Test-Port([int]$Port) {
  try {
    $c = New-Object System.Net.Sockets.TcpClient
    $c.Connect('127.0.0.1', $Port)
    $c.Close()
    return $true
  } catch { return $false }
}

function Probe-Http([string]$Url) {
  try {
    $r = Invoke-WebRequest $Url -TimeoutSec 3 -UseBasicParsing
    return @{ ok = $true; status = [int]$r.StatusCode }
  } catch {
    $msg = $_.Exception.Message
    return @{ ok = $false; error = $msg.Substring(0, [Math]::Min(120, $msg.Length)) }
  }
}

function Resolve-Exe([string]$Name) {
  $exe = Join-Path $BinDir $Name
  if (Test-Path $exe) { return $exe }
  $alt = Join-Path $Repo "depot\ecoprimal-nucleus\windows-x86_64\$Name"
  if (Test-Path $alt) { return $alt }
  return $null
}

if ($Stop) {
  Stop-NodeAtomic
  Write-Host 'node-atomic stopped'
  exit 0
}

Write-Host '=== NODE ATOMIC INJECT (Polaris) ==='
Write-Host "  XDG_RUNTIME_DIR=$xdg"
Write-Host '  peers: coral :7794 · toad :7792 · barra :7793 · adapter=NVIDIA'
Stop-NodeAtomic
Start-Sleep 1

$started = @()
foreach ($n in $nodes) {
  $exe = Resolve-Exe $n.exe
  if (-not $exe) {
    Write-Host "  MISS $($n.name) - skip"
    continue
  }
  $log = Join-Path $logDir "node-atomic-$($n.name).log"
  Remove-Item $log, "$log.err" -Force -EA SilentlyContinue
  # Pass peer env into child (Start-Process inherits current process env)
  $p = Start-Process -FilePath $exe -ArgumentList $n.args `
    -WorkingDirectory $Repo -PassThru `
    -RedirectStandardOutput $log -RedirectStandardError "$log.err" `
    -WindowStyle Hidden
  Set-Content (Join-Path $runDir "$($n.name).pid") $p.Id -Encoding ascii
  $started += [pscustomobject]@{ name = $n.name; pid = $p.Id; port = $n.port; exe = $exe }
  Write-Host "  $($n.name) pid=$($p.Id) :$($n.port)"
  # Give coral a head-start before barra probes it
  if ($n.name -eq 'coralreef') { Start-Sleep 2 }
  if ($n.name -eq 'toadstool') { Start-Sleep 1 }
}

Start-Sleep 4

$organs = @{
  atomic_mouth   = Probe-Http 'http://127.0.0.1:7780/v1/models'
  fleet_spine    = Probe-Http 'http://127.0.0.1:11435/api/tags'
  polaris_tongue = Probe-Http 'http://127.0.0.1:11434/api/tags'
  basalt_gpu     = Probe-Http 'http://127.0.0.1:18080/health'
  comfy_media    = Probe-Http 'http://127.0.0.1:8188/system_stats'
}

$nodeStatus = @{}
foreach ($n in $nodes) {
  $nodeStatus[$n.name] = @{
    port = $n.port
    listening = (Test-Port $n.port)
    pid_file = (Test-Path (Join-Path $runDir "$($n.name).pid"))
  }
}

$facade = [ordered]@{
  ok = $true
  organ = 'node-atomic-facade'
  role = 'Rust COMPUTE backend for all local AI'
  law = 'NODE=compute · Ollama=tongue · Comfy=media · ATOMIC=:7780 tip'
  ts = (Get-Date).ToUniversalTime().ToString('o')
  family = 'polaris'
  tip = @{
    openai = 'http://127.0.0.1:7780/v1'
    fleet  = 'http://127.0.0.1:11435'
    ollama = 'http://127.0.0.1:11434'
    comfy  = 'http://127.0.0.1:8188'
    basalt = 'http://127.0.0.1:18080/v1'
  }
  compute = @{
    toadstool = '127.0.0.1:7792'
    barracuda = '127.0.0.1:7793'
    coralreef = '127.0.0.1:7794'
    jsonrpc   = 'newline-delimited JSON-RPC 2.0'
    basalt_gpu = 'http://127.0.0.1:18080/v1'
  }
  pcie = @{
    law = 'Basalt MoE · hot experts on 5090 · cold in system RAM · PCIe beats full-weight Ollama for heavy act'
    lease = 'data/gut/gpu-lease.json'
    discovery = 'runtime/xdg/ecoPrimals/basalt-polaris.json'
  }
  env = @{
    BARRACUDA_SHADER_COMPILER_ADDR = $env:BARRACUDA_SHADER_COMPILER_ADDR
    BARRACUDA_DISPATCH_ADDR = $env:BARRACUDA_DISPATCH_ADDR
    BARRACUDA_GPU_ADAPTER = $env:BARRACUDA_GPU_ADAPTER
    XDG_RUNTIME_DIR = $env:XDG_RUNTIME_DIR
  }
  discovery = $eco
  nodes = $nodeStatus
  mouths = $organs
  started = $started
}

$listening = @($nodeStatus.Values | Where-Object { $_.listening }).Count
$facade.ok = ($listening -ge 2) -and ($organs.polaris_tongue.ok -or $organs.fleet_spine.ok -or $organs.atomic_mouth.ok -or $organs.basalt_gpu.ok)

$out = Join-Path $logDir 'node-atomic-polaris.json'
$facadePath = Join-Path $logDir 'node-atomic-facade.json'
$facade | ConvertTo-Json -Depth 8 | Set-Content $out -Encoding utf8
$facade | ConvertTo-Json -Depth 8 | Set-Content $facadePath -Encoding utf8
# Mirror tip for clients (Node JSON-RPC + Basalt GPU OpenAI tip)
@(
  'basalt=http://127.0.0.1:18080/v1 (GPU · qwen3.6 NVFP4 · PCIe MoE)',
  'node=jsonrpc://127.0.0.1:7793 (barra) · peers 7792/7794',
  'law=NODE compute · BASALT GPU tongue · Ollama optional light · one heavy lease'
) | Set-Content (Join-Path $Repo 'runtime\gaia-node-atomic-tip.txt') -Encoding utf8

Write-Host "stamp → $out"
Write-Host "facade → $facadePath"
Write-Host "=== NODE ATOMIC READY (listening=$listening/3) ==="

if ($Persist) {
  $persist = Join-Path $Repo 'scripts\gaian\node-atomic-persist-polaris.ps1'
  if (Test-Path $persist) {
    Write-Host '=== PERSIST (ScheduledTask + watchdog) ==='
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $persist
  }
}

exit $(if ($facade.ok) { 0 } else { 1 })
