#!/bin/bash
# Compare Akida presence/state on this host (run via ssh on each gate).
set -euo pipefail
echo "==== HOST=$(hostname) $(date -Is) ===="
hostname -I 2>/dev/null || true
echo '--- lspci 1e7c ---'
lspci -nn -d 1e7c: 2>/dev/null || true
lspci -nnvv -d 1e7c: 2>/dev/null | head -80 || true
echo '--- sysfs ---'
for d in /sys/bus/pci/devices/*; do
  [[ -f "$d/vendor" ]] || continue
  vend=$(cat "$d/vendor" 2>/dev/null || true)
  [[ "$vend" == "0x1e7c" ]] || continue
  dev=$(cat "$d/device")
  drv=none
  [[ -e "$d/driver" ]] && drv=$(basename "$(readlink -f "$d/driver")")
  echo "BDF=$(basename "$d") vend=$vend device=$dev driver=$drv"
  [[ -e "$d/iommu_group" ]] && echo "  iommu=$(basename "$(readlink -f "$d/iommu_group")")"
  [[ -f "$d/current_link_speed" ]] && echo "  link_speed=$(cat "$d/current_link_speed") width=$(cat "$d/current_link_width" 2>/dev/null)"
  [[ -f "$d/numa_node" ]] && echo "  numa=$(cat "$d/numa_node")"
  ls -la "$d/resource"* 2>/dev/null | head -10 || true
done
echo '--- vfio ---'
ls -la /dev/vfio/ 2>/dev/null || echo 'no /dev/vfio'
echo '--- /dev/akida ---'
ls -la /dev/akida* 2>/dev/null || echo 'no /dev/akida*'
echo '--- modules ---'
lsmod | grep -iE 'vfio|akida' || true
echo '--- dmesg akida/brain ---'
dmesg -T 2>/dev/null | grep -iE 'akida|brainchip|1e7c|bca1' | tail -20 || true
echo '--- rustChip ---'
find /home /opt /srv /root -maxdepth 5 -type d -name 'rustChip' 2>/dev/null | head
command -v cargo >/dev/null && cargo --version || echo 'no cargo'
echo DONE
