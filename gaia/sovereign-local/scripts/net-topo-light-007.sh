#!/usr/bin/env bash
# Read-only topology snapshot — safe while peer agents work biome
set -euo pipefail
echo "=== HOST $(hostname) ==="
ip -br addr
echo '--- route ---'
ip route
echo '--- neigh (reachable) ---'
ip neigh show | grep -E 'REACHABLE|STALE' | head -30 || true
echo '--- get paths ---'
ip route get 192.168.4.248 2>/dev/null || true
ip route get 192.168.4.114 2>/dev/null || true
ip route get 192.168.4.106 2>/dev/null || true
if command -v ethtool >/dev/null; then
  for i in enp67s0 enp3s0 eno1; do
    if ip link show "$i" >/dev/null 2>&1; then
      echo "--- ethtool $i ---"
      ethtool "$i" 2>/dev/null | egrep 'Speed|Duplex|Link detected' || true
    fi
  done
fi
