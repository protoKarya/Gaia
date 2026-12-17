# GLOSSARY — page 2 of 2

## Licensing & Strategy

### Lysogeny Protocol

**Area denial through open prior art.** By publishing under AGPL-3.0, every
innovation becomes prior art that prevents patents. Named after bacteriophage
lysogeny — the viral DNA integrates into the host genome and persists.

### scyBorg

The **ecosystem licensing standard** — a triple copyleft framework:

- **AGPL-3.0-or-later**: All code, shaders, tools, infrastructure
- **ORC**: All mechanical interactions (primal coordination, IPC patterns, atomics, game rules)
- **CC-BY-SA 4.0**: All documentation, papers, methodology, reverse engineering findings

Each layer is governed by an independent nonprofit (FSF, Open RPG Creative
Foundation, Creative Commons). No single entity can revoke any layer.

scyBorg extends beyond "just code" to cover the entire body of work — the
papers, the methodology, the evolution trail, the reverse engineering
documentation. The intent is that everything published is permanently open and
untargetable.

### Symbiotic Exception

An **additional permission** (AGPL-3.0 Section 7) granted to a named
organization based on reciprocal benefit. The default scyBorg license applies to
everyone. Exceptions reduce licensing friction for allies — partners whose
tools, hardware, or knowledge benefit the ecosystem.

Exceptions are not for sale. They are diplomatic: granted based on symbiotic
value, revocable if the relationship ends. The public AGPL version is unaffected.

| Tier | Basis |
|------|-------|
| **Symbiotic** | Partner provides tools/hardware/knowledge (e.g., RustDesk, BrainChip) |
| **Reciprocal Open** | Partner publishes their own work under AGPL (e.g., GPU vendor opens architecture docs) |

See `SCYBORG_EXCEPTION_PROTOCOL.md` for the full protocol.

### Suppression Inversion

The strategic principle that by **owning nothing**, the project is untargetable.
No revenue to disrupt, no corporate entity to sue, no publisher to pressure, no
platform to suppress. Knowledge that has been published under copyleft cannot be
un-known. Reverse engineering of owned hardware is legal (*Sega v. Accolade*,
*Oracle v. Google*). The suppression vectors that companies use against
threatening work (legal, platform, commercial) all require a target — and
scyBorg eliminates the target.

### AI Authorship Paradox

All ecoPrimals code and documentation is AI-assisted, and this is disclosed
openly. Copyright law is unsettled on AI-assisted work. The paradox: if
AI-assisted work **is** copyrightable, the copyleft licenses apply normally and
the commons is protected. If AI-assisted work **is not** copyrightable, the
output enters public domain — an even stronger form of openness. Either outcome
preserves the commons. The only parties harmed by a negative ruling are those
claiming exclusive copyright on AI-assisted work for revenue. ecoPrimals has no
such claim, so the legal uncertainty is everyone else's problem.

See `gen3/about/LICENSING_STRATEGY.md` §8 for the full analysis.

### cellMembrane

The **selective permeability layer** of the ecosystem — a private operational
repo managed by the **cellMembrane team (ironGate)** (sporeGarden org) that deploys the
**fieldMouse Tower** composition to external substrate (VPS). cellMembrane
controls what crosses between intracellular (LAN/gates) and extracellular
(public internet) layers. Also provides the `membrane` CLI for gate operations:
`gate.enroll`, `gate.bootstrap`, `temporal.cascade`, `plasmid.harvest`.

Current state (Wave 155b):
- **Channel 2 Relay** (Songbird TURN :3478): **LIVE**
- **Channel 2b Remote** (RustDesk hbbs/hbbr :21115-21117): **LIVE**
- **Channel 3 Surface** (Caddy TLS :80/:443, `membrane.primals.eco`): **LIVE**
- **Enrollment** (`/enroll/*` → mesh.gate_enroll): **LIVE** on golgiBody
- **Phase 7**: gate.enroll → mesh.enroll via HMAC-SHA256 proof
- **Builder identity**: `plasmid.harvest` records builder gate + timestamp
- **Checksum verify**: handles both plain-string and struct TOML formats

