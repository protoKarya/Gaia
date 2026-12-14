# Law (tight) · chair + HPC rebuild 2026-12-08

## Drives
| Drive | Owner |
|---|---|
| **C:** | Computer (OS) — no model dumps |
| **M:** | Kevin (personal) |
| **N:** | **Gaia nest** — `N:\Gaia` · `N:\ollama\models` |

## Roles (gate name ≠ permanent ownership)
| Seat | IP | Role |
|---|---|---|
| **Northgate / Polaris** | desk / `.147` | **CHAIR** — coordinate, authorize, pilot nest |
| **eastGate** | `.248` (`.244` dead) | **EXECUTION_SEAT** · Akida A1 VALIDATE |
| **biomeGate** | `.114` (confirm lease) | **HPC backend LAN+WAN** — Threadripper · 256GB · RTX 5060 · Akida |
| Others | LAN | Discoverable heterogeneous seats |

## AI routing
```text
Chair pilot / test  → polarisLocal :11434  (N:\ollama\models)
Fleet mouth         → 127.0.0.1:11435 ONLY (FLEET_BIND loopback)
Squirrel discover   → LOCAL_AI_ENDPOINT=http://127.0.0.1:11435
OpenAI clients      → http://127.0.0.1:11435/v1
HPC / WAN / gaming  → biomeGate :11434 when link green
Execution failover  → eastGate :11436
Remote providers    → authorized mesh — do NOT open Fleet to LAN
```

If biomeGate unreachable: park its Fleet URL (dead port) so chair does not hang — restore when `curl :11434/api/tags` works.

Roster: `data/local-ai/fleet-gates.json`  
Stand-up (any gate): `gaia/sovereign-local/STANDUP.md` · `scripts/standup-local-ai.*`  
Ship: `github.com/protoKarya/Gaia` (pull → boot → pull tags)  
Handoffs: `wateringHole/handoffs/HANDOFF_*CHAIR*` · `HANDOFF_LOCAL_AI_STANDUP_001.md`

## Vitruvian local-AI body (nestgate.io)
nestgate.io = **BODY** Klein face. Ollama = tongue · Hermes-4 = flavor · Hermes Agent = optional limb · Unsloth = kitchen · OpenClaw = claws · Comfy = media hand · nestGate = memory hands.  
Sheet: `VITRUVIAN_LOCAL_AI_BODY.md` · gut: `data/gut/vitruvian-local-ai-body.json` · execute queue: `HANDOFF_VITRUVIAN_HERMES_UNSLOTH_009.md`

## Commercial participation (selection pressure · 2026-12-13)

Paid workloads **exercise** the mesh; they do **not** justify a parallel commercial architecture.  
Gaps → generalize into the right **primal / Spring**; client secrets stay isolated.  
HUD/petalTongue show ops semantics via existing discovery/composition once CLI/manifests work.  
Law: `.cursor/rules/commercial-as-evolution.mdc` · handoff: `HANDOFF_COMMERCIAL_AS_ECOSYSTEM_EVOLUTION_2026-12-13.md` · pressure gut: `data/gut/commercial-evolution-pressure.json`
