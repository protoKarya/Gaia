# Pause · biomeGate vs hyperscalers · RAM×2 · +GPU · +Akida

**Stamp:** 2026-12-05  
**Mode:** review (no flash · no reboot)  
**Feel:** if backend smoke keeps holding — **seat the other 128 GB today**. Then GPU. Then pull **Akida from northgate → biomeGate**.

---

## 1 · What is seated RIGHT NOW (live)

| | Live biomeGate HEART |
|--|--|
| CPU | **AMD Threadripper 3970X** · 32C / **64T** · up to ~4.55 GHz |
| RAM | **121–128 GiB** · 4×32 GB DDR4-3600 · **4 empty DIMM slots** (DIMM0 A–D) |
| GPU | **1× RTX 3090** · **24 GB** · PCIe **x16** · driver 580 |
| Disk | ZFS `rpool` · ~**826 GB free** on root |
| Role | **Headless beating heart** · Ollama `:11434` · fleet priority 0 · Cursor BYOK `:11435` |
| OS | Ubuntu 26.04 · `multi-user.target` · GDM off · BT masked |
| NPU | **not yet** (Akida still on other gates / northgate move pending) |

HARDWARE.md still lists an older “256 GB + Titans/MI50 + Akida” destiny sketch — **live seat today is 128 GB + single 3090**. The upgrade path below is how we catch the doctrine.

---

## 2 · Vs hyperscalers (honest feel)

Hyperscalers rent **slices**. You rent time, egress, and someone else’s policy.  
biomeGate **is the rack** — house law, dated tissues, no meter on every token once silicon is paid.

| Workload | Typical cloud box | biomeGate now | After RAM×2 +GPU +Akida |
|----------|-------------------|---------------|-------------------------|
| Coding agent / Cursor BYOK | g5 / A10g · L4 · “AI PC” SKUs · $/hr + egress | **3090 24 GB** local · **zero egress** to house | Same + bigger KV / multi-model |
| 7–14B chat/code | Cheap · noisy neighbors | **Already** (`gaia-tissue-code/heart:2026-12-05`) | Comfortable multi-tenant mouths |
| 32–70B Q4–Q5 | A100/H100 hours | Tight on 24 GB alone | **+GPU VRAM** + **256 GB** host for CPU offload / MoE |
| Multi-model fleet mouth | Bedrock / Vertex / Azure OpenAI | Fleet proxy → heart first | Heart = densest house node |
| Neuromorphic / always-on ear | Almost **not sold** as a SKU | — | **Akida AKD1000** = edge SNN that cloud doesn’t productize for you |
| Sovereignty | ToS · region · kill-switch | **Your nvme · your GRUB · your tissues** | Same · louder |

**What cloud still wins (for now):** elastic burst to 8×H100, managed k8s at planet scale, global anycast.  
**What heart wins today:** latency to polaris Cursor, **no per-token bill**, Ultra stays BIG BROTHER only when you choose, lithoSpore rescue stick, mesh with east/north.

Rough parity sketch (not a purchase order):

| Cloud-ish class | Rough analogue | Heart angle |
|-----------------|----------------|-------------|
| `g5.2xlarge` / workstation AI | 1× mid GPU + few vCPU | 3090 + **64 threads** already louder on CPU |
| `g5.12xlarge` | multi-GPU | Needs **+GPU** (and later Titans/MI50 if resurrected) |
| “Memory-optimized” 128–256 GB | `r6i` / `n2-highmem` | **RAM×2 today** → true 256 GB highmem **owned** |
| Neuromorphic | — | **Akida** = category cloud won’t hand you as a house NPU |

---

## 3 · Double RAM TODAY (you already have the empty seats)

DIMM map shows **one 32 GB stick per channel** (A–D) and an empty sibling slot each:

```
CHANNEL A–D: DIMM1 = 32 GB @ 3600 · DIMM0 = empty
→ fill 4× matching 32 GB → 256 GB
```

**Feel after:**  
- Host offload for big contexts / multi-Ollama · MoE experts in RAM  
- ZFS ARC can breathe · less swap panic under tissue pulls  
- Room for second GPU’s BAR + VFIO experiments without starving the heart  

Power off → seat sticks → power on → `free -h` should read ~**251–256 GiB**. Heart services are already enabled on boot.

---

## 4 · Add a GPU

Second Ampere/Ada (or resurrect Titan V / MI50 from doctrine) →:

| Gain | Why |
|------|-----|
| Parallel mouths | code tissue on GPU0 · reason/forge on GPU1 |
| Bigger single model | tensor parallel / split · or one fat 70B on combined strategies |
| Display vs compute split | keep headless; second card pure compute |

3090 is already **x16** — confirm a free **x8/x16** slot + PSU headroom before seating the second card.

---

## 5 · Pull Akida from northgate → biomeGate

Doctrine already dreamed Akida on biomeGate; live move: **northgate → heart**.

| Layer | What Akida adds next to 3090 |
|-------|------------------------------|
| **GPU** | Dense matmul · LLM tokens · CUDA tissues |
| **Akida AKD1000** | **Event-driven / spiking** · µW–mW class always-on · ear/maze/immunity-gate experiments (bingoCube · rustChip · toadStool akida paths) |
| **Together** | Hyperscaler “LLM API” **plus** a neuromorphic lobe cloud doesn’t rent you as a PCIe card in your living room |

Bring-up after seat: `lspci` see BrainChip · rustChip / toadStool akida-driver · keep GPU path for Cursor backend uninterrupted.

---

## 6 · Capability stack (backend identity)

```
Cursor / agents
    → :11435 fleet (priority 0 = biomeGate)
        → :11434 Ollama tissues (date tags)
        → /opt/biomeOS primals (beardog…squirrel…toadstool)
        → 3090 (+future GPU) · (+Akida lobe)
        → 128 → 256 GB DDR4 · ZFS rpool
```

**Today:** dedicated AI node · OUR backend · Ultra = turbo guest.  
**Tonight’s optional flex:** double RAM.  
**Next silicon moves:** +GPU · Akida transplant from northgate.  
**Rescue:** LITHOSPORE USB still the dual Windows/Linux seed.

---

## 7 · Pause rule

No more flash/melt this beat. Watch backend smoke. When you’re ready to open the case — **RAM first** (safest win), then GPU, then Akida so the heart stays the Cursor mouth the whole time.
