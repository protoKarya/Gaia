$ErrorActionPreference = 'Continue'
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -and $_.CommandLine -match 'webui_forge_cu121' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep 2
$Forge = 'C:\Users\mokke\Downloads\webui_forge_cu121_torch231'
Start-Process -FilePath "$Forge\run.bat" -WorkingDirectory $Forge -WindowStyle Normal
for ($i = 0; $i -lt 45; $i++) {
  Start-Sleep 3
  try {
    $null = Invoke-RestMethod 'http://127.0.0.1:7860/sdapi/v1/options' -TimeoutSec 3
    Write-Host "Forge up after $($i*3)s"
    $s = Invoke-RestMethod 'http://127.0.0.1:7860/sdapi/v1/scripts' -TimeoutSec 8
    Write-Host ("Gaia: " + ((@($s.txt2img) | Where-Object { $_ -match 'gaia' }) -join ', '))
    $gen = @{
      prompt = 'eardancer on exploding star, cinematic, cyberpunk'
      negative_prompt = 'blurry'
      steps = 8
      width = 512
      height = 512
      cfg_scale = 5
      sampler_name = 'Euler'
      seed = 1
    } | ConvertTo-Json
    $r = Invoke-RestMethod -Method POST -Uri 'http://127.0.0.1:7860/sdapi/v1/txt2img' -Body $gen -ContentType 'application/json' -TimeoutSec 180
    Write-Host ("GEN OK n=" + @($r.images).Count)
    exit 0
  } catch {
    Write-Host "wait $($i*3) :: $($_.Exception.Message)"
  }
}
Write-Host 'TIMEOUT — open Forge window manually'
exit 1
