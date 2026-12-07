# Second GPU for biomeGate — pick before any swap

**Stamp:** 2026-12-05  
**Law:** No part swaps until live Cursor/backend usage feels good.  
**Primary card now:** RTX **3090** 24 GB (CUDA heart).

## Inventory you named

| Card | VRAM / arch | Fits heart backend? | Verdict |
|------|-------------|---------------------|---------|
| **RTX 5060** | 8 GB · Blackwell · **CUDA** | Yes as **second mouth** | **Best pragmatic #2 for OUR backend** |
| **Radeon Instinct MI50** | **16 GB HBM2** · gfx906 · ROCm | Science / coralReef / HBM2 | **Best #2 for sovereign compute destiny** — not Ollama-easy |
| **Intel Arc** | mid · Xe | Weak Ollama/CUDA story | **Keep off the heart** (or junk-drawer PC) |
| Other odd cards | varies | Only if **NVIDIA + enough VRAM** | Prefer more VRAM CUDA over Arc |

## Recommendation (two lanes)

### Lane A — Cursor / tissues / “OUR backend” (what you’re dogfooding)
**Seat the RTX 5060 second.**

- Same **CUDA** stack as the 3090 → Ollama / tissues / fleet stay simple  
- Use it as a **small-model / parallel mouth** (7B–14B) while 3090 keeps code/heart  
- 8 GB won’t beat the 3090 for big models — that’s fine; it’s a **helper GPU**, not a replacement  

### Lane B — HBM2 / hotSpring / coralReef science
**Seat the MI50** (or both MI50s later).

- Matches HARDWARE.md biomeGate HBM2 destiny  
- ROCm + NVIDIA dual-stack is **real ops cost** (drivers, device pick, toadStool/coral paths)  
- Do **after** backend live usage is boring-stable — don’t risk the Cursor mouth mid-climb  

### Don’t
- Don’t put **Arc** on the heart for LLM serving  
- Don’t yank the 3090  
- Don’t swap anything until `data/gut/backend-live-usage.json` and your fingers agree  

## Akida (separate lobe)
Still **northgate → biomegate** when ready — NPU beside GPU, not a substitute for the second GPU pick above.
