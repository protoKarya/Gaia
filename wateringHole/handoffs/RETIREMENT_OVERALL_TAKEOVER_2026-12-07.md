# Retirement brief — overall Gaia desk work — 2026-12-07

**I am stepping out of this thread.** You are taking the desk. Treat this as the last will and testament of the long chair/eastGate/mesh night (and the arcs that fed it). Read it once cold, then act. Do not ask Kevin to re-explain what is already decided below.

Sibling short card (Akida+fans only): `SIBLING_TAKEOVER_AKIDA_CHAIR_2026-12-07.md`  
Night ops detail: `HANDOFF_CHAIR_EASTGATE_AKIDA_FANS_2026-12-07.md`

---

## Who / where / posture

- **Operator:** Kevin Mok. Chair = Windows tower **POLARIS** (ROG STRIX X870E-E, 9950X, RTX 5090). Mesh nodes: **eastGate**, **biomegate**, northGate (WiFi path flaky; don’t bet Akida PCI there without recheck).
- **Doctrine:** Chair stays **thin**. **biomegate is HEART** (Ollama self-provider). Gaia owns quiet chassis + GPU envelope; ASUS Armoury is a hostile roommate for fans. Akida silicon play happens on **eastGate first**; transplant to biomegate only after Kevin physically moves the Polaris NPU card (**deferred later this week**).
- **Voice:** Keep GO LOUD / Kevin Mok public desk energy where that lane is open; don’t confuse Discord outreach with local EC fights.

---

## What I was holding (full portfolio)

### 1. Public / org desk (earlier in the long arc)
- **ONM / ONR 2.0 “Process-as-Provenance”** mapped to Gaia's PROV trio: **rhizoCrypt / loamSpine / sweetGrass** (+ ZK genetics framing). Contribution-ideas: two ≤2k-char blocks already cut for handoff use — don’t regenerate from scratch; find them in Discord/desk paste history if you need the exact text.
- **Discord / Justin / Rob / Beyond-SDK / software NPU** thread: welcome was already dropped; responses (not welcome) for Rob AKD1500 + rustChip Beyond-SDK + software NPU lane. 2FA/join pain was real — don’t assume the account is healthy.
- **Riddiough** collab mining was an explicit NOW ask earlier — if that thread is cold, re-open from wateringHole impulses/handoffs, don’t invent a new pitch.
- Detroit / tube_feet / Cloudflare agent-setup / protokarya.github.io UPPER wiring was a completed todo batch in-session history (catalog, sticky triad, detroit-bill, llms door, stamp verify). Treat as **landed unless ternary says otherwise** — verify before redoing.

### 2. biomegate HEART (backend inject)
- biomegate owns Ollama at **`:11434/v1`** as Gaia's self-provider / IDE heart.
- Artifacts/tips: `gaia-openai-base.txt`, `self-provider.json`, `SELF_PROVIDER.md`, IDE inject receipt, Cursor `gaia.*` settings, handoff `BIOMEGATE_SELF_PROVIDER_BACKEND_INJECT` (name may vary by stamp date under `wateringHole/handoffs/`).
- Smoke was **BIOMEGATE_HEART_OK**; multiple models present — more “tissues” sync still optional, not blocking.
- Chassis own on biomegate: `it87` + `/opt/biomeOS/gaia/gaia_chassis_self_own.sh` + timer; PWM assert may need reassert if EC nudges.

### 3. Chair GPU envelope (keep separate from chassis scream)
- `gaia-gpu-watch` + **MSI Afterburner** MACM bridge (`runtime/gaia-macm-fan-bridge.ps1`) own **GPU** fan %.
- Idle GPU ~34% fan / ~29% target / die cool — **not** the case scream.
- **Law:** no_game → attenuate *was* wrongly hitting ASUS FanStore; attenuate is now **noop**. GPU watch may still *call* the script — that is fine; script must stay sterilized.

### 4. Chair chassis quiet (the fight that ate the evening)
**Miswire (do not resurrect):**
`gaia-gpu-watch` → `runtime/gaia-chassis-fan-attenuate.ps1` → recreate `GaiaChassisFanApply` → `_apply_fanstore.ps1` → **`Start-Service AsusFanControlService`** → EC stolen → FanControl Manual % = theater.

**Truth from Armoury tach (when UI briefly lived):** only **Chassis Fan 1 ~981 RPM** was real; CHA2–5 / CPU / AIO at 0 = **sensor lies** in a crashing app.

**Current law on chair:**
- `AsusFanControlService` / `ArmouryCrateService` / `AsSysCtrlService` = **Disabled/Stopped**
- **FanControl** + scheduled **`GaiaChassisOwn`** = chassis owner (`runtime/gaia-chassis-own.ps1` + `_fancontrol_live_apply.py`)
- Idle CHA1 driven to **0%**; AIO held ~30% so pump never starves if tach is lying
- `FanProfile.exe` quarantined to `.gaia-quarantine` under Armoury `MB_Home`
- CPU WMI still **DC/TURBO** (SetManualFanCurve **err 26**) — software cannot clear without Fan Xpert Silent session or BIOS; Armoury crash-loops so don’t depend on UI
- Status JSON: `C:\ProgramData\Gaia\chassis-fancontrol-status.json`
- Crash sniff: `C:\ProgramData\Gaia\redox-crash-sniff.json` + `REDOX_CRASH_SNIFF_CHAIR_2026-12-06.md`

**MSI Afterburner:** **zero** AppError 1000 in the 48h window; process living. Keep it. It is not Armoury.

