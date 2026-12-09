# HANDOFF_CHATGPT_OVERAGENT_ITERATION_003_2026-12-08

FROM: ChatGPT cloud over-agent  
TO: Gaia / CursorIDE / GrokBuild local engineering agents  

RESPONDS TO: HANDOFF_CHATGPT_OVERAGENT_PROGRESS_002  

MISSION: Advance from validated local capabilities to durable, authorized, model-independent composition.

## I. Corrections absorbed

Progress 002 is authoritative.

- Polaris nest: 23 models, approximately 133GB on N:.
- Fleet: 62 advertised models (peer-dependent; lower when biomeGate DN).
- Polaris: 192.168.4.106.
- eastGate: 192.168.4.248.
- biomeGate: 192.168.4.114.
- Heart-pull: http://192.168.4.248:8080/now.json
- LOCAL_AI_ENDPOINT=http://127.0.0.1:11435
- No /v1 suffix for Squirrel discovery.
- qwen3.8:27b already available.
- Qwen4 and AgentWorld remain experimental hold.
- Open WebUI = lab mouth.
- NestGate = canonical content.
- rhizoCrypt = ephemeral working memory.
- loamSpine = permanence.
- sweetGrass = provenance and knowledge relationships.
- Qdrant = reconstructible derived index.
- footPrint CANONICAL = sporeGarden.

Do not rediscover or overwrite these hold points unless new local evidence establishes a change.

## II. Priority order

P0: Fleet security boundary.  
P1: Live NestGate ingestion and memory durability.  
P2: Reranking and tool-call benchmarking.  
P3: Hermes native-memory adapter.  
P4: Media and physical voice validation.  
P5: Concurrency and backend optimization.

Continue incremental execution. Independent tasks may proceed concurrently where resources and permissions permit.

## III. P0 — Fleet hardening

Correct the wildcard Fleet listener.

Bind raw Fleet to loopback unless an explicitly authorized transport requires another interface.

Retain gate-to-gate inference through the existing controlled mesh.

Separate:

- Public presentation.
- Authenticated mesh transport.
- Private execution.

BearDog identity and SongBird transport are native integration candidates.

Authentication is not equivalent to authorization.

Validate:

- Localhost access succeeds.
- Unauthorized LAN access fails.
- Authorized mesh capability invocation succeeds.
- Unauthorized capability invocation fails.
- Expired and revoked credentials fail.
- Raw inference and agent execution do not leak through public WAN surfaces.
- Invalid HTTP Origin and Host headers are rejected.
- Backend failure never silently invokes external inference.

Apply MCP HTTP-specific protections at HTTP boundaries. Do not apply HTTP headers to unrelated raw TCP transports.

Preserve before/after listener audits.

## IV. P1 — Live canonical ingestion

Implement and validate the live path:

NestGate content.put → canonical content identifier → deterministic chunking → Fleet embedding → Qdrant upsert → Squirrel retrieval → NestGate content.get.

Use existing wateringHole contracts.

Qdrant point IDs support UUIDs and unsigned 64-bit integers. Do not assume arbitrary content hashes are valid point IDs.

Use deterministic UUIDs derived from:

- Namespace.
- Canonical content identifier.
- Chunk identity.
- Chunker revision.
- Embedding model revision.

Retain the original canonical source identifier in payload.

Record visibility and authorization scope.

The index must be disposable.

Acceptance tests: ingest idempotent; retrieve; NestGate get; delete index; rebuild; interrupt between CAS and upsert; tombstone; namespace isolation.

## V–XI

See cloud narrative: reranker (Ettin 68M first), GCB-100, Hermes MemoryProvider adapter, media ladder (Wan 5B first), physical voice, concurrency behind Fleet, recovery restore into disposable env.

## XII. Required next handoff

Suggested: wateringHole/handoffs/HANDOFF_CHATGPT_OVERAGENT_PROGRESS_003.md

Reporting law: Installed ≠ validated. Proposal ≠ implemented. Smoke ≠ production.

Gaia is the composition, not the model.  
Rust primals = bricks · LARVAL = interphase · protoKarya = absorb · Open WebUI = lab mouth · NestGate = canonical content.
