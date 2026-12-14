# Basalt GPU stream · gaming handoff (Northgate)

## Reality check (this pack)

`Qwen3.6-35B-A3B-NVFP4.basalt` is **one-card GPU-resident**. Experts do **not** spill to system RAM mid-serve. Linux `idle-sleep` / model parking is **not** available on Windows.

Stream tiers that **do** work here:

| Tier | Action | VRAM after | Wake cost |
|---|---|---:|---|
| **Hot** | model loaded | ~25 GiB | 0 |
| **Soft off** | `POST /v1/unload` + `confirm:true` | ~1.8 GiB | `POST /v1/load` ~3–5 s from N: |
| **Hard off** | kill `:18080` process | ~1.3 GiB | `start-basalt.ps1` + load |
| **Storage** | pack on `N:\…\models\*.basalt` | 0 (weights) | same as hard onload |

Chats can persist across soft unload via `conversation-cache-disk-mib` (config).

## Commands

```powershell
# Status / smoke / apply config
N:\Gaia\gaia\sovereign-local\engines\basalt\basalt-gpu-stream.ps1 -Action status
.\basalt-gpu-stream.ps1 -Action smoke        # needs reasoning_effort=none (built-in)
.\basalt-gpu-stream.ps1 -Action restart      # hard-off + start + onload (picks basalt_config.json)

# Before gaming (prefer hard reclaim — soft-off can auto_load on next chat)
.\basalt-gpu-stream.ps1 -Action game-on      # = hard-off
# or soft keep process warm:
.\basalt-gpu-stream.ps1 -Action soft-off

# After gaming / coding again
.\basalt-gpu-stream.ps1 -Action game-off     # = onload
```

Lease gut: `data/gut/gpu-lease.json` · stream gut: `data/gut/basalt-gpu-stream.json`

## Config profiles

| File | Use |
|---|---|
| `current/basalt_config.json` | Coding: idle-unload 30 min, min-free-vram gate |
| `current/basalt_config.game-ready.json` | Lazy start + idle-unload 5 min (swap in start script if preferred) |

Restart serve to pick a new config (`hard-off` then `start-basalt.ps1`).

## Qwen4 PCIe expert stream (next)

Pack: `models/Qwen4-35B-A3B-NVFP4.basalt` (~34 GiB) from `jesdga/Qwen4-35B-A3B-Basalt`.

On a bare 5090 the NVFP4 pack can hold every expert. To force **PCIe expert stream** (hot on GPU · cold in RAM):

| Knob | Role |
|---|---|
| `diag-tier-vram` | Cap experts/layer on GPU (e.g. 64–96) → rest in RAM over PCIe |
| `resident-experts` | Page-lock RAM experts (qwen4exp) |
| `vram-elastic` | `POST /v1/vram` can lend VRAM between requests |
| `ple-io: direct` | n-gram table from N: SSD (saves RAM) |
| `kv-resident` | Stream long KV from pinned RAM (optional PCIe for cache) |

Configs:
- `current/basalt_config.json` — dual alias `qwen4` (spill) + `qwen3.6` (resident)
- `current/basalt_config.qwen4-pcie.json` — Qwen4-only aggressive spill (`diag-tier-vram: 64`)

```powershell
# after pack lands:
.\basalt-gpu-stream.ps1 -Action restart
# clients: model=qwen4
curl.exe -s http://127.0.0.1:18080/v1/models
```

Gaming law unchanged: `-Action game-on` before play.
