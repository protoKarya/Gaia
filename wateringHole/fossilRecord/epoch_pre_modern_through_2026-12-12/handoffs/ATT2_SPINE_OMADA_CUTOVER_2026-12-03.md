# ATT2 spine → Omada cutover · walkthrough for swiftGate

**Date:** 2026-12-03  
**Who:** Kevin later today · **agent seat:** swiftGate (LAN2 / House 2 / near Omada)  
**Goal:** Move outer fiber ear from ATT1 (≈1G) onto ATT2 (multi‑gig / ~5G path) without locking the lot.

**Law:** Never paint homestead WAN in public A. Never leave two uplinks ATT↔Omada at once. Never put fiber/ONT SFP into Omada.

---

## Port map (both ATT boxes)

| Mouth | Role |
|-------|------|
| **Red** | OUTER / ONT-copper side (ISP ear) |
| **SFP+ near fiber ingress** | **Fiber IN** (ONT cage) — not a LAN out |
| **Blue** | Fast LAN out (ATT1 ≈2.5G class · ATT2 multi‑gig / ~5–10G class) |
| **Yellow ×3** | Normal LAN fanout / laptop management |

**ATT2 truth:** fiber **in** on SFP · house **out** on blue/10G copper → Omada.  
SFP by the fiber door ≠ “fiber out to Omada.”

---

## Why we locked up before

1. **Loop** — ATT1 and ATT2 (or blue + second path) both feeding Omada  
2. **WAN-on-LAN** — treating fiber SFP like a switch uplink into Omada  
3. **Double brain** — ATT still routing + Omada routing (no passthrough) · BGW hairpin pain  
4. Two gateways both claiming router on the same fabric

---

## Phase 0 — Access ATT2 **without** ripping ATT1

Do this first (safe · spine can stay on ATT1):

1. Laptop → **one yellow/blue on ATT2 only** (Wi‑Fi off · unplug from Omada/ATT1).  
2. Open AT&T UI (commonly `192.168.1.254`).  
3. Confirm fiber/SFP is online / authenticated.  
4. Note which port is the **fast LAN out** (blue / multi‑gig).  
5. Set **IP Passthrough** or **DMZ+** toward the Omada WAN MAC (or the device that will hold WAN).  
6. Do **not** plug ATT2 into Omada yet if ATT1 is still the Omada WAN uplink.

swiftGate agent checklist:
- [ ] Kevin can reach ATT2 UI on direct copper  
- [ ] Passthrough/DMZ+ set  
- [ ] Fast LAN port identified  
- [ ] ATT1 still sole Omada WAN (for now)

---

## Phase 1 — Stabilize on LAN2 eth (swiftGate seat)

While ATT1 still holds the spine:

- Prefer **LAN2 Ethernet** (Omada SX3008F side / House 2) for the agent walkthrough — more stable than Wi‑Fi.  
- Keep Omada controller reachable.  
- Know which Omada port is **WAN** (or the uplink that currently faces ATT1).

swiftGate agent checklist:
- [ ] swiftGate on LAN2 eth (not flaky Wi‑Fi)  
- [ ] Omada UI reachable  
- [ ] Current ATT1→Omada uplink port labeled / photographed mentally  
- [ ] One spare known‑good DAC/Cat6 for ATT2 fast LAN → Omada WAN

---

## Phase 2 — Cutover (short window)

**Target shape:**

```
ATT fiber → ATT2 SFP (OUTER in)
                ↓
         ATT2 fast LAN copper (blue / 10G)
                ↓
            Omada WAN
                ↓
         Omada LAN fabric → lot / LAN2
```

**Steps (one brain at a time):**

1. On Omada: note WAN port · optional: short maintenance window.  
2. Move **fiber / ONT** onto **ATT2 SFP** (or ATT2 red if that is still the ONT copper path).  
3. **Unplug ATT1 → Omada** uplink completely.  
4. Plug **only** ATT2 **fast LAN → Omada WAN**.  
5. Wait for Omada WAN up · DHCP/passthrough lease · test one client on LAN2 eth.  
6. Leave ATT1 **dark or isolated** (no second uplink into Omada).

**Rollback:** unplug ATT2→Omada · restore fiber to ATT1 · ATT1 fast/LAN → Omada WAN · one cable only.

swiftGate agent checklist:
- [ ] Fiber on ATT2 SFP  
- [ ] ATT1 uplink removed  
- [ ] Single ATT2→Omada copper  
- [ ] Omada WAN up  
- [ ] LAN2 eth client has internet  
- [ ] No second ATT feeding Omada

---

## Phase 3 — Prove the win (~5G vs ~1G)

- Speed test from a **wired** LAN2 host (not Wi‑Fi).  
- Confirm Omada WAN negotiates multi‑gig if the port pair supports it.  
- Confirm ATT2 stays in passthrough (Omada is the router).  
- Optional: ATT1 powered for backup UI only — **not** linked into Omada.

---

## Do / Don’t (agent recite before hands move)

**Do**
- One uplink ATT↔Omada  
- Fiber stays on ATT2 SFP  
- Passthrough/DMZ+ on ATT2  
- Walk Kevin on LAN2 eth from swiftGate

**Don’t**
- SFP/fiber into Omada  
- ATT1 + ATT2 both into Omada  
- Skip passthrough  
- Cutover on Wi‑Fi only

---

## Related fossils

- `wateringHole/heads/LEWIS_CLARK_WAVE244.md` — swiftGate · LAN2 · Omada SX3008F  
- `wateringHole/heads/INTERSYSTEM_GENETICS_WAVE244.md` — BGW320 hairpin NAT pain  
- This file — ATT2 spine cutover runbook

---

## One-liner for the agent

> Access ATT2 on direct copper → passthrough → cut fiber onto ATT2 SFP → single fast LAN to Omada → kill ATT1 uplink → stabilize on LAN2 eth. SFP by fiber = IN. Blue/10G = OUT.
