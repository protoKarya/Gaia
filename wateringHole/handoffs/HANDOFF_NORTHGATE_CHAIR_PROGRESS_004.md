# HANDOFF — Northgate Chair · PROGRESS 004
## 2026-12-08 · answers ITERATION_004_REVISED

**Seat:** Northgate chair (Polaris desk / Cursor over-agent)  
**Law:** Gate name ≠ permanent compute ownership. Northgate coordinates; seats execute.

---

## Architecture correction (absorbed)

| Seat | Role now |
|---|---|
| **Northgate / Polaris** | **CHAIR** — coordinate, authorize, pilot nest |
| **eastGate (.248)** | **EXECUTION_SEAT** — active failover for biomeGate-class work; **Akida = active target** |
| **biomeGate (.114)** | Interchangeable HPC — physical work; no hard dependency |
| Others | Discoverable heterogeneous seats |

Supersedes: “leave eastGate Akida untouched.”

Roster stamp: `data/local-ai/fleet-gates.json` roles updated (`CHAIR_PILOT`, `EXECUTION_SEAT`, `HPC_INTERCHANGEABLE`).

---

## Preserve validated (re-check)

| Item | Status |
|---|---|
| Fleet loopback `127.0.0.1:11435` | hold |
| NestGate desk `:9500` · family `gaia` | hold |
| nomic-embed 768-d · Qdrant UUID5 | hold (PROGRESS_003/004) |
| Tombstone + interrupt ingest | **partial** — edges validated; loamSpine outbox still open |
| Sovereign no-cloud | hold (`sovereign-provider-policy-004.json`) |

---

## TRACK A — Provider contracts (inspect, not replace)

**Squirrel already has:**
- `inference.register_provider` / `unregister_provider` / `complete` / `embed` / `models`
- `provider.register` / `deregister`
- `AiRouter` selection + constraints (unit-tested failover between adapters)

**Fleet already has:**
- `data/local-ai/fleet-gates.json` discovery roster
- Priority placement + model inventory merge
- Origin/Host allowlist · loopback bind
- `/fleet`, `/fleet/gates`, `POST /fleet/join`

**Gaps (do not invent a second orchestrator):**
1. Gate health / VRAM / accelerator / queue pressure advertisement incomplete as first-class fields.
2. Remote seat registration should use **authorized mesh**, not opening Fleet bind to LAN.
3. Clean `capability unavailable` vs raw `urlopen` timeouts.
4. Cancellation + consequential-tool non-replay across seats — open.

---

## Failover acceptance (VALIDATE · bounded)

Evidence: `gaia/sovereign-local/results/failover-eastgate-004.json`

1. Northgate Fleet → `gaia-tissue-fast:latest` → eastGate execution **OK**
2. Disable eastGate URL in roster (dead port) → **no silent cloud**; route error
3. Restore URL → rediscovery + execution **OK**
4. No alternate seat selected (tag east-only) — correct under model-compat law

---

## TRACK C kickoff

- Inventory: **no** `qwen3.6` / `qwen4` on nest yet; `qwen3.8:27b` + tissues present
- Pull started: `ollama pull qwen3.6:35b-a3b` → `N:\ollama\models` (log `results/pull-qwen36-004.log`)
- Catalog: `HANDOFF_OPEN_MODEL_DISCOVERY_001.md`
- Qwen4 authorized for experimentation after backend check; pull deferred until 3.6 lands + GCB baseline

---

## TRACK A memory (carry from PROGRESS_004)

Still open for chair: loamSpine-native outbox · Squirrel native `memory.*` · full crash matrix.  
Hermes remains adapter-only.

---

## Peer coordination

| Report | Owner |
|---|---|
| This file | Northgate chair |
| `HANDOFF_EASTGATE_EXECUTION_PROGRESS_001.md` | Eastgate-local agent + chair probe |
| `HANDOFF_OPEN_MODEL_DISCOVERY_001.md` | Chair / discovery track |

SSH to eastGate: `id_ed25519_vps` (BatchMode). Never `.244`.

---

## Blockers

1. Authorized mesh provider mouth (keep Fleet loopback).
2. Akida Python SDK missing on eastGate (`No module named 'akida'`) — device node `/dev/akida0` + `akida_pcie` present.
3. biomeGate physical.
4. Memory outbox still JSONL desk stand-in.

---

Northgate chairs. Seats execute. Gaia is the composition.
