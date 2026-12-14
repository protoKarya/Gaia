# Infernix · discovery only (2026-12-12)

**Status 2026-12-12 evening:** release **installed** under `current/`; Qwen3.6 NInfer pack verified; Aider soak **PASS** on `:18081`. Dual heavy with Basalt still forbidden.

## Upstream

| Field | Value |
|---|---|
| Repo | https://github.com/Wallawalla47/Infernix |
| License | Apache-2.0 |
| Latest Windows | `windows-2026.12.11` |
| Zip | `infernix-2026.12.11-windows-x64.zip` · **377 263 484 B** |
| Digest | `sha256:d0c154c018d1e27b63b5dc2e08f8f1320fa7801fe6e76225074de2a4370d34d5` |
| Needs | RTX 50 (`sm_120a`) · driver ≥580 · **VC++ redist** · **no CUDA toolkit** |
| Binaries | `infernix-serve.exe` · `infernix-launcher.exe` |
| APIs | OpenAI + Anthropic (localhost) |
| Models of interest | Qwen4-35B-A3B · Qwen3.8-Flash-Next · Qwen3.6 · Inkling 2 Mini · Qwen3.8-27B |

## Why next after Basalt soak

Community agentic replay claims emphasize **TTFT / prefix cache** vs raw decode tok/s. Basalt already wins short warm decode on our Qwen3.6 pack; Infernix is the right contrast for Aider/OpenCode multi-turn.

## Install plan (when lease free)

1. Stop Basalt; confirm `nvidia-smi` free ≥28 GiB.
2. Unpack under `N:\Gaia\gaia\sovereign-local\engines\infernix\current\`.
3. Bind serve to **127.0.0.1** only; pick free port (candidate **18081**).
4. Prefer a pack already on nest / HF that overlaps Ollama baselines — do not duplicate blindly.
5. Repeat Aider rust-repair fixture; compare wall time and TTFT to Basalt Progress 002.

## Artifacts

- `discovery/latest-release.json` — GitHub API snapshot