cellMembrane is operationally on GitHub Private and should migrate to
Forgejo-only when covalent gates host Forgejo on sovereign infrastructure. It contains
sensitive configuration (SSH keys, API tokens, deployment scripts) that
MUST NOT leak to public repos. See `operations/REPO_MEMBRANE_BOUNDARY.md` and
`CELLMEMBRANE_FIELDMOUSE_DEPLOYMENT.md`.

### fieldMouse

The **minimal deployable structure** for the ecoPrimals ecosystem. Where a gate
runs a full NUCLEUS and a niche composes primals via a deploy graph, a fieldMouse
is the smallest stripped system — as few as a single atomic or chimera — purpose-built
for a constrained deployment niche.

fieldMouse is not a primal. It is a **deployment class** — a category of niche
deployments defined by how they fit their target hardware and environment. A
fieldMouse might be:

- A Tower Atomic chimera on a RISC-V microcontroller (crypto + network only)
- A Nest Atomic on a Raspberry Pi (crypto + network + storage)
- A sensor node streaming data via songBird to a gate
- A pipette-mounted data acquisition system handling provenance and streaming
- An environmental monitor (pH, temperature, GPS) publishing to the mesh
- An Akida NPU edge classifier on a Coral board

fieldMouse deployments share these properties:

| Property | Description |
|----------|-------------|
| **Minimal** | Smallest subset of atomics for the niche — no unused primals |
| **Embedded-first** | Targets RISC-V, ARM (aarch64/armv7), and constrained SoCs |
| **ecoBin compliant** | Pure Rust, zero C, cross-compiles with `cargo build --target` |
| **Mesh-native** | Connects to the broader ecosystem via songBird or TCP fallback |
| **Provenance-aware** | Even the smallest fieldMouse signs data via bearDog |

The evolutionary ladder extends downward:

```
NUCLEUS     (full primal composition — gate)
  ↓
Niche       (biomeOS deploy graph — selected primals)
  ↓
fieldMouse  (minimal atomic/chimera — embedded, sensor, edge)
```

A fieldMouse on a pipette handles data streaming for the instrument — sample ID,
timestamp, GPS, measurement, provenance signature — and publishes to the mesh.
A fieldMouse on a soil probe does the same for pH, moisture, temperature. A
fieldMouse on an Akida board classifies microbial communities in real time from
MinION streaming data. The primals are the same. The deployment is minimal.

See `FIELDMOUSE_DEPLOYMENT_STANDARD.md` for the specification.

### guideStone

The **verification class** for ecoBins that produce reproducible, self-proving
output. Where the binary ladder describes structure (UniBin → ecoBin → genomeBin)
and deployment classes describe context (NUCLEUS → Niche → fieldMouse),
guideStone describes **what the output means** — that the computation's results
are their own proof of correctness.

guideStone is not a primal. It is not a binary type. It is a **quality
certification** — an orthogonal dimension that any ecoBin can carry when its
output satisfies five properties:

| Property | Requirement |
|----------|-------------|
| **Deterministic** | Same input, same binary, any hardware → same output within named tolerances |
| **Reference-traceable** | Every numeric claim traces to a paper, standard, constant, or mathematical proof |
| **Self-verifying** | Checksums, CRC, hashes, or signatures validate integrity without trusting the channel |
| **Environment-agnostic** | ecoBin compliant, no external dependencies, no sudo, CPU-only path covers full output |
| **Tolerance-documented** | Every threshold has a physical or mathematical derivation — no magic numbers |

Any primal, spring, or composition can have a guideStone edition:

