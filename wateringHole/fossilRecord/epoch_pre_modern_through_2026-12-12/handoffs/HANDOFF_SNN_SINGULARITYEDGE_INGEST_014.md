# Handoff 014 — Singularity Edge SNN ingest · 2026-12-09

**Trigger:** Jan (Singularity Edge) — Animat-Steve = SNN agent in Minecraft/Mineclonia, zero pretrain, online learning, neuromodulators.  
**GitLab:** https://gitlab.com/singularityedge/animat-steve  
**Org:** https://singularityedge.gitlab.io/ · HF https://huggingface.co/SingularityEdge

## Ingested (nest `N:\Gaia\ingested\snn\`)

| Tree | Head / note |
|---|---|
| `animat-steve/` | `3ef4187` — JAX+XLA · `snn_brain/` · Luanti/Mineclonia · ~5.4k units / ~6.28M plastic slots |
| `snn-energy-bench/` | `d975c65` |
| `richer-topology-esn-drones/` | `e488a01` |
| `hf/FlyDrone-SNN/` | snapshot OK (~509 MB) — FlyWire LIF + ckpts |
| `hf/FlyDrone-ESN/` | snapshot OK |

Stamp: `data/gut/snn-ingest-singularityedge.json`  
Script: `scripts/gaian/ingest-singularityedge-snn.py`

## Routing law (Vitruvian)

```text
SNN / ESN / connectome  →  NODE Atomic (barraCuda · toadStool · coralReef)
                         +  Akida research (eastGate / biomeGate when green)
Embodied Mineclonia     →  animat-steve Luanti bridge (later)
LLM chat tongue         →  Ollama / ATOMIC   ← NOT these models
Media / diffusion       →  Comfy
```

Animat neuromodulators (ACh curiosity, NE surprise, DA RPE, Fear) rhyme with Gaia affective organs — study path, not drop-in GGUF.

## What Steve is (short)

- 100% spiking online plasticity (STDP, BTSP, 5 ms R-STDP) — **no** `jax.grad`
- Affective system + 15 atomic motor channels in Mineclonia
- Research prototype: closed-loop goal learning not yet proven (see their RESEARCH_DIRECTION.md)

## Next

1. Smoke-read `snn_brain/config.py` vs barraCuda ESN / reservoir ops
2. Optional: Luanti/Mineclonia desk seat (Kenshi/ludo mantle sibling — embodied SNN play)
3. Akida: map LIF/connectome lessons — do not disturb live Akida seat without Kevin
4. Re-run ingest script after upstream bumps

```powershell
python N:\Gaia\scripts\gaian\ingest-singularityedge-snn.py
```
