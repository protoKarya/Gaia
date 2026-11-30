#!/bin/sh
set -e
GAIA=/opt/Gaia
tar -xf /tmp/pack_faces.tar -C /tmp
cp /tmp/src/*.rs "$GAIA/primals/gaia-hud-rs/src/"
mkdir -p "$GAIA/static/js/redox" "$GAIA/static/css"
cp /tmp/js/*.js "$GAIA/static/js/redox/"
cp /tmp/css/*.css "$GAIA/static/css/"
cp /tmp/runtime/_stamp_faces.py "$GAIA/runtime/"
export PATH="/root/.cargo/bin:$PATH"
cd "$GAIA/primals/gaia-hud-rs"
sed -i 's/\r$//' src/host_faces.rs src/living_organs.rs src/main.rs src/seo_protocol.rs src/http_srv.rs
sed -i 's/\r$//' "$GAIA/static/js/redox/"*.js "$GAIA/static/css/phi-panels.css" "$GAIA/runtime/_stamp_faces.py"
cargo build --release
systemctl restart gaia-hud
sleep 2
python3 "$GAIA/runtime/_stamp_faces.py"
