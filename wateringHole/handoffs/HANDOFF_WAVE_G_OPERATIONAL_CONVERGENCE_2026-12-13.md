# HANDOFF — Wave G Operational Convergence · 2026-12-13

Worked **inside** the ecosystem. Mercor/Upwork remain **pending_review** (no fake submit).

## What HUD can do (source)

| Surface | Role |
|---|---|
| `/api/local-ai` | **Live** probe (discovered/reachable) — Ollama, Fleet, ATOMIC, Basalt, Qdrant, Comfy, Forgejo, eastGate, biomeGate. Preferred **hermes4:14b**. |
| `/api/capability-surface` | **Advertised** snapshot file (`data/local-ai/capability-surface.json`) — not a second inventory |
| `/api/wave-g-work` | This rehearsal pack |
| `/api/commercial-opportunities` | Existing opp store |
| petal `capability-surface-hud.js` | Pills from live `/api/local-ai` |

**Blocked on deploy:** `gaia-hud-rs` not listening `:8095`. eastGate `:8443` is gaia_gate (404 `/api/local-ai`). Rebuild+stamp HUD to see the petal. `cargo check` on `primals/gaia-hud-rs` passed.

## What still needs external interfaces

- Kevin: Mercor apply + interview; marketplace seller accounts  
- Kevin: electricity **$/kWh**  
- Kevin/Porkbun: primal.eco NS / grey-cloud **after** Willis origin TLS proof  
- Conversation session persistence / document drop UI in HUD (not built this wave — RAG is CLI+gut)

## Exercised

| Capability | Gate / model | Result |
|---|---|---|
| Embed + Qdrant RAG | Polaris `nomic-embed-text` · collection `gaia_public_docs_wave_g` | 21 points · 5 hits · citations |
| Reason | `qwen3:8b` `think=false` | Answer 308 chars |
| Comfy T2I API | Desktop 0.47.5 · Realistic Vision 512² seed 42 8 steps | **PNG** `wave_g_t2i_00001_.png` · 21s |
| LoRA discovery | `/object_info` | 3 LoRAs listed — **not** loaded in smoke |
| Qdrant | `:6333` | ready |
| Comfy | `:8188` | **validated** (not merely port-up) |

## Failed / gaps

- `hermes4:14b` / qwen3 default **think** emptied `response` until `think=false`  
- Direct connect `primal.eco` SNI → `170.64.190.68:443` = **http 000** — origin not proven  
- Wall-power unmeasured (GPU telemetry only)  
- HUD binary not running locally  

## Cost (GPU telemetry ≠ wall)

| Workload | GPU W | util | VRAM MiB | s |
|---|---:|---:|---:|---:|
| idle-ish | 67 | 4% | 3241 | — |
| RAG | 371 | 95% | 17914 | 40 |
| after T2I | 58 | 4% | 20259 | 21 |

`usd_per_kwh` still **unresolved**.

## Reusable

- `probe-capability-surface.ps1` + HUD `/api/local-ai` layers  
- `rag-public-docs-demo.py` · `comfy-t2i-smoke.py`  
- Internal WO pattern in `commercial-opportunities.json`

## Human-blocked

Mercor/Upwork apply · tariff · DNS cutover authorization · HUD stamp to east/Willis
