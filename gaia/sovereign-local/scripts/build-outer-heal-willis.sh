#!/usr/bin/env bash
set -euo pipefail
export PATH="/root/.cargo/bin:$PATH"
cd /opt/FORGE/ecoPrimals/outerMembrane
rustc --version
cargo build --release
install -m 755 target/release/outer-membrane /usr/local/bin/outer-membrane
systemctl daemon-reload
systemctl restart outer-membrane.service
sleep 2
systemctl is-active outer-membrane.service
curl -sS -H 'Accept: application/json' http://127.0.0.1:8105/api/outer/cf | head -c 800
echo
curl -sS -H 'Accept: application/json' http://127.0.0.1:8105/api/outer/cf/heal | head -c 2000
echo
