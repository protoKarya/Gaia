#!/bin/sh
set -e
export PATH=/root/.cargo/bin:/opt/cargo/bin:/usr/bin:/bin
export CARGO_HOME=/opt/cargo
export RUSTUP_HOME=/opt/rustup
SRC=/tmp/sense-stamp
cp -f "$SRC/campfire_travel.rs" /opt/Gaia/primals/gaia-hud-rs/src/campfire_travel.rs
cp -f "$SRC/rain_flow.rs" /opt/Gaia/primals/gaia-hud-rs/src/rain_flow.rs
cp -f "$SRC/gate_thymus.rs" /opt/Gaia/primals/gaia-hud-rs/src/gate_thymus.rs
cp -f "$SRC/main.rs" /opt/Gaia/primals/gaia-hud-rs/src/main.rs
cp -f "$SRC/corpus_paint.rs" /opt/Gaia/primals/gaia-hud-rs/src/corpus_paint.rs
cp -f "$SRC/zola_hugo_live.rs" /opt/Gaia/primals/gaia-hud-rs/src/zola_hugo_live.rs
cp -f "$SRC/campfire-stories.js" /opt/Gaia/static/js/redox/campfire-stories.js
cd /opt/Gaia/primals/gaia-hud-rs
cargo build --release --target-dir /tmp/gaia-hud-sense
systemctl stop gaia-hud
cp -f /tmp/gaia-hud-sense/release/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
systemctl start gaia-hud
scp -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12 \
  /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud /opt/Gaia/static/js/redox/campfire-stories.js \
  root@2.28.141.35:/tmp/ || true
ssh -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12 root@2.28.141.35 \
  'mkdir -p /opt/Gaia/static/js/redox /opt/Gaia/primals/gaia-hud-rs/target/release; cp -f /tmp/campfire-stories.js /opt/Gaia/static/js/redox/campfire-stories.js; systemctl stop gaia-hud; cp -f /tmp/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud; cp -f /tmp/gaia-hud /usr/local/bin/gaia-hud 2>/dev/null || true; systemctl start gaia-hud; systemctl is-active gaia-hud' || true
sleep 1
systemctl is-active gaia-hud
python3 /tmp/sense-stamp/travel_probe.py
