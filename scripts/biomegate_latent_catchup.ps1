# biomeGate latent memory catch-up — run after desk power-cycle / new chat
# Forge (desk) is volatile. Heart (biomegate) + GitHub genome are durable.
$ErrorActionPreference = "Continue"
$GAIA = if ($env:GAIA_ROOT) { $env:GAIA_ROOT } else { "c:\Users\mokke\Desktop\Gaia" }
$mem = Join-Path $GAIA "gates\biomegate\latent-memory"
New-Item -ItemType Directory -Force -Path $mem | Out-Null
Write-Host "=== LATENT CATCH-UP from biomegate ==="
ssh -o BatchMode=yes -o ConnectTimeout=12 biomegate "hostname; uptime -p; who -b" | Tee-Object "$mem\vitals-boot.txt"
scp -o BatchMode=yes biomegate:/opt/Gaia/data/gut/biomegate-loop-closed.json "$mem\" 2>$null
scp -o BatchMode=yes biomegate:/opt/biomeOS/HEART.json "$mem\" 2>$null
scp -o BatchMode=yes biomegate:/opt/Gaia/ingested/blisspixel/INDEX.json "$mem\blisspixel-INDEX.json" 2>$null
ssh -o BatchMode=yes biomegate "systemctl is-active biomeos-beardog biomeos-songbird biomeos-nestgate biomeos-squirrel biomeos-toadstool biomeos-loamspine biomeos-rhizocrypt biomeos-sweetgrass ollama" | Tee-Object "$mem\services.txt"
ssh -o BatchMode=yes biomegate "ls /opt/biomeOS/primals; echo ---; ls -d /opt/Gaia/ingested/blisspixel/*/ 2>/dev/null | wc -l; du -sh /opt/Gaia /opt/biomeOS" | Tee-Object "$mem\primals.txt"
# WAN genome
Push-Location (Join-Path $GAIA "gates\biomegate")
if (Test-Path .git) {
  git fetch origin main 2>&1 | Select-Object -Last 3
  git log -1 --oneline origin/main 2>$null
}
Pop-Location
Write-Host "=== DONE · memory at $mem ==="
if (Test-Path "$mem\biomegate-loop-closed.json") {
  Get-Content "$mem\biomegate-loop-closed.json" | Select-Object -First 20
}
