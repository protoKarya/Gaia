# Gaia · Northgate GPU lease helper (draft UX for GPU_LEASE_PROTOCOL.md)
param(
  [ValidateSet("status", "acquire", "release")]
  [string]$Action = "status",
  [ValidateSet("idle", "basalt", "infernix", "ollama-large", "comfy", "game")]
  [string]$Seat = "idle",
  [string]$Gut = "N:\Gaia\data\gut\gpu-lease.json"
)

$ErrorActionPreference = "Stop"

function Get-Gpu {
  (nvidia-smi --query-gpu=memory.used,memory.free,utilization.gpu,temperature.gpu,power.draw --format=csv,noheader).Trim()
}

function Get-Listeners {
  $ports = @{ 18080 = "basalt"; 18081 = "infernix"; 11434 = "ollama"; 8188 = "comfy" }
  $out = @{}
  foreach ($p in $ports.Keys) {
    $c = Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($c) { $out[$ports[$p]] = $c.OwningProcess }
  }
  $out
}

function Write-Lease($holder, $note) {
  $dir = Split-Path $Gut -Parent
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  $obj = [ordered]@{
    gpu       = "RTX 5090"
    holder    = $holder
    since     = (Get-Date).ToUniversalTime().ToString("o")
    note      = $note
    vram      = Get-Gpu
    listeners = Get-Listeners
  }
  ($obj | ConvertTo-Json -Depth 5) | Set-Content -Path $Gut -Encoding utf8
  Write-Host ($obj | ConvertTo-Json -Depth 5)
}

switch ($Action) {
  "status" {
    Write-Host "gpu: $(Get-Gpu)"
    $L = Get-Listeners
    if ($L.Count) { $L.GetEnumerator() | ForEach-Object { Write-Host "listen $($_.Key) pid=$($_.Value)" } }
    else { Write-Host "listen: none of 18080/18081/11434/8188" }
    if (Test-Path $Gut) { Write-Host "gut: $Gut"; Get-Content $Gut }
    else { Write-Host "gut: (none yet)" }
  }
  "acquire" {
    $L = Get-Listeners
    $heavy = @("basalt", "infernix", "comfy") | Where-Object { $L.ContainsKey($_) }
    if ($Seat -in @("basalt", "infernix", "ollama-large", "comfy", "game") -and $heavy.Count -gt 0 -and $Seat -notin $heavy) {
      Write-Host "GPU_LEASE_HELD_BY=$($heavy -join ',')"
      Write-Host "Release first, or status for detail."
      exit 2
    }
    Write-Lease $Seat "acquired via gpu-lease.ps1"
  }
  "release" {
    Write-Lease "idle" "released via gpu-lease.ps1 (does not kill processes — stop engines yourself)"
  }
}
