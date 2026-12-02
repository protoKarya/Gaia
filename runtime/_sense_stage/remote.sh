#!/bin/sh
set -e
export PATH=/root/.cargo/bin:/opt/cargo/bin:/usr/bin:/bin
export CARGO_HOME=/opt/cargo
export RUSTUP_HOME=/opt/rustup
SRC=/tmp/sense-stamp
cp -f "$SRC/http_srv.rs" /opt/Gaia/primals/gaia-hud-rs/src/http_srv.rs
cp -f "$SRC/rain_flow.rs" /opt/Gaia/primals/gaia-hud-rs/src/rain_flow.rs
cp -f "$SRC/skunky_ingest.rs" /opt/Gaia/primals/gaia-hud-rs/src/skunky_ingest.rs
cp -f "$SRC/gate_thymus.rs" /opt/Gaia/primals/gaia-hud-rs/src/gate_thymus.rs
cp -f "$SRC/corpus_paint.rs" /opt/Gaia/primals/gaia-hud-rs/src/corpus_paint.rs
cp -f "$SRC/zola_hugo_live.rs" /opt/Gaia/primals/gaia-hud-rs/src/zola_hugo_live.rs
cp -f "$SRC/campfire-stories.js" /opt/Gaia/static/js/redox/campfire-stories.js
cp -f "$SRC/vine-gossip-deck.js" /opt/Gaia/static/js/redox/vine-gossip-deck.js
cp -f "$SRC/server.rs" /opt/Gaia/gardens/dromedary/crates/dromedary-core/src/server.rs
cd /opt/Gaia/primals/gaia-hud-rs
cargo build --release --target-dir /tmp/gaia-hud-sense
systemctl stop gaia-hud
cp -f /tmp/gaia-hud-sense/release/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
systemctl start gaia-hud
cd /opt/Gaia/gardens/dromedary
cargo build --release --target-dir /tmp/drom-sense
systemctl stop gaia-dromedary
cp -f /tmp/drom-sense/release/dromedary /opt/Gaia/gardens/dromedary/target/release/dromedary
systemctl start gaia-dromedary
sleep 2
systemctl is-active gaia-hud
systemctl is-active gaia-dromedary
python3 /tmp/sense-stamp/probe.py
