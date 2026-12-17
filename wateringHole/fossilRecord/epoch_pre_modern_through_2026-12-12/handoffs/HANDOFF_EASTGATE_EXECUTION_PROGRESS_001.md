# HANDOFF — Eastgate Execution · PROGRESS 001
## 2026-12-08 · for Eastgate-local agent + Northgate chair

**IP:** `192.168.4.248` only (`.244` DEAD)  
**Role:** EXECUTION_SEAT under Northgate chair · Akida **active** development target  
**SSH (from Polaris):** `ssh -i ~/.ssh/id_ed25519_vps eastgate@192.168.4.248`

---

## Discovered hardware (chair probe · VALIDATE)

| Fact | Value |
|---|---|
| Hostname | `eastgate` |
| LAN | `192.168.4.248/24` (enp3s0) + Wi‑Fi `.249` |
| GPU | **RTX 4070** · 12282 MiB · driver 595.104.02 |
| RAM | ~62 GiB |
| Akida node | **`/dev/akida0`** present (`crw-rw-rw-`) |
| Kernel module | `akida_pcie` loaded |
| Akida Python | **MISSING** (`ModuleNotFoundError: akida`) |
| Ollama | serve live · listen `*:11436` (+ local python proxy on `0.0.0.0:11434`) |
| Models | 41 tags (tissues, qwen3:14b, mistral-nemo, nomic-embed, …) |
| Primals | membrane UDS under `/run/user/1000/biomeos` (loamspine, nestgate, barracuda, …) |
| Inject pack | `/home/eastgate/gaia-inject/mise-en-place-004*` |

Pulse: `http://192.168.4.248:8443/pulse` · Forgejo `:3000` · data `:8080`

---

## Northgate ↔ Eastgate execution

| Test | Result |
|---|---|
| Direct `POST :11436/api/generate` `gaia-tissue-fast` | OK |
| Fleet `127.0.0.1:11435` → eastGate | OK |
| Bounded disable eastGate URL | explicit route failure · **no cloud** |
| Restore | rediscovery OK |

Evidence: `gaia/sovereign-local/results/failover-eastgate-004.json`

---

## Ask of Eastgate-local agent

1. **Gate identity** stamp (DID / bearDog / capability-registry.json already on membrane).
2. Install / verify **BrainChip Akida SDK** against `/dev/akida0`; known-good deterministic inference first.
3. Inventory rustChip / NPU lobes; link to https://github.com/syntheticChemistry/rustChip.
4. Advertise: models, VRAM free, Akida health, primal sockets — into existing toadStool / capability registry (not a new orchestrator).
5. Register as **authorized** inference provider for Northgate (mesh-auth path; do **not** ask chair to bind Fleet `0.0.0.0`).
6. Candidate Akida experiments (not LLM drop-in): intent class, provider select, workload class, reservoir, sensory, low-power watch.
7. Coordinate via wateringHole handoffs; do not overwrite shared contracts without chair ack.

---

## Do not

- Use `.244`
- Assume biomeGate-identical VRAM/models (4070 12GB ≠ 3090 24GB)
- Treat Akida as 35B accelerator
- Silent cloud fallback

---

## Blockers for Eastgate agent

- `akida` Python package absent despite device node
- Full GPU inventory during load (runners already holding ~6GB)
- Authorized mesh registration contract with chair still to design on existing Squirrel `inference.register_provider`

---

Eastgate executes. Northgate chairs. Report back here.
