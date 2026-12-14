# HANDOFF — Blackwell Inference Frontier · Progress 003

**Date:** 2026-12-12 (evening)  
**Prior:** Progress 001–002  
**Executed:** Infernix install + Aider contrast · GPU lease helper · mesh re-probe

---

## 1. Infernix installed (Northgate)

| Field | Value |
|---|---|
| Release | `windows-2026.12.11` · SHA256 match |
| Path | `gaia/sovereign-local/engines/infernix/current/` |
| Pack | `neroued/Qwen3.6-35B-A3B-NInfer` → `qwen3_6_35b_a3b.ninfer` |
| Pack size / SHA | **21.23 GiB** · `3e332976…3dbe84` (**match**) |
| Bind | **`127.0.0.1:18081`** |
| Load | weights 20.4 GiB in **3.4 s** · engine ready **11.7 s** total |
| VRAM resident | ~**31 GiB** (higher than Basalt’s ~25 GiB on same family) |
| Start | `engines/infernix/start-infernix.ps1` |

Infernix reads `.ninfer` unchanged (Apache-2.0). Auto-picked MTP drafter from the artifact.

---

## 2. Aider contrast — same Rust fixture

Fixture re-broken → both engines asked to fix via Aider 0.86.2 · `openai/qwen3.6` · `--yes-always`.

| Engine | Tip | Wall | Tokens (approx) | `cargo test` |
|---|---|---:|---|---|
| **Basalt** (P002) | `:18080/v1` | **10.1 s** | 962 / 2.4k | PASS |
| **Infernix** (P003) | `:18081/v1` | **8.0 s** | 962 / 1.9k | PASS |

Both applied correct `1..=n` + `%15` first. **Useful-work winner this fixture: Infernix (~21% less wall).**  
Caveats: single sample; thinking-heavy edits; not a full agentic replay; packs differ (Basalt NVFP4 `.basalt` vs NInfer Q4/Q5/Q6 `.ninfer`).

---

## 3. GPU lease helper

```powershell
N:\Gaia\gaia\sovereign-local\scripts\gpu-lease.ps1 -Action status
N:\Gaia\gaia\sovereign-local\scripts\gpu-lease.ps1 -Action acquire -Seat infernix
```

Stamp: `data/gut/gpu-lease.json`. Protocol: `GPU_LEASE_PROTOCOL.md`.  
`start-infernix.ps1` refuses if Basalt `:18080` is listening.

---

## 4. Mesh

eastGate pulse / `:11436` and biomeGate `:11434` still **timeout** (HTTP 000). P2 biomeGate still blocked.

---

## 5. House state after pass

Infernix **stopped** after soak to free the 5090 (~30 GiB free again). Ollama may still listen on `:11434` without a large model.

---

## Artifacts

```text
engines/infernix/current/                 # serve + launcher
engines/infernix/models/qwen3_6_35b_a3b.ninfer
engines/infernix/start-infernix.ps1
engines/infernix/logs/aider-soak*
scripts/gpu-lease.ps1
data/gut/gpu-lease.json
```

---

## Next

1. Multi-turn Aider / OpenCode soak (prefix-cache hypothesis for Infernix).  
2. Implement OpenAI-compat Squirrel adapter (spec in P002).  
3. Optional: Basalt vs Infernix warm tok/s on identical non-thinking prompts.  
4. Eastgate green → biomeGate 5060 feasibility.  
5. Plinth discovery when human UX needed.

**Measured useful work: both tips code; Infernix edged this one-shot.**
