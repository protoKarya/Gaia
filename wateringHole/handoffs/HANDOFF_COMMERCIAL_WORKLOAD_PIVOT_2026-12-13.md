# HANDOFF — Commercial Workload Pivot · 2026-12-13

**Posture:** HUD maintenance mode. Acquire real paid work. Local inference first. Human auth for contracts/money/comms/submit.

**Evolution law:** Commercial work is **selection pressure** on ecoPrimals — not a side stack.  
See `.cursor/rules/commercial-as-evolution.mdc` · `HANDOFF_COMMERCIAL_AS_ECOSYSTEM_EVOLUTION_2026-12-13.md` · `data/gut/commercial-evolution-pressure.json`.  
Generalize gaps into primals/Springs; keep client-specific work isolated; prefer multi-objective improvements (science · efficiency · agents · UX · sustainability · sovereignty).

**Gut stamps (organism organs, not a product fork):**  
`data/gut/commercial-fleet-inventory.json`  
`data/gut/commercial-marketplace-matrix.json`  
`data/gut/commercial-service-packages.json`  
`data/gut/commercial-opportunity.schema.json`  
`data/gut/commercial-opportunities.json`  
`data/gut/commercial-evolution-pressure.json`  
CLI: `scripts/gaian/commercial-opp.ps1`

---

## 1. Capabilities ready for commercialization (measured)

| Capability | Seat | Evidence | Sellable now? |
|---|---|---|---|
| Open LLM chat/code (Ollama) | Polaris `:11434` | 26+ tags incl. hermes4:14b, qwen3.8:27b, qwen2.5-coder:*, VL | **Yes** |
| Heavy MoE coding tip | Polaris Basalt `:18080` | qwen4 + qwen3.6 loaded path | **Yes** |
| OpenAI-compat mouth | ATOMIC `:7780` / Fleet `:11435` | models list 200 | **Yes** |
| Secondary coding GPU | eastGate `:11436` | qwen3.8:27b + pulse/Forgejo live | **Yes** |
| Batch / HPC Ollama | biomeGate `:11434` | tags 200 (note: still has melted `gaia-tissue-*` tags — prefer open catalog) | **Yes** with open-model discipline |
| Rust / Forgejo | eastGate `:3000` | Forgejo 200 | **Yes** |
| WAN face / dromedary | Willis | primal.eco + primals.eco 200 | Support/demo only |
| ComfyUI | Polaris `:8188` | **not listening** | `capability_unavailable` |
| Qdrant | Polaris `:6333` | **not listening** | `capability_unavailable` until started |

**Primals mapping (inspect, don’t hardcode):** squirrel (agent/MCP), toadStool (discovery), barraCuda/coralReef (scientific/GPU), nestGate (artifacts), songBird (coord), bearDog (identity), sweetGrass (provenance), rhizoCrypt (history), loamSpine (commitments), biomeOS (compose), petalTongue (human face), Springs (validation). Use measured ads at job time.

---

## 2. Ranked opportunities (sourced)

