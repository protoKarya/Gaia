#!/bin/sh
set -e
export PATH=/root/.cargo/bin:/opt/cargo/bin:/usr/bin:/bin
export CARGO_HOME=/opt/cargo
export RUSTUP_HOME=/opt/rustup
cp -f /tmp/sense-stamp/http_srv.rs /opt/Gaia/primals/gaia-hud-rs/src/http_srv.rs
cd /opt/Gaia/primals/gaia-hud-rs
cargo build --release --target-dir /tmp/gaia-hud-sense
systemctl stop gaia-hud
cp -f /tmp/gaia-hud-sense/release/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
systemctl start gaia-hud
scp -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12 \
  /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud root@2.28.141.35:/tmp/gaia-hud || true
ssh -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12 root@2.28.141.35 \
  'systemctl stop gaia-hud; cp -f /tmp/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud; cp -f /tmp/gaia-hud /usr/local/bin/gaia-hud 2>/dev/null || true; systemctl start gaia-hud; systemctl is-active gaia-hud' || true
systemctl is-active gaia-hud
