# HANDOFF — chair + eastGate Akida play + loud fans + crash redox — 2026-12-07

**Pass this whole file to the next chat.** Chair = POLARIS (Windows). Kevin Mok / Gaia desk→mesh continues; biomegate HEART already injected earlier; Polaris NPU card → biomegate later in the week (user deferral).

---

## One-line state

eastGate **AKD1000 is inferring live** via `akida-pcie` + `/dev/akida0`. Chair fans: **Chassis Fan 1** was the scream (~981 RPM); Armoury/FanProfile crash-stormed; Gaia now owns chassis via **FanControl** with ASUS fan stack **Disabled**. MSI Afterburner **did not crash** (keep for GPU MACM).

---

## A) eastGate Akida (play before biomegate transplant)

### Where the card is
| Host | Akida | Notes |
|------|-------|-------|
| Chair (Windows) | **NONE** (`VEN_1E7C` absent) | |
| **eastGate** | **AKD1000** `0000:07:00.0` `[1e7c:bca1]` | LIVE |
| biomegate | later | user will pull Polaris NPU into biomegate later this week |

### What works (proven night of 2026-12-06)
- Rebuilt `akida-pcie.ko` for kernel **`7.2.15-76070215-generic`** from  
  `~/Development/ecoPrimals/springs/hotSpring/control/akida_dw_edma/`
- Bind **`akida-pcie`** → `/dev/akida0` → rustChip:
  - `akida enumerate` / `verify` OK
  - `basic_io` write/read OK
  - `KernelBackend::load_model` + `infer` OK (smoke ~135 µs; DS-CNN load ~3.2 ms)
- Repo: `/home/eastgate/Development/ecoPrimals/springs/rustChip`
- Real zoo artifact: `baseCamp/zoo-artifacts/ds_cnn_kws.fbz` (~41 KB). Most brainchip_devhub `*_qat.fbz` = **git-LFS stubs** (~130 B).

### Cold VFIO lesson (do not skip)
Pure `vfio-pci` without prior `akida-pcie` probe → BAR0 = **raw firmware/SRAM**, not mailbox (`DEVICE_ID` ≠ `0x194000a1`; `load_model` timeouts).  
`warm_boot_akida` detects firmware dead. Lifecycle bug fixed on eastGate (+ Gaia tree): `native_driver_sysfs` = **`akida-pcie`** (was wrongly `"akida"`).

### Prefer for HW load/infer
**`akida-pcie` + `/dev/akida0` + KernelBackend** until VFIO warm-swap proves `DEVICE_ID=0x194000a1`.

### Scripts
- `runtime/mise_en_place_biomegate/_eastgate_rebuild_akida_pcie.sh`
- `runtime/mise_en_place_biomegate/_eastgate_akida_kmod_play.sh`
- `runtime/mise_en_place_biomegate/_eastgate_akida_kmod_load.sh`
- `runtime/mise_en_place_biomegate/_eastgate_akida_dscnn.sh`
- Handoff: `wateringHole/handoffs/AKIDA_EASTGATE_LIVE_BEFORE_BIOMEGATE_2026-12-06.md`

### Play commands (SSH eastgate)
```bash
export PATH=$HOME/.cargo/bin:$PATH
cd ~/Development/ecoPrimals/springs/rustChip
lsmod | grep akida || sudo modprobe akida_pcie \
  || sudo insmod ~/Development/ecoPrimals/springs/hotSpring/control/akida_dw_edma/akida-pcie.ko
# if on vfio cold:
echo 0000:07:00.0 | sudo tee /sys/bus/pci/drivers/vfio-pci/unbind
echo 0000:07:00.0 | sudo tee /sys/bus/pci/drivers/akida-pcie/bind
sudo chmod 666 /dev/akida0
./target/release/akida enumerate && ./target/release/akida verify
cargo run -p akida-driver --example play_kmod_load --release
cargo run -p akida-driver --example play_dscnn --release
```

---

## B) Chair loud fans — what broke quiet + current law

