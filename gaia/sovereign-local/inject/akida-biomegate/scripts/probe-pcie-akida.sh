#!/usr/bin/env bash
# Gaia — deep PCIe probe for Akida seat (biomeGate / eastGate)
set -euo pipefail
echo "=== HOST ==="
hostname; uname -r; uptime; who -b 2>/dev/null || true
echo "=== DMI ==="
cat /sys/class/dmi/id/board_name 2>/dev/null || true
cat /sys/class/dmi/id/product_name 2>/dev/null || true
cat /sys/class/dmi/id/bios_version 2>/dev/null || true
echo "=== CMDLINE ==="
cat /proc/cmdline
echo "=== AKIDA / 1e7c ==="
lspci -nn -d 1e7c: || echo "NO_1E7C"
lspci -nnvvv -d 1e7c: 2>/dev/null | head -140 || true
echo "=== PHYSICAL SLOTS (all devices reporting Physical Slot) ==="
lspci -vv 2>/dev/null | awk '
  /^[0-9a-f]+:/ { dev=$0 }
  /Physical Slot:/ { print dev; print "  "$0 }
'
echo "=== CO-PROC / UNKNOWN / NEW ==="
lspci -nn | grep -iE 'co-processor|0b40|ffff|brain|akida' || echo none
echo "=== ROOT PORTS WITH PresDet ==="
for d in /sys/bus/pci/devices/*/slot; do
  [ -e "$d" ] || continue
  echo "$(dirname "$d") slot=$(cat "$d")"
done 2>/dev/null | head -40
echo "=== IOMMU groups sample ==="
dmesg 2>/dev/null | grep -iE 'iommu|AMD-Vi' | head -20 || true
echo "=== AER / link train noise ==="
dmesg 2>/dev/null | grep -iE 'AER|link down|Failed to check|not training|PCIe Bus Error|dllp| Surprise' | tail -40 || true
echo "=== Above-4G hint (64-bit BAR windows on bridges) ==="
lspci -nnvvv 2>/dev/null | awk '
  /^[0-9a-f].*PCI bridge/ { br=$0; keep=1; next }
  keep && /Prefetchable memory behind bridge:/ {
    print br; print "  "$0; keep=0
  }
' | head -40
echo "=== DEVNODES / MOD ==="
ls -la /dev/akida* 2>/dev/null || echo NO_DEV
lsmod | grep -i akida || echo NO_MOD
echo "=== PACK KO vs running kernel ==="
K=$(uname -r)
echo "running=$K"
ls -la /root/akida-inject/ko 2>/dev/null || true
modinfo /root/akida-inject/ko/akida-pcie.ko.eastgate-7.2.15 2>/dev/null | grep -E 'filename|vermagic|version' || true
echo "=== DONE ==="
