# GLOSSARY — page 1 of 2

# ecoPrimals Glossary

**Purpose**: Definitive terminology for the ecoPrimals ecosystem. If a term is used
in any document, handoff, or conversation, its meaning is defined here.

**Last Updated**: July 27, 2026 (Wave 155b — genomeBin convergence, autonomous enrollment shipped, 5 Tier 1 targets, Tower Atomic = OS abstraction, gate enmeshment glacial)

---

## The Three Organizations

The ecosystem is distributed across three organizations on both GitHub (outer
membrane) and Forgejo (inner membrane, `git.primals.eco`):

| Organization | Role | What Lives Here |
|-------------|------|----------------|
| **[ecoPrimals](https://github.com/ecoPrimals)** | Infrastructure primals | barraCuda, toadStool, coralReef, biomeOS, BearDog, NestGate, Songbird, sweetGrass, rhizoCrypt, loamSpine, petalTongue, Squirrel, skunkBat, bingoCube, sourDough. Also infrastructure repos: sporePrint, wateringHole, whitePaper, plasmidBin, benchScale. |
| **[syntheticChemistry](https://github.com/syntheticChemistry)** | Science validation springs | wetSpring, hotSpring, airSpring, neuralSpring, groundSpring, healthSpring, ludoSpring, primalSpring. Springs validate that primals produce correct science. |
| **[sporeGarden](https://github.com/sporeGarden)** | User-facing products (gen4) | projectNUCLEUS (sovereignty layer), projectFOUNDATION (knowledge layer), lithoSpore (verification chassis), esotericWebb (UI/agentic), cellMembrane (private ops — VPS deployment), helixVision (genomics pipeline), initioChem (computational chemistry), blueFish (analytical chemistry ETL). |

**Git hosts**: Forgejo on VPS (`git.primals.eco`) is the sovereign periplasmic
layer (golgiBody Phase A). GitHub is the trailing outer membrane mirror. Gates
push to Forgejo via SSH; GitHub receives post-push mirrors via the K-Derm
diderm relay chain. WaterFall sync (`membrane temporal.cascade`) pulls from
the periplasm. See `fossilRecord/wave150s_standards/WATERFALL_PATTERN.md` for the full sync model and
`operations/REPO_MEMBRANE_BOUNDARY.md` for per-repo classification: inner-only, trailing
mirror, or outer-only.

**Why three orgs?** Primals build capabilities. Springs validate those capabilities
against published science. Products deliver validated capabilities to users.
The organizations mirror this separation: infrastructure, validation, delivery.

When linking to repos, always use the correct organization:
- Springs: `github.com/syntheticChemistry/<spring>`
- Primals: `github.com/ecoPrimals/<primal>`
- Products: `github.com/sporeGarden/<product>`
- Site: `primals.eco`

See `LINK_INTEGRITY_STANDARD.md` for the full URL convention standard.

---

## The Physical Layer

### Gate

A **gate** is a physical computer — a deployment target that runs the ecoPrimals
stack. Gates are named using camelCase (`firstLast`) like all ecoPrimals entities.
The project operates across multiple houses and platforms:

| Gate | Platform | Composition | Role | Status |
|------|----------|-------------|------|--------|
| **golgiBody** | Linux (VPS) | thin-relay | Sole depot, enrollment, Forgejo, Drawbridge | ONLINE |
| **sporeGate** | Linux | full | Build authority, cascade hub, HPC | ONLINE |
| **eastGate** | Linux | full | Code hub, overwatch | ONLINE |
| **ironGate** | Linux | full | GPU compute, 4x HDD enclave, JupyterHub | ONLINE |
| **flockGate** | Linux | full | Nest Atomic validation | ONLINE |
| **northGate** | Windows | full | RTX 5090, gaming/GPU compute | ONLINE |
| **grapheneGate** | Android | tower | Beacon seed, mobile Tower | ONLINE |
| **strandGate** | Linux | compute (7) | Dual EPYC, RTX 3090, bioinformatics | HW READY |
| **westGate** | Linux | nest (7) | 5x14TB HDD (70TB ZFS cold pool) | HW READY |
| **blueGate** | Windows | tower (3) | Distributed builder, media/gaming | HW READY |
| **swiftGate** | Windows | full (13) | Hobby/consumer, house2 | HW READY |
| **southGate** | Linux | full (13) | House2 sovereign site | HW READY |

Gates run any operating system — Linux, Windows, Android, macOS. Tower Atomic
(bearDog + songBird + skunkBat) is the OS abstraction layer, handling IPC
transport (UDS vs named pipes vs TCP), service management, and platform
detection intrinsically. Gates self-enroll via `mesh.gate_enroll` — declaring
name, composition, and physical proof. No manifest pre-definition needed.

When Plasmodium is active, multiple gates bond into a collective. Any gate can
query the collective; workloads route to the best gate by capability match.

### Operational Substrate

The software environment a gate provides to the ecoPrimals stack. Platform-
specific details are handled by Tower Atomic — primals auto-detect via
`Platform::detect()` at compile time.

| Layer | Linux | Windows | Android |
|-------|-------|---------|---------|
| **IPC** | UDS / abstract sockets | Named pipes / TCP | Abstract sockets / TCP |
| **Shell** | bash | PowerShell | adb / Termux |
| **Toolchain** | Rust stable, cargo, clippy, rustfmt | Same (via rustup) | Cross-compiled from Linux |
| **Service mgmt** | systemd | Windows Service (planned) | Manual / init |
| **GPU** | Vulkan (wgpu) | Vulkan / DirectX (wgpu) | Vulkan (wgpu) |

No Docker. No Kubernetes. No cloud VMs. The gate IS the infrastructure.

---

## The Software Layer

### Primal

A **primal** is a self-contained Rust binary that provides a collection of
**primitives** — small, focused capabilities solving one domain well. Primals
are autonomous: each knows only itself. Complexity is solved through
**coordination**, not by making a primal larger.

Key properties:
- Self-knowledge only (never imports another primal's code)
- Capability-based discovery at runtime
- Zero compile-time coupling between primals
- Pure Rust (no C dependencies in application code)
- UniBin architecture (one binary, multiple modes via subcommands)

Examples: bearDog (cryptography), songBird (networking), toadStool (hardware),
barraCuda (math), coralReef (shader compilation), Squirrel (AI coordination).

**Naming convention**: Canonical capitalization is camelCase with firstLast —
`bearDog`, `songBird`, `toadStool`, `sweetGrass`, `wetSpring`, `hotSpring`.
In prose, initial caps are common (BearDog, ToadStool) and acceptable.
The camelCase structure is intentional — even names like songBird and toadStool
leverage the semantic naming (song+Bird, toad+Stool) for discoverability.

### Primitive

A **primitive** is the atomic unit of capability a primal provides. BearDog's
primitives include Ed25519 signing, BLAKE3 hashing, X25519 key exchange.
barraCuda's primitives include f64 WGSL shaders for dot products, FFT,
eigensolve, and statistical functions. A primitive is the smallest thing a
primal can do.

### Spring

A **spring** is a validation and evolution environment — a Rust workspace that
composes primals and validates that their composition solves real scientific or
engineering problems. Springs are not primals; they consume primals via IPC and
prove correctness through numbered experiments. Springs are named after natural
water sources: wetSpring, hotSpring, airSpring, neuralSpring, groundSpring,
healthSpring, ludoSpring.

Springs evolve through a defined pipeline:

```
Python baseline → Rust validation → GPU acceleration → sovereign pipeline
→ primal composition → ecosystem co-evolution
```

Each spring has:
- Its own git repository
- A `specs/PAPER_REVIEW_QUEUE.md` tracking papers to reproduce
- Numbered experiments with counted checks (pass/fail/skip exit codes)
- Deploy graphs (TOML) for the primal compositions it validates
- A faculty anchor (a professor whose publications drive the science)
- Gap discovery and wateringHole handoff authorship

Springs are the gen3 layer (see `foundations/PRIMAL_SPRING_GARDEN_TAXONOMY.md`). They
were initially standalone binaries validating science; they now compose FROM
primals and validate that the composition works for their domain.

### Garden

A **garden** is a user-facing product that composes primals into tools people
actually use. Gardens follow the BYOB model (Bring Your Own Binaries),
consuming pre-built primal binaries from plasmidBin via IPC. Gardens are the
gen4 layer — they take the capabilities that primals provide and springs
validate, and turn them into products.

Gardens live in the `gardens/` directory. They own user experience, graceful
degradation when optional primals are absent, and product-level deploy graphs.

Examples: esotericWebb (CRPG engine), blueFish (PFAS analytical chemistry),
helixVision (genomics platform), initioChem (CompChem FEL explorer).

See `foundations/PRIMAL_SPRING_GARDEN_TAXONOMY.md` for the full taxonomy and co-evolution
contract between primals, springs, and gardens.

### Tool

A **tool** (gen2.5) is a standalone Rust crate or binary consumed by primals, springs,
or other ecosystem components. Tools solve bounded problem domains without the full
IPC/discovery/health surface that primals carry — they are not long-running daemons
and do not register capabilities with biomeOS. They are not end-user products (that's
a garden).

Tools live in `primals/` (when consumed as crate deps by primals), `infra/` (when
infrastructure-only), or `sort-after/` (pending canonical location).

Examples: bingoCube (crypto commitment), benchScale (lab substrate), agentReagents
(VM image builder), rustChip (NPU characterization), sourDough (scaffolding).

See `foundations/PRIMAL_SPRING_GARDEN_TAXONOMY.md` § Tools (gen2.5) for the full definition,
applicable compliance tiers, and ownership boundaries.

### Atomics

**Atomics** are the core primal interaction patterns — the named compositions
that larger niches are built on. They are not separate software; they are
what happens when specific primals coordinate.

| Atomic | Composition | What Emerges |
|--------|-------------|-------------|
| **Tower Atomic** | BearDog + Songbird + skunkBat | Trust boundary (crypto + discovery + defense) |
| **Node Atomic** | Tower + toadStool + barraCuda | Hardware-aware compute (+ GPU math) |
| **Nest Atomic** | Tower + NestGate | Secure content-addressed storage |
| **Full NUCLEUS** | All foundation primals + Squirrel | Complete AI-coordinated ecosystem |

Atomics are the building blocks. You don't deploy "Tower Atomic" — you deploy
a niche that uses Tower Atomic's capabilities because it needs crypto + networking.

### Niche

A **niche** is a biomeOS BYOB (**Build Your Own Biome**) deployment — a composed
set of primals, chimeras, and interactions deployed as a unit via a deploy graph.
A niche is what you actually run.

Examples:
- A field genomics niche: wetSpring + toadStool (NPU) + NestGate + BearDog
- A game science niche: ludoSpring + petalTongue + toadStool + barraCuda
- A precision health niche: healthSpring + barraCuda + petalTongue + NestGate

A niche is defined by:
- A **deploy graph** (TOML DAG) — germination order and capability wiring
- A **niche YAML** — organisms, interactions, customization options
- **Capability domains** — semantic namespaces (`ecology.*`, `precision.*`)

### Deploy Graph

A **deploy graph** is a TOML-encoded directed acyclic graph (DAG) that tells
biomeOS how to start and wire a niche. It specifies:
- Which primals to germinate (start)
- In what order (dependency edges)
- What capabilities to wire together
- What resources to allocate

biomeOS reads the graph, germinates the primals, waits for their sockets, and
wires their capabilities together. The graph is the deployment contract.

### Chimera

A **chimera** is a fused multi-primal organism with a unified API. Unlike a
niche (which coordinates separate processes), a chimera is a single binary that
combines capabilities from multiple primal lineages.

Example: `gaming-mesh` = Songbird networking + ludoSpring game logic, fused
into a single binary with one API surface.

Chimeras are rare and intentional — most composition should happen via IPC
coordination, not fusion.

### Germination

**Germination** is the process of starting a primal and waiting for it to become
ready. A primal germinates when its `server` subcommand starts, its IPC socket
appears, and it responds to `health.check`. biomeOS monitors germination via
deploy graphs.

Analogy: a seed (binary) germinates (starts) in a niche (deployment) on a
gate (computer).

---

## The Coordination Layer

### biomeOS

The **ecosystem substrate** — the orchestration layer that discovers primals,
routes capabilities, composes niches, and manages the lifecycle of everything
running on a gate. biomeOS does not compute science; it coordinates the primals
that do.

Key subsystems:
- **Neural API**: Semantic capability routing (170+ translations, 16 domains)
- **NUCLEUS composition**: Layered atomic patterns
- **Dark Forest coordination**: Zero-metadata discovery
- **Provenance trio wiring**: rhizoCrypt + loamSpine + sweetGrass orchestration

### NUCLEUS

The **full primal composition** orchestrated by biomeOS. NUCLEUS is not a
binary — it is the emergent state when all foundation primals are running and
coordinated on a gate.

```
Tower Atomic (BearDog + Songbird + skunkBat)
  + Node Atomic (+ toadStool + barraCuda + coralReef)
  + Nest Atomic (+ NestGate)
  + Squirrel (AI)
  = Full NUCLEUS
```

### Plasmodium

The **over-NUCLEUS collective** formed when 2+ gates bond. Named after the
slime mold *Physarum polycephalum* — no central brain, collective intelligence,
pulsing coordination. Gates join and leave dynamically.

When Eastgate and biomeGate bond, their NUCLEUS instances merge into a
Plasmodium. Workloads route to the gate with the best capability match.

### Provenance Trio

The three primals that together provide the project's memory and attribution:

| Primal | Role | Temporal Domain |
|--------|------|-----------------|
| **rhizoCrypt** | Ephemeral memory | Present — working DAG, fast, lock-free |
| **loamSpine** | Permanent memory | Past — immutable linear history, Loam Certificates |
| **sweetGrass** | Attribution | Always — semantic provenance, W3C PROV-O braids |

When composed by biomeOS, these three create **RootPulse** — distributed
version control that emerges from primal coordination.

### RootPulse

**Distributed version control** that emerges from the provenance trio's
coordination. RootPulse is not a VCS binary — it is what primals DO together:
rhizoCrypt provides the workspace, loamSpine provides the history, sweetGrass
provides the attribution, BearDog signs it, NestGate stores it, Songbird
syncs it. biomeOS orchestrates the whole thing via Neural API.

### soundStage

The **transparent observation layer** for hardware trust ceremonies. soundStage
makes ephemeral key generation visible — you watch the entropy flowing from each
hardware source, see the mixing happen, observe the derivation, and validate the
output. If you can't see it working, you're just trusting it's secure.

soundStage is not a primal. It is an ecoPrimals **concept** — a capability that
primals compose to provide live ceremony observability. The concept applies
anywhere hardware trust operations happen (key generation, certificate minting,
entropy ceremonies).

Core abstractions:

| Concept | Role | Analogy |
|---------|------|---------|
| **Channel** | A single observable entropy source (SoloKey, StrongBox, audio, getrandom) | A microphone in a recording studio |
| **Mix bus** | Where channels converge — the mixing operation and its output | The mixing board |
| **Monitor** | The derived key material's fingerprint (never the raw key) | Studio monitors (listen but don't broadcast) |
| **Session** | A complete ceremony recording — all channels, mix, output timestamped | A session tape |
| **Comparator** | Diffs sessions to prove independence or detect degenerate entropy | A/B comparison |

Key properties:
- **Multi-anchor**: Each hardware source is a separate channel (SoloKey, Pixel
  StrongBox, audio mic, OS entropy)
- **Multi-user**: Each user gets independent sessions — comparator verifies
  independence across users
- **Quality gates**: Require multi-source (≥2 anchors) and entropy floor
  (>4.0 bits/byte Shannon) to pass
- **Fingerprints only**: The monitor observes key derivation through BLAKE3
  fingerprints — raw key material never leaves the ceremony
- **Transparency over trust**: The entire point is to make the black box visible.
  If a hardware source starts producing degenerate entropy, you see it immediately.

soundStage is to key generation what darkforest is to network security: the tool
that makes the invisible visible. darkforest reveals what probes the network.
soundStage reveals what flows through the ceremony.

See `primalSpring/ecoPrimal/src/soundstage/` for the reference implementation.

### Genetic Enrollment

The **two-layer trust model** for gate-to-gate authentication:

| Layer | What It Proves | Mechanism |
|-------|---------------|-----------|
| **Mito gate** | "I belong to this ecosystem" | Mitochondrial beacon seed — shared family secret |
| **Nuclear lineage distance** | "I am N hops from the root" | Derivation chain from the nuclear seed → trust tier |

Genetic enrollment replaces static shared secrets with a biological trust
model: gates that share closer genetic lineage (shorter derivation distance)
receive higher trust tiers. A gate proves enrollment by demonstrating
knowledge of both its mito beacon membership AND its nuclear derivation chain.

bearDog manages the genetic crypto (`genetic.*` capabilities). songBird
consumes it for `enrollment.verify` during mesh join. The trust tiers feed
into `capability.call` routing priority — genetically closer gates are
preferred for capability dispatch.

### Tower Shadow

**Shadow deployment mode** for Tower Atomic — running the Tower transport
stack alongside WireGuard, mirroring traffic to collect comparative metrics
without affecting production routing.

Key commands:
- `membrane tower.shadow --enable` — activate shadow mode
- `songbird benchmark --mode tower-atomic --peer <addr>` — measure Tower latency/throughput
- `songbird benchmark --mode wireguard --peer <addr>` — WireGuard baseline

Shadow deploy collects continuous metrics (latency, throughput, jitter) via
a systemd timer (`tower-shadow.timer`) running every 60 minutes. Results are
JSON files stored in `benchScale/tower_shadow/`. This data drives the Tower
EXCEEDS claims (353x LAN, 1.7x WAN sustained).

Shadow mode is the validation phase before Phase 3 cutover (Tower replaces WG).

### LAN Mesh Routing

The **LAN-first routing preference** for same-switch peers. When two gates
are on the same physical switch (e.g., CRS310 backbone), `mesh.find_path`
should return an `EndpointType::Local` path (sub-millisecond) rather than
routing through the WG overlay (100–200ms RTT through VPS relay).

`primalSpring` implements this via `MeshEntry::preferred_address()` which
checks `lan_addr` before falling back to the WG overlay address.

**P0 gap (Wave 150x)**: songBird's `mesh.find_path` does not yet honor
`EndpointType::Local` — it returns the WG overlay for all peers regardless
of LAN availability. This imposes a 353x–1200x latency penalty for
`capability.call` dispatch between co-located gates.

### CallerContext

A **per-connection identity object** wired into songBird's IPC method gate.
When a primal connects via UDS (Unix Domain Socket), the connection extracts
`SO_PEERCRED` (Linux peer credentials: PID, UID, GID) and attaches a
`CallerContext` to every subsequent method call on that connection.

The method gate uses `CallerContext` to:
- Verify the caller's PID maps to a known primal process
- Enforce per-method access control (some methods are local-only)
- Reject unauthenticated remote callers attempting local-only operations

CallerContext + UDS hardening (socket permissions, symlink rejection, TOCTOU
protection) together resolved 7 pen-test findings in Wave 150x.

### Chimera Phase 0

The **first step** in chimera evolution: extracting shared library code from
primals that currently communicate exclusively via IPC. Phase 0 targets
bearDog's crypto primitives — the hot-path crypto operations that every
primal uses frequently enough to justify in-process linking over IPC overhead.

Chimera Phase 0 prerequisites:
1. Composition validation (bearDog UDS crypto works for all cold-path) ✓
2. Hot-path identification (`CRYPTO_COMPOSITION.md` classifies 19 seams)
3. Library extraction (bearDog → `beardog-core` crate)
4. Feature-gate migration (primals opt-in to embedded crypto)

Phase 0 is unblocked once composition validation is complete (songBird P1
crypto delegation finishing).

See `primalSpring/ecoPrimal/src/soundstage/` for the reference implementation.

---

## The Compute Triangle

Three primals form the sovereign compute stack:

```
barraCuda (WHAT to compute — f64 WGSL shaders, math primitives)
    ↓
coralReef (HOW to compile — WGSL → native GPU binary, naga IR)
    ↓
toadStool (WHERE to run — hardware discovery, dispatch, orchestration)
```

### barraCuda

**Pure math.** 712+ WGSL f64 shaders. Writes the math. Springs depend on
barraCuda directly for math without pulling toadStool's runtime or coralReef's
compiler. Budded from toadStool at Session 93.

### coralReef

**Sovereign shader compiler.** Compiles WGSL to native GPU binaries (SM70-SM89
SASS) without NVIDIA's NVVM or any vendor SDK. Includes VFIO dispatch with PFIFO
channels. The "compiler that frees the math from the vendor."

### toadStool

**Hardware infrastructure.** Discovers CPUs, GPUs, NPUs. Probes capabilities.
Dispatches workloads. Manages the Node Atomic deployment. 20,843 tests, 96+
JSON-RPC methods.

---

## The Science Layer

### metalForge

Where a spring is working on **hardware concepts** — GPU vs CPU routing, GPU to
NPU via PCIe, hardware dispatch architecture. metalForge is the exploratory
substrate where primals figure out how to talk to novel hardware. The brain
architecture in hotSpring evolved through metalForge before stabilizing.

metalForge is not a primal — it is an evolution context. When a spring needs to
push work across compute substrates (CPU → GPU, GPU → NPU) and the path doesn't
exist yet, that work happens in metalForge.

### baseCamp

The transition from **paper validation to real exploration**. baseCamp lives in
`whitePaper/gen3/baseCamp/` and is where springs move beyond reproducing a single
paper to mixing larger datasets and systems. QS-Anderson evolved this way — the
paper parity work validated the pieces, and baseCamp is where those pieces
combine into something new.

Currently 18 papers (01-18), spanning Anderson-QS, LTEE, bioag, sentinels,
symbiotic ecology, no-till, WDM, NPU edge, field genomics, dynamical QCD,
nautilus reservoir computing, immuno-Anderson, sovereign health, precision brain,
anaerobic-aerobic QS, game design as science, RPGPT.

### Paper Parity

The standard of evidence for spring experiments: the Rust implementation must
produce results that match the published paper's results within named tolerances.
Not "close enough" — paper parity means you could substitute the spring's output
for the paper's figures and a reviewer would accept them.

### Experiment

A numbered unit of scientific validation within a spring. Each experiment has:
- A number (e.g., Exp356)
- A defined objective
- Counted checks (e.g., "18/18 PASS")
- A connection to a baseCamp paper or paper queue entry

### Faculty Anchor

A professor whose published work drives a spring's science. Each spring has at
least one faculty anchor. The project reproduces their papers, then extends the
science. Faculty anchors are documented in `whitePaper/attsi/`.

| Spring | Faculty Anchor(s) |
|--------|-------------------|
| wetSpring | Faculty anchor (quorum sensing), faculty anchor (agriculture) |
| hotSpring | Faculty anchor (plasma physics), faculty anchor (lattice QCD), faculty anchor (gradient flow) |
| groundSpring | Faculty anchor (spectral theory) |
| healthSpring | Faculty anchor (pharmacology) |
| neuralSpring | (cross-domain — reproduces from all anchors) |
| airSpring | Faculty anchor (precision agriculture) |
| ludoSpring | Published authors (Flow theory, motor control, procedural generation) |

### attsi

The **faculty outreach program** (`whitePaper/attsi/`). Contains contact
packages, review materials, and outreach strategy for each faculty anchor.
Faculty identities are maintained in the non-anonymous whitePaper layer; anonymized
contacts use hashed identifiers.

---

## The Evolution Vocabulary

### Evolution

In ecoPrimals, **evolution** means directed improvement through validated steps.
A spring evolves from Python baselines to Rust validation to GPU acceleration.
A primal evolves by absorbing primitives upstream (into barraCuda) and
delegating downstream (to toadStool). Evolution is always validated — every
step passes tests.

### Absorption

When a spring's local implementation of a primitive is replaced by a call to
barraCuda's canonical version. The spring "absorbs upstream" — it stops owning
the math and starts consuming the shared version. This is how springs
collectively evolve barraCuda.

### Delegation

The inverse of absorption: when a primal delegates work to another primal.
A spring delegates hardware dispatch to toadStool, math to barraCuda, shader
compilation to coralReef. Delegation is always via IPC, never via code import.

### Deep Debt

Technical debt identified during evolution sessions. Tracked in handoffs, not
in TODO comments in code. Deep debt is actively reduced — the archive of
handoffs is full of "DEEP_DEBT" sessions where primals were systematically
improved.

### Handoff

A **session handoff** document in `wateringHole/handoffs/`. Records what was
done, what's next, what broke, what was discovered. Handoffs are the working
memory between sessions. After resolution they are archived to the
fossilRecord repository.

### Fossil Record

The canonical archive repository at `github.com/ecoPrimals/fossilRecord`.
Never deleted, only accumulated. The geological record of every evolution
session the project has run. 3,831+ documents spanning February 4, 2026 –
present, consolidated from 10 ecosystem sources with provenance-preserving
subdirectory structure.

### Fossilization

The act of moving resolved content — handoffs, showcase directories,
superseded standards, local wateringHole trees — from active repos to the
fossilRecord. Fossilized content is replaced by a README stub pointing to
the canonical archive location. The content is never deleted; it moves from
working memory to geological record.

Fossilization became a first-class ecosystem operation during Wave 49
(showcase fossilization across 8 primals) and Wave 51 (primalSpring
wateringHole fossilization). The pattern: **copy to fossilRecord → replace
with pointer stub → push both repos**.

### Wave

A **wave** is a named coordination pulse across the ecosystem — a point
where multiple primals and springs evolve together in response to a shared
signal. Waves are numbered sequentially (Wave 47, 48, 49, 50, 51…) and
tracked in `fossilRecord/wave150s_standards/GLACIAL_SHIFT_READINESS.md`.

A wave is not a release. It is a *synchronization event* — a moment when
the ecosystem converges on a shared standard, absorbs upstream changes,
and confirms alignment. Springs "respond" to waves by pulling the latest
patterns and confirming compliance. Waves are how the ecosystem breathes.

### Stadial / Interstadial

Borrowed from glacial geology. A **stadial** is a period of hard convergence
— all components forced to a common fitness threshold. An **interstadial** is
a warming period of diversification under constraint. The ecosystem cycles
between these phases: stadials cull non-conforming patterns, interstadials
allow exploration and specialization, extinction events select what survives,
and the next stadial raises the bar.

The current position (May 2026) is interstadial exit → stadial entry. The
glacial shift criteria define the gate.

See `whitePaper/gen4/architecture/STADIAL_INTERSTADIAL_PATTERN.md`.

---

## The Deployment Layer

### plasmidBin

The **binary distribution repository** at `github.com/ecoPrimals/plasmidBin`.
Contains pre-built musl-static NUCLEUS primal binaries for x86_64 and aarch64.
Every primal binary deployed in production comes from plasmidBin — never from
`cargo build` on the gate, never from `target/release/`, never from PATH
lookup.

plasmidBin provides:
- `manifest.toml` — canonical primal registry (versions, methods, checksums)
- `checksums.toml` — BLAKE3 hashes per binary per architecture
- `sources.toml` — mapping from primal IDs to source repos and build config
- `plasmidbin` CLI — Rust binary for `validate`, `harvest`, `fetch`, `deploy`,
  `start`, `stop`, `doctor`, `launch`
- GitHub Actions CI — automated harvest from upstream releases, checksum
  generation, smoke testing

The name follows the biological metaphor: a plasmid is a small circular DNA
molecule that carries genes between bacteria independently of the chromosome.
plasmidBin carries primal binaries between gates independently of the source
repos.

### postPrimordial

The **deployment regime** where all NUCLEUS primal binaries come exclusively
from plasmidBin. No `target/release/` paths, no `cargo install`, no `which`
PATH lookups, no `~/.local/bin` or `~/.cargo/bin` fallbacks in any launcher,
deploy script, systemd unit, or composition tool.

postPrimordial is the ecosystem after its primordial phase — the period when
primals were built locally from source on each gate. The primordial phase
was necessary (you can't distribute binaries that don't exist yet). The
post-primordial phase recognizes that local builds are fragile, non-reproducible,
and create deployment drift between gates.

The transition happened at Wave 49 (post-primordial deployment enforced
across all launchers). Wave 51 completed the Rust elevation of plasmidBin
itself — the distribution tool is now as sovereign as the binaries it
distributes.

**Compliance rule**: any script, service, or doc that resolves a NUCLEUS
primal binary through anything other than plasmidBin is a primordial
anti-pattern and must be fixed. Spring-owned validation binaries (e.g.,
`target/release/healthspring_unibin`) built from the spring's own source
are exempt — they are not NUCLEUS primals.

### goldenCage

The set of external cloud services that the ecosystem uses to bootstrap
sovereignty — services that are individually excellent, collectively
indispensable, and structurally a single point of failure until replaced.

The golden cage bars: GitHub (code, CI, releases), Cursor (AI development),
Cloudflare (DNS, TLS proxy, tunnel), DigitalOcean (VPS), crates.io
(dependency resolution), Let's Encrypt (TLS credentials), Python/GROMACS
(science baseline validation).

The **chrysalis thesis**: the cage is not the enemy — it is the bootstrap
material from which sovereignty is built. Each sovereign replacement
(BearDog for Cloudflare TLS, Songbird for cloudflared tunnel, NestGate for
GitHub Pages, Forgejo for GitHub repos, self-hosted runners for GitHub
Actions) was built using the cage's resources. The cage becomes the outer
membrane when the inner membrane is self-sufficient.

See `whitePaper/gen4/architecture/THE_GOLDEN_CAGE.md`.

---

## The Network Boundary Layer

### Gatehouse

The **bond escalation broker** — the single external surface of a gate exposed
to the internet. The gatehouse accepts all incoming traffic as **weak** interactions
(zero trust, passive diffusion) and validates/promotes them to stronger bond types
as authentication is established.

bearDog owns the gatehouse — exactly two ports (`:443` TLS, `:80` ACME redirect). No
other primal binds externally. skunkBat provides threat intelligence. The gatehouse
manages **TLS credentials** (drawbridge transport, not Loam Certificates) and is where
the K-Derm extracellular → outer membrane crossing happens.

Bond escalation through the gatehouse:

```
Weak (extracellular) → bearDog TLS termination
  → Ionic (outer membrane → periplasm) → BTSP scoped token
    → Metallic (periplasm → plasma) → Mito-Beacon membership
      → Covalent (plasma → cytoplasm) → nuclear session (fresh spawn)
```

Only one gate runs gatehouse mode per deployment (sporeGate for the current mesh).
All other gates are purely darkforest — zero exposed ports.

See `operations/GATEHOUSE_DARKFOREST_STANDARD.md`, `foundations/BONDING_MODEL_STANDARD.md`.

### Darkforest

The **invisible interior** of the mesh. No port scanning, no direct access, no
known entry points from outside. All inter-primal communication uses UDS, abstract
sockets, or songBird mesh relay. Discovery is via `mesh.peers` and `capability.call`.

The darkforest boundary is the enforcement mechanism that prevents sovereignty
leakage — nothing inside leaks out without crossing the drawbridge, and nothing
outside enters without passing through the gatehouse's bond escalation. The Dark
Forest principle means everything starts untrusted. Trust is earned through
progressively stronger authentication at each K-Derm layer crossing.

See `operations/GATEHOUSE_DARKFOREST_STANDARD.md`, `foundations/DARK_FOREST_GLACIAL_GATE_STANDARD.md`.

### Drawbridge

The **single crossing point** between the gatehouse (external) and the darkforest
(internal). Implemented as songBird's HTTP proxy listener, the drawbridge translates
external HTTP semantics into capability-routed mesh semantics.

The drawbridge sits at the outer membrane → periplasm crossing. It is where weak
bonds begin escalating — path prefixes map to capability names, and
`capability.call` routes requests to backends in the darkforest.

As of Wave 133d, the drawbridge auto-registers its routed capabilities into the
local IPC registry and announces them to mesh peers via `mesh.capabilities_announce`.
This means any gate with drawbridge routes automatically advertises its capabilities
to the mesh — no manual `ipc.register` or sidecar scripts needed.

```
SONGBIRD_DRAWBRIDGE_ROUTES=/hub=jupyter,/api=inference
→ auto-registers ["jupyter", "inference"] in IPC registry
→ announces to mesh peers
→ remote capability.call discovers and routes to this drawbridge
```

See `operations/GATEHOUSE_DARKFOREST_STANDARD.md` §Drawbridge, §Capability advertisement.

### Bond Escalation

The process by which incoming traffic transitions from weaker to stronger bond
types as trust is progressively established. Each escalation requires stronger
authentication and crosses a deeper K-Derm envelope layer:

| Escalation | Authentication Required | K-Derm Crossing |
|------------|------------------------|-----------------|
| Weak → Ionic | BTSP scoped token | Outer membrane → periplasm |
| Ionic → Metallic | Mito-Beacon membership proof | Periplasm → plasma membrane |
| Metallic → Covalent | Nuclear session (fresh key spawn) | Plasma membrane → cytoplasm |

The reverse path (covalent → weak) is **Ceremony** — a controlled temporal decay.
The outward path (covalent → metallic → ionic → weak across VPS layers) is the
**bond-type degradation** model documented in `KDERM_DIDERM_ENVELOPE.md`.

Bond escalation and degradation are complementary: escalation is inward (external
traffic gaining trust), degradation is outward (sovereignty weakening as content
moves toward the extracellular). The gatehouse brokers inward escalation. The
VPS diderm envelope enforces outward degradation.

See `foundations/BONDING_MODEL_STANDARD.md` §Bonding Escalation Path.

### Endosymbiosis

The process by which external systems progressively internalize — moving from
weak to ionic to metallic to covalent bonding as they are absorbed into the
sovereign infrastructure. Named after the biological process where independent
organisms become organelles through progressive integration.

Examples: Cloudflare TLS credentials (weak) → bearDog ACME shadow (ionic) → bearDog
sovereign TLS (covalent). GitHub Pages (weak) → Forgejo periplasmic mirror (metallic) → Forgejo
sovereign (covalent). Each sovereignty shadow track is an endosymbiosis in progress.

See `K_DERM_RECONCILIATION.md` §K-Derm Extensions Not in Gen4.

---

## The Meta Layer

### metaPrimal

A **metaPrimal** is a repository that is conceptual instead of functional — it
doesn't compile into a binary, but it is an essential organism in the ecosystem.
metaPrimals follow the same camelCase naming and have their own git repos.

| metaPrimal | Purpose |
|------------|---------|
| **wateringHole** | How primals intercommunicate. Standards, IPC protocols, leverage guides, handoffs. The coordination documentation layer. |
| **whitePaper** | Theses, concepts, and documentation of evolution. The scientific and strategic record — gen2/gen3 paper trails, attsi outreach, baseCamp papers. |
| **sourDough** | The nascent primal for rapid evolution of new primals. A starter culture for bootstrapping new primal projects. |

### Phase 1 / Phase 2

**Temporal artifacts**, not semantic categories. Phase directories were
organizational markers used while building between gates — keeping which primals
were on which gate clear during early development. They correspond loosely to
`gen2/` and `gen3/` in whitePaper. Not actively meaningful; treat them as
historical scaffolding if encountered.

### Version Numbers and Differential Evolution

Springs and primals independently evolve their own progress markers. Some use
**session numbers** (e.g., neuralSpring S145), some use **version numbers**
(e.g., hotSpring v0.6.29, wetSpring V113). This divergence is fully
intentional — AI-assisted development means each project self-flavors over
time as its AI iterations accumulate. There is no global numbering standard
because primal autonomy extends to how they count.

**Differential evolution rates are biological, not bugs.** Archaea, microbes,
and algae all evolved at different rates — depth reflects internal evolution
pressure, not cross-system maturity parity. A primal at v0.14 has undergone
more internal iteration than one at v0.2, but neither is "ahead" or "behind"
— they serve different niches with different selection pressures. rhizoCrypt
(0.14.17) has iterated heavily because DAG provenance is a complex domain.
biomeOS (0.1.0) is young because orchestration crystallized later. Both are
production-ready for their current role.

No primal has reached 1.0. The 1.0 threshold means: API surface is stable,
breaking changes require major version bumps, and the primal's niche is
fully colonized. petalTongue (1.6.6) is the closest — its grammar pipeline
has stabilized through heavy external-facing iteration.

**Team guidance**: Version numbers should reflect the primal's own internal
evolution cadence. Bump minor for capability additions, patch for fixes and
refinements. Do not synchronize versions across primals. The ecosystem
manifest (`ecosystem_manifest.toml`) and depot checksums are the cross-system
coordination layer — not version alignment.

---