### Root miswire chain
1. **`gaia-gpu-watch`** idle law called `runtime/gaia-chassis-fan-attenuate.ps1`
2. Attenuate **recreated** `GaiaChassisFanApply` + `_apply_fanstore.ps1` which **`Start-Service AsusFanControlService`**
3. ASUS stole EC; FanControl Manual % became theater
4. CPU WMI stuck **`DC/TURBO`** (`SetManualFanCurve` **err 26**); stock loud FanStore had chassis idle **y≈153/255 (~60%)**
5. Armoury Dashboard (when it loads): **only Chassis Fan 1 ~981 RPM**; other tachs **0** = sensor fail, not real stopped AIO

### Fixed / current ownership
- `gaia-chassis-fan-attenuate.ps1` = **noop** (gpu-watch cannot re-arm ASUS)
- `AsusFanControlService`, `ArmouryCrateService`, `AsSysCtrlService` = **Disabled/Stopped**
- **FanControl** + **`GaiaChassisOwn`** own chassis (`runtime/gaia-chassis-own.ps1` + `_fancontrol_live_apply.py`)
- Idle floors driven toward **CHA1 = 0%** (loud header); AIO held ~30%
- Status: `C:\ProgramData\Gaia\chassis-fancontrol-status.json`
- Reassert / kill helpers: `_fan_reassert_quiet.ps1`, `_fan_kill_cha1_and_armoury.ps1`
- Handoff: `wateringHole/handoffs/GAIA_CHASSIS_OWN_CHAIR_BIOMEGATE_2026-12-06.md`

### Still hard
- CPU fan policy **DC/TURBO** locked without Fan Xpert **Silent** UI session (API `:1042` needs working Armoury — which crash-loops) or BIOS Q-Fan change
- FanStore XML write alone does **not** move EC curves without FanXpert apply
- Physical loud source = motherboard header **CHA_FAN1**

### GPU fans (separate)
- MSI Afterburner + `GaiaMacmFanBridge` / `gaia-gpu-watch` — GPU ~34% idle MACM target ~29. **Do not** conflate with chassis scream.

---

## C) Crash redox sniff (chair)

Artifact: `C:\ProgramData\Gaia\redox-crash-sniff.json`  
Script: `runtime/_redox_crash_sniff.ps1`  
Handoff: `wateringHole/handoffs/REDOX_CRASH_SNIFF_CHAIR_2026-12-06.md`

| Count (48h) | App |
|------------:|-----|
| **23** | **FanProfile.exe** (Armoury MB_Home) — quarantined → `FanProfile.exe.gaia-quarantine` |
| **2** | ArmouryCrate.UserSessionHelper `0xc0000005` |
| **2** | Sunshine (unrelated) |
| **0** | **MSIAfterburner** (living; keep) |

Kernel today: LiveKernelEvent **0x1cc** `EXRESOURCE_TIMEOUT` / sleep device list around boot.

---

## D) biomegate / mesh (earlier, still true)

- biomegate = HEART Ollama `:11434/v1`; self-provider inject done; chassis self-own timer on IT8792
- Chair thin; GO LOUD Kevin Mok desk path separate from this fan/Akida night
- Polaris NPU → biomegate: **user deferred to later this week**

---

## E) Next chat — pick up here (no questions needed)

1. **Fans:** Confirm CHA1 audible state; if still loud at FanControl 0%, check whether header ignores stop (DC min spin) → BIOS Silent / one successful Fan Xpert Silent when Armoury stable, OR leave CHA1 unplugged/replugged to a controlled header.
2. **Keep dead:** do not re-enable attenuate→FanApply→AsusFanControlService loop; do not “fix” Armoury for fans until crash storm stays dead.
3. **Keep alive:** FanControl, GaiaChassisOwn, MSI Afterburner + MACM for GPU.
4. **Akida:** continue eastGate kmod play / more zoo models / optional VFIO warm only after `akida-pcie` settle + DEVICE_ID mailbox; transplant to biomegate only after user moves Polaris card.
5. **Redox:** re-run `_redox_crash_sniff.ps1` after any ASUS/MSI change; ROG Live Service still StartType Automatic (Stopped) — disable if it respawns Armoury helpers.

### Law
Gaia owns quiet chassis on chair via FanControl while ASUS fan/Armoury stay down. eastGate silicon play via **akida-pcie** KernelBackend. biomegate HEART stays; NPU body later.