- A **spring guideStone** is the validation artifact with derived (not tuned) tolerances
- A **primal guideStone** is the reference edition — pinned, fully auditable, validated
  against external test vectors (e.g., bearDog's Ed25519 against NIST/RFC vectors)
- A **composition guideStone** certifies an end-to-end pipeline (e.g., Chuna Engine
  producing ILDG gauge configurations, helixVision producing reproducible variant calls)

guideStone is complementary to the provenance trio. guideStone certifies the
computation (reproducible output). The trio certifies the event (who, when, where,
attribution). Both together produce a Novel Ferment Transcript — the highest-grade
digital artifact in the ecosystem.

The name pairs with **guidePost** (the planned philosophy/ethics repository):
guidePost points the way in human terms; guideStone is the demonstrable proof
in computational terms.

See `GUIDESTONE_STANDARD.md` for the specification.
See `whitePaper/gen4/architecture/GUIDESTONE.md` for the concept paper.

### Loam Certificate

An **intracellular provenance artifact** — not a transport credential. Loam
Certificates are the ecosystem's sovereign ownership, lending, and provenance
mechanism. They are minted by loamSpine (`certificate.mint`), transferred
(`certificate.transfer`), loaned (`certificate.loan`), escrowed
(`certificate.escrow`), and returned. Their lifecycle is:
DAG fermentation (rhizoCrypt) → dehydration → permanent spine (loamSpine) →
attribution braid (sweetGrass).

Loam Certificates live entirely within the cytoplasm. They never cross the
drawbridge. They are the building blocks of Novel Ferment Transcripts.

**Do not confuse with TLS credentials.** TLS/ACME x.509 certificates are
*drawbridge transport credentials* — external golden cage artifacts managed
by Caddy (current) or bearDog gatehouse (sovereignty target). TLS credentials
mediate weak → ionic bond escalation at the outer membrane. Loam Certificates
mediate ownership and provenance within the covalent interior. They share a
word; they share nothing else.

| | Loam Certificate | TLS Credential |
|---|---|---|
| **Owner** | loamSpine | Caddy / bearDog gatehouse |
| **Layer** | Cytoplasm (intracellular) | Outer membrane (drawbridge) |
| **Lifecycle** | mint → transfer → loan → return | issue → renew → revoke |
| **Backing** | Provenance trio + rootPulse | Let's Encrypt / ACME (golden cage) |
| **Bond type** | Covalent (sovereign) | Weak → ionic (endosymbiosis target) |
| **Permanence** | Permanent (append-only spine) | Ephemeral (90-day rotation) |

### Novel Ferment Transcript (NFT)

Memory-bound digital objects fermented through the provenance trio. Not
blockchain NFTs — ferment transcripts are provenance-tracked creative artifacts
with attribution chains via sweetGrass, permanence via loamSpine Certificates,
and ephemeral workspace via rhizoCrypt DAGs. The fermentation is irreversible
and time-bound: value accumulates from history, not artificial scarcity.

A Novel Ferment Transcript is a Loam Certificate whose provenance chain
records the full fermentation — every interaction, transformation, and
attribution that shaped it. Game keys, scientific chain-of-custody records,
sample provenance chains, and creative artifacts are all NFTs.

---

## The Composition Layer

### BYOB (Bring Your Own Binaries)

The deployment model for gen4 products. Products consume pre-built primal binaries
from `plasmidBin/` via `plasmidbin fetch` (Rust CLI) — they never compile primal source. This
enforces zero source coupling between products and primals.

### Niche YAML

A YAML metadata file that declares what a deployment IS — its organisms (primals
and chimeras), their interactions (capability-call wiring), and customization
options. The niche YAML is the identity document for a composition; the deploy
graph is its execution plan.

Example: `esotericWebb/niches/esoteric-webb.yaml` declares 10 organisms, 5
interaction edges, and 3 customization options.

### Primal Launch Profile

A TOML configuration file that tells a product's launcher how to invoke each
primal binary: subcommand, port flag, health method, readiness timeout. Launch
profiles bridge the gap between "binary exists in plasmidBin" and "primal is
running and healthy."

Example: `esotericWebb/config/primal_launch_profiles.toml`

### sporeGarden Product

A gen4 artifact in the `sporeGarden/` GitHub organization. Products compose
primals into tools people use — games, science platforms, creative tools. They
follow the BYOB model, consuming binaries via IPC and defining their composition
through deploy graphs + niche YAML.

Examples: esotericWebb (CRPG engine), blueFish (PFAS analytical chemistry),
helixVision (genomics platform), initioChem (CompChem FEL explorer).

### PrimalBridge

A product-side JSON-RPC client that wraps capability calls to running primals.
Each product writes its own bridge — `esotericWebb` has a `PrimalBridge` with 23
methods covering 8 primal domains. The bridge handles graceful degradation when
optional primals are absent.

### Primal Resolution Order

The 8-step discovery sequence biomeOS uses to find primal sockets at runtime:
env hint → capability sockets → XDG → abstract → /tmp → socket registry →
Neural API → TCP fallback. See `COMPOSITION_PATTERNS.md` §4.

---

## The Propagation Layer

### pappusCast

The **auto-propagation daemon** for projectNUCLEUS. Named for the dandelion
pappus — the parachute structure that carries seeds to new ground. Each
validated notebook is a seed; pappusCast disperses them from the compute
workspace to the public observer surface.

Self-pollination (auto-validation within workspace) and cross-pollination
(propagation to public surface) mirror the dandelion's reproductive strategy.
Micro-species (per-notebook variants) and endemic species (gate-specific
content) map naturally to the botanic model.

Key properties:
- **Tiered validation**: Light (on-change: JSON valid, kernel, title), Medium
  (periodic: execute + check errors), Heavy (~6h: diff, changelog, regression)
- **Adaptive rate limiting**: Publish interval scales with active JupyterHub
  users — `min(BASE_MINUTES * max(1, active_users), MAX_MINUTES)`
- **Snapshot architecture**: Public surface holds managed copies, not live
  symlinks — validated, stable, decoupled from live edits
- **Quarantine**: Notebooks that fail validation are moved aside, not published
- **Evolution path**: Python (now) → Rust binary → pappusCast primal

pappusCast is not a primal (yet). It is a Python daemon in the projectNUCLEUS
deployment tooling. When evolved to Rust, it will follow the UniBin/ecoBin
pattern and integrate with biomeOS composition for multi-gate propagation.

### tunnelKeeper

A **Rust crate** in the projectNUCLEUS validation tree for programmatic
Cloudflare tunnel health checks, DNS resolution, and config file parsing.
tunnelKeeper is the first step toward Rust-native Cloudflare interaction,
replacing shell-based health probes with structured Rust types.

tunnelKeeper is not a primal. It is a validation tool that may eventually
absorb into songBird or become a standalone tunnel management binary as the
sovereignty evolution progresses (Cloudflare → WireGuard → Songbird NAT).

### darkforest

The **pure Rust security validator** for NUCLEUS deployments. A 939KB modular
binary with zero runtime dependencies. Performs pen testing (3 threat actors),
protocol fuzzing (13 primals + JupyterHub), and cryptographic strength
validation (13 checks). Produces structured JSON reports for auditable
security posture tracking.

darkforest embodies the Dark Forest security posture: reveal nothing to probes,
fail closed, log everything, trust nothing external. The name is intentional —
the validator assumes the network is hostile.

---

## The Binary Evolution Ladder

### ecoBin

An **ecoBin** is a statically-linked, cross-compiled Rust binary — zero C
dependencies on the critical path. ecoBins compile for all Cargo target triples
and are the base unit of the depot system. Every primal binary is an ecoBin.

### genomeBin

A **genomeBin** is the evolved ecoBin — a binary that works across all deployed
operating systems and architectures without code changes. The name reflects that
the binary carries its full "genome" (capabilities, platform detection, IPC
selection) intrinsically.

genomeBin targets are tiered by deployment status:

| Tier | Targets | Meaning |
|------|---------|---------|
| **Tier 1 genomeBin** | x86_64-linux-musl, aarch64-linux-musl, x86_64-windows-gnu, aarch64-android, armv7-linux-musl | MUST — deployed gates exist |
| **Tier 2** | x86_64-apple-darwin, aarch64-apple-darwin | SHOULD — deployment imminent |
| **Tier 3 PROVEN** | riscv64, ppc64le, s390x, sparc64, i686, arm32 | Compiled, no deployed gate |
| **Tier 4 FUTURE** | wasm32-wasip1, loongarch64, freebsd, illumos, redox | Horizon |

### Silicon-Deistic Deployment

The architectural principle that **hardware is truth, OS is abstraction**.
Tower Atomic (bearDog + songBird + skunkBat) is the universal platform layer.
Just as songBird abstracts ports and mesh topology, Tower Atomic abstracts OS
differences: UDS vs named pipes vs TCP, systemd vs Windows Service vs launchd,
`/opt/membrane` vs `%APPDATA%`. Primals detect their platform at runtime and use
the best available mechanism. `bind_mode`, `target`, and other OS-specific manifest
fields are transitional — they document what primals auto-detect internally.

Goal: a gate enrolls with only **name + composition + physical proof**. Everything
else is intrinsic.

### Autonomous Enrollment

The **zero-operator gate provisioning system** shipped in Wave 155a. A gate
self-enrolls by running `gate-enroll.sh` (Linux) or `gate-enroll.ps1` (Windows)
with a hub address and physical proof (enrollment token, FIDO2 attestation, or
beacon proximity). The enrollment endpoint on golgiBody (`mesh.gate_enroll`)
handles: physical proof verification → IP pool allocation → WireGuard peer
registration → Forgejo SSH key creation → family seed delivery → genetic
enrollment.

### Self-Registration

Gates declare their own name and composition during enrollment. No manifest
pre-definition is needed — `ecosystem_manifest.toml` gate entries are informational,
not authoritative. Any hardware anywhere can become a gate by running the
enrollment script with a valid trust token.

### Composition

A **composition** is a named set of primals that defines a gate's capabilities.
Compositions are hierarchical — every composition includes Tower Atomic base:

| Composition | Primals | Count | Use Case |
|-------------|---------|-------|----------|
| **tower** | bearDog, songBird, skunkBat | 3 | Minimal trust boundary |
| **compute** | Tower + toadStool, barraCuda, coralReef, biomeOS | 7 | GPU/HPC workloads |
| **nest** | Tower + nestGate, rhizoCrypt, loamSpine, sweetGrass | 7 | Content-addressed storage |
| **full** | All 13 foundation primals + squirrel | 13 | Complete NUCLEUS |

### BTSP (BearDog Trust Signaling Protocol)

The **handshake protocol** all primals use for outbound connections. BTSP
ClientHello is shipped on all 13/13 primals (Wave 151d). When
`BEARDOG_UDS_REQUIRE_BTSP=1`, local UDS connections require BTSP proof before
any method call is accepted.

---

## Quick Lookup

| Term | One-Line Definition |
|------|---------------------|
| **Gate** | A physical computer running the ecoPrimals stack |
| **Primal** | A self-contained Rust binary providing domain primitives |
| **Primitive** | The atomic unit of capability a primal provides |
| **Spring** | A validation environment that composes primals and validates science (gen3) |
| **Garden** | A user-facing product composing primals via BYOB (gen4, e.g. esotericWebb) |
| **Atomic** | A named primal composition pattern (Tower, Node, Nest, NUCLEUS) |
| **Niche** | A biomeOS BYOB deployment — primals composed via deploy graph |
| **Deploy graph** | TOML DAG defining germination order and capability wiring |
| **Chimera** | A fused multi-primal binary with unified API |
| **Germination** | Starting a primal until its socket is ready |
| **biomeOS** | The orchestration substrate running on a gate |
| **NUCLEUS** | Full primal composition (all atomics + Squirrel) |
| **Plasmodium** | Multi-gate collective (2+ bonded NUCLEUS instances) |
| **metalForge** | Evolution context where springs work on hardware concepts (GPU/CPU/NPU) |
| **baseCamp** | Cross-spring paper program — validation to exploration (18 papers) |
| **metaPrimal** | Conceptual repo (wateringHole, whitePaper, sourDough) — pre-binary, documentaion |
| **Paper parity** | Spring output matches published figures within named tolerance |
| **Absorption** | Spring replaces local math with barraCuda canonical version |
| **Delegation** | Primal routes work to another primal via IPC |
| **Handoff** | Session continuity document in wateringHole |
| **Fossil record** | Archived handoffs — the project's geological history |
| **NestGate (primal)** | Data storage primal: content-addressed storage, capability-based service discovery |
| **nestgate.io (domain)** | BirdSong beacon domain: Dark Forest gated public rendezvous at `api.nestgate.io`, served by biomeOS via Cloudflare Tunnel. See `DOMAIN_INFRASTRUCTURE.md` |
| **Ancestor beacon** | Generic mito-beacon rendezvous that can host multiple family beacons and guide new nodes to correct genetics |
| **Lysogeny** | Area denial through open AGPL prior art |
| **scyBorg** | Triple copyleft: AGPL-3.0 (code) + ORC (mechanics) + CC-BY-SA (docs) |
| **Symbiotic exception** | AGPL Section 7 grant to allies based on reciprocal benefit |
| **Suppression inversion** | Owning nothing makes the project untargetable |
| **AI authorship paradox** | Copyright uncertainty harms exclusivity claimants, not the commons |
| **cellMembrane** | Selective permeability layer — private ops repo deploying fieldMouse Tower to VPS for relay/TLS/content channels |
| **fieldMouse** | Minimal deployable ecoPrimals — smallest atomic/chimera for embedded/sensor/edge niches |
| **guideStone** | Verification class — ecoBin quality grade certifying reproducible, self-proving, reference-traceable output |
| **Spore Ownership Matrix** | Three-way ownership split: domain science (springs), spore envelope (lithoSpore), NUCLEUS gateway (biomeOS). See `operations/SPORE_OWNERSHIP_MATRIX.md` |
| **primalSpring** | Coordination spring — validates ecosystem composition, graph execution, emergent systems, bonding |
| **BYOB** | Bring Your Own Binaries — gen4 products consume pre-built primal binaries, never source |
| **Niche YAML** | YAML metadata declaring a composition's organisms, interactions, and customization options |
| **Primal launch profile** | TOML config for how a product launcher invokes each primal binary |
| **sporeGarden product** | A gen4 tool composing primals for end users (e.g., esotericWebb, blueFish, helixVision, initioChem) |
| **PrimalBridge** | Product-side JSON-RPC client wrapping capability calls to running primals |
| **Primal resolution order** | 8-step discovery: env → capability → XDG → abstract → /tmp → registry → Neural API → TCP |
| **NUCLEUS Gateway** | biomeOS bidirectional spore interface — `biomeos nucleus ingest` absorbs spores into nest_atomic; `biomeos nucleus emit` creates spores from NUCLEUS state |
| **pseudospore-core** | Shared Rust crate (lithoSpore) for spore envelope primitives — 10 `pub mod` (9 API + `error`): `blake3_manifest`, `braid_envelope`, `domain_profile`, `envelope`, `error`, `livespore`, `receipts`, `scope`, `tarball`, `validation`. Consumer API: `PseudoSporeEnvelope::load()` + `validate()` with typed `SporeError` (thiserror). Includes GUIDESTONE-GRADE derivation anchoring checks. lithoSpore wired (NC-1.3); biomeOS v3.81+ created `biomeos-pseudospore` (NC-1.4 resolved) |
| **pappusCast** | Auto-propagation daemon — dandelion-seed dispersal from workspace to observer surface |
| **tunnelKeeper** | Rust crate for Cloudflare tunnel health, DNS resolution, config parsing |
| **darkforest** | Pure Rust security validator — pen test + fuzz + crypto strength (939KB, zero deps) |
| **soundStage** | Transparent ceremony observation — see entropy flowing, mixing, derivation. Anti-black-box. |
| **Snapshot architecture** | Public surface holds managed copies, not live symlinks — stable observer view |
| **Tiered validation** | Light (structural) → Medium (execution) → Heavy (regression) validation pipeline |
| **plasmidBin** | Binary distribution repo — pre-built musl-static NUCLEUS primals, Rust CLI, automated harvest |
| **postPrimordial** | Deployment regime where all NUCLEUS binaries come from plasmidBin — no local builds |
| **Fossilization** | Moving resolved content to fossilRecord, replacing with pointer stub |
| **Wave** | Named coordination pulse — ecosystem synchronization event tracked in glacial readiness |
| **Stadial** | Hard convergence phase — fitness gate that culls non-conforming patterns |
| **Interstadial** | Warming phase — diversification and specialization under constraint |
| **goldenCage** | External services bootstrapping sovereignty (GitHub, Cursor, Cloudflare) — chrysalis thesis |
| **Gatehouse** | Bond escalation broker — single external surface accepting weak interactions, promoting to ionic/metallic/covalent via authentication |
| **Darkforest** | Invisible mesh interior — zero external ports, all discovery via mesh.peers and capability.call, prevents sovereignty leakage |
| **Drawbridge** | Single crossing point between gatehouse and darkforest — songBird HTTP proxy translating external HTTP to capability-routed mesh semantics |
| **Bond escalation** | Progressive trust promotion: weak → ionic (BTSP token) → metallic (Mito-Beacon) → covalent (nuclear session) |
| **Bond degradation** | Outward trust weakening across VPS diderm: covalent (gate) → metallic (inner) → ionic (pepti) → weak (GitHub) |
| **Endosymbiosis** | Progressive internalization of external systems into sovereign infrastructure (weak → covalent over time) |
| **Capability advertisement** | Drawbridge auto-registers route capabilities into IPC registry and announces to mesh peers at startup (Wave 133d) |
| **Genetic enrollment** | Two-layer trust: mito gate (family membership) + nuclear lineage distance (derivation hops → trust tier) |
| **Tower Shadow** | Shadow deploy mode — Tower runs alongside WG, collects comparative metrics without affecting production |
| **LAN mesh routing** | `preferred_address()` prefers `lan_addr` for same-switch peers over WG overlay (353x latency difference) |
| **CallerContext** | Per-UDS-connection identity (SO_PEERCRED) wired into method gate for access control |
| **Chimera Phase 0** | First chimera step — extract bearDog hot-path crypto into shared library for in-process use |
| **EndpointType** | Routing variant: `Local` for LAN direct paths (sub-ms) vs `Overlay` for WG relay (100ms+) |
| **K-Derm trust tiers** | Outer/inner/data domain classification in `capability_registry.toml` — method-level access control |
| **Shadow benchmark** | Continuous Tower vs WG metrics collected by `tower-shadow.timer` (hourly, JSON output) |
| **Nest Atomic (expanded)** | Wave 151 data layer: nestGate CAS + loamSpine DAG + rhizoCrypt cross-repo + sweetGrass braids + rootPulse orchestration |
| **rootPulse** | biomeOS-orchestrated Provenance Trio composition — replaces waterFall with content-addressed provenance |
| **Keystore2 binder** | Android 12+ native API for hardware-backed key operations without JVM — production path for bearDog StrongBox |
| **Crypto delegation** | songBird routes all crypto to bearDog over IPC — 6/6 seams validated Wave 150 (chimera-ready) |
| **libtower.so** | Chimera Phase 0 extraction target — bearDog crypto + songBird routing + skunkBat defense as shared library |
| **Silicon Atheism** | Platform-agnostic dispatch — code compiles for all targets, probes capabilities at runtime (no compile-time branching in business logic) |
| **genomeBin** | Evolved ecoBin — binary carrying full platform awareness, working across all deployed OS/arch without code changes |
| **Silicon-deistic deployment** | Hardware is truth, OS is abstraction. Tower Atomic handles platform differences intrinsically |
| **Autonomous enrollment** | Zero-operator gate provisioning — `gate-enroll.sh`/`.ps1` → `mesh.gate_enroll` → meshed |
| **Self-registration** | Gates declare name + composition during enrollment, no manifest pre-definition needed |
| **Composition** | Named primal set: tower (3), compute (7), nest (7), full (13) — all include Tower base |
| **BTSP** | BearDog Trust Signaling Protocol — handshake on all 13/13 primals, defense-in-depth |
| **golgiBody depot** | Sole WAN depot — all genomeBins served via Caddy TLS at `depot.primals.eco` |
| **Gate enmeshment** | Glacial goal — Tower Atomic deployment across all platforms, then Nest Atomic for data |
