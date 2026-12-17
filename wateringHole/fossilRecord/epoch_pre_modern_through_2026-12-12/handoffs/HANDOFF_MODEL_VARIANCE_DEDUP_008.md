# HANDOFF — Model variance · dedup · adventure (Ollama ↔ Comfy)
## 2026-12-08 · Northgate chair · Polaris nest

**TO:** Kevin / next chair  
**FROM:** Northgate chair  
**RE:** What we HAVE · what overlaps · Sulphur-3 + weird next pulls

### Snapshot
| Stack | Count | On-disk | Seat |
|---|---|---|---|
| **Ollama** (Polaris `:11434`) | **25 tags** | blobs **~189 GB** (nominal tag sum ~266 GB → ~77 GB already layer-shared) | `N:\ollama\models` |
| **Comfy** (`N:\comfy`) | **2 checkpoints** | **~9.1 GB** | SDXL 1.0 + RealisticVision v5.1 |
| **Forge** (`N:\forge`) | was 1 RV copy | **deduped** → empty of weights | exact MD5 twin of Comfy RV |

Evidence: `gaia/sovereign-local/results/polaris-ollama-inventory-008.json` · `model-variance-inventory-008.json`

---

## Ollama — what we HAVE (by job)

| Job | Tags (Polaris) | Notes |
|---|---|---|
| **Pilot coding** | `qwen3.6:35b-a3b` (~23G) · `qwen4:35b-a3b` (~37G) | 3.6 = tok/s king · 4 = agent/vision/tools |
| **Heavy / weird MoE** | `flint:40b` (~23G NVFP4) | Already an adventure model |
| **Mid general** | `qwen3.8:27b` · `gaia-tissue-code:2026-12-07` (same 27.3B family) | |
| **Code mid** | `qwen2.5-coder:32b` · `codestral:22b` · `deepseek-coder-v2:16b` · `qwen2.5-coder:14b` | Overlap zone |
| **Tissue wrappers** | heart/cortex/code-05 · forge/reason-07 | System-prompt skins on base families |
| **Fast** | `qwen3:8b` · `llama3.2:3b` · `qwen3:14b` · `phi4` · `gemma3:12b` | |
| **Vision** | `qwen3-vl:8b/4b` · `minicpm-v` · `glm-ocr` · (+ qwen3.6/4/3.8 vision) | Vision is crowded |
| **Embed** | `nomic-embed-text` (768) · `mxbai-embed-large` (1024) | Keep both (dim mismatch) |

Fleet also advertises eastGate/biome aliases (tinyllama, mythoPrimal, etc.) — **not** on Polaris blobs.

---

## Dedup / redox (safe vs hold)

### Done
- **Forge ↔ Comfy:** deleted `N:\forge\...\realisticVisionV51_v51VAE.safetensors` — **byte-identical** to Comfy copy (MD5 `2284647e…`). Saved **~2.1 GB**.

### Soft Ollama families (Modelfile / same shape — digests differ)
| Family | Tags | Redox |
|---|---|---|
| qwen2 14.8B Q4 | `qwen2.5-coder:14b` + tissues code/heart/cortex `:2026-12-05` | **Keep tissues** (identity prompts). Base may stay as FROM target. |
| deepseek2 15.7B | `deepseek-coder-v2:16b` ≈ `gaia-tissue-forge:2026-12-07` | Keep forge tissue; base optional. |
| phi3 14.7B | `phi4:latest` ≈ `gaia-tissue-reason:2026-12-07` | Keep reason tissue; `phi4` optional. |
| qwen35 27.3B | `qwen3.8:27b` ≈ `gaia-tissue-code:2026-12-07` | Prefer **one** public name + tissue; don’t double-pull. |

### Optional reclaim (ask before `ollama rm`) — estimated if layers not shared
| Candidate | Why optional |
|---|---|
| `minicpm-v` | Covered by `qwen3-vl:*` + qwen3.6/4 vision |
| `qwen3:14b` | Between `qwen3:8b` and 27b/35b MoE |
| `codestral:22b` | Overlaps `qwen2.5-coder:32b` for FIM/code |
| `glm-ocr` | Niche; keep if OCR pipeline uses it |

**Do not rm:** qwen3.6 · qwen4 · flint · tissue dated tags · both embeds · at least one VL.

Comfy is **not** overweight — it is **under** diversified (only SD1.5-ish RV + SDXL base). Variance lives mostly in Ollama.

---

## Sulphur-3 (you said “sulfur 3”)

**Not an Ollama chat model.**  
`SulphurAI/Sulphur-3` = **uncensored MiniMax-H3** fine-tune → **joint video + 32 kHz stereo audio** in **ComfyUI**.

| Piece | Size | Path |
|---|---|---|
| DiT GGUF Q4_K_M (`Abiray/Sulphur-3-GGUF`) | ~11.6 GB | `models/diffusion_models/` or `unet/` |
| Text encoder Qwen3-VL-32B (GGUF Q4 / NVFP4) | ~12–16 GB | `models/text_encoders/` |
| Video VAE + Audio VAE | ~3–6 GB | `models/vae/` |
| Optional Turbo LoRA | small | `models/loras/` |

**Polaris 5090:** comfortable for Q4 DiT + TE (peak often ~18–32 GB depending on clip + dynamic VRAM).  
**Total download kit:** ~30–35 GB nest space. Needs ComfyUI-GGUF (+ MiniMax-H3 nodes/workflow).

Law: Sulphur lives under **`N:\comfy\models\...`**, never Ollama blobs.

---

## Adventure / weird next (variance, not more Qwen clones)

### Comfy (media mouth — biggest gap)
| Pull | Why |
|---|---|
| **Sulphur-3 Q4_K_M kit** | Weird video+audio · adventure target #1 |
| Flux / SD3.5 / Pony or Illustrious | Style variance beyond SDXL+RV |
| ControlNet / IP-Adapter / upscalers | Pipeline depth (currently near-zero) |
| Audio-only or SVD/Wan lite | If Sulphur too heavy first step |

### Ollama (text mouth — fill missing *flavors*)
| Pull | Size class | Why |
|---|---|---|
| `eriktonon/moonlight-dusk-uncensored` (26B-A4B) | ~14 GB | Creative/RP MoE · different personality than Qwen/Flint |
| ArliAI RPMax 12B (HF→ollama) | ~7–8 GB | Dedicated creative writing variance |
| Hermes / Dolphin / Command-R style | mid | Tool+chat character diversity |
| **Skip for now:** Flint-abliterated | ~24 GB | We already have `flint:40b`; abliterated = research/red-team only |
| **Skip / biome catalog:** MiniMax-M3.1-Flash ~112 GB | RAM-class | eastGate/biome later — not desk |

---

## Recommended order (execute when Kevin says pull)
1. **Comfy Sulphur-3 Q4 kit** on `N:\comfy` (adventure video).
2. **One** creative Ollama: Moonlight-Dusk **or** RPMax (not both first night).
3. Optional Ollama soft-rm after Kevin ack (`minicpm-v` / `codestral` / `qwen3:14b`).
4. Leave biome 100B+ queue in `HANDOFF_OPEN_MODEL_DISCOVERY_003.md`.

### Verify
```text
curl http://127.0.0.1:11434/api/tags
dir N:\comfy\models\checkpoints
# after Sulphur:
dir N:\comfy\models\diffusion_models
dir N:\comfy\models\text_encoders
dir N:\comfy\models\vae
```
