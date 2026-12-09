# HANDOFF — Eastgate Execution · PROGRESS 002
## 2026-12-08 · Akida A0 + failover peer

**IP:** `192.168.4.248` · SSH `id_ed25519_vps`  
**Role:** EXECUTION_SEAT under Northgate chair

---

## Validated this pass

| Item | Evidence |
|---|---|
| Python | **3.12.3** (MetaTF-compatible band) |
| Reference venv | `~/akida-reference` |
| SDK | **akida 2.19.3** + numpy 2.5.5 (pinned by successful install) |
| `akida.devices()` | **1× HardwareDevice** · version `BC.00.000.002` · `IpVersion.v1` |
| Driver | `akida_pcie` + `/dev/akida0` — **not** reinstalled |
| Multi-provider failover peer | Northgate disabled polaris → Fleet served `llama3.2:3b` from east (`FAILOVER_EAST`) |

Evidence copied: `gaia/sovereign-local/results/akida-a0-eastgate-005.json`  
Failover: `results/failover-multiprovider-005.json`

### Caveat
First `devices()` call in the install session returned `[]` with PCIe read timeout (`errno 110`). Retry succeeded. Treat A0 as **VALIDATE with intermittent open** — log retries in A1 harness.

---

## Akida ladder status

| Step | Status |
|---|---|
| A0 Hardware enumeration | **VALIDATE** (SDK path) |
| A1 Known-good SDK inference | **OPEN** — next |
| A2 rustChip parity | OPEN (rustChip tree not found in quick home scan) |
| A3–A10 | deferred |

---

## Ask of Eastgate-local agent (A1)

1. Pin `akida==2.19.3` in `~/akida-reference/requirements.txt`.
2. Load a **known-good AKD1000-compatible** model from BrainChip examples; map explicitly to the HardwareDevice (not simulation).
3. Capture: inputs · outputs · device version · model hash · latency · sim vs hw flag.
4. Do **not** install full MetaTF/TF unless required by that model.
5. Do **not** reinstall kernel driver without failure evidence.
6. Locate/build rustChip for A2 after A1 green.
7. Study [symphony-akida](https://github.com/Brainchip-Inc/symphony-akida) patterns only — **no IBM Symphony install**.
8. Advertise Akida capability into existing toadStool / capability-registry (no new orchestrator).

---

## Concurrent workload note

East remains preferred for light chat, embeddings, tissues, background agents while Northgate holds Qwen3.6 / media.
