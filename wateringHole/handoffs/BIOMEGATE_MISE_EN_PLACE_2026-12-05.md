# biomeGate · mise en place · USB amalgam

**Date:** 2026-12-05  
**Feel theory:** `whitePaper/gen6/BIOMEGATE_GAIA_ON_A_GATE.md`  
**Plan:** `handoffs/BIOMEGATE_USB_AMALGAM_PLAN_2026-12-05.md`  
**Gut:** `data/gut/biomegate-usb-amalgam-review.json`  
**Stage root:** `runtime/livespore-stage/` (gitignored runtime · not secrets)

---

## 1 · What we are plating

**Gaia on a gate.** biomeGate = first full **lithoSpore / LiveSpore USB seed** → bare-metal amalgam:

```
GRUB → Linux kernel → (SteamOS-class UX optional) → biomeOS NUCLEUS → Gaia gate identity
```

Not “biomeOS replaces the kernel.” Same move SteamOS made for games — focused sovereign-compute experience **on** Linux, with GRUB/inetc still yours.

**Hardware destiny (after boot):** RTX 3090 · wire second GPU · 128 GB → 256 GB · water-fleet peer.

**Flash rule:** Rufus only when mise en place is green. Human says **flash**.

---

## 2 · Mise en place (ingredients on the board)

| # | Ingredient | Where | Status |
|---|------------|-------|--------|
| 1 | Feel / amalgam theory | `whitePaper/gen6/BIOMEGATE_GAIA_ON_A_GATE.md` | ✅ |
| 2 | Deploy plan + preflight | `BIOMEGATE_USB_AMALGAM_PLAN_2026-12-05.md` | ✅ |
| 3 | LiveSpore graphs + scripts + manifest | `primals/biomeOS/livespore-usb/x86_64/` | ✅ staged → runtime |
| 4 | `create_livespore.sh` (Alpine + GRUB EFI) | `primals/biomeOS/scripts/` | ✅ recipe ready (needs Linux/root + USB) |
| 5 | NUCLEUS musl ELF (`beardog` `songbird` `nestgate` `squirrel` `toadstool` `biomeos`) | `livespore-usb/x86_64/primals/` | ❌ empty |
| 6 | Local musl ELF scraps | `wateringHole/compute-sharing/.../x86_64-unknown-linux-musl/` | ✅ `loamspine` · `skunkbat` only (ELF `7F454C46`) |
| 7 | Windows PE plasmidBin | `primals/biomeOS/plasmidBin/primals/` | ⚠️ present · **MZ** · wrong ISA for LiveSpore |
| 8 | Genome HTTP (`api.nestgate.io/genome`) | public | ❌ returns OUTER HTML SPA · not binary depot |
| 9 | benchScale / agentReagents | fossils at root; NUCLEUS scenarios + bearDog yaml | ✅ playable scraps |
| 10 | Docker Desktop | polaris | ⏳ start requested · engine was down |
| 11 | WSL2 + rustc/cargo | POLARIS WSL | ✅ · musl target **not** installed yet |
| 12 | biomeGate seat | `.114`/`.113` Ubuntu GDM stuck | ⏳ console enroll **or** wipe-on-install |
| 13 | Rufus + USB stick | human desk | ⏳ human |
| 14 | Stage + roll script | `scripts/gaian/livespore_mise_en_place.ps1` | ✅ |

---

## 3 · Stage layout (on the board now)

```
runtime/livespore-stage/
├── STATUS.toml              # machine-readable board state
├── README.md                # human board card
├── genome/                  # copy of livespore-usb/x86_64 graphs·scripts·manifest
│   ├── graphs/
│   ├── scripts/
│   ├── config/
│   ├── manifest.toml
│   └── checksums.toml
└── primals/                 # DROP musl ELF HERE (mode +x on Linux)
    ├── .drop-elf-here
    ├── loamspine            # staged from wateringHole compute-sharing (ELF)
    └── skunkbat             # staged (ELF) — NOT core NUCLEUS; prove-magic only
```

**Core NUCLEUS still needed (ELF musl):**  
`beardog` · `songbird` · `nestgate` · `squirrel` · `toadstool` · `biomeos`

---

## 4 · How genomes get onto the board (ordered)

1. **Preferred:** pull from a living depot peer (sporeGate / ironGate / golgi `depot/primals/x86_64-unknown-linux-musl/`) once SSH/LAN awake  
2. **Forge:** WSL `rustup target add x86_64-unknown-linux-musl` → `cargo build --release --target x86_64-unknown-linux-musl` per primal · copy into `runtime/livespore-stage/primals/` · re-run mise script  
3. **Do not:** copy `plasmidBin/primals/*` PE files and call them LiveSpore  
4. **Do not:** trust public `api.nestgate.io/genome/*` until it serves real binaries again  

Then: `create_livespore.sh /dev/sdX biomegate-seed` **or** pack ISO → Rufus on Windows.

---

## 5 · Cook sequence (after board is green)

1. Stage musl NUCLEUS into `livespore-usb/x86_64/primals/` (or point create script at stage)  
2. On Linux (WSL with USB passthrough **or** any gate): `sudo ./create_livespore.sh /dev/sdX biomegate-alpha`  
3. Alternate: produce ISO · Rufus DD/ISO · boot biomeGate from stick  
4. Install amalgam to internal disk · **keep GRUB**  
5. First boot: `FAMILY_ID=biomegate ./start_nest.sh` (or `biomeos nucleus start --mode nest`)  
6. Enroll SSH · dated tissues · Ollama on 3090 · join water fleet `:11434` → `:11435`  
7. Seat remaining RAM · second GPU  
8. Gut stamp + this handoff → result section  

---

## 6 · Explicit holds

- No Rufus flash until core musl ELF on the board  
- No wipe of biomeGate disks without human **flash**  
- No secrets in stage / git  
- Fossils `benchScale/` · `agentReagents/` stay archival  

---

## 7 · Result (fill after flash)

_Pending._
