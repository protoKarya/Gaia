#!/bin/sh
set -e
export PATH=/root/.cargo/bin:/opt/cargo/bin:/usr/bin:/bin
export CARGO_HOME=/opt/cargo RUSTUP_HOME=/opt/rustup
cd /opt/Gaia/primals/gaia-hud-rs
cargo build --release --target-dir /tmp/gaia-hud-build
install -m 755 /tmp/gaia-hud-build/release/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
install -m 755 /tmp/gaia-hud-build/release/gaia-hud /usr/local/bin/gaia-hud
install -m 755 /tmp/gaia-hud-build/release/gaia-hud /opt/Gaia/bin/gaia-hud
systemctl restart gaia-hud
sleep 1
python3 -c 'from urllib.request import Request,urlopen; b=urlopen(Request("http://127.0.0.1:8095/api/thymus/feet",headers={"Host":"kevin.primals.eco"}),timeout=8).read().decode(); print(b[:280])'
