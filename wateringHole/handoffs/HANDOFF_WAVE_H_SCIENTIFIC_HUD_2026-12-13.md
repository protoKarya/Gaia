# HANDOFF — Wave H Scientific AI, commercial readiness, HUD dogfood · 2026-12-13

## HUD is operational (local)

**Root cause:** `gaia-hud` was already running from 2026-12-12 on **`:8795`** (old default). Wave G probed **`:8095`** (dromedary intent) and concluded HUD was down.

| Action | Result |
|---|---|
| Stopped PID 15248 (`:8795`) | required to replace locked `gaia-hud.exe` |
| `cargo build --release` | finished 3.1s |
| Start `--bind 127.0.0.1 --port 8095 --repo N:\Gaia` | **listening** PID 23856 |
| Default port in `main.rs` | now **8095** |

**Live `/api/local-ai`:** preferred `hermes4:14b`; biomeGate, fleet, ollama, ATOMIC, Basalt, Qdrant, Comfy, Forgejo, eastGate all **reachable**.

**Not stamped to eastGate/Willis.** Local loopback only. WAN still old HUD until authorized stamp.

Open: http://127.0.0.1:8095/  (science petal + capability pills after static JS load)

## Daily Gaia (HUD)

| Capability | Status |
|---|---|
| POST `/api/gaia/chat` | **validated** |
| GET `/api/gaia/session?id=` | **validated** reopen `wave-h-accept` (1 turn) |
| Thinking + response | **preserved** — qwen3: think  + answer; hermes4: `pong` + 564-char thinking; **no global think=false** |
| Empty-response note | if thinking nonempty and response empty |
| Document ingest UI | **not** in HUD this wave — Qdrant corpus from Wave G |
| Streaming | **not** implemented (generate non-stream) |

Export: `data/gut/gaia-sessions/wave-h-accept.json`

## Scientific demos (portfolio vs experimental)

| Demo | Artifact | Grade |
|---|---|---|
| A literature RAG | `/api/wave-h-lit` · 4 cites · summary | **portfolio_ready** (public ecoPrimals docs, not PubMed crawl) |
| B bioinformatics | `/api/wave-h-bioinfo` Shannon on **synthetic** OTU | **experimental** |
| C PFAS/LC-MS math | `/api/wave-h-pfas` synthetic ppt vs 4.0 cutoff | **experimental · not accredited lab testing** |
| D sci eval | `/api/wave-h-eval` 17×19=323 | **experimental** |

One workspace JSON: `/api/science/workspace` — not four apps.

## Mouths (not interchangeable)

Short generate (`num_predict=8`) on think-capable models returned **empty response** on Ollama/Fleet/ATOMIC (tokens spent in thinking). Basalt `qwen4` chat: 13.2s, still empty at 8 tokens. **Do not treat runtimes as drop-in.** HUD chat uses higher `num_predict` (512) and returns both fields.

## Commercial (human still)

Science Mercor URLs added to `MERCOR_APPLY_PACK.md` (biology / STEM / chemist networks). **Not submitted.** Kolabtree profile = Kevin. Respect no-AI-assist listings.

## Still open

- LoRA load / i2i Comfy increment  
- Wall-power / `$/kWh`  
- Willis DNS (no change)  
- HUD stamp east/Willis  
- Streaming + file upload petal  
- Real wetSpring 16S / Jones pipeline replay (not this wave)

## Acceptance test (HUD)

1. POST chat session `wave-h-accept` — **pass**  
2. Scientific question — **pass**  
3–4. Evidence via Wave G Qdrant + `/api/wave-h-lit` — **pass** (pre-ingested public docs)  
5–6. Local reasoning + cited artifact — **pass**  
7–8. Present/export session JSON — **pass**  
9. Reopen session — **pass**  
10. Telemetry — GPU from Wave G; this wave chat ~3s wall; tariff **unknown**
