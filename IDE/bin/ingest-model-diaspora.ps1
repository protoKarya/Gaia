#Requires -Version 5.1
# Budget-gated hobbyist model fill onto N:\ollama\models
$ErrorActionPreference = 'Continue'
$env:OLLAMA_MODELS = 'N:\ollama\models'
$env:OLLAMA_HOST = '127.0.0.1:11434'
$ollama = 'C:\Users\mokke\AppData\Local\Programs\Ollama\ollama.exe'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$Log = Join-Path $Repo 'data\gut\model-diaspora-ingest.log'

function Log([string]$m) {
  $l = "$(Get-Date -Format o) $m"
  Add-Content -Path $Log -Value $l -Encoding utf8
  Write-Host $l
}

function UsedGB {
  $sum = (Get-ChildItem 'N:\ollama\models\blobs' -File -ErrorAction SilentlyContinue |
    Measure-Object Length -Sum).Sum
  return [math]::Round(($sum / 1GB), 1)
}

$budget = 745.5
# Wide local use-cases: coding agents → vision → chat → embed (deprecate Cursor API over time)
$tags = @(
  # coding / agents (Cline + GaiaIDE)
  'qwen3.8:27b',
  'laguna-xs-2.1',
  'devstral-small-2',
  'qwen3.6:35b',
  'gpt-oss:20b',
  'ornith-1.5:35b',
  'qwen3-coder',
  'qwen2.5-coder:14b',
  'qwen2.5-coder:32b',
  'codestral:22b',
  'flint:40b',
  'deepseek-coder-v2:16b',
  # vision (screen / OCR / photo → local, not cloud)
  'qwen3-vl:8b',
  'qwen3-vl:4b',
  'minicpm-v',
  'glm-ocr',
  # general chat / reason (Cursor chat substitute)
  'qwen3:14b',
  'llama3.2:3b',
  'gemma3:12b',
  'phi4',
  # embed / retrieval
  'nomic-embed-text',
  'mxbai-embed-large'
)

Log "=== CLEAN sequential fill start used=$(UsedGB)GB ==="

foreach ($t in $tags) {
  $u = UsedGB
  if ($u -ge ($budget * 0.95)) {
    Log "BUDGET_STOP used=$u"
    break
  }
  $have = @(& $ollama list 2>$null | Select-Object -Skip 1 | ForEach-Object { ($_ -split '\s+')[0] })
  if ($have -contains $t) {
    Log "HAVE $t"
    continue
  }
  Log "PULL_START $t used=${u}GB"
  $p = Start-Process -FilePath $ollama -ArgumentList @('pull', $t) -PassThru -NoNewWindow -Wait
  Log "PULL_END $t exit=$($p.ExitCode) used=$(UsedGB)GB"
  Start-Sleep -Seconds 2
}

Log "=== FILL WAVE DONE used=$(UsedGB)GB — next: dogfood 5090 then biomegate inject ==="
& $ollama list | ForEach-Object { Log $_ }
