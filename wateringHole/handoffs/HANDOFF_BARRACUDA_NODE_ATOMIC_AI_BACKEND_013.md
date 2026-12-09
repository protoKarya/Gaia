# Handoff 013 — barraCuda shaders × NODE Atomic as Rust local-AI backend · 2026-12-09

**Question:** Does barraCuda already have all the shaders we need? What’s missing if NODE Atomic is the Rust backend for **all** local AI?

## Verdict

**Shaders for sovereign math / ML building-blocks: YES — deep and broad.**  
**Shaders/runtime to replace Ollama + Comfy as the whole local-AI stack: NO — and should not.**

NODE Atomic should be the **Rust compute/orchestration backend**. Ollama remains the **tongue** (GGUF LLM). Comfy remains the **media hand**. ATOMIC `:7780` remains the **OpenAI tip**.

```text
Clients / GaiaIDE / evolve
        │
   ATOMIC :7780  (songBird tip)
        │
   Fleet :11435  → Ollama seats (weights on N:)
        │
   NODE Atomic (Rust)
     toadStool :7792   discover / schedule / silicon
     coralReef :7794   compile WGSL→backend
     barraCuda :7793   execute math / tensors / ML ops
        │
   Comfy :8188         diffusion / Sulphur (media)
```

## What barraCuda already has (live Polaris)

| Fact | Evidence |
|---|---|
| Version | `0.4.0` · doctor healthy · RTX 5090 · f64 shaders on |
| WGSL corpus | **~861** files under primal (`shaders/` ≈782 + ops-local); README claims 859+ |
| Big families | math 107 · misc 73 · lattice 50 · activation 40 · reduce 38 · loss 34 · linalg 32 · norm 28 · md 23 · science 22 · **attention 19** · bio 42 · tensor 43 · optimizer 18 · pooling 17 · folding 15 · conv 11 · audio 9 · ml 8 · quantized 4 · spatial 4 |
| Attention kit | flash_attention · SDPA · GQA · MHA proj · **RoPE** · ALiBi · cross-attn · AlphaFold-ish triangle/MSA (science) |
| Live IPC (101 methods) | `ml.attention` · `ml.mlp_*` · `ml.esn_predict` · `tensor.matmul` · `activation.softmax/gelu` · full stats/linalg/spectral/fhe domains |
| Consumes | `shader.compile.*` + `compute.dispatch*` from coralReef / toadStool |

For **science springs, joules envelope math, small MLP/ESN, tensor GEMM, attention kernels as ops** — the shader shelf is already there.

## What’s missing (for “ALL local AI”)

### A. Not barraCuda’s job (keep sibling organs)

| Gap | Owner |
|---|---|
| GGUF LLM load / decode / sample / chat | **Ollama** (tongue) |
| Diffusion / DiT / video (Sulphur, LTX) | **Comfy** (media) |
| OpenAI HTTP tip / IDE mouth | **ATOMIC** songBird |
| Agent tool loops | OpenClaw / squirrel (claws) |

Trying to grow barraCuda into a llama.cpp clone duplicates tongue and burns Vitruvian law.

### B. Real barraCuda / trio gaps (optimize here)

| Gap | Why it matters | Status |
|---|---|---|
| **Full transformer serving** | No tokenizer→prefill→decode→KV-cache product path; IPC is op-level (`ml.attention`, `tensor.matmul`), not “run qwen3” | By design — wire Ollama |
| **Tensor-core MMA end-to-end** | F16/BF16/TF32 route to `HardwareHint::TensorCore` + `shader.compile.gemm`; needs coralReef HMMA codegen hot on this seat | Routed; codegen/live path still the bottleneck |
| **Trio readback / live compile-on-dispatch** | Spring→barra→coral→toad→GPU→buffers home | Spec’d; parts Done, readback/live-compile were Planned |
| **K-quant / GGML parity (Q2_K–Q6_K)** | Precision ladder Phase 7 — needed only if we ever load LLM weights *inside* barra | Not required if tongue=Ollama |
| **Diffusion DiT kernels** | Not in shader families as a Comfy replacement | Keep Comfy |
| **Doctor / pool noise on Polaris** | MultiDevicePool lists **4** adapters (5090×2 + iGPU×2) and ~8GB VRAM labels — under-reports 32GB seat | Redox: prefer discrete-only pool / fix adapter dedupe |
| **`sovereign_ipc: false`** on live capabilities | Node servers up, but full sovereign IPC flag not green yet on this bind | Wire coralReef peer discovery from barra on `:7794` |

### C. Wiring gaps on *this* chair (actionable)

1. Ensure barraCuda discovers **coralReef `:7794`** and toadStool `:7792` (capability scan), not only listens alone.
2. Point Kenshi / organs assist at NODE for **numeric** work (envelope digests, shadow-cast math) while evolve text stays Fleet/ATOMIC.
3. Dedupe multi-adapter pool so 5090 VRAM/scheduling is truthful.
4. Optional: expose a thin `node-atomic` facade JSON at `:7780` sidecar or gut stamp so clients see one Rust backend map.

## Law (stamp)

**NODE Atomic = Rust backend for all local *compute*.**  
**Ollama = Rust-adjacent tongue for all local *language weights*.**  
**Comfy = media. ATOMIC = tip.**

Do not merge tongue into barraCuda shaders. Do complete the **toad ↔ coral ↔ barra** pipeline so every local AI organ that needs GPU math hits NODE first.

## EXECUTED 2026-12-09 (chair)

- Reinject with peer env: `BARRACUDA_SHADER_COMPILER_ADDR=127.0.0.1:7794`, `BARRACUDA_DISPATCH_ADDR=127.0.0.1:7792`, `BARRACUDA_GPU_ADAPTER=NVIDIA`
- Discovery manifests under `N:\Gaia\runtime\xdg\ecoPrimals\`
- coralReef `shader.compile.wgsl` **success** (PTX / sm_70, ~3ms smoke)
- toadStool needs riboCipher `[0xEC,0x01]` prefix — `identity.get` OK with CLEAR signal
- `device.list` → single RTX 5090 (adapter filter works); `device.pool` still enumerates 4 wgpu views (known noise / VRAM under-report)
- `sovereign_ipc` still **false** on capabilities — shipping bin may lack live sovereign-dispatch attach; peers are reachable via explicit env
- Facade: `data/gut/node-atomic-facade.json` · verify: `data/gut/_verify_node_atomic_peers.py`

## Kevin one-liners

```powershell
N:\Gaia\scripts\gaian\inject-node-atomic-polaris.ps1
python N:\Gaia\data\gut\_verify_node_atomic_peers.py
python C:\Users\mokke\Desktop\KenshiReborn\engine\sourDough\organs_assist.py
```

## Cross-refs

- `primals/barraCuda/README.md` · `WHATS_NEXT.md` · `specs/REMAINING_WORK.md` (fossil + P1.5 trio)
- `HANDOFF_NODE_ATOMIC_POLARIS_CROSSWIRE_012.md`
- `gaia/sovereign-local/VITRUVIAN_LOCAL_AI_BODY.md`
