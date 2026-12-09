# HANDOFF — biomeGate rebuild · 001
## 2026-12-08 · Northgate chair absorb

**Human report (accepted as intent):**
- Case rebuilt
- **RTX 5060** (3090 dropped — did not fit)
- **Akida** present
- **256 GB RAM**
- **Threadripper**
- Destiny: reliable **HPC backend for LAN + WAN**

## Live link status (chair probe · this stamp)

| Check | Result |
|---|---|
| `192.168.4.114` ping / SSH / `:11434` | **DOWN / timeout** |
| Candidate `192.168.4.123` | SSH port briefly open · key not enrolled · later banner timeouts |
| Ollama on biomeGate | **not answering** yet |

**Action taken:** Fleet roster parks biomeGate URL on dead port so chair inference does not hang on 30s timeouts. Intended URL kept as `url_intended`.

File: `data/local-ai/fleet-gates.json`  
Roles: `HPC_BACKEND_PENDING_LINK` · gpu `RTX 5060` · ram 256 · akida true

## Architecture (updated)

```text
Northgate / Polaris  = CHAIR (pilot nest, Qwen3.6, media)
eastGate             = EXECUTION_SEAT (Akida A1 VALIDATE tonight)
biomeGate            = HPC_BACKEND for LAN + WAN  (when link green)
```

Gate name still ≠ permanent ownership — capability/availability/auth decide placement.

## What Kevin / local agent should do on the metal

1. Confirm DHCP lease (prefer sticky `.114` or document new IP).
2. Enroll `~/.ssh/id_ed25519_vps.pub` for user `biomegate` (or tell chair the user).
3. Bind Ollama `0.0.0.0:11434` · `nvidia-smi` shows 5060 · `/dev/akida0` present.
4. Ping chair: `curl http://192.168.4.114:11434/api/tags`
5. Reply here with IP + hostname + `nvidia-smi -L` + `free -h` + akida node.

Then chair will:
- Restore Fleet `biomeGate.url` → live `:11434`
- Priority 1 HPC for gaming-offload + WAN/site backends
- Dual-Akida schedule experiments (east + biome) after A1 parity

## Side wins this session (unrelated but sealed)

- **eastGate Akida A1 VALIDATE** — hardware map + predict repeatable  
  Evidence: `gaia/sovereign-local/results/akida-a1-eastgate-005.json`  
  Device `PCIe/NSoC_v2/0` · model sha256 `a82d102e…` · infer ~100ms
- Ollama desk upgraded **0.40.21** · Qwen4 pull in progress
