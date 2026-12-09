# Vitruvian local-AI body · nestgate.io Klein
## Codified 2026-12-09 · Northgate chair · exploration phase

**Face:** [nestgate.io](https://nestgate.io/) = **BODY** · Klein tube · INNER of OUTER Trefoil  
**Law:** HUD = SKIN above · GitHub↑ ABOVE · nestGate = HANDS (CAS) · local AI = living organs on the nest (`N:`)

This sheet maps **Hermes (both)** · **Unsloth** · **Ollama/Comfy/OpenClaw** onto the Vitruvian / Klein body so execute does not invent a second anatomy.

---

## 1. Body regions (AI organs)

```text
                         HEAD (chair / over-agent)
                    Cursor cloud picker · strategy
                                 │
              EYES / SENSES          CLAWS
           squirrel · Fleet        OpenClaw
           Comfy vision/OCR        agent exec
                                 │
        ┌────────────────────────┼────────────────────────┐
        │                        │                        │
   TONGUE (mouth)           GUT / MEMORY              KITCHEN
   Ollama nest              nestGate CAS              Unsloth
   tissues · Hermes-4       rhizo · loam · sweet      requant/finetune
   flint · qwen*            Qdrant = derived only     mix / remake
        │                        │                        │
        └──────────── HANDS (nestGate + bearDog) ─────────┘
                         identity · put/get
                                 │
                    HEART (inference seats)
              Polaris :11434 · Fleet :11435
              biomeGate HPC · eastGate :11436
                                 │
              FEET (from data/gut/vitruvian-feet-ports.json)
         LEFT :7780 AI mouth    RIGHT :80/:443 web Trefoil
                                 │
                    MEDIA HAND (Comfy nest)
              Sulphur · LTX · SDXL · Banana*=weather API

              NODE ATOMICS (Polaris tcp_only · 2026-12-09)
         toadStool :7792 · barraCuda :7793 · coralReef :7794
         = Rust backend for local COMPUTE (not LLM tongue / not Comfy)
```

\*Banana Partner = **outer weather** through SKIN — not a local organ. Prompts leave the tube.  
Node inject: `scripts/gaian/inject-node-atomic-polaris.ps1` · stamp `data/gut/node-atomic-polaris.json`.  
Shader audit: `wateringHole/handoffs/HANDOFF_BARRACUDA_NODE_ATOMIC_AI_BACKEND_013.md` — ~861 WGSL; attention/RoPE/flash present; **do not** replace Ollama/Comfy.

---

## 2. Slot law (what each thing IS)

| Organ | Thing | Vitruvian slot | nestgate.io meaning |
|---|---|---|---|
| **Tongue** | Ollama on `N:\ollama\models` | Mouth / speech | What the BODY says when THROUGH asks |
| **Tongue flavor** | **Hermes-4 weights** (Nous) | Taste / dialect on the same tongue | Tool/chat character — not a second mouth |
| **Optional limb** | **Hermes Agent runtime** | Arm that *wears* tongues | Persistent pet shell — **never** canonical memory |
| **Kitchen** | **Unsloth** | Digestive remix / metabolism | Requantize · finetune · merge → feed tongue |
| **Claws** | OpenClaw (local-only) | Hands that grip tools via tongue | Loopback · coding profile · no channels unless asked |
| **Media hand** | Comfy `N:\comfy\models` | Making / painting / video | Sulphur local; Banana = outer skin API |
| **CAS hands** | nestGate | Hold / remember objects | Authority for content — Hermes DB forbidden as home |
| **Spine/heart** | Fleet + seats | Circulation of inference | `:11435` loopback · chairs do not open LAN Fleet |
| **Klein face** | nestgate.io | BODY surface | Shows rooms / PLAY — does not store weights |

---

## 3. Both Hermes — yes, both useful

| Hermes | Organ | When |
|---|---|---|
| **Hermes-4 model** | Tongue flavor | Exploration **now** — pull into Ollama, OpenClaw can select `ollama/hermes4:…` |
| **Hermes Agent** | Optional limb | **After** MemoryProvider → nestGate retrieve/ingest (`adapters/hermes-memory-provider.md`) |

They are not duplicates: flavor ≠ body. Limb without our gut = parasite memory.

---

## 4. Unsloth = mixing bowl (metabolism)

| Kitchen move | Body effect |
|---|---|
| Harder quant (Q3 / IQ / UD) | Bigger models fit same heart VRAM/RAM |
| Gentler quant / headroom | Smaller tongue + more **context / KV / concurrency** |
| Finetune / merge / ablate | Nest-owned tissues → `ollama create` |
| Export GGUF | Drop on tongue (`N:\ollama\models`) or media hand when GGUF-capable |

Unsloth does **not** speak to the world. It only remakes clay for tongue / media hand.

---

## 5. Exploration phase (worth it)

Variance first · redox later:

1. Codify (this sheet) ✓  
2. Execute queue (see handoff 009): Hermes-4 14B pull · Unsloth install/path · one requant experiment  
3. Stamp tok/s + feel · then dedup soft overlaps  
4. Hermes Agent only when gut adapter dogfoods

---

## 6. Non-goals (keep the silhouette)

- Do not make Unsloth Desktop the house mouth  
- Do not make Hermes session DB canonical  
- Do not bind OpenClaw / Fleet to LAN  
- Do not put weights on C:  
- nestgate.io stays BODY face — weights stay nest (`N:`)

## Related
- Feet: `data/gut/vitruvian-feet-ports.json`  
- Machine stamp: `data/gut/vitruvian-local-ai-body.json`  
- Memory: `adapters/hermes-memory-provider.md` · `adapters/memory-ownership.md`  
- Handoff: `wateringHole/handoffs/HANDOFF_VITRUVIAN_HERMES_UNSLOTH_009.md`
