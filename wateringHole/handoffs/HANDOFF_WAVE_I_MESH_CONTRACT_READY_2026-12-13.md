# HANDOFF — Wave I Full Mesh Intelligence & Contract Readiness · 2026-12-13

Mercor + Kolabtree **registration complete** (human). External paid work **not** established. No auto-submit.

## Acceptance (evidence-backed)

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Fresh mesh inventory | **pass** | `data/gut/wave-i-mesh-inventory.json` · merged into `data/local-ai/capability-surface.json` |
| 2 | Persistent HUD Gaia | **pass** | `:8095` · session `wave-i-accept` · POST body framing fixed |
| 3 | Capability-aware models | **pass** | `data/local-ai/model-capability-catalog.json` · 12/12 roles routable open tags |
| 4 | ≥3 physical gates | **pass** | polaris + eastGate + biomeGate · `wave-i-cross-gate.json` |
| 5 | Scientific rehearsal | **pass (A)** | lit deliverable + 4 cites · `wave-i-scientific-deliverable.json` |
| 6 | Local coding-agent | **pass** | Forgejo discover + unittest + rollback · `wave-i-coding-agent.json` |
| 7 | Concurrent workloads | **pass** | HUD+ollama+comfy+qdrant+east+biome · interactive 196ms |
| 8 | Workspace isolation | **pass** | cross-client denied · `wave-i-workspace-isolation.json` |
| 9 | Deliverable packaging | **pass** | gut + `client-alpha-demo/artifacts/` |
| 10 | Resource consumption | **partial** | GPU W/util/VRAM recorded; **wall $/kWh unresolved** |
| 11 | Failure recovery | **pass** | simulated dead port → polaris fallback explicit |
| 12 | Remaining blockers | below | |

**Contract readiness:** not claimed. Rehearsals only. No customer acceptance. No revenue.

## Mesh layers (live this wave)

| Gate | Layer | Notes |
|---|---|---|
| polaris_desk (.106 Wi-Fi) | **validated** | 9950X3D · 96GB · RTX 5090 · Ollama/Fleet/ATOMIC/Basalt/Qdrant/Comfy/HUD |
| eastGate (.248) | **validated** | i9-12900K · 62GB · RTX 4070 · Akida · Forgejo · :8443 · 39 models |
| biomeGate (.114) | **validated** | TR 3970X · 247GB · RTX 5060 · 17 models |
| sporeGate (.3) | reachable | 27GB · GPU driver down |
| willis | **validated** | 2vCPU/3.8GB · primal.eco origin |
| blue/iron/graft/south/deck/graphene/frame | unreachable | ICMP fail this sweep |
| swift/strand/west/flock | offline | no live IP / unresolved |

Historical **northGate .147** ≠ this chair lease (Polaris on `.106`). Do not assume HW from docs.

## Fixes this wave

- CF account-token verify (not `/user/tokens/verify`) — prior primal.eco path
- HUD POST body framing (`\n\n` + Content-Length continuation)
- `/api/gaia/chat` accepts `message` alias
- Mesh probe extends capability-surface (no parallel inventory)
- Melted `gaia-tissue-*` still listed on east/biome — **do not pin production**

## Commercial (human)

| Item | Status |
|---|---|
| Mercor registration | complete (human) |
| Kolabtree registration | complete (human) |
| Paid assignment | none yet |
| Auto apply/submit | forbidden |
| `$/kWh` | **human input still required** |

## HUD APIs (loopback)

`/api/wave-i-mesh` · `/api/wave-i-cross-gate` · `/api/wave-i-models` · `/api/wave-i-workspace` · `/api/wave-i-coding` · `/api/wave-i-concurrent` · `/api/wave-i-deliverable`

Open: http://127.0.0.1:8095/

## Scripts

- `gaia/sovereign-local/scripts/probe-mesh-wave-i.ps1`
- `wave-i-cross-gate-demo.py` · `wave-i-model-catalog.py` · `wave-i-client-workspace.py`
- `wave-i-coding-agent-smoke.py` · `wave-i-concurrent-recovery.py`

## Blockers / next

- Real wetSpring 16S / Jones LC-MS (B/C still synthetic/experimental)
- nestGate multi-tenant ACL (filesystem convention is rehearsal-only)
- Coding agent on real Forgejo issue + human approval gate
- Concurrent Comfy+long generate under load (smoke only)
- Wall-power meter + tariff
- Unreachable gates (power / Wi-Fi / House 2)
- Distribution B (partitioned model) — research only, not ops
- Stamp HUD to east/Willis when authorized
