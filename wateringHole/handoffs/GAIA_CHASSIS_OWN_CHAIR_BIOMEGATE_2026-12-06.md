# Gaia chassis self-own — chair + biomegate — 2026-12-06

## Chair (Windows / NCT6701D) — LIVE

| Piece | State |
|-------|--------|
| Problem | Was 100% / flat 28% — loud + wasted joules at idle. |
| Live ACT | `runtime/_fancontrol_live_apply.py` + `runtime/gaia-chassis-own.ps1` |
| Idle floor | Chassis#1 **12%** · chassis **14%** · CPU **18%** · AIO **32%** · exhaust **12%** |
| Spike | ramps on GPU temp + GPU util + CPU load; game/sustain raises floor |
| Task | **GaiaChassisOwn** every **1 min** (SYSTEM, pinned Python312) + FanControl heartbeat restart ≤5 min |
| ASUS | `AsusFanControlService` **Disabled** · `AsSysCtrlService` Manual/stopped while quiet |
| Status | `C:\ProgramData\Gaia\chassis-fancontrol-status.json` · plane `quiet`/`sustain`/`game` |

### 2026-12-06 evening — what broke quiet

**Miswire chain:**
1. **`gaia-gpu-watch`** idle law calls `runtime/gaia-chassis-fan-attenuate.ps1`
2. Attenuate **recreated** `GaiaChassisFanApply` + `_apply_fanstore.ps1` which **`Start-Service AsusFanControlService`**
3. ASUS grabbed EC again; FanControl Manual % became theater
4. CPU WMI stuck **`DC/TURBO`** (SetManualFanCurve **err 26**); stock loud FanStore had chassis idle **y=153/255 (~60%)**

**Fix:** neutralize `gaia-chassis-fan-attenuate.ps1` (noop; gpu-watch safe); unregister FanApply; **keep `AsusFanControlService` Disabled**; FanControl Manual owns chassis (Chassis#1 floor **5%** idle); GaiaChassisOwn re-grabs ≤5 min.

**Still needs human once if CPU scream remains:** Armoury → Fan Xpert → **Silent** (API :1042 needs UI session) or BIOS Q-Fan off Turbo/DC.

### 2026-12-06 19:41 — Armoury tach truth

Armoury Dashboard (when it loads): **only Chassis Fan 1 = ~981 RPM**; CPU/CHA2–5/AIO show **0** (sensor fail / crashy UI — not real stopped pump). Fan Mode stuck **Standard**. Armoury Crate **crash-loops** → service set **Disabled**; Gaia FanControl owns. CHA1 Manual **0%** at idle to kill the scream. Physical: motherboard **CHA_FAN1** header.

## biomegate (Linux / TRX40 AORUS MASTER · IT8792)

| Piece | State |
|-------|--------|
| Module | `it87` (+ `gigabyte-wmi`); persist `/etc/modules-load.d/gaia-it87.conf` |
| Script | `/opt/biomeOS/gaia/gaia_chassis_self_own.sh` |
| Timer | **gaia-chassis-own.timer** every 5 min |
| ACT | pwm1/2/3 → 28% (71/255); `applied=3` |
| Status | `/var/lib/biomeos/gaia-chassis/status.json` |
| Note | EC may nudge duty up after write — timer reasserts |

## Law

Gaia owns quiet chassis plane on both nodes. GPU envelope stays separate (`GaiaGpuEnvelope` / MACM).
