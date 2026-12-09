# Memory ownership (ABSORB-03 inspect)

**Stamp:** 2026-12-08 · contracts from primal docs — not a reassignment of running services.

| Layer | Owner (contract) | Role |
|---|---|---|
| **NestGate** | `primals/nestGate` | Authoritative **content-addressed** objects + provenance (`CONTEXT.md`: “data storage primal — content-addressed, provenance-tracked”; `nestgate-canonical`) |
| **Qdrant** | lab index only | **Derived** semantic vectors; every point `payload.source` → nest/CAS URI |
| **rhizoCrypt** | `primals/rhizoCrypt` | Ephemeral working-memory DAG (session); not permanence |
| **loamSpine** | `primals/loamSpine` | Immutable permanence ledger / event fossil record |
| **sweetGrass** | `primals/sweetGrass` | Knowledge graph / provenance weave |
| **Squirrel** | context assembly | Assembles context for inference; does not own storage |
| **Open WebUI / Hermes** | lab / replaceable runtime | **Not** canonical Gaia memory |

## Validated

- Disposable Qdrant collection create→search→delete→rebuild with `payload.source=nest://fixture/a` (`results/qdrant-rebuild-002.json`).
- **ITERATION_003 partial:** live NestGate `content.put`/`content.get` on desk `:9500` → Fleet `nomic-embed-text` → Qdrant `gaia_cas_003` with **UUID5** point ids + `source=nest://<cas>` · idempotent upsert · delete/rebuild · `active` tombstone flag (`results/ingest-nest-qdrant-003*.json`).

## Next absorb steps

1. Interrupt between CAS write and Qdrant upsert → replay without duplicate CAS.
2. Query filter `active=true`; Squirrel retrieve → NestGate get.
3. Pin embedding digest in `embedding_revision`.
