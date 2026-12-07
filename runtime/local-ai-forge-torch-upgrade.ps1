$ErrorActionPreference = 'Continue'
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -and $_.CommandLine -match 'webui_forge_cu121_torch231|launch\.py' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep 2
$py = 'C:\Users\mokke\Downloads\webui_forge_cu121_torch231\system\python\python.exe'
$log = "$env:TEMP\forge-torch-upgrade.log"
"START $(Get-Date -Format o)" | Set-Content $log
& $py -m pip install --upgrade torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128 *>> $log
& $py -c "import torch; print('NEW', torch.__version__, torch.version.cuda); print('cap', torch.cuda.get_device_capability(0)); x=torch.zeros(1,device='cuda'); print('cuda_tensor_ok', str(x.device))" *>> $log
Get-Content $log -Tail 40
