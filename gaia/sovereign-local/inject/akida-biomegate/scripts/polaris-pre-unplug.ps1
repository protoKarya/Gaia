# Polaris pre-unplug checklist for AKD1000 transplant
$ErrorActionPreference = 'Continue'
Write-Host '== POLARIS AKIDA PRE-UNPLUG =='
Write-Host '1) Save work / quit Comfy if using same riser power domain'
Write-Host '2) Full Shutdown (not Restart) before opening case'
Write-Host ''
Write-Host '-- current PCI BrainChip scan --'
$hits = Get-CimInstance Win32_PnPEntity | Where-Object {
  $_.PNPDeviceID -match '1E7C|BCA1' -or $_.Name -match 'Akida|Brainchip'
}
if ($hits) { $hits | Format-List Name, Status, PNPDeviceID }
else { Write-Host 'No VEN_1E7C visible to Windows (card may still be physically present).' }
Write-Host ''
Write-Host '-- GPU present --'
nvidia-smi -L 2>$null
Write-Host ''
Write-Host 'When hardware moved to biomeGate, run biomegate-akida-bringup.sh there.'
Write-Host 'Pack: N:\Gaia\gaia\sovereign-local\inject\akida-biomegate\'
