# GPU lease protocol — Northgate chair (draft)

**Status:** draft · measured need 2026-12-12  
**Hardware:** RTX 5090 32 GB shared by Ollama · Basalt · ComfyUI · games

## Problem

Two ~25 GiB residents cannot coexist. Blind starts cause thrash / OOM / TDR risk.

## Seats (mutually exclusive heavy)

| Seat | Typical VRAM | Tip |
|---|---:|---|
| `ollama-large` | ~22–25 GiB | `127.0.0.1:11434` (qwen3.6 / qwen4) |
| `basalt` | ~25 GiB | `127.0.0.1:18080` |
| `comfy` | variable | `127.0.0.1:8188` |
| `game` | variable | display + title |
| `idle` | ~1–2 GiB | display only |

Light Ollama (`hermes4:14b`, `qwen3:8b`) may share with care — measure first.

## Lease rules

1. **One heavy seat at a time** on the 5090 unless a measured dual-resident profile exists.
2. Acquire lease before load; release on unload/stop.
3. Prefer explicit human/agent request over auto-steal.
4. On conflict: refuse with `GPU_LEASE_HELD_BY=<seat>` — never silent cloud offload.
5. Gaming: release AI heavy seats first (Basalt soft/hard offload; `ollama stop <model>`).

## Basalt stream (Windows · Qwen3.6 pack)

Pack is GPU-resident — no mid-serve RAM expert spill. Stream = unload/load:

| Action | VRAM | How |
|---|---:|---|
| soft-off | ~1.8 GiB | `POST /v1/unload` `{"model":"qwen3.6","confirm":true}` · process stays |
| hard-off / game-on | ~1.3 GiB | kill `:18080` · pack stays on `N:` |
| onload / game-off | ~25 GiB | `POST /v1/load` or `start-basalt.ps1` · ~3–5 s |

```powershell
N:\Gaia\gaia\sovereign-local\engines\basalt\basalt-gpu-stream.ps1 -Action status
N:\Gaia\gaia\sovereign-local\engines\basalt\basalt-gpu-stream.ps1 -Action game-on    # hard off for games
N:\Gaia\gaia\sovereign-local\engines\basalt\basalt-gpu-stream.ps1 -Action game-off   # onload again
N:\Gaia\gaia\sovereign-local\engines\basalt\basalt-gpu-stream.ps1 -Action soft-off   # keep process
```

Detail: `engines/basalt/STREAM.md`. Lease gut: `data/gut/gpu-lease.json`. Stream gut: `data/gut/basalt-gpu-stream.json`.

Linux-only `idle-sleep` / model parking: **not** on this Windows chair.

## Commands (house)

```powershell
# Who holds VRAM?
nvidia-smi --query-gpu=memory.used,memory.free,utilization.gpu --format=csv
ollama ps
curl.exe -s http://127.0.0.1:18080/health

# Lease helper
N:\Gaia\gaia\sovereign-local\scripts\gpu-lease.ps1 -Action status

# Release large Ollama
ollama stop qwen3.6:35b-a3b
ollama stop qwen4:35b-a3b

# Acquire Basalt (if process dead)
N:\Gaia\gaia\sovereign-local\engines\basalt\start-basalt.ps1
```

Priorities (high → low): `game` · `interactive-human` · `agent-coding` · `batch-bench` · `idle-warm`.

## Thermal / chassis

Do not change fan curves or drivers as part of inference installs. Respect existing cooling law. Degraded mode = refuse new heavy load when temp/power policy says so (TBD thresholds).
