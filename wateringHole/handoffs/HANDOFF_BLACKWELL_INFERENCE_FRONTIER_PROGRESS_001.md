# HANDOFF — Blackwell Inference Frontier · Progress 001

**Date:** 2026-12-12  
**Chair:** Northgate / Polaris  
**Scope:** P0 Basalt deploy + discovery catalog (bounded). No Fleet rewrite. No eastGate driver changes.  
**Status:** Basalt **LIVE measured** on loopback `:18080`, then stopped so Ollama could reclaim VRAM for compare.

---

## 1. Current installed inference inventory (Northgate)

| Component | State | Notes |
|---|---|---|
| GPU | RTX 5090 32 GB · driver **621.40** · CUDA UMD **13.5** | Idle ~1.2–1.3 GiB display |
| System RAM | **93.6 GiB** total · ~67 GiB free during probes | |
| Nest storage | `N:` ~2.0 TiB free · Ollama nest `N:\ollama\models` (~218 GiB blobs) | Drive law preserved |
| Ollama | **0.40.21** · `C:\…\Ollama\ollama.exe` · nest `N:\ollama\models` | Was down at session start; started for inventory |
| Fleet `:11435` | **down** this session | Loopback law unchanged |
| ATOMIC `:7780` | **down** | |
| ComfyUI `:8188` | **down** | |
| Full CUDA Toolkit | **not installed** | Only driver + nvcuda.dll |
| Basalt | **v0.7.3** experimental under Gaia nest | See §2 |

### Ollama models present (selected)

`qwen3.6:35b-a3b` (22 GB) · `qwen4:35b-a3b` (36 GB) · `qwen3.8:27b` · `hermes4:14b` · `qwen3:8b/14b` · coders · VL · embeddings · RP dialects. Catalog law: `gaia/sovereign-local/MODEL_CATALOG.md`.

### Mesh roster (from `data/local-ai/fleet-gates.json`)

| Gate | URL | Role | This session |
|---|---|---|---|
| polarisLocal | `127.0.0.1:11434` | CHAIR_PILOT | Ollama OK after start |
| biomeGate | `192.168.4.114:11434` | HPC_BACKEND · RTX 5060 · 247 GiB RAM | **unreachable** (timeout) |
| eastGate | `192.168.4.248:11436` | EXECUTION_SEAT | pulse/ollama **unreachable** |
| ironGate / graftGate | rostered | compute / darwin | not probed deep |

Do **not** treat historical `.244` as live. Do **not** change eastGate drivers without Eastgate agent coordination.

---

## 2. Basalt installation + compatibility findings

### Provenance

