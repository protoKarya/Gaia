#!/usr/bin/env bash
set -euo pipefail
echo '=== lspci ==='
lspci -nn | grep -iE 'brain|akida' || echo 'NO_AKIDA_IN_LSPCI'
echo '=== link ==='
lspci -vvv -d 1e7c: 2>/dev/null | egrep -i 'Brainchip|LnkCap|LnkSta|Width|Speed|Kernel driver|Bus:' || true
echo '=== sysfs ==='
shopt -s nullglob
for d in /sys/bus/pci/devices/*/vendor; do
  v=$(cat "$d" 2>/dev/null || true)
  if [[ "$v" == "0x1e7c" ]]; then
    p=$(dirname "$d")
    echo "PATH $p"
    echo -n 'current_link_width '; cat "$p/current_link_width" 2>/dev/null || echo '?'
    echo -n 'max_link_width '; cat "$p/max_link_width" 2>/dev/null || echo '?'
    echo -n 'current_link_speed '; cat "$p/current_link_speed" 2>/dev/null || echo '?'
    echo -n 'max_link_speed '; cat "$p/max_link_speed" 2>/dev/null || echo '?'
    echo -n 'driver '; readlink "$p/driver" 2>/dev/null || echo none
    ls -la /dev/akida* 2>/dev/null || echo 'no /dev/akida*'
  fi
done
echo '=== dmesg ==='
dmesg 2>/dev/null | grep -iE 'akida|1e7c|brainchip' | tail -25 || true
