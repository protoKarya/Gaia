#!/bin/bash
set -e
systemctl stop gaia-hud
sleep 1
python3 /tmp/patch-hud-v99.py
systemctl start gaia-hud
sleep 2
systemctl is-active gaia-hud
curl -sS -m 8 -H 'Host: nestgate.io' http://127.0.0.1/play | grep -oE 'numinous-play.js\?v=[0-9]+' | head
grep -c 'hot-swap\|pregenStub\|swapRoom' /opt/Gaia/static/js/redox/emitted/numinous-play.js
