#!/bin/bash
# Build gaia-hud on this host and restart :8095. LF only.
set -eu
ROOT=/opt/Gaia
cd "$ROOT/primals/gaia-hud-rs"
export PATH="/home/eastgate/.cargo/bin:/root/.cargo/bin:$HOME/.cargo/bin:/usr/local/cargo/bin:$PATH"
echo "=== wave-h markers ==="
grep -c gaia_session src/main.rs
test -f src/gaia_session.rs
test -f src/science_workspace.rs
echo "=== cargo build ==="
cargo build --release 2>&1 | tail -15
BIN="$ROOT/primals/gaia-hud-rs/target/release/gaia-hud"
test -x "$BIN"
install -m 755 "$BIN" /usr/local/bin/gaia-hud || true
if systemctl is-active gaia-hud >/dev/null 2>&1; then
  systemctl restart gaia-hud
elif systemctl --user is-active gaia-hud >/dev/null 2>&1; then
  systemctl --user restart gaia-hud
else
  pkill -f '/opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud' || true
  sleep 1
  nohup "$BIN" --bind 0.0.0.0 --port 8095 --repo "$ROOT" >/tmp/gaia-hud.log 2>&1 &
fi
sleep 2
ss -tlnp | grep 8095 || true
echo "=== prove ==="
curl -sS -m 8 -o /dev/null -w "local_ai=%{http_code}\n" http://127.0.0.1:8095/api/local-ai
curl -sS -m 8 http://127.0.0.1:8095/api/local-ai | head -c 220
echo
curl -sS -m 8 -o /dev/null -w "science=%{http_code}\n" http://127.0.0.1:8095/api/science/workspace
echo DONE
