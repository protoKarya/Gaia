# Root PCIe + biomeGate own the gate · 2026-12-06

Artisan: **Kevin Mok**

## Counts (post crush)

| | N |
|--|--:|
| JS | 716 |
| PY | 1649 |
| TS rustscript | 212 |
| Emitted protein | 267 |
| Hand redox | **0** |
| → TS lane | 660 |
| → Rust/primals | 775 |
| Dedup groups | 212 |

## PCIe / GPU — LIVE (no reboot required)

| Piece | State |
|-------|--------|
| `gaia-gpu-watch` | Running (pid live) |
| `GaiaGpuEnvelope` | SYSTEM · Highest · Running |
| MSI Afterburner 4.6.6 | Running |
| Envelope | idle_sip · PL 400 · die lock 80% · fan_ok |
| Stamp | `C:\ProgramData\Gaia\root-gate-own.json` |

## biomeGate in ROOT boot — wired

`GaiaGate` → `gaia-boot.ps1` → **`boot-ladder.ps1`**

Rungs: **biomegate-heart** → **pcie-gpu** → tor(defer) → ollama → biomeos → gate → watchers → journal

Heart: `http://192.168.4.114:8096` (fp 200). Dry-run: heart + pcie already up.

## Reboot?

- **JS/PY crush + emitted** — already on disk; hard-refresh browser only.
- **GPU ACT** — already live after your eth reboot.
- **Optional reboot** — validates GaiaGate→ladder owns full boot cold-start (heart before chair). Not required to keep GPU ACT running now.