| Item | Value |
|---|---|
| Engine | [jesdga95/basalt](https://github.com/jesdga95/basalt) **v0.7.3** (2026-12-11) |
| License | **MIT** engine · model pack **Apache-2.0** (Qwen-derived) |
| Windows artifact | `basalt-v0.7.3-windows-x64.zip` (81 687 865 B) |
| Install root | `N:\Gaia\gaia\sovereign-local\engines\basalt\` |
| Model pack | `jesdga/Qwen3.6-35B-A3B-Basalt` → `Qwen3.6-35B-A3B-NVFP4.basalt` |
| Pack size / SHA-256 | **21.09 GiB** · `57fca1e920fce077e917c5a9d3b9e9f7052a2d94c627d67a8c26ef6472bbd536` (**match**) |
| Bind | **`127.0.0.1:18080` only** (config `host` + `port`) |
| APIs | OpenAI `/v1/*` + Anthropic · web stats `/` · `/health` |

### Requirements verified

- Blackwell sm_120: **yes** (5090).
- Driver R580+: **621.40** OK.
- cuBLAS 13: **missing from system** → installed NVIDIA **redistributable** under `engines/basalt/cuda-redist/` (not full toolkit; reversible). PATH prepended by start script.
- Python 3.12 venv + `requirements.txt`: OK.
- `basalt doctor`: **not present** in this Windows release CLI (README ahead of binary); use `--version` + `/health`.

### Network behavior

- Default listen **127.0.0.1** (DNS-rebinding Host checks; docs warn never `0.0.0.0` without `api-key`).
- No LAN/WAN exposure configured.
- Engine log cache under `%USERPROFILE%\.cache\basalt\…` (outside nest — note for later absorption).

### Start / stop

```powershell
N:\Gaia\gaia\sovereign-local\engines\basalt\start-basalt.ps1
# health: http://127.0.0.1:18080/health
# openai: http://127.0.0.1:18080/v1
```

Ollama nest **untouched**. Competing VRAM: stop Basalt before Comfy/games; unload Ollama model before Basalt serve.

---

## 3. First successful local Basalt inference

Cold load (logged):

```
placed ram 0.9GiB 0.4s
placed cuda0 19.3GiB 3.2s
loaded 20.2GiB 3.7s
7445 MiB of VRAM free with everything loaded
```

First chat (`reasoning_effort=none`, temp 0): content **`ready`**.  
Warm coding + tools + JSON: all **pass** (artifacts under `engines/basalt/logs/`).

Server decode lines (warm):

| Probe | pp | tg | server tg tok/s | ttft | draft acc |
|---|---:|---:|---:|---:|---:|
| ready (cold graphs) | 20 | 2 | 163.9 | **4.2 s** | — |
| code | 44 | 108 | **544.6** | 0.1 s | 74% |
| tool | 294 | 39 | **716.9** | 0.1 s | 77% |
| json | 28 | 16 | **645.2** | 0.1 s | 100% |

---

## 4. Comparison vs Ollama `qwen3.6:35b-a3b`

Same prompts. Ollama must use **`think: false`** — default thinking consumed `num_predict` and returned empty `content` on first pass.

| Probe | Basalt wall / gen* | Ollama wall / gen (think=false) | Notes |
|---|---|---|---|
| ready | 4.56 s cold / then tiny | 256 ms / **115 tok/s** | Basalt pays CUDA-graph warm on first call |
| code (fizzbuzz) | **333 ms** / ~324 wall · **545 server** | 415 ms / **330 tok/s** | Same correct code |
| tool call | **167 ms** / tool_calls OK | 249 ms / tool_calls OK | Both emit `get_weather(Detroit,celsius)` |
| json_object | **122 ms** | 192 ms | Both `{"name":"Gaia","version":"1.0"}` |

\*Basalt client wall gen_tok_s includes HTTP; server log is the better decode meter.

**Verdict (this bounded fixture):** Basalt NVFP4+MTP is **clearly faster on warm short agentic turns** on the 5090; Ollama remains the **universal compatibility / nest** path and still produces correct outputs when thinking is disabled. Not a replacement — a specialized Blackwell provider.

---

## 5. VRAM / RAM measurements

| Phase | nvidia-smi used | Notes |
|---|---:|---|
| Idle (display) | ~1.2–1.3 GiB | |
| Basalt loaded idle | ~24.8–25.0 GiB | weights 19.3 GiB GPU + KV pool/checkpoints |
| Basalt during gen | ~25.0 GiB · power ~65–122 W · temp ~32 °C | short probes; not 400 W sustained bench |
| Basalt stopped | ~1.3 GiB | |
| Ollama qwen3.6 resident | ~24.7–24.8 GiB · `ollama ps` 22 GB / 100% GPU | |
| Host RAM free during runs | ~66–67 GiB of 93.6 | Basalt only parked ~0.9 GiB experts in RAM for this pack |

Qwen3.6 Basalt pack is **one-card, all experts on GPU** (multi-GPU refused). Large-RAM hybrid MoE profiles are for other packs (Flash-Next, Qwen4 with spill, etc.).

---

## 6. Structured tool-call results

Basalt (`finish=tool_calls`):

```json
[{"id":"call_c23c69d4c6b544bba4c44f42","type":"function","function":{"name":"get_weather","arguments":"{\"city\": \"Detroit\", \"unit\": \"celsius\"}"}}]
```

Ollama (`think:false`): equivalent `get_weather` with `city=Detroit`, `unit=celsius`.

JSON mode: both engines returned valid objects under constrained prompts.

---

## 7. Coding-agent compatibility

| Client path | Expectation | Status |
|---|---|---|
| OpenAI base `http://127.0.0.1:18080/v1` | Aider / OpenCode / Cline OpenAI-compatible | **API shape confirmed**; live Aider/OpenCode session **not** run this pass |
| Ollama-native `/api/chat` | Squirrel remote HTTP adapter today | **Basalt does not speak this** |
| ATOMIC `:7780` → Fleet | still Ollama-shaped seats | unchanged |
| Hermes MCP / gaia-hands | Ollama `:11434` | preserve |

**Blocker for drop-in Squirrel register:** `primals/squirrel/.../remote_inference` discovers via `/api/tags` and chats via `/api/chat` / `/api/generate`. Basalt needs an **OpenAI-compatible provider adapter** (or a thin Ollama facade) before `inference.register_provider` can treat it as a first-class seat.

---

## 8. Recommended next model

1. **`Qwen4-35B-A3B-NVFP4.basalt`** — already an Ollama baseline (`qwen4:35b-a3b`); Basalt headline model; peer/STQ paths useful later for biomeGate-class cards.  
2. **`Qwen3.8-Flash-Next`** — agentic / long-context / RAM-expert profile (Infernix community comps emphasize TTFT on agent replays).  
3. Hold **Qwen3.6 Basalt** as the proven Blackwell smoke pack on Northgate.

Do not assume every Basalt pack fits or performs on RTX 5060 (biomeGate) the same as 5090.

---

## 9. Alternative-engine discovery matrix

| Engine | License | Activity (as of 2026-12-12) | Hardware fit | Notes | Priority |
|---|---|---|---|---|---|
| **Basalt** | MIT | v0.7.3 · very active | Blackwell only | Deployed here | **P0 done** |
| **Infernix** | Apache-2.0 | pushed today · ~362★ | RTX 5090 Windows-first | Agentic TTFT / prefix cache claims; next Northgate spike candidate | **P1 next** |
| **Strata** | MIT | ~61k★ · huge | NVIDIA/AMD/Intel/Apple | Broad consumer; not Blackwell-specialized | P1 catalog |
| **PolyStrata** | MIT | ~2.5k★ · active | CUDA 13 / HIP | Dual-engine; more models | P1 catalog |
| **Plinth** | Apache-2.0 · Rust/Tauri | new (Dec 7) · active | multi-engine launcher | OpenAI tip `:17870/v1`; prior art for human UX + engine pick | **P1 UX** |
| **TensorFold** | Apache-2.0 · Zig | ~2.7k★ · active | Metal/CUDA/Vulkan | Cross-vendor | P2 |
| **ik_llama.cpp** | MIT | ~3.5k★ · active | CPU/GPU GGUF | Large-memory / exotic quants | P1 for CPU seats |
| **llama.cpp** | MIT | upstream | universal GGUF | Compatibility floor | keep |

**Do not install all at once.** Next install candidate after soak: Infernix **or** Plinth (human multi-engine), not both same day.

---

## 10. Proposed Squirrel / Fleet integration (non-breaking)

Current:

```text
Gaia → Squirrel / Fleet(:11435 loopback) → Ollama API → hardware seats
```

Target (additive):

```text
Gaia → Squirrel
        ├─ provider: ollama   (native /api/* · Fleet seats)
        ├─ provider: basalt   (OpenAI /v1 · 127.0.0.1:18080 · Blackwell)
        └─ provider: …        (explicit select · no silent cloud)
```

Concrete steps (future PR, not this pass):

1. Add `OpenAiCompatAdapter` beside Ollama HTTP in `remote_inference` (discover `/v1/models`, chat `/v1/chat/completions`, health `/health`).
2. Capability advertisement: `engine=basalt`, `gpu=sm_120`, `formats=[.basalt]`, `apis=[openai,anthropic]`, `bind=loopback`.
3. Explicit selection: `provider_id=basalt-northgate` via `inference.register_provider` — **never** auto-steal Ollama default.
4. Fleet stays **Ollama roster on 127.0.0.1:11435**. Basalt is a **parallel provider**, not under Ollama.
5. GPU lease policy: only one heavy resident (Basalt XOR large Ollama XOR Comfy) unless measured headroom; expose unload/health.

Preserve: no silent cloud; authorized failover only.

---

## 11. Tutorials / communities (human)

| Resource | URL |
|---|---|
| Basalt site | https://basaltllm.com/ |
| GitHub + releases | https://github.com/jesdga95/basalt |
| Discord | https://discord.gg/HMakYWw9G6 |
| HF packs (`jesdga`) | https://huggingface.co/jesdga |
| Qwen3.6 pack card | https://huggingface.co/jesdga/Qwen3.6-35B-A3B-Basalt |
| Platforms / cuBLAS notes | repo `docs/platforms.md` |
| Plinth (multi-engine UX) | https://plinth.sc117.org/ · https://github.com/Scorp1o117/plinth |
| Infernix (5090 agentic) | https://github.com/Wallawalla47/Infernix |
| Open WebUI | keep as lab UI against either tip |
| House start script | `gaia/sovereign-local/engines/basalt/start-basalt.ps1` |

Quality suite / headline benches are mostly **Linux**; Windows quality not upstream-scored — treat our numbers as house truth.

---

## 12. Blockers and remaining uncertainty

| Item | Severity | Note |
|---|---|---|
| biomeGate / eastGate unreachable from Polaris this session | P2 blocked | Confirm lease + Eastgate agent before Basalt-on-5060 |
| No full CUDA Toolkit | low | Redistributable cuBLAS works; toolkit optional for builds |
| Squirrel HTTP = Ollama-only | med | Blocks first-class Basalt register |
| Aider/OpenCode/OpenClaw live soak | med | API OK; agent wall-clock not measured |
| `basalt doctor` missing on Win binary | low | Docs lag |
| GPU lease vs games/Comfy | med | Manual stop for now; need lease protocol |
| Engine log under `%USERPROFILE%\.cache\basalt` | low | Prefer nest path later |
| Quant ≠ equivalence | always | Ollama GGUF ≠ Basalt NVFP4; compare useful work, not identity |
| Community tok/s (400 W sustained) | hypothesis | Our short probes ≠ full `basalt-bench` |

---

## Artifacts

```text
N:\Gaia\gaia\sovereign-local\engines\basalt\
  current\                 # v0.7.3 unpack
  models\Qwen3.6-35B-A3B-NVFP4.basalt
  cuda-redist\             # cuBLAS 13.11 + cudart 13.5
  start-basalt.ps1
  logs\                    # probe_* + meta/resp JSON
wateringHole/handoffs/HANDOFF_BLACKWELL_INFERENCE_FRONTIER_PROGRESS_001.md
```

---

## Next chair moves

1. Soak Basalt tip with Aider/OpenCode on a small Rust fixture (measure useful work).  
2. Spike **Infernix** or **Plinth** (pick one) — discovery only or bounded install.  
3. Design OpenAI-compat Squirrel adapter (spec + tests; no cutover).  
4. When Eastgate agent green-lights: biomeGate GPU readiness check → Qwen3.6/Qwen4 feasibility on 5060 + 247 GiB RAM.  
5. Draft GPU lease / unload protocol shared by Ollama · Basalt · Comfy.

**Northgate chairs. Mesh executes. Measured preference > brand loyalty. Gaia is the composition.**
