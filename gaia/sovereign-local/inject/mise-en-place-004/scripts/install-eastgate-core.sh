#!/usr/bin/env bash
# Install core primals on eastGate from staging (idempotent, loopback-preferring).
# Does NOT touch Akida / Forgejo / existing membrane units unless --force-membrane.
set -euo pipefail
ROOT="${1:-$HOME/gaia-inject/mise-en-place-004/staging}"
BIN="$ROOT/primals-linux"
DEST="${GAIA_PRIMALS_DIR:-$HOME/.local/gaia/primals}"
mkdir -p "$DEST" "$HOME/.local/gaia/logs"

echo "== mise-en-place install =="
echo "from=$BIN dest=$DEST"

# Prefer newer staged bins
for p in nestgate squirrel beardog songbird loamspine sweetgrass rhizocrypt \
         barracuda coralreef skunkbat sourdough swarmvine bingocube biomeos petaltongue; do
  if [[ -f "$BIN/$p" ]]; then
    install -m 755 "$BIN/$p" "$DEST/$p"
    echo "installed $p"
  else
    echo "MISSING $p"
  fi
done

# toadstool / dromedary may be absent from pack
for p in toadstool dromedary; do
  if [[ -f "$BIN/$p" ]]; then
    install -m 755 "$BIN/$p" "$DEST/$p"
    echo "installed $p"
  else
    echo "SKIP $p (not in pack)"
  fi
done

export NESTGATE_FAMILY_ID="${NESTGATE_FAMILY_ID:-gaia}"
if [[ -z "${NESTGATE_JWT_SECRET:-}" ]]; then
  echo "WARN: set NESTGATE_JWT_SECRET before starting nestgate"
fi

# Start NestGate on loopback if not already listening
if ! ss -tln | awk '{print $4}' | grep -qE ':9500$'; then
  if [[ -n "${NESTGATE_JWT_SECRET:-}" ]]; then
    nohup "$DEST/nestgate" server --listen 127.0.0.1:9500 --dev \
      >"$HOME/.local/gaia/logs/nestgate.log" 2>&1 &
    echo "started nestgate :9500 pid=$!"
  else
    echo "skip nestgate start (no JWT)"
  fi
else
  echo "nestgate already UP :9500"
fi

# Squirrel loopback if down
if ! ss -tln | awk '{print $4}' | grep -qE ':7791$'; then
  export LOCAL_AI_ENDPOINT="${LOCAL_AI_ENDPOINT:-http://127.0.0.1:11436}"
  unset OPENROUTER_API_KEY || true
  nohup "$DEST/squirrel" server --port 7791 --bind 127.0.0.1 \
    >"$HOME/.local/gaia/logs/squirrel.log" 2>&1 &
  echo "started squirrel :7791 pid=$!"
else
  echo "squirrel already UP :7791"
fi

echo "== probe =="
for p in 9500 7791 11436 3000 8080 8443; do
  if ss -tln | awk '{print $4}' | grep -qE ":${p}$"; then echo UP $p; else echo DN $p; fi
done
echo DONE
