#!/bin/bash
set -eu
echo '=== local embed headers ==='
curl -sSI -H 'Host: nestgate.io' 'http://127.0.0.1:8095/play?embed=1' | head -20
echo '=== dromedary unit ==='
systemctl cat gaia-dromedary 2>/dev/null | head -40 || true
echo '=== recent dromedary log ==='
journalctl -u gaia-dromedary -n 40 --no-pager 2>/dev/null | tail -25 || true
echo '=== search configs ==='
grep -RIn --include='*.toml' --include='*.json' --include='*.yml' --include='*.yaml' --include='*.conf' -E 'nestgate|8095|cache' /opt/Gaia/config /opt/Gaia/primals/dromedary /etc 2>/dev/null | head -50 || true
