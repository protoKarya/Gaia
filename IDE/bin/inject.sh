#!/usr/bin/env bash
# Inject Gaia IDE pack on any gate (Linux/macOS).
# Usage: ./inject.sh [--polaris 192.168.4.147] [--heart 192.168.4.114] [--start] [--force-lan]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
PACK="$(cd "$HERE/.." && pwd)"
READY="$PACK/ready"
POLARIS_IP="${POLARIS_IP:-192.168.4.147}"
HEART_IP="${HEART_IP:-192.168.4.114}"
START=0
FORCE_LAN=0
MODEL="gaia-tissue-code:2026-12-05"

while [ $# -gt 0 ]; do
  case "$1" in
    --polaris) POLARIS_IP="${2:?}"; shift 2 ;;
    --heart) HEART_IP="${2:?}"; shift 2 ;;
    --start) START=1; shift ;;
    --force-lan) FORCE_LAN=1; shift ;;
    *) echo "unknown: $1" >&2; exit 2 ;;
  esac
done

on_polaris=0
if [ "$FORCE_LAN" = 0 ]; then
  if command -v ip >/dev/null 2>&1; then
    ip -4 addr 2>/dev/null | grep -q " ${POLARIS_IP}/" && on_polaris=1 || true
  elif command -v ifconfig >/dev/null 2>&1; then
    ifconfig 2>/dev/null | grep -q "inet ${POLARIS_IP} " && on_polaris=1 || true
  fi
fi

if [ "$on_polaris" = 1 ]; then
  ATOMIC="http://127.0.0.1:7780/v1"
  FLEET_V1="http://127.0.0.1:11435/v1"
  FLEET_NATIVE="http://127.0.0.1:11435"
else
  ATOMIC="http://${POLARIS_IP}:7780/v1"
  FLEET_V1="http://${POLARIS_IP}:11435/v1"
  FLEET_NATIVE="http://${POLARIS_IP}:11435"
fi
HEART_V1="http://${HEART_IP}:11434/v1"
HEART_NATIVE="http://${HEART_IP}:11434"

echo "IDE inject · polaris=$POLARIS_IP on_polaris=$on_polaris"
echo "  ATOMIC=$ATOMIC"
echo "  FLEET_NATIVE=$FLEET_NATIVE"

# binary: prefer pack, else ~/.local/bin from crate install.sh
BIN_DIR="${XDG_BIN_HOME:-$HOME/.local/bin}"
mkdir -p "$BIN_DIR"
if [ -x "$HERE/gaia-ide" ]; then
  install -m 755 "$HERE/gaia-ide" "$BIN_DIR/gaia-ide"
  echo "bin → $BIN_DIR/gaia-ide (from pack)"
elif command -v gaia-ide >/dev/null 2>&1; then
  echo "bin → $(command -v gaia-ide) (already on PATH)"
else
  echo "NOTE: no unix gaia-ide in pack — build with primals/biomeOS/crates/gaia-ide/scripts/install.sh" >&2
fi

# Continue
mkdir -p "$HOME/.continue"
if [ "$on_polaris" = 1 ]; then
  sed "s/192\\.168\\.4\\.114/${HEART_IP}/g" "$READY/continue.atomic.json" > "$HOME/.continue/config.json"
else
  sed -e "s/192\\.168\\.4\\.147/${POLARIS_IP}/g" -e "s/192\\.168\\.4\\.114/${HEART_IP}/g" \
    "$READY/continue.lan.json" > "$HOME/.continue/config.json"
fi
echo "Continue → $HOME/.continue/config.json"

# Opilot / VS Code user settings (if present)
VS_USER="${VSCODE_USER_SETTINGS:-$HOME/.config/Code/User/settings.json}"
mkdir -p "$(dirname "$VS_USER")"
if [ -f "$VS_USER" ] && command -v python3 >/dev/null 2>&1; then
  python3 - "$VS_USER" "$FLEET_NATIVE" "$MODEL" <<'PY'
import json,sys
path,host,model=sys.argv[1:4]
try:
  data=json.load(open(path))
except Exception:
  data={}
data["opilot.host"]=host
data["opilot.completionModel"]=model
data["opilot.enableInlineCompletions"]=True
json.dump(data, open(path,"w"), indent=2)
print(f"Opilot → {path} host={host}")
PY
else
  mkdir -p "$(dirname "$VS_USER")"
  cat > "$VS_USER" <<EOF
{
  "opilot.host": "$FLEET_NATIVE",
  "opilot.completionModel": "$MODEL",
  "opilot.enableInlineCompletions": true
}
EOF
  echo "Opilot → $VS_USER host=$FLEET_NATIVE"
fi

# receipt
STAMP="${XDG_DATA_HOME:-$HOME/.local/share}/gaia/IDE"
mkdir -p "$STAMP"
cat > "$STAMP/inject-receipt.json" <<EOF
{"ok":true,"polaris":"$POLARIS_IP","onPolaris":$on_polaris,"atomic":"$ATOMIC","fleetNative":"$FLEET_NATIVE","heart":"$HEART_NATIVE","model":"$MODEL","gaiaIde":"http://127.0.0.1:3142"}
EOF

if [ "$START" = 1 ]; then
  export GAIA_IDE_OLLAMA="$FLEET_NATIVE" GAIA_IDE_BIND=127.0.0.1 GAIA_IDE_PORT=3142 GAIA_IDE_NO_BROWSER=1
  if [ -x "$HERE/start-ide.sh" ]; then
    "$HERE/start-ide.sh"
  elif command -v gaia-ide >/dev/null 2>&1; then
    nohup gaia-ide >/tmp/gaia-ide.inject.log 2>&1 &
    echo "gaia-ide started pid $!"
  fi
fi

echo "DONE · gate IDE ready"
