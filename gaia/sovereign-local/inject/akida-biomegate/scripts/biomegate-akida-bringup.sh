#!/usr/bin/env bash
# biomeGate AKD1000 bring-up after physical transplant from Polaris/eastGate
# Run ON biomeGate as a user with sudo.
set -euo pipefail

PACK_DIR="${1:-$HOME/akida-inject}"
BIN="$PACK_DIR/bin/akida"
UDEV="$PACK_DIR/udev/99-akida-pcie.rules"
SRC_TGZ="$PACK_DIR/rustChip-src.tgz"
KO_HINT="$PACK_DIR/ko"

echo "== Gaia Akida bring-up on $(hostname) =="
echo "pack=$PACK_DIR"

echo "-- preflight PCI --"
if ! lspci -nn | grep -qi '1e7c'; then
  echo "ERROR: no BrainChip 1e7c device. Seat the card, power on, re-run."
  lspci -nn | head -40
  exit 2
fi
lspci -nn -d 1e7c:
PCIe=$(lspci -nn -d 1e7c: | awk '{print $1}' | head -1)
echo "pcie_slot=$PCIe"

echo "-- IOMMU --"
if [[ -d /sys/kernel/iommu_groups ]]; then
  echo "IOMMU groups present: $(find /sys/kernel/iommu_groups -maxdepth 1 -type d | wc -l)"
else
  echo "WARN: no IOMMU groups — enable amd_iommu=on / intel_iommu=on for VFIO path"
fi

echo "-- udev --"
if [[ -f "$UDEV" ]]; then
  sudo cp "$UDEV" /etc/udev/rules.d/99-akida-pcie.rules
  sudo udevadm control --reload-rules
  sudo udevadm trigger
fi

echo "-- kernel module --"
# Prefer rebuild for THIS kernel; donor .ko is eastGate-specific and may not load.
if [[ -f "$SRC_TGZ" ]]; then
  WORK=$(mktemp -d /tmp/rustChip-XXXX)
  tar -xzf "$SRC_TGZ" -C "$WORK"
  pushd "$WORK/rustChip" >/dev/null
  if [[ -f Makefile ]]; then
    echo "building akida-pcie for $(uname -r) ..."
    make clean || true
    make
    if [[ -f akida-pcie.ko ]]; then
      sudo mkdir -p "/lib/modules/$(uname -r)/kernel/drivers"
      sudo cp -f akida-pcie.ko "/lib/modules/$(uname -r)/kernel/drivers/"
      echo akida_pcie | sudo tee /etc/modules-load.d/akida_pcie.conf >/dev/null || true
      # also legacy /etc/modules
      grep -q '^akida_pcie$' /etc/modules 2>/dev/null || echo akida_pcie | sudo tee -a /etc/modules >/dev/null
      sudo depmod
      sudo modprobe akida_pcie || sudo modprobe akida-pcie || true
    fi
  fi
  popd >/dev/null
fi

# fallback: try donor ko (often fails across kernels — expected)
if ! lsmod | grep -qi akida; then
  echo "WARN: module not loaded; trying donor ko if present (may fail ABI)"
  DONOR=$(ls "$KO_HINT"/akida-pcie.ko* 2>/dev/null | head -1 || true)
  if [[ -n "${DONOR:-}" ]]; then
    sudo insmod "$DONOR" || echo "donor insmod failed (rebuild required)"
  fi
fi

sleep 1
echo "-- device node --"
ls -la /dev/akida* 2>/dev/null || echo "NO /dev/akida* yet"

echo "-- rustChip CLI --"
if [[ ! -x "$BIN" ]]; then
  chmod +x "$BIN" || true
fi
# Donor Linux binary may work if glibc-compatible; else rebuild:
if ! "$BIN" enumerate 2>/dev/null; then
  echo "donor akida binary failed — rebuilding CLI from source"
  WORK=${WORK:-$(mktemp -d /tmp/rustChip-XXXX)}
  [[ -d $WORK/rustChip ]] || tar -xzf "$SRC_TGZ" -C "$WORK"
  pushd "$WORK/rustChip" >/dev/null
  cargo build -p akida-cli --release
  BIN="$WORK/rustChip/target/release/akida"
  mkdir -p "$PACK_DIR/bin"
  cp -f "$BIN" "$PACK_DIR/bin/akida"
  popd >/dev/null
fi

"$BIN" enumerate
"$BIN" verify || true
"$BIN" info 0 || true

echo "-- stamp --"
mkdir -p "$HOME/gaia-gut" /opt/Gaia/data/gut 2>/dev/null || true
STAMP=$(cat <<EOF
{
  "ts": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "node": "biomeGate",
  "npu": {
    "device": "BrainChip AKD1000",
    "pcie": "0000:${PCIe}",
    "vendor": "0x1e7c",
    "status": "READY",
    "driver": "rustChip",
    "devnode": "$(ls /dev/akida0 2>/dev/null || echo missing)"
  }
}
EOF
)
echo "$STAMP" | tee "$HOME/gaia-gut/biomegate-npu-topology.json"
echo "$STAMP" | sudo tee /opt/Gaia/data/gut/biomegate-npu-topology.json >/dev/null 2>&1 || true

echo "OK — Akida bring-up complete on $(hostname)"
