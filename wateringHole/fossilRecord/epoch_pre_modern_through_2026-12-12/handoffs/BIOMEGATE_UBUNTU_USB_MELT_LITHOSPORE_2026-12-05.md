# Melt Ubuntu USB → lithoSpore deployment seed

**Date:** 2026-12-05  
**Human intent:** “I have the Ubuntu I installed on the USB — fully melt and make it the lithoSpore for deployments.”  
**Sibling:** `BIOMEGATE_MISE_EN_PLACE_2026-12-05.md` · `BIOMEGATE_USB_AMALGAM_PLAN_2026-12-05.md`

---

## Target locked

| Field | Value |
|-------|--------|
| Windows | `PHYSICALDRIVE3` · Disk **3** · letter **D:** |
| Model | USB DISK 3.0 · ~62 GB |
| Was | Ubuntu installer (`casper` · `dists` · `EFI`) label **UBUNTU 26_0** |
| Becomes | **LITHOSPORE** · `D:\biomeOS\` deployment seed |

Safety: script refuses any non-USB disk and any label other than `UBUNTU 26_0` / already-melted `LITHOSPORE`.

---

## What “melt” means today

**Full melt of the Ubuntu installer media** into a **lithoSpore deployment USB** (ColdSpore-class):

- Wipe Ubuntu live/installer tree  
- Write biomeOS genome pack (graphs · scripts · manifest · any musl ELF on stage)  
- Stamp `.spore.json` · `README_LITHOSPORE.md`  
- Plug into a **living Linux** host (or biomegate after any OS boots) → copy `/opt/biomeOS` → `start_nest.sh`

**Not yet** Alpine+GRUB **LiveSpore** boot (no usbipd on polaris; musl NUCLEUS ELF incomplete). That upgrade = `create_livespore.sh` / Rufus ISO once genomes land — same stick can be remelted bootable later.

---

## Commands

```powershell
# dry run
.\scripts\gaian\melt_ubuntu_usb_lithospore.ps1

# FULL MELT
.\scripts\gaian\melt_ubuntu_usb_lithospore.ps1 -ConfirmMelt
```

---

## After melt → biomeGate

1. Boot biomeGate (salvage Ubuntu console **or** later LiveSpore)  
2. Mount stick · `cp -a …/biomeOS /opt/biomeOS`  
3. Drop remaining musl ELF into `primals/` if stick still partial  
4. `FAMILY_ID=biomegate ./scripts/start_nest.sh`  
5. Water fleet enmesh · seat RAM · second GPU  

---

## Receipt

See `BIOMEGATE_USB_MELT_RECEIPT_2026-12-05.md` after `-ConfirmMelt`.
