# Memory identity contract — iteration 004

**Status:** contract sketch · pending NestGate/Squirrel/Qdrant wiring on Polaris  
**Law:** content dedup ≠ permission dedup

## Four identities

| ID | Store (proposed) | Stability | Example |
| --- | --- | --- | --- |
| `content_id` | NestGate CAS | Content-addressed (hash of bytes) | `blake3:…` / NestGate object key |
| `memory_ref_id` | Memory lifecycle / sweetGrass provenance | UUID (or UUID5 of family+scope+content_id) | Agent A’s relationship to paper X |
| `event_id` | Durable outbox / loamSpine events | UUID per state transition | ingest_intent · cas_ok · embed_ok · revoked |
| `vector_point_id` | Qdrant point id | Deterministic UUID5 of (collection, memory_ref_id, embed_model) | `gaia_cas_003` point |

## Rules

1. Two agents may share one `content_id` and hold distinct `memory_ref_id`s.
2. Revoking one `memory_ref_id` must not GC CAS while another authorized ref exists.
3. `vector_point_id` is a **projection**. Destroying Qdrant must not resurrect revoked refs on rebuild.
4. Retrieval filter (derived): `active=true` AND authorized namespace/ref scope — then Squirrel verifies authority before NestGate `content.get`.
5. UUID5 for vectors may remain; include **reference identity or authz scope** in the name tuple so two refs to identical bytes do not collide into one permission.

## Outbox sketch (no new broker)

```
event: ingest_intent {event_id, memory_ref_id, content_hint}
event: cas_committed {event_id, content_id, memory_ref_id}
event: ref_active {event_id, memory_ref_id, active=true}
event: embed_upserted {event_id, vector_point_id, memory_ref_id}
event: ref_revoked {event_id, memory_ref_id, active=false}  # authoritative
event: projection_checkpoint {event_id, cursor}
```

Replay consumers must be idempotent. Prefer existing loamSpine / rhizoCrypt / sweetGrass before inventing a fifth store.
