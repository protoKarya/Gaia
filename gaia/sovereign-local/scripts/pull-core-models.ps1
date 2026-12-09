# Pull validated core nest tags (weights not in git).
# Usage: powershell -File gaia/sovereign-local/scripts/pull-core-models.ps1 [-Minimal]
param([switch]$Minimal)
$ErrorActionPreference = 'Stop'

$core = @(
  'nomic-embed-text',
  'mxbai-embed-large',
  'qwen3:8b'
)
$coding = @(
  'qwen3.6:35b-a3b',
  'qwen4:35b-a3b'
)

$tags = if ($Minimal) { $core } else { $core + $coding }
Write-Host "pulling $($tags.Count) tags (OLLAMA_MODELS=$($env:OLLAMA_MODELS))"
foreach ($t in $tags) {
  Write-Host "==> ollama pull $t"
  ollama pull $t
}
ollama list
Write-Host 'done · prefer qwen3.6 for fast coding; qwen4 for agent tasks'
