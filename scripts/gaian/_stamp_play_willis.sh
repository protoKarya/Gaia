#!/bin/bash
set -eu
ROOT=/opt/Gaia
cd "$ROOT/primals/gaia-hud-rs"
export PATH="$HOME/.cargo/bin:/root/.cargo/bin:$PATH"
echo "=== rebuild gaia-hud (play cache) ==="
cargo build --release 2>&1 | tail -20
install -m 755 target/release/gaia-hud /usr/local/bin/gaia-hud || true
systemctl restart gaia-hud
sleep 2
systemctl is-active gaia-hud
echo "=== prove cache header ==="
curl -sSI -H 'Host: nestgate.io' 'http://127.0.0.1:8095/play?embed=1' | tr -d '\r' | grep -iE 'HTTP/|Cache-Control|Content-Length'
echo "=== prove markers ==="
bash /tmp/_prove_play_willis.sh
