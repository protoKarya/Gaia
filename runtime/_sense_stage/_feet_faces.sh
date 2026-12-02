#!/bin/sh
set -e
# run on each face after binary+js+md land in /tmp
mkdir -p /opt/Gaia/bin /opt/Gaia/static/js/redox /opt/Gaia/whitePaper/attsi/non-anon
if [ -x /tmp/gaia-hud ]; then
  install -m 755 /tmp/gaia-hud /usr/local/bin/gaia-hud
  install -m 755 /tmp/gaia-hud /opt/Gaia/bin/gaia-hud
  if [ -d /opt/Gaia/primals/gaia-hud-rs/target/release ]; then
    install -m 755 /tmp/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
  fi
fi
systemctl restart gaia-hud
sleep 1
systemctl is-active gaia-hud
