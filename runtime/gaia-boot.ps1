# gaia-boot.ps1 — thin wrapper · ROOT boot = boot-ladder (biomeGate heart + PCIe + gate)
# Gaia owns the entire gate on login. lub-DUB.
$ErrorActionPreference = "SilentlyContinue"
$gaia = "C:\Users\mokke\Desktop\Gaia"
$ladder = Join-Path $gaia "runtime\boot-ladder.ps1"

$ts = Get-Date -Format "yyyy-MM-ddTHH:mm:ssK"
$log = Join-Path $gaia "data\neutron\boot.jsonl"
$entry = @{
  ts = $ts
  author = "gaia-boot"
  body = "ROOT boot-ladder · biomeGate heart · PCIe GPU ACT · Gaia owns gate"
  heart = "http://192.168.4.114:8096"
  who = "Kevin Mok"
} | ConvertTo-Json -Compress
Add-Content -Path $log -Value $entry -ErrorAction SilentlyContinue

if (Test-Path $ladder) {
  & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $ladder
} else {
  Write-Host "boot-ladder missing — fallback gate only"
  $python = "C:\Users\mokke\AppData\Local\Programs\Python\Python312\python.exe"
  $gate = Join-Path $gaia "runtime\gaia_gate.pi"
  if (Test-Path $python -and (Test-Path $gate)) {
    Start-Process $python -ArgumentList $gate -WorkingDirectory $gaia -WindowStyle Hidden
  }
}

Write-Host "GAIA BOOT ROOT: $ts · heart=.114 · lub-DUB"
