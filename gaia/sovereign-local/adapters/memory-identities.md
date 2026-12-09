# Memory identities (ITERATION_004)

Four identities — do **not** collapse into the CAS hash.

| Identity | Field / form | Responsibility |
|---|---|---|
| **Content ID** | NestGate CAS `hash` | Immutable bytes |
| **Memory reference ID** | `memref://{family}/{uuid}` | Contextual relationship (agent/session/permission/retention) |
| **Event ID** | `event://{uuid}` in desk outbox / loamSpine | Lifecycle transition (intent→cas→embed→index→revoke) |
| **Vector point ID** | UUID5(ns, family\|**memref**\|chunk\|chunker\|embed_rev) | Derived projection only |

## Law

- Same content bytes → one CAS object (dedup OK).
- Two agents citing the same paper → **two memory references**, possibly two point IDs if authorization scopes differ.
- Revoking memref A must not revoke memref B even if `content_id` matches.
- Qdrant `active` is a **projection** of authoritative revocation events — not the authority.
- Rebuild index from authoritative memrefs + events, never from “whatever was in Qdrant last.”

## Current desk fixture

Single-family `gaia` still uses UUID5 over `content_id` for the P1 path (PROGRESS_003).  
004 adds optional `memory_ref_id` in payload + outbox events; point id derivation **should migrate** to memref when multi-agent references appear.

```
point = uuid5(DNS_NS, f"{namespace}|{memory_ref_id}|{chunk_index}|{chunker}|{embed_rev}")
payload.source = nest://{content_id}
payload.memory_ref_id = memref://gaia/{uuid}
payload.active = bool  # projection of latest revoke/allow event
```
