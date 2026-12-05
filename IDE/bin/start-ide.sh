#!/usr/bin/env bash
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
export GAIA_IDE_BIND="${GAIA_IDE_BIND:-127.0.0.1}"
export GAIA_IDE_PORT="${GAIA_IDE_PORT:-3142}"
export GAIA_IDE_OLLAMA="${GAIA_IDE_OLLAMA:-http://127.0.0.1:11435}"
export GAIA_IDE_NO_BROWSER="${GAIA_IDE_NO_BROWSER:-1}"
EXE=""
if [ -x "$HERE/gaia-ide" ]; then EXE="$HERE/gaia-ide"
elif [ -x "${XDG_BIN_HOME:-$HOME/.local/bin}/gaia-ide" ]; then EXE="${XDG_BIN_HOME:-$HOME/.local/bin}/gaia-ide"
elif command -v gaia-ide >/dev/null 2>&1; then EXE="$(command -v gaia-ide)"
else echo "gaia-ide not found — run inject.sh or crates/gaia-ide/scripts/install.sh" >&2; exit 1
fi
# stop prior on port
if command -v fuser >/dev/null 2>&1; then fuser -k "${GAIA_IDE_PORT}/tcp" 2>/dev/null || true; fi
nohup "$EXE" >/tmp/gaia-ide.log 2>&1 &
sleep 1
echo "gaia-ide LIVE http://${GAIA_IDE_BIND}:${GAIA_IDE_PORT}/ ollama=$GAIA_IDE_OLLAMA"
