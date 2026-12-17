# Overagent AAR — nest disk stores and the three open findings

17 Dec 2026. Source of the measurements: the nest persistence handoff. The stores were already on disk when this note was written. It is not committed.

## What is live on biomeGate

| Service | PID | Store | Restarts since cutover |
|---|---:|---|---:|
| rhizoCrypt | 3247113 | `/var/lib/biomeos/rhizocrypt/rhizocrypt.redb` | 0 |
| sweetGrass | 3246682 | `/var/lib/biomeos/sweetgrass/sweetgrass.redb` | 0 |

Both came up at 20:37 on 16 Dec. `nest.health` this morning was 6/6 and pipeline ready. Direct reads of the live stores were empty. The old memory processes had nothing to migrate. Isolated recovery created one session and one braid, shut down, and read them back from a fresh process. Those test records are not the live stores.

rhizoCrypt persists session metadata and payloads in redb and rebuilds vertex counts, roots, tips, agents, and reverse lookups on startup. Recovery then loads payloads into memory. sweetGrass uses its redb braid store. A bounded health check from the configured root supervisor is accepted. Other unframed clients still get `-32002`.

The eastGate FAO-56 object was read in isolation: 1,612 bytes, BLAKE3 `b4dac017796b970f5047b5b42635443a27bd4be691d1788013a806727cc1d227`. No new CAS object. The live biomeGate `content.get` was not that read.

Rollback binaries and unit copies are in `/var/tmp/nest-persist-1216` on biomeGate. The prior binaries default to memory and will not show the disk records. Do not delete the database files to roll back.

## Findings

1. **Aggregate health dips while a service re-announces.** Direct sweetGrass and DAG checks passed 21/21. The aggregate still fell from 6/6 to 1/6 when dag and rhizocrypt registered again, because `register_primal` always inserts `Incubating`. The source now keeps the existing state when the same pid and socket announce again. A different pid still starts in incubation, so failure counters reset only for a new process. That change is in `primals/biomeOS/.../lifecycle_manager/germination.rs`. The running orchestrator does not have it. Do not treat a short dip during re-announce as a store failure.

2. **biomeGate nestGate now has the family seed.** Pid 4780 since 12 Dec had `FAMILY_ID` only. It was restarted on 17 Dec. The process loads `/opt/biomeOS/.family.seed.env` and talks to `/run/biomeos/beardog-biomegate.sock`. A ClientHello receives a server ephemeral key and a challenge. A plain `content.exists` still returns `-32604` until the client finishes that handshake. The eastGate FAO-56 object was not read through this socket.

3. **sweetGrass still fails six tests that the previous binary also failed.** 693 passed. The six are `test_braid_verify_all_checks_pass`, `test_braid_verify_signed_crypto_invalid_signature_fails`, `test_start_tarpc_server_binds_and_accepts`, `connect_mesh_relay_unsupported`, `test_uds_anchoring_anchor_tower_signed`, and `test_uds_braid_create_tower_signed`. rhizoCrypt core passed 1,007.

## One house family, Willis as cousin

The live house seed is the one already in biomeGate's nest. EastGate and sporeGate were on a different 31-character seed under `FAMILY_ID=e8b62b6e`. Their running membrane processes now load `/opt/membrane/.family.seed.env`. Checked processes show the house seed, length 64. Gate names were left as they were, so socket paths did not move. Prior unit files are in `/var/tmp/family-mix-2026-12-17` on each of those gates, mode 600. The world-readable unit files no longer carry a seed token.

The chair's tracked `.family.seed` was a third value. It was not overwritten. The house seed for this desk is `.env.family`, which git ignores.

Willis is the cousin. `/opt/Gaia/runtime/cousin.role` says it accepts family publications and rarely pushes back. `willis_tend.py` refuses SSH and stamps toward `192.168.4.0/24`, `192.168.9.0/24`, and `10.13.37.0/24`. It does not hold the house seed. It can still stamp other VPS faces.

sporeGate's songbird address book still names eastGate at `.244`, blueGate at `.210`, and golgi. Those addresses were not rewritten in this pass.

## Do not

- Print the family seed.
- Treat a plain `content.exists` of `-32604` as a missing seed. The seed is loaded. That code means the client has not finished the challenge.
- Delete either redb file as a rollback step.
- Read a short `nest.health` dip during re-announce as proof the disk store failed.
