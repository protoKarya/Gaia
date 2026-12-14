#!/usr/bin/env bash
# Stamp flyBrain · compound eye HUD on a seat that already has /opt/Gaia
set -euo pipefail
export PATH="${HOME}/.cargo/bin:/root/.cargo/bin:/usr/local/cargo/bin:${PATH}"
ROOT="${GAIA_ROOT:-/opt/Gaia}"
cd "$ROOT/primals/gaia-hud-rs"

echo "=== stamp fly HUD @ $(hostname) ==="
echo "living_shells=$(wc -c < src/living_shells.rs) fly=$(grep -c fly-compound src/living_shells.rs || true)"
test -f "$ROOT/static/js/redox/emitted/compound-eye.js"
test -f "$ROOT/data/gut/flybrain-hud-eyeball.json"

if ! command -v cargo >/dev/null 2>&1; then
  echo "ERROR: cargo missing"
  exit 2
fi

cargo build --release 2>&1 | tail -30
BIN="$ROOT/primals/gaia-hud-rs/target/release/gaia-hud"
test -x "$BIN"
install -m 755 "$BIN" /usr/local/bin/gaia-hud 2>/dev/null || true

# restart service (user or system)
if systemctl --user is-enabled gaia-hud >/dev/null 2>&1 || systemctl --user is-active gaia-hud >/dev/null 2>&1; then
  systemctl --user daemon-reload || true
  systemctl --user restart gaia-hud
  sleep 1
  systemctl --user is-active gaia-hud
elif systemctl is-active gaia-hud >/dev/null 2>&1 || systemctl list-unit-files gaia-hud.service >/dev/null 2>&1; then
  systemctl daemon-reload || true
  systemctl restart gaia-hud
  sleep 1
  systemctl is-active gaia-hud
else
  echo "WARN: no gaia-hud unit — binary stamped only"
fi

# local prove
for url in /senses /flybrain /static/js/redox/emitted/compound-eye.js /data/gut/flybrain-hud-eyeball.json; do
  code=$(curl -sS -m 6 -o /tmp/flyprove.out -w "%{http_code}" -H "Host: hud.primals.eco" "http://127.0.0.1:8095${url}" || echo ERR)
  echo "prove ${url} -> ${code}"
done
grep -E "fly-compound|COMPOUND EYE|compound-eye|flyBrain|nestgate.io=fly" /tmp/flyprove.out | head -5 || true
# senses body check
curl -sS -m 6 -H "Host: hud.primals.eco" http://127.0.0.1:8095/senses | grep -c fly-compound || true
curl -sS -m 6 -H "Host: hud.primals.eco" http://127.0.0.1:8095/flybrain | grep -c fb-body || true
echo DONE
