#!/usr/bin/env bash
# Pull validated core nest tags (weights not in git).
# Usage: bash gaia/sovereign-local/scripts/pull-core-models.sh [--minimal]
set -euo pipefail
MINIMAL=0
[[ "${1:-}" == "--minimal" ]] && MINIMAL=1

core=(nomic-embed-text mxbai-embed-large qwen3:8b)
coding=(qwen3.6:35b-a3b qwen4:35b-a3b)

if [[ "$MINIMAL" -eq 1 ]]; then
  tags=("${core[@]}")
else
  tags=("${core[@]}" "${coding[@]}")
fi

echo "pulling ${#tags[@]} tags (OLLAMA_MODELS=${OLLAMA_MODELS:-default})"
for t in "${tags[@]}"; do
  echo "==> ollama pull $t"
  ollama pull "$t"
done
ollama list
echo "done · prefer qwen3.6 for fast coding; qwen4 for agent tasks"
