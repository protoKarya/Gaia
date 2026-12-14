#!/usr/bin/env bash
# Truth-cut window A: retire fossil :8795, rebuild gaia-hud with /api/version, restart service.
# Do NOT peer-reduce or strip Syd tower in this same window.
set -eu

echo "=== fossil :8795 ==="
if ss -ltnp 2>/dev/null | grep -q ':8795'; then
  fpid=$(ss -ltnp | grep ':8795' | sed -n 's/.*pid=\([0-9]*\).*/\1/p' | head -1)
  echo "Killing fossil 8795 pid=${fpid}"
  kill "${fpid}" || true
  sleep 1
else
  echo "8795 not listening"
fi

echo "=== build ==="
export PATH="/root/.cargo/bin:/opt/rustup/toolchains/stable-x86_64-unknown-linux-gnu/bin:${PATH}"
SHA=$(git -C /opt/Gaia rev-parse --short HEAD 2>/dev/null || true)
if [ -z "${SHA}" ]; then SHA="730054099"; fi
BUILT=$(date -u +%Y-%m-%dT%H:%M:%SZ)
echo "cargo=$(command -v cargo)"
cd /opt/Gaia/primals/gaia-hud-rs
GAIA_HUD_GIT_SHA="${SHA}" GAIA_HUD_BUILT_AT="${BUILT}" GAIA_HUD_SEAT=willisSyd cargo build --release

echo "=== restart gaia-hud.service (:8095 only) ==="
systemctl restart gaia-hud
sleep 2
systemctl is-active gaia-hud
echo "=== version ==="
curl -sS -m 5 http://127.0.0.1:8095/api/version || true
echo
echo "=== ports ==="
ss -ltnp | grep -E '8095|8795' || echo '8795 gone'
echo "=== mem ==="
free -m | head -2
echo "SHA=${SHA} BUILT=${BUILT}"
