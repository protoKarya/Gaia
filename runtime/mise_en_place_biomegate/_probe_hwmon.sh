#!/bin/bash
set -euo pipefail
echo HOST=$(hostname)
for d in /sys/class/hwmon/hwmon*; do
  name=$(cat "$d/name" 2>/dev/null || echo '?')
  echo "==== $(basename "$d") name=$name"
  ls -1 "$d"/pwm* "$d"/fan*_input 2>/dev/null || true
done
echo '--- writable pwms ---'
find /sys/class/hwmon -name 'pwm[0-9]' -writable 2>/dev/null || true
