#!/usr/bin/env bash
set -euo pipefail
echo "=== eastGate Akida why-it-works dump ==="
hostname; uname -r
echo "--- device ---"
lspci -nn -d 1e7c:
BDF=$(lspci -n -d 1e7c: | awk '{print $1}' | head -1)
echo "BDF=$BDF"
lspci -nnvvv -s "$BDF" | head -100
echo "--- parent bridge ---"
# walk up sysfs
DEV=/sys/bus/pci/devices/0000:$BDF
[ -e "$DEV" ] || DEV=/sys/bus/pci/devices/$BDF
echo "sysfs=$DEV"
readlink -f "$DEV" || true
PARENT=$(dirname "$(readlink -f "$DEV")")
echo "parent_dir=$PARENT"
# physfn / upstream
for u in "$DEV"/../; do ls -d "$DEV"/.. 2>/dev/null; done
python3 - <<'PY'
import pathlib, os
bdf=os.environ.get("BDF","")
# find device
cands=list(pathlib.Path("/sys/bus/pci/devices").glob("*1e7c*"))
# vendor match
root=pathlib.Path("/sys/bus/pci/devices")
dev=None
for d in root.iterdir():
    v=(d/"vendor").read_text().strip() if (d/"vendor").exists() else ""
    if v=="0x1e7c":
        dev=d; break
print("dev", dev)
if not dev: raise SystemExit(0)
# parent is the directory name before last in realpath of device symlink? use uevent PARENT?
# In sysfs, device's parent is .. of the device if under a bridge
parent=dev.parent
# Actually PCI devices are flat under /sys/bus/pci/devices; use 'device' subsystem tree
# Prefer: readlink of /sys/bus/pci/devices/BDF -> ../../../devices/pci0000:00/.../BDF
rp=dev.resolve()
print("realpath", rp)
parts=list(rp.parts)
# find pci bridge parent = previous 0000:xx:yy.z in path
pci_parts=[p for p in parts if p.startswith("0000:")]
print("pci_chain", pci_parts)
if len(pci_parts)>=2:
    parent_bdf=pci_parts[-2]
    print("parent_bdf", parent_bdf)
print("enable", (dev/"enable").read_text().strip())
print("irq", (dev/"irq").read_text().strip())
for name in ("current_link_speed","current_link_width","max_link_speed","max_link_width","numa_node","local_cpulist"):
    p=dev/name
    if p.exists():
        print(name, p.read_text().strip())
print("resource:")
print((dev/"resource").read_text())
drv=(dev/"driver")
if drv.exists():
    print("driver", drv.resolve().name)
PY
echo "--- Above 4G / BAR ---"
cat /sys/bus/pci/devices/*/vendor 2>/dev/null | head -0
python3 - <<'PY'
import pathlib
root=pathlib.Path("/sys/bus/pci/devices")
for d in root.iterdir():
    v=(d/"vendor").read_text().strip() if (d/"vendor").exists() else ""
    if v!="0x1e7c": continue
    for line in (d/"resource").read_text().splitlines():
        a,b,f=line.split()[:3]
        start=int(a,16); end=int(b,16)
        if end>start:
            print(f"BAR {hex(start)}-{hex(end)} size={end-start+1} flags={f} above4g={start>=0x100000000}")
PY
echo "--- dmesg akida ---"
dmesg | grep -iE 'akida|1e7c|brain' | tail -30
echo "--- cmdline ---"
cat /proc/cmdline
echo DONE
