# HANDOFF — Wave I Addendum · LAN Capability Advertisement & HUD Discovery · 2026-12-13

## Principle

Mesh **advertises** → Gaia **discovers/composes** → HUD **expresses** → human **authorizes** → ecosystem **executes/validates**.  
Advertisement ≠ execution proof. Snapshot = cache. Live TCP = discovery truth.

## Surfaces (one system)

| Surface | Role |
|---|---|
| `probe-mesh-wave-i.ps1` → `capability-surface.json` | Endpoint + mesh layer cache |
| `advertise-lan-capabilities.py` | Capability claims + **`mesh-gates-index.json`** + public projection |
| `GET /api/mesh-capabilities` | Live compose (gate + capability-centric) |
| `POST /api/capability-place` | Gaia/HUD provider selection (no permanent bind) |
| `GET /api/local-ai` | Live backend pills (Wave G) |
| `GET /api/capability-surface` | Advertised snapshot file |
| `GET /api/commercial-capabilities` | Public projection — **no LAN IPs** |
| `capability-surface-hud.js` v2 | Gate row + capability→providers + placement |

## Layers

`advertised` · `discovered` · `reachable` · `validated` · `busy` · `degraded` · `stale` · `unavailable`

## Acceptance

Evidence: `data/gut/wave-i-capability-acceptance.json`

| # | Test | Expect |
|---|---|---|
| 1 | Gate advertises | ads + index written |
| 2 | Discovery recognizes | ≥2 validated gates |
| 3 | HUD presents | mesh + local-ai |
| 4 | Gaia same surface | place → provider |
| 5–6 | Select + artifact | generate on chosen seat |
| 7 | Availability updates | `now` advances |
| 8 | Disconnect | demoGate → unavailable |
| 9 | Reconnect | demo gone; seats validated |
| 10 | Public projection | 8 services · no LAN leak |

## Live example (this wave)

- polaris_desk → ollama/fleet/atomic/qdrant/comfy/hud **validated**
- eastGate → ollama/pulse/forgejo **validated**
- biomeGate → ollama + hpc **validated**
- place(literature) → **polaris_desk** / inference.ollama

## Not done / blocked

- toadStool mDNS auto-join of arbitrary new hardware (index still probe-fed)
- Busy/degraded from live load metrics (GPU util optional next)
- Public WAN stamp of commercial projection (loopback only)
- Human authorization UX in HUD beyond placement hint
