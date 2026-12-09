# Akida LIVE on eastGate — play before biomegate transplant — 2026-12-06

## Where the card is

| Host | Akida | Notes |
|------|-------|-------|
| **Chair (Windows)** | **NONE** in PCI (`VEN_1E7C` absent) | Gaming 5090 / 9950X3D — no BrainChip device |
| **eastGate** | **AKD1000** `0000:07:00.0` `[1e7c:bca1]` | LIVE now |
| biomegate | not yet | transplant target later |

## LIVE state (eastGate) — UPDATED evening play

### Working path (use this)

- Driver: **`akida-pcie`** (rebuilt for kernel `7.2.15-76070215-generic`)
- Module source: `~/Development/ecoPrimals/springs/hotSpring/control/akida_dw_edma/`
- Node: **`/dev/akida0`** (666)
- BusMaster **ON**, MSI on — firmware woken by kmod probe
- rustChip: `/home/eastgate/Development/ecoPrimals/springs/rustChip`

### Proven tonight

| Step | Result |
|------|--------|
| `akida enumerate` | 1× AKD1000 · 80 NPs · 10 MB |
| `akida verify` | **All checks passed** (kmod path) |
| `basic_io` | write 1024 + read 1024 **OK** (was EINVAL on cold VFIO) |
| convert smoke `.fbz` | 561 B FC model |
| `ModelLoader` smoke | **561 B @ 3.69 MB/s** |
| `KernelBackend::load_model` + `infer` | **OK** — infer ~135 µs, out len 1024 |
| DS-CNN parse | `ds_cnn_kws.fbz` 41360 B · 9 layers |

### Cold VFIO lesson (do not skip warm)

Pure `vfio-pci` without prior `akida-pcie` probe → BAR0 = **raw SRAM / firmware image**, not mailbox.
- `DEVICE_ID` reads `0x01110000` (not `0x194000a1`)
- `load_model` times out
- Writes to “CONTROL” do not stick
- `warm_boot_akida` correctly detects “firmware dead”

**Warm recipe:** bind `akida-pcie` → settle → (optional) swap to vfio with reset_method disabled.
`glowplug` lifecycle `native_driver_sysfs` must be **`akida-pcie`** (was wrongly `"akida"`).

Old `.ko` vermagic `6.17.9` → rebuild with `make` against current headers (done).

### Zoo

- Real: `ds_cnn_kws.fbz` (41 KB), `minimal_fc.fbz` (561 B smoke)
- Most brainchip_devhub `*_qat.fbz` = **git-LFS stubs** (~130 B) — not models
- zoo-status ~6/28 until LFS pull / real exports

## Play commands (SSH eastgate)

```bash
export PATH=$HOME/.cargo/bin:$PATH
cd ~/Development/ecoPrimals/springs/rustChip

# ensure kmod
lsmod | grep akida || sudo modprobe akida_pcie \
  || sudo insmod ~/Development/ecoPrimals/springs/hotSpring/control/akida_dw_edma/akida-pcie.ko
# if on vfio cold: unbind → bind akida-pcie
echo 0000:07:00.0 | sudo tee /sys/bus/pci/drivers/vfio-pci/unbind
echo 0000:07:00.0 | sudo tee /sys/bus/pci/drivers/akida-pcie/bind
sudo chmod 666 /dev/akida0

./target/release/akida enumerate
./target/release/akida verify
./target/release/akida parse baseCamp/zoo-artifacts/ds_cnn_kws.fbz
cargo run -p akida-driver --example play_kmod_load --release
cargo run -p akida-driver --example play_dscnn --release
```

## Scripts

- `runtime/mise_en_place_biomegate/_eastgate_akida_live.sh` — bind vfio
- `runtime/mise_en_place_biomegate/_eastgate_rebuild_akida_pcie.sh` — rebuild ko for current kernel
- `runtime/mise_en_place_biomegate/_eastgate_akida_kmod_play.sh` — kmod + basic_io
- `runtime/mise_en_place_biomegate/_eastgate_akida_kmod_load.sh` — ModelLoader + KernelBackend infer
- `runtime/mise_en_place_biomegate/_eastgate_akida_dscnn.sh` — DS-CNN load/infer
- `runtime/mise_en_place_biomegate/_eastgate_akida_warm_manual.sh` — manual warm→vfio attempt

## Law

Play on **eastGate silicon** while interactive. Transplant to **biomegate** only after desk play / Beyond-SDK checks feel good.
Chair Windows = SoftwareBackend desk later (VFIO is Linux).
**Prefer `akida-pcie` + `/dev/akida0` for real load/infer until VFIO warm-swap DEVICE_ID=`0x194000a1` is proven.**
