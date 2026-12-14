#!/usr/bin/env bash
set -euo pipefail
echo "=== host ==="
hostname
echo "=== dromedary memory ==="
systemctl show gaia-dromedary -p MemoryCurrent -p MemoryPeak -p NRestarts -p ActiveEnterTimestamp || true
echo "=== peers / routes ==="
grep -nE 'peer|upstream|route|listen|cache|worker|buffer|max_|HOLD|thin|8795|ollama|nucleus' /opt/Gaia/runtime/dromedary.vps.toml | head -100 || true
echo "=== top RSS ==="
ps aux --sort=-rss | head -12
echo "=== gaia-hud ==="
systemctl is-active gaia-hud 2>/dev/null || true
pgrep -a gaia-hud || true
echo "=== dromedary cmd ==="
pgrep -a dromedary || true
