#Requires -Version 5.1
$ErrorActionPreference = "Continue"
$Repo = Join-Path $env:USERPROFILE "Desktop\Gaia"
$Log = Join-Path $Repo "data\gut\diffusion-hf-ingest.log"
$BudgetGB = 250
function Log([string]$m){ $l="$(Get-Date -Format o) $m"; Add-Content $Log $l -Encoding utf8; Write-Host $l }
function DiffUsedGB {
  $sum=0L
  foreach ($root in @("N:\comfy\models","N:\forge\models")) {
    if (Test-Path $root) { $sum += (Get-ChildItem $root -Recurse -File -EA SilentlyContinue | Measure-Object Length -Sum).Sum }
  }
  return [math]::Round(($sum/1GB),1)
}
if (-not $env:HF_TOKEN) { if (Test-Path "N:\huggingface\token") { $env:HF_TOKEN=(Get-Content "N:\huggingface\token" -Raw).Trim() } }
$env:HUGGING_FACE_HUB_TOKEN=$env:HF_TOKEN
$env:HF_HOME="N:\huggingface"
$hf=(Get-Command hf -EA SilentlyContinue).Source
if (-not $hf) { Log "FATAL no hf"; exit 1 }
if (-not $env:HF_TOKEN) { Log "FATAL no token"; exit 1 }
$ckpt="N:\comfy\models\checkpoints"; $unet="N:\comfy\models\unet"; $vae="N:\comfy\models\vae"; $te="N:\comfy\models\text_encoders"; $forge="N:\forge\models\Stable-diffusion"
foreach ($d in @($ckpt,$unet,$vae,$te,$forge,"N:\comfy\models\loras","N:\comfy\models\diffusion_models")) { New-Item -ItemType Directory -Force -Path $d | Out-Null }
$jobs=@(
  @{ repo="stabilityai/stable-diffusion-xl-base-1.0"; file="sd_xl_base_1.0.safetensors"; dest=$ckpt },
  @{ repo="stabilityai/stable-diffusion-xl-refiner-1.0"; file="sd_xl_refiner_1.0.safetensors"; dest=$ckpt },
  @{ repo="Comfy-Org/stable-diffusion-v1-5-archive"; file="v1-5-pruned-emaonly.safetensors"; dest=$ckpt },
  @{ repo="black-forest-labs/FLUX.1-schnell"; file="flux1-schnell.safetensors"; dest=$unet },
  @{ repo="black-forest-labs/FLUX.1-schnell"; file="ae.safetensors"; dest=$vae },
  @{ repo="comfyanonymous/flux_text_encoders"; file="clip_l.safetensors"; dest=$te },
  @{ repo="comfyanonymous/flux_text_encoders"; file="t5xxl_fp8_e4m3fn.safetensors"; dest=$te }
)
Log "=== diffusion HF fill start used=$(DiffUsedGB)GB ==="
foreach ($j in $jobs) {
  $used=DiffUsedGB
  if ($used -ge ($BudgetGB*0.95)) { Log "BUDGET_STOP $used"; break }
  $out=Join-Path $j.dest $j.file
  if ((Test-Path $out) -and ((Get-Item $out).Length -gt 50MB)) { Log "HAVE $($j.file)"; continue }
  Log "HF_GET $($j.repo) $($j.file)"
  $err=Join-Path $Repo ("data\gut\hf-" + $j.file + ".err")
  $outlog=Join-Path $Repo ("data\gut\hf-" + $j.file + ".out")
  $p=Start-Process -FilePath $hf -ArgumentList @("download",$j.repo,"--include",$j.file,"--local-dir",$j.dest) -Wait -PassThru -NoNewWindow -RedirectStandardOutput $outlog -RedirectStandardError $err
  Log "HF_EXIT $($j.file) code=$($p.ExitCode) used=$(DiffUsedGB)GB"
}
foreach ($name in @("sd_xl_base_1.0.safetensors","v1-5-pruned-emaonly.safetensors","realisticVisionV51_v51VAE.safetensors")) {
  $src=Join-Path $ckpt $name; $dst=Join-Path $forge $name
  if ((Test-Path $src) -and -not (Test-Path $dst)) {
    New-Item -ItemType HardLink -Path $dst -Target $src -EA SilentlyContinue | Out-Null
    if (-not (Test-Path $dst)) { Copy-Item $src $dst -Force }
    Log "FORGE_LINK $name"
  }
}
Log "=== diffusion wave done used=$(DiffUsedGB)GB ==="