| Rank | Opportunity | Why | Auth |
|---:|---|---|---|
| 1 | **Mercor SWE / AI-training roles** — [explore](https://work.mercor.com/explore) · SWE median ~$90/hr (Dec 2026 listings) | Fiat, human resume+interview, fits shipped-systems judgment; no Northgate dedicate | `pending_review` |
| 2 | **Upwork/Fiverr productized gigs** — local AI install / private workstation | Matches service package #1; existing demos | needs Kevin profiles |
| 3 | **Kolabtree scientific analysis** | Matches package #2 + Springs/barraCuda | needs Kevin expert profile |
| 4 | **Algora Rust/infra bounties** — [algora.io](https://algora.io/) | OSS + Rust nest skills; watch for concrete bounty | watch queue |
| 5 | Idle GPU (Vast/Salad) | Exploratory only | **NO-GO** for Northgate default |

Agent-market leads (BasedAgents, Agentics, Make.fun, MoltJobs): **NO-GO** until demonstrated completed transactions + ToS + payment clarity.

---

## 3. Initial service packages

See `commercial-service-packages.json`:

1. **Private local AI deployment** ($150–1500 hyp.) — fleet ready  
2. **Scientific reproducible analysis** ($200–3000 hyp.) — fleet ready  
3. **MCP / local agent infra** ($300–5000 hyp.) — fleet ready  

ComfyUI / Qdrant RAG gigs: blocked until those daemons are up **or** explicitly scoped as “we start the stack.”

---

## 4. Marketplace feasibility (summary)

| Platform | Go/No-Go |
|---|---|
| Upwork | **GO** human proposals; AI OK unless client forbids |
| Fiverr | **GO** for fixed gigs |
| Kolabtree | **GO** scientific; original-work warranties |
| Algora | **GO** human PR submit |
| Mercor | **GO** Kevin apply |
| Contra/Freelancer | CONDITIONAL / HOLD |
| Vast/Salad | **NO-GO** Northgate default; model $/kWh first |
| Agent-native crypto markets | **NO-GO** |

Full matrix: `commercial-marketplace-matrix.json`.

---

## 5. Blockers & gaps

- ComfyUI / Qdrant not running → no image-workflow or vector-RAG sales until spun up.  
- No Kevin marketplace profiles yet (Upwork/Fiverr/Kolabtree/Mercor).  
- No electricity $/kWh measurement for idle-compute decisions.  
- biomeGate still lists melted tissue tags — commercial work must pin **open** catalog.  
- Do not auto-apply anywhere.

---

## 6. Minimal implementation changes (done this sprint)

- Opportunity JSON Schema + store + `commercial-opp.ps1` (list/import/auth/new).  
- Service packages + marketplace matrix + fleet inventory guts.  
- **No** new primals, **no** HUD dashboard, **no** broad refactor.

Lifecycle (manual first):

```text
import opp JSON → Kevin auth → decompose → local fleet → validate → package → Kevin submit → reconcile
```

---

## 7. Recommended first commercial workload

**Kevin: apply to Mercor SWE standing pool today** — pack ready:  
`wateringHole/commercial/MERCOR_APPLY_PACK.md`  
Primary URL: https://work.mercor.com/jobs/list_AAABnL_g68e4FeokevhGDLtH/open-source-contributor-rust  

Parallel seller draft: `wateringHole/commercial/UPWORK_GIG_LOCAL_AI_DRAFT.md`  
Delivery: `wateringHole/commercial/RUNBOOK_LOCAL_AI_INSTALL.md`

First milestone definition (from law): one legitimate, human-approved paid task completed with fleet help — Mercor match or first gig delivery, whichever lands first.

### Execute stamp (2026-12-13)

| Action | Result |
|---|---|
| ComfyUI start | **capability_unavailable** — `N:\comfy` weights only, no app, :8188 down |
| Qdrant start | **capability_unavailable** — Docker Desktop engine not running |
| Econ CLI | `scripts/gaian/commercial-econ.ps1` (needs Kevin `$/kWh`) |
| Opp store | 5 rows seeded (3 Mercor + Local AI gig draft + Algora watch) |
| Mercor/Upwork auto-apply | **not done** (human gate) |

---

## 8. Tasks for parallel coding agents

1. Start/probe ComfyUI on Polaris; stamp `capability` gut if up.  
2. Optional: start Qdrant; document local RAG demo path.  
3. Economics calculator stub: watts × $/kWh × hours → `commercial-economics.json`.  
4. Watch script (human-gated): scrape **public** Algora bounty list into draft opp JSON (no apply).  
5. One-page PDF/runbook template for “Local AI installation” deliverable.

---

## Guiding close

Infrastructure stays. It now has a job: **earn**.  
Track demonstrated payments separately from projections.