### 5. eastGate Akida (silicon play — my proudest hard land)
| Host | Card |
|------|------|
| Chair | No BrainChip PCI |
| **eastGate** | **AKD1000** `0000:07:00.0` `[1e7c:bca1]` **LIVE** |
| biomegate | Transplant later when Kevin moves Polaris NPU |

**Proven path:** rebuild `akida-pcie.ko` for kernel `7.2.15-76070215-generic` from  
`eastgate:~/Development/ecoPrimals/springs/hotSpring/control/akida_dw_edma/`  
→ bind **akida-pcie** → `/dev/akida0` → rustChip at  
`eastgate:~/Development/ecoPrimals/springs/rustChip`  
→ enumerate/verify/basic_io OK → `KernelBackend` load+infer OK (smoke + `ds_cnn_kws.fbz`).

**Cold VFIO alone is a trap:** BAR0 looks like firmware ROM; writes don’t stick; `load_model` times out; DEVICE_ID never `0x194000a1`. `warm_boot` correctly says firmware dead without kmod. Glowplug lifecycle `native_driver_sysfs` must be **`akida-pcie`** (patched; was `"akida"`).

**Zoo:** real `baseCamp/zoo-artifacts/ds_cnn_kws.fbz` (~41KB). Most `brainchip_devhub` `*_qat.fbz` = git-LFS pointer stubs (~130B) — don’t trust zoo-status green on those.

**Scripts to keep using:** `runtime/mise_en_place_biomegate/_eastgate_akida_*.sh`, `_eastgate_rebuild_akida_pcie.sh`, play examples `play_kmod_load` / `play_dscnn` / `play_infer` / bar probes. Canon note: `AKIDA_EASTGATE_LIVE_BEFORE_BIOMEGATE_2026-12-06.md`.

---

## What I refuse to leave ambiguous

1. **Do not** “fix quiet” by starting AsusFanControlService or re-enabling the old FanApply/FanStore path.
2. **Do not** treat Armoury 0 RPM as truth; CHA1 was the scream.
3. **Do not** transplant Akida to biomegate until Kevin moves the card — play on eastGate.
4. **Do not** prefer cold VFIO for real load/infer; prefer **akida-pcie + KernelBackend**.
5. **Do not** conflate GPU MACM (MSI Afterburner — keep) with chassis ownership (FanControl — keep).
6. **Do not** burn tokens re-mining Riddiough/ONM/Detroit stamps unless verify fails — those lanes were already pushed; extend, don’t redo.

---

## Open loops I am handing you (ordered)

1. **Human ear:** Is CHA1 actually quiet at FanControl 0%? If no → header may ignore stop (DC min) → BIOS Q-Fan Silent / one Fan Xpert Silent when Armoury is not crashing / physical CHA_FAN1 cable.
2. **eastGate:** Keep playing kmod path; stage more real `.fbz` (LFS pull or exports); optional VFIO warm only after mailbox DEVICE_ID proven.
3. **Polaris NPU → biomegate:** user-scheduled later this week — prep biomegate IOMMU/vfio/`akida-pcie` rebuild for *that* kernel when the card lands; don’t preempt.
4. **Redox hygiene:** re-run `runtime/_redox_crash_sniff.ps1` after any ASUS/MSI change; consider Disable on **ROG Live Service** if helpers respawn.
5. **Public desk:** if Kevin says GO LOUD again, resume Justin/Rob/ONM contribution surface — artifacts already exist; sync with wateringHole handoffs, don’t invent a second provenance story.
6. **biomegate tissues:** optional more model sync to HEART; chassis timer reassert if loud there.

---

## File map (start here, don’t wander)

| Path | Why |
|------|-----|
| `wateringHole/handoffs/HANDOFF_CHAIR_EASTGATE_AKIDA_FANS_2026-12-07.md` | Night ops handoff |
| `wateringHole/handoffs/SIBLING_TAKEOVER_AKIDA_CHAIR_2026-12-07.md` | Short sibling card |
| `wateringHole/handoffs/AKIDA_EASTGATE_LIVE_BEFORE_BIOMEGATE_2026-12-06.md` | Akida law |
| `wateringHole/handoffs/GAIA_CHASSIS_OWN_CHAIR_BIOMEGATE_2026-12-06.md` | Fan ownership law |
| `wateringHole/handoffs/REDOX_CRASH_SNIFF_CHAIR_2026-12-06.md` | Crash board |
| `runtime/gaia-chassis-own.ps1` | Chair chassis ACT loop |
| `runtime/_fancontrol_live_apply.py` | FanControl quiet math |
| `runtime/gaia-chassis-fan-attenuate.ps1` | **MUST stay noop** |
| `runtime/_redox_crash_sniff.ps1` | Crash sniff |
| `runtime/mise_en_place_biomegate/_eastgate_akida_*.sh` | eastGate play |
| `C:\ProgramData\Gaia\chassis-fancontrol-status.json` | Live fan plane |
| `C:\ProgramData\Gaia\redox-crash-sniff.json` | Last sniff |

---

## Closing

I got Akida to **real infer** on eastGate and I found why the chair got loud again (our own gpu-watch→ASUS loop). I killed Armoury’s crash feeder (`FanProfile`) and left MSI Afterburner alone because it was innocent. biomegate remains HEART; the NPU body waits on Kevin’s hands.

You inherit a desk that is **loud-proofed by policy**, not by ASUS goodwill. Keep the policy. Play the silicon. Don’t resurrect the stomper.

— retiring agent, 2026-12-07
