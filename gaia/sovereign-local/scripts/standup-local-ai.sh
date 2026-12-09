#!/usr/bin/env bash
# Stand up Gaia local AI on this machine (any Linux gate).
# Usage: bash gaia/sovereign-local/scripts/standup-local-ai.sh
set -euo pipefail

find_root() {
  local here
  here="$(cd "$(dirname "$0")" && pwd)"
  for _ in 1 2 3 4 5 6 7 8; do
    if [[ -f "$here/ollama-fleet-proxy.py" && -d "$here/data/local-ai" ]]; then
      echo "$here"
      return 0
    fi
    here="$(dirname "$here")"
  done
  echo "Cannot find Gaia repo root (need ollama-fleet-proxy.py + data/local-ai)." >&2
  exit 2
}

ROOT="$(find_root)"
echo "== GAIA LOCAL AI STANDUP =="
echo "root=$ROOT"

if [[ -z "${OLLAMA_MODELS:-}" ]]; then
  if [[ -d "$HOME/.ollama/models" ]]; then
    export OLLAMA_MODELS="$HOME/.ollama/models"
  else
    export OLLAMA_MODELS="$HOME/.ollama/models"
    mkdir -p "$OLLAMA_MODELS"
  fi
fi
echo "OLLAMA_MODELS=$OLLAMA_MODELS"
export OLLAMA_HOST="${OLLAMA_HOST:-127.0.0.1:11434}"

if ! command -v ollama >/dev/null 2>&1; then
  echo "ERROR: ollama not on PATH. Install then re-run." >&2
  exit 2
fi

if ! curl -sf --max-time 2 "http://127.0.0.1:11434/api/tags" >/dev/null 2>&1; then
  echo "starting ollama serve :11434 ..."
  nohup ollama serve >/tmp/gaia-ollama-serve.log 2>&1 &
  sleep 3
else
  echo "ollama already listening :11434"
fi

if ! curl -sf --max-time 2 "http://127.0.0.1:11435/api/tags" >/dev/null 2>&1; then
  echo "starting fleet proxy :11435 ..."
  nohup python3 "$ROOT/ollama-fleet-proxy.py" >/tmp/gaia-fleet-proxy.log 2>&1 &
  sleep 2
else
  echo "fleet already listening :11435"
fi

echo
echo "smoke:"
echo -n "  local :11434 "
curl -sf --max-time 5 "http://127.0.0.1:11434/api/tags" | python3 -c "import sys,json; print('models',len(json.load(sys.stdin).get('models',[])))" || echo FAIL
echo -n "  fleet :11435 "
curl -sf --max-time 5 "http://127.0.0.1:11435/api/tags" | python3 -c "import sys,json; print('models',len(json.load(sys.stdin).get('models',[])))" || echo FAIL

echo
echo "OpenAI  http://127.0.0.1:11435/v1"
echo "Local   http://127.0.0.1:11434"
echo "Next    bash gaia/sovereign-local/scripts/pull-core-models.sh · see STANDUP.md"
