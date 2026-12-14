#!/usr/bin/env bash
set -eu
cp -f /tmp/hud_version.rs /tmp/main.rs /tmp/gate_thymus.rs /opt/Gaia/primals/gaia-hud-rs/src/
export PATH="${HOME}/.cargo/bin:/usr/local/cargo/bin:${PATH}"
cd /opt/Gaia/primals/gaia-hud-rs
export GAIA_HUD_GIT_SHA="${GAIA_HUD_GIT_SHA:-730054099}"
export GAIA_HUD_BUILT_AT="${GAIA_HUD_BUILT_AT:-2026-12-13T21:18:00Z}"
export GAIA_HUD_SEAT="${GAIA_HUD_SEAT:-willisSyd}"
echo "building sha=${GAIA_HUD_GIT_SHA}"
cargo build --release
ls -la target/release/gaia-hud
