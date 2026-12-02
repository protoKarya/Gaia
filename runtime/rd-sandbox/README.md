# RustDesk KEY sandbox (local) — see & feel the pin

**Pause** production gate remoting. This lab is the playground.

## What we are feeling

| Pin | Where it lives | Symptom |
|-----|----------------|---------|
| **A. `keys_confirmed`** | `RustDesk.toml` → `[keys_confirmed] host = true` | Point client at a *different* hbbs without clearing → **Key mismatch** |
| **B. Split-brain ID** | Two hbbs, same DNS name | “Please try later” / never meet |
| **C. Empty `key =` alone** | Not enough | Old confirmed host still wins until section cleared |

Willis production lesson: ID = **one** pin (`syd.relay`), relay = ring, Key empty, never house hbbs on the lot.

## Stack

- **benchScale** = lab orchestration (Docker backend here; libvirt/agentReagents desktop VMs when Hyper-V/KVM available)
- **agentReagents** = image recipes (`test-ubuntu24-rustdesk-only.yaml`, `ionchannel-ubuntu24-rustdesk.yaml`) — reuse later for full GNOME VMs
- **This folder** = fast docker hbbs alpha/beta so northGate RustDesk can *feel* the pins today

## Bring-up

```powershell
# Docker Desktop must be running
cd C:\Users\mokke\Desktop\Gaia
docker compose -f runtime/rd-sandbox/docker-compose.yml up -d
powershell -File runtime/rd-sandbox/show-keys.ps1
powershell -File runtime/rd-sandbox/experiment-mismatch.ps1
```

### Experiment A — Key mismatch (the one you feel)

1. Point local RustDesk at **alpha** (`127.0.0.1:31116`), Key = alpha pub, confirm → `keys_confirmed` grows.
2. Without clearing `[keys_confirmed]`, retarget to **beta** (`127.0.0.1:32116`) with beta’s key.
3. **Feel:** Key mismatch (confirmed pin still names alpha).
4. Clear `[keys_confirmed]` + `key_confirmed = false`, keep beta → connects.

### Experiment B — KEYLESS single pin (grandma path)

1. Alpha only as ID. `key = ''`. Clear confirmed. Confirm once → `alpha = true` (or IP pin).
2. Never introduce beta under the same mouth name.

## Ports

| Role | Host |
|------|------|
| alpha ID | `127.0.0.1:31116` |
| alpha relay | `127.0.0.1:31117` |
| beta ID | `127.0.0.1:32116` |
| beta relay | `127.0.0.1:32117` |

## Later (full VMs)

When Docker/KVM desktop works: agentReagents `test-ubuntu24-rustdesk-only.yaml` ×2 under benchScale libvirt — same experiments with real seats. Topology stub: `topologies/rustdesk-key-lab.yaml` in FORGE benchScale (copied here as `benchscale-topology.yaml`).
