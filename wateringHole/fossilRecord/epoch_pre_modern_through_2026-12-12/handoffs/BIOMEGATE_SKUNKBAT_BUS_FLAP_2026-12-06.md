# biomeGate reboot · skunkbat bus flap · 2026-12-06

## Status
- **Reboot itself OK** — `systemctl is-system-running=running`, heart-root stamped fp/hud/ollama **200**, `biomegate-gaia-hud` on `:8095`.
- What looked “stuck” was the **biomeOS ↔ skunkbat bus flap**, not systemd hang.

## Root cause
1. `biomeos-skunkbat.service` started `skunkbat server` **without** `--socket`.
2. Orchestrator health-pings `/run/biomeos/skunkbat-biomegate.sock` → miss → spawn orphan listeners every ~90s.
3. Many listeners on one UDS path → ping fail / `DEPRECATED: unsignalled connection (0x7b)` noise.
4. Also: BOOTSTRAP mode (“No Tower Atomic”) — expected without `/run/membrane` Tower; not a hang.

## Fix applied on biomegate
Drop-in `/etc/systemd/system/biomeos-skunkbat.service.d/socket.conf`:
```
ExecStart=
ExecStart=/opt/biomeOS/primals/skunkbat server --socket /run/biomeos/skunkbat-biomegate.sock
```
Cleared orphans; single skunkbat PID; skunkbat → ACTIVE. Copy: `runtime/mise_en_place_biomegate/biomeos-skunkbat.socket.conf`.

## Residual
- biomeos still WARNs `RPC ping failed` (0ms) while plain `health.liveness` JSON-RPC works (legacy/unsignalled). Noise, not respawn storm.
- `No Tower Atomic → BOOTSTRAP MODE` until membrane Tower path exists.
