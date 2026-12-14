# HANDOFF · NODE ATOMICS persist + Willis inject · 018 · 2026-12-10

**Law:** The **3 NODE ATOMICS** = coralReef `:7794` · toadStool `:7792` · barraCuda `:7793`. Persist or they die (was the flyBrain ESN refuse).

Tower ATOMIC mouth `:7780` is separate (songBird tip) — not this trio.

## Review (pre-redox)

| Seat | Was | Issue |
|---|---|---|
| Polaris | `inject-node-atomic-polaris.ps1` Start-Process only | No boot task · no watchdog · all 3 CLOSED |
| Willis FSN/VA/ATL | biomeos-* units inactive / missing | No NODE trio systemd · no bins under `/opt/biomeOS/primals` |

## Redox (Polaris)

| Piece | Path |
|---|---|
| Inject | `scripts/gaian/inject-node-atomic-polaris.ps1` (+ `-Persist`) |
| Persist register | `scripts/gaian/node-atomic-persist-polaris.ps1` |
| Watchdog | `scripts/gaian/node-atomic-watchdog.ps1` (5 min · reinject if &lt;2 ports) |
| Tasks | `Gaia-NodeAtomic-Inject` (boot+logon) · `Gaia-NodeAtomic-Watchdog` |
| Stamp | `data/gut/node-atomic-polaris.json` · `node-atomic-persist-polaris.json` |

**Verified:** `:7792` `:7793` `:7794` OPEN after inject.

## Willis inject

| Piece | Path |
|---|---|
| Remote setup | `scripts/gaian/_remote_node_atomic_setup.sh` |
| Fan-out | `scripts/gaian/inject-node-atomic-willis.ps1` |
| Units | `node-atomic-{coralreef,toadstool,barracuda}.service` · `Restart=always` · `StartLimitIntervalSec=0` |
| Bins | `depot/ecoprimal-nucleus/linux-x86_64/{toadstool,barracuda,coralreef}` → `/opt/biomeOS/primals/` |
| Bind | loopback TCP · `BARRACUDA_REQUIRE_GPU=0` on VPS |

### Faces (2026-12-10 reach)

| Face | IP | Reach |
|---|---|---|
| golgiHetzner (FSN) | `2.28.141.35` | SSH OK |
| golgiBody (VA) | `40.160.96.29` | SSH OK |
| golgiVultrAtl | `155.138.203.137` | SSH OK |
| SYD / NRT / old ATL | — | timeout / host-key — not this pass |

Stamp: `data/gut/node-atomic-willis-fanout.json` (+ per-face `/opt/Gaia/data/gut/node-atomic-willis.json`).

## Next

1. Re-run flyBrain `smoke-node-esn.py` now that `:7793` listens  
2. Enroll / fix SYD+NRT SSH · fan-out again  
3. Optional: Tower ATOMIC `:7780` persist via `water_tower_interphase.ps1` + boot task  
