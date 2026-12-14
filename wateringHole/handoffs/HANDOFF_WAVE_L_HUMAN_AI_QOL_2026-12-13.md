# HANDOFF — Wave L · Human and AI Operational QoL · 2026-12-13

## Direction

Shift from capability expansion to capability consumption.

HUD = usable working environment for humans and AI across the LAN mesh.  
LiTHIUM matures through scientific execution, not scaffolding.

**Freeze:** new doors, new cards, speculative models, duplicate catalogs, extra package structures, unnecessary visual expansion.

## Priority order

| P | Focus |
|---|---|
| **0** | Trust + operability — session auth, machine discovery, boot/CI, WAN/LAN boundaries, production pins, `capability_unavailable` |
| **1** | Scientific execution — wetSpring FASTQ/DADA2 harvest, one public-data workload through LiTHIUM |
| **2** | Mesh-native intelligence — capability-place, soak, ATOMIC/Fleet/Basalt/Ollama docs, Syd RAM, peer HOLD_7D |
| **3** | Human QoL — session recovery, unified task entry, less nav, progress, mobile, docs, artifacts |
| **4** | AI QoL — discover schemas/providers/models/invoke/fail/retrieve without tribal knowledge |

**Law:** Remove redundant surfaces before adding new ones. Build less. Exercise more.

## Commercial reconcile (authoritative)

| Fact | Status |
|---|---|
| Mercor **account registration** | **complete** (human) |
| Kolabtree **account registration** | **complete** (human) |
| Mercor **individual project / standing-pool application** | **pending** (`human_auth_status=pending_kevin_apply`) |
| `paid_work_established` | **false** until evidence changes |
| Auto-submit / financial commitments | **forbidden** |
| Electricity tariff / wall-power | **unresolved** |

Do not collapse registration into application. Stamp: `data/gut/wave-l-commercial-reconcile.json`.

## Acceptance principle

- A human sits at HUD and does useful scientific work.
- An AI agent discovers and executes the same authorized capabilities without architecture tutoring.
- Ordinary failures recover without continuous operator intervention.

## Reporting (measurable only)

Advertised vs invocable vs validated · scientific workloads · cross-gate success · soak · session recovery · auth negatives · human clicks to common tasks · unassisted agent invoke · removed surfaces · remaining blockers.

Do **not** lead with page/method/model/repo/LOC counts.

## P0 shipped this stamp (code)

- Enriched `/healthz` + `/api/healthz` (RSS, catalog_sha16, pin, seat)
- Canonical `/api/manifest` (endpoints + curl examples + auth rule)
- `/api/capabilities` + `/api/models` discovery
- WAN session gate on `/api/gaia/chat` + session (LAN/loopback open; WAN needs token)
- Production default model → `qwen3:8b` (catalog pin)
- Boot self-check + consumer-compat + import-all gate scripts

## Next (not this stamp)

P1 FASTQ harvest · P2 soak · P3 palette/nav · remove surfaces before any new door.
