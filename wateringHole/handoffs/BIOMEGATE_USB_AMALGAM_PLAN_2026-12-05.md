# biomeGate USB amalgam — pause · review · then flash

**Date:** 2026-12-05  
**Theory:** `whitePaper/gen6/BIOMEGATE_GAIA_ON_A_GATE.md`  
**Intent:** Install biomeOS amalgam (Linux+GRUB ⊕ SteamOS-class UX ⊕ NUCLEUS) as root OS on biomeGate via Rufus USB — first lithoSpore → standalone self-datacenter. **Do not flash until preflight green.**

---

## Feel (one breath)

Gaia on a gate. Not Ubuntu stuck at GDM. A Threadripper box that boots water from a stick, owns GRUB, runs Neural API + tissues locally, peers into the water fleet. 3090 now · second GPU later · 128→256 GB when the seat is alive.

---

## Preflight checklist (play before deploy)

### A · biomeOS + Neural API (read · no flash)

- [x] SteamOS analogy documented (`BIOMEOS_OS_TRAJECTORY.md`)
- [x] LiveSpore vs ColdSpore doctrine known
- [x] LiveSpore `x86_64` **graphs + scripts + manifest** present (`livespore-usb/`)
- [ ] **BLOCKER:** `livespore-usb/x86_64/primals/` is **empty**
- [ ] **BLOCKER:** `plasmidBin/primals/{biomeos,beardog,…}` (no `.exe`) are still **PE/MZ Windows** — not musl ELF. LiveSpore needs `x86_64-linux-musl` builds (cross from WSL/Linux forge or pull genome from nestgate) before stage/Rufus
- [x] Boot path: `scripts/create_livespore.sh` (Alpine ISO + GRUB EFI) — Linux-side forge; Rufus can flash resulting stick/ISO
- [x] Neural API Nest path in LiveSpore README (`start_nest.sh` / `biomeos nucleus start --mode nest`)

### B · benchScale / agentReagents

- Top-level `benchScale/` + `agentReagents/` are **fossils** (point at missing `infra/*`)
- [x] Located usable copies: `gardens/projectNUCLEUS/infra/benchScale` (scenarios) · `primals/bearDog/infra/benchScale` · `primals/bearDog/infra/agentReagents` (yaml)
- [ ] Smoke validate-binary / one yaml reagent (optional this pause)
- [ ] If docker required: start **Docker Desktop** / `com.docker.service` (**Stopped**)

### C · Docker

- [x] Client **28.0.4** present
- [ ] Engine **down** (`dockerDesktopLinuxEngine` pipe missing) — start Desktop before any forge container work
- [ ] Never bake secrets into images

### D · biomeGate seat

- Stuck Ubuntu LTS pre-login (GDM) — SSH key not enrolled; LAN seen at `.114` / `.113`
- [ ] **Either** console: enroll SSH + salvage Ubuntu as temporary host for LiveSpore test  
- [ ] **Or** intentional wipe: Rufus LiveSpore → install amalgam as new root (accept data loss on that disk)
- [ ] After boot: mito / Ollama / dated tissues / join water fleet `:11434` peer
- [ ] Then: seat remaining 128 GB → 256 GB; wire second GPU

### E · Flash gate (Rufus)

Only when A–C green and D strategy chosen:

1. Build/verify LiveSpore (or amalgam) ISO on polaris  
2. Rufus → USB (DD/ISO mode per forge docs)  
3. Boot biomeGate from stick · install to internal disk · leave GRUB  
4. First boot NUCLEUS · enroll keys · tissue pull · fleet enmesh  
5. Gut stamp + wateringHole result note

---

## Explicit non-goals this pause

- No Rufus flash yet  
- No “biomeOS replaces Linux kernel” claim — amalgam **on** Linux + GRUB  
- No cub content · no secrets in git  

---

## Mise en place

→ **`handoffs/BIOMEGATE_MISE_EN_PLACE_2026-12-05.md`**  
→ `scripts/gaian/livespore_mise_en_place.ps1` → `runtime/livespore-stage/`

## Next agent move

1. Land musl ELF core NUCLEUS onto stage (depot peer or WSL forge)  
2. Re-run mise script until `ready_for_create_livespore = true`  
3. Human **flash** → create_livespore / Rufus · keep GRUB  
4. Gut stamp result on this handoff
