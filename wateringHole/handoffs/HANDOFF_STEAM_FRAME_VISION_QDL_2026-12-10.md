# HANDOFF · Steam Frame vision · QDL factory · 2026-12-10

## Paste blurb (Frame chat)

Steam Frame vision broken after Gaia inject (`framegate-eat.sh` → `steamos-readonly disable` + `/home/deck/.gaia`). UI dead except side buttons. Skip menu factory (brick reports) → Valve QDL USB flash.

PC ready at `Desktop\FRAME_REDOX_FACTORY\qdl\extract\` — package downloaded/extracted, Qualcomm `qcserlib` installed, `FLASH_REDOX_AUTO.cmd` waits for EDL. Playbook: `01_BUTTONS_ONLY.md`.

Blocker: Frame never enumerated as **Qualcomm HS-USB QDLoader 9008** (`qdl list` = no devices). Saw Unknown USB / Code 43. Need clean EDL: Power 16s off → wait 10s → Power+VolUp+VolDown 10s (black) → data cable on **direct** port (no hub) → then run auto flash; don’t unplug until reboot to setup. **Don’t re-inject Gaia until vision works.**

## Law

| Do | Don’t |
|---|---|
| Path B QDL from PC | Menu “factory” / Erase as first nuclear |
| Black screen = EDL OK | Expect in-headset UI for recovery |
| Hold cable until reboot to setup | Unplug mid-flash |
| Prove vision first | Re-run `framegate-eat.sh` / unlock readonly |

## PC package (proven on Polaris desk)

`C:\Users\mokke\Desktop\FRAME_REDOX_FACTORY\`

- `00_READ_FIRST.md` · `01_BUTTONS_ONLY.md`
- `qdl\extract\FLASH_REDOX_AUTO.cmd` · `lun0/1/2` · `loader.melf`
- `qdl\qc_driver\QDL_2.4_Win_x64\` (qcserlib)

## Blocker (current)

- Want: Device Manager → **Qualcomm HS-USB QDLoader 9008**
- Have: Unknown USB / **Code 43** · `qdl list` empty
- Fix attempt order: force off 16s → 10s wait → Power+Vol± 10s black → **direct motherboard USB** · data cable · then Admin flash

## After vision returns

1. First-time Steam setup + updates complete.
2. Enable Developer mode (+ SSH/ADB).
3. Prove cameras / Game Mode **before** any push.
4. Disk law: **~20% (~200 GB) Gaia/octoPus · ~80% gaming**.
5. Safe reinject: `FRAME_VISION_OK=1 FRAME_GAIA_BUDGET_GB=200 bash infra/framegate-eat.sh tower`  
   — **no** `steamos-readonly disable` by default (userland `/home/deck/.gaia` only).
6. Staging pack on desk: `Desktop\FRAME_INJECT_SAFE\` · QDL stays at `Desktop\FRAME_REDOX_FACTORY\`.

## Cause class

Unlock + push under `/home/deck/.gaia` after `steamos-readonly disable` — logo/splash OK → compositor/vision dead. Side buttons still work → recovery is button + PC only.

## Reinjection ready (2026-12-10 afternoon)

- Hardened: `infra/framegate-eat.sh` + `infra/FRAMEGATE_INJECT_LAW.md`
- Desk stage: `C:\Users\mokke\Desktop\FRAME_INJECT_SAFE\`
- Still waiting on: update done · vision green · then tower only
