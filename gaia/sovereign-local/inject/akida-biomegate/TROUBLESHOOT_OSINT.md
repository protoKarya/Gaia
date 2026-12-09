# Akida biomeGate — OSINT + why eastGate works

**Stamp:** 2026-12-08 · blink on biomeGate, `lspci` empty · eastGate LIVE

## Symptom

| Seat | Power LED | `lspci -d 1e7c:` | `/dev/akida*` |
|---|---|---|---|
| eastGate `.248` | (assumed on) | **YES** `0000:07:00.0` | `/dev/akida0` |
| biomeGate `.114` | **blinking** | **NO** | none |
| Polaris | — | no PnP `VEN_1E7C` | — |

Blink = **3.3V/aux rail alive**. No enumerate = **PCIe link never trained** (or wrong orientation / dead lane). Driver is irrelevant until `1e7c:bca1` appears.

## Why eastGate CAN see theirs (proven)

- Host: Pop!_OS · kernel **7.2.15-76070215-generic**
- BDF: `0000:07:00.0` · Physical Slot **12**
- Upstream: Intel PCH root port **`0000:00:1d.0`**
- Link: **Gen2 5 GT/s ×1** (cap ×2, downgraded ×1 — normal for AKD1000 x1 board)
- BARs: **above 4G** prefetchable (`0x4002400000` …) — BIOS Above-4G path working
- Driver: in-tree/module **`akida-pcie`** → `/dev/akida0`
- Class: Co-processor `0b40` · id `1e7c:bca1` rev 01

## Why biomeGate cannot (yet)

- Board: **Gigabyte TRX40 AORUS MASTER** · BIOS **F8h** · Threadripper root complexes
- Kernel: **7.0.0-44-generic** (ZFS rpool)
- Cold boot 09:59 + `echo 1 > /sys/bus/pci/rescan` → still **zero** `1e7c`
- Visible endpoints today: NVMe, chipset NICs/Wi‑Fi, **RTX 3090 @ 40:03.1** — no spare endpoint showing a new BDF
- Pack ko is **`akida-pcie.ko.eastgate-7.2.15`** — wrong vermagic for 7.0.0-44 **even after** enumerate; must rebuild on biomeGate

## BrainChip official (OSINT)

Sources:

- [Akida PCIe Board UG](https://brainchip.com/wp-content/uploads/2022/06/Akida-PCIe_Board_UG_200c.pdf) §3.2
- [Shop UG V1.0](https://shop.brainchipinc.com/cdn/shop/files/Akida-PCIe_Board_UG_V1.0.pdf)
- [Developer docs](https://developer.brainchip.com/docs/)
- Driver: [Brainchip-Inc/akida_dw_edma](https://github.com/Brainchip-Inc/akida_dw_edma) (≤6.8) · community [akida-pcie for 7.0](https://github.com/MestreShao-Studios/akida-pcie)

**§3.2 — `lspci` gives no results (exact match):**

1. Turn machine **totally off** (PSU, not soft reboot alone)
2. Unplug + **reseat** the card
3. Power on; expect: `lspci | grep Co-processor` → `1e7c:bca1 (rev 01)`

**Orientation trap (UG §2.2):** the board is short/x1. The “back” overhangs past the PCIe fingers — that is correct. Easy to seat **backwards / half-in** a long x16 slot. Blink can still happen on 3.3V while PERST/REFCLK never link.

**Slot:** x1 card → any x1/x4/x8/x16 **PCIe** slot (not pure storage-only wiring). Careful seating in long slots.

**Driver only after PCI:** official flow is enumerate first, then `akida_dw_edma` / rustChip. Official DKMS dies on kernels **>6.8**; biomeGate **7.0** needs rustChip / community 7.0 driver (eastGate already on 7.2 with working `akida-pcie`).

## TRX40 AORUS MASTER — slot map (OSINT)

Board has **exactly one native PCIe x1**: labeled **PCIEX1** (chipset). Plus four long slots:

| Silk | Wiring | Note |
|---|---|---|
| PCIEX16_1 | CPU ×16 | 3090 likely here today (`40:03.1`) |
| PCIEX8_1 | CPU ×8 | long connector, ×8 lanes |
| PCIEX16_2 | CPU ×16 | |
| PCIEX8_2 | CPU ×8 | |
| **PCIEX1** | **chipset ×1** | **best home for AKD1000** |

Akida UG: x1 board *can* live in ×4/×8/×16, but half-seat / wrong orientation in a long slot is the usual “LED on, lspci empty” failure. Prefer **PCIEX1** first.

BIOS knobs worth checking after reseat: **Above 4G Decoding**, slot Gen (Auto/Gen2 OK), bifurcation left Auto unless you know you need split.

## Boot incident 2026-12-08 ~10:07–10:11

After reseat into a different ×16 (LEDs: solid blue + red/blue blink):

- SSH alive from boot `10:07` for ~2.5 min
- Hard drop ~`10:09:50` — ping `.114` dead, SSH timeout (hang or stuck pre-net — not a fast loop from LAN)
- Still **no `1e7c`** while that boot was reachable
- eastGate Akida stayed LIVE

**Stabilize first:** PSU off → **pull Akida** → cold boot bare → confirm `ssh biomegate` stable ≥5 min. Then retry **PCIEX1 only**.

## BIOS / no-boot 2026-12-08 ~10:14 — root cause found

Open-chassis work: case flipped → **RTX 3090 came unseated**. That matches hard dark / no LAN better than the 40-bit BIOS tweak alone.

**Recover:**

1. PSU off · **reseat 3090** fully (power plugs + latch) · leave **Akida out** until SSH stable
2. Move board into a **closed case** (Kevin has an old case) so slots can’t walk
3. If still no POST after GPU reseat: rear **Clear CMOS** / `CLR_CMOS` (BIOS change may still matter)
4. Power on → confirm `ssh biomegate` ≥5 min + `lspci` shows NVIDIA
5. Then Akida → **PCIEX1 only**

## Next metal (Kevin)

0. **CLR_CMOS** + pull Akida → boot bare
1. Confirm `ssh biomegate` stable ≥5 min
2. Seat Akida in **PCIEX1** only (UG orientation)
3. `lspci -nn -d 1e7c:` → rebuild ko for 7.0.0-44 → bring-up

## Gut

- `data/gut/akida-dual-seat.json`
- `data/gut/biomegate-boot-incident.json`
- `data/gut/biomegate-pcie-probe.txt`
- `data/gut/eastgate-pcie-probe.txt`
