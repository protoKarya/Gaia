# Basalt second opinion (qwen4)

finish=stop usage={'prompt_tokens': 977, 'completion_tokens': 5340, 'total_tokens': 6317, 'prompt_tokens_details': {'cached_tokens': 0}, 'completion_tokens_details': {'reasoning_tokens': 3620}}

## Framing

- **Load-bearing (real, keep):** CF DNS Willis-only with a single proxied origin; client workspace isolation proof; wetSpring×groundSpring Shannon + bootstrap with the ln(4) reference check. These are actual controls, not theatre.
- **Demo, not invariant:** disconnect/reconnect "passed" is one run, not a property. Wave J 3/3 on qwen3:8b is short probes, not a workload. Comfy T2I smoke is single-shot with no LoRA/i2i and no cost data.
- **Neither — inventory:** "521 spring methods harvested into the capability-surface" is a name count, not a capability count. Same for the manifest-only analytical-chemistry packages. Treat these as a backlog, never as a claim.
- **Currently a false statement to an outsider:** the WAN HUD is older than local. Everything else in A is hygiene; this one is a claim you cannot defend.

## A/B/C highest leverage

**A —** Stamp the WAN HUD to the exact local commit and delete the fossil `:8795` in the same change; add a `/version` + build SHA to both. *Why: it is the only DONE item that is presently wrong in public, and it means the demo you rehearse is not the demo that ships.*

**B —** Freeze the advertised model roster to what actually passed (qwen3:8b, pinned params recorded), and demote hermes4:14b and all `gaia-tissue-*` from every listing on east/biome. *Why: the cheapest correct fix for a 0/3 model is not to offer it; tuning num_predict to make the eval green is the wrong direction.*

**C —** Write a one-page evidence-tiered scope note (three tiers: *ran on this hardware* / *rehearsal only* / *manifest only*) for the single Mercor opp the bioinformatics rehearsal genuinely covers, and have Kevin apply manually to that one. *Why: five pending opps and 521 methods convert to zero; one narrow true scope converts to something.*

## Do NOT do yet

- Do not raise `num_predict` on hermes until the HUD and then call it fixed. Fix the parameter, re-run the probe, and only then re-advertise — or don't advertise it.
- Do not start LoRA/i2i. Wall $/kWh is unknown, so you cannot price it, and it is not contract leverage.
- Do not build primalSpring, fill coralForge/rustChip registry gaps, or implement DADA2/FASTQ before a client pays for it. That is inventory expansion, not selection pressure.
- Do not batch-apply to all five Mercor opps, and do not introduce auto-submit.
- Do not stand up any cloud fallback or parallel commercial stack. Willis being a single point of failure is an *accepted* risk under local-first — write it down with an RTO instead of papering over it.
- Do not publish benchmark numbers from single-shot probes. No headline figures until the soak exists.
- Do not do the peer reduction, HUD stamp, and Syd memory work in one change window. Sequence them; you need to know which change broke what.

## 7-day plan

1. **Day 1–2 — Truth cut.** WAN HUD = local commit, `:8795` retired, `/version` on both surfaces, Willis peer faces 2.28.141.35 / 40.160.96.29 / 155.138.203.137 reduced to one. One mouth, one truth.
2. **Day 2–3 — Syd triage.** Move Ollama off the 3.8GB nucleus tower or hard-cap it; dromedary at ~55% with the full tower resident is not a stable base for a public origin. Record what runs where.
3. **Day 3–4 — Measured envelope.** qwen3:8b pinned, 3/3 reproduced; hermes and `gaia-tissue-*` demoted; then a concurrency + thermal + wall-power soak (attach a plug meter — you cannot price what you cannot meter). Publish an envelope, not a headline.
4. **Day 5 — One narrow proposal.** Evidence manifest → exactly one Mercor opp, Kevin applies manually. No batch, no auto-submit, no scope beyond tier-1/tier-2 claims.
5. **Day 6–7 — Rehearse on the WAN, not local.** Isolation dry-run with LAN IPs scrubbed from projection *and* from error paths/logs, disconnect/reconnect against the public HUD, then write the honest gap list (DADA2/FASTQ, primalSpring, analytical-chem manifests) as roadmap. Build nothing new unless the opp converts.

## Architecture smells

**LiTHIUM**
- The capability surface is a registry of names, not of verified executables. 521 methods is a number that will read as capability to a client and as debt to you.
- Manifest-only packages sit in the same repo tree as working code. Repo surface area is being mistaken for depth.
- The passing test (wetSpring×groundSpring) runs on the one subtree that exists; primalSpring is missing. That is survivorship bias in the test suite, not coverage.
- The rehearsal domain is bioinformatics but DADA2/FASTQ — the thing an actual bioinformatics client asks for first — is absent from v0.1. The rehearsal is on the shallowest part of the domain.

**HUD**
- Two HUDs with a documented history of confusion means the HUD is being used as the capability oracle when it is only a view. The registry and the render need to be the same object.
- Separate `mesh-capabilities` / `spring-capabilities` / `lithium` / `capability-place` layers on one HUD invite rendering advertisement without a liveness check. The disconnect demo is encouraging but it is one observation.
- Sessions on a public, proxied HUD is a stateful public surface. Confirm auth before a client touches it.

**Willis thin-mouth**
- The mouth is not thin. Three live peer faces behind a single origin is a frayed mouth, and those IPs are scan-visible.
- A thin mouth backed by a fat, overloaded body: under load the origin 502s or times out first, and to a client that reads as a capability failure, not an infrastructure failure.
- Cache purged once is not a cache policy. If capability endpoints are cacheable, a client can be served stale capabilities indefinitely.

## Deadline failure ranking

1. **Syd RAM exhaustion under concurrent load.** Highest probability, fastest, most visible. The public origin dies and it looks like Gaia is broken.
2. **Over-claim discovered in a technical screen.** "Run it on my FASTQ" is the first question a competent bioinformatics client asks, and DADA2/FASTQ is not in v0.1.
3. **WAN/local HUD version skew.** You demo the wrong surface, or a client scopes the contract off stale capabilities and the SOW is wrong from day one.
4. **Unmeasured performance.** No soak, no wall $/kWh — you cannot answer "how long, how much," so you price blind or you stall.
5. **Peer face sprawl / Willis exposure.** Lower probability, highest blast radius: it invalidates the sovereign claim outright.
6. **hermes4:14b.** Lowest risk, because the correct action is to not offer it.

**Non-technical binding constraint:** `paid_work_established=false` with five opps gated on human application. Engineering cannot compress Mercor/Kolabtree conversion latency. If no opp converts inside 7 days, that is expected and is not evidence the stack failed — do not let that ambiguity drive you into building primalSpring or DADA2 speculatively.

## Reasoning trace

The user wants a sober second opinion. Let me be precise, ranked, skeptical. Answer all five Ask items in the required format.

Let me think about the substance.

Context: Sovereign LAN organism "Gaia" on Polaris desk + eastGate + biomeGate + Willis Syd VPS. Law: local first, no silent cloud, commercial = selection pressure not parallel stack. Human Kevin. Mercor+Kolabtree registration complete, no paid work yet, no auto-submit.

A. HUD + Willis cutover
DONE: DNS cut to Willis only, proxied, cache purged, public HTTPS 200. Local HUD :8095 with capability layers. Wave I capability advertisement; disconnect/reconnect demo passed.
LEFT: HUD binary not stamped to Willis WAN (WAN HUD older) — this is a real correctness bug: the public-facing HUD is advertising a different capability set than the local one. That's a lie-by-omission risk in a client demo. Syd 3.8GB overloaded with full nucleus tower + Ollama, dromedary ~55% RAM. Peer Willis faces still live: three IPs (2.28.141.35, 40.160.96.29, 155.138.203.137) — reduce-to-1 not executed. Fossil second HUD :8795 on Syd — dual HUD confusion.

Highest leverage for A: stamp the WAN HUD to the same binary/commit as local AND kill the fossil :8795, so there is exactly one advertised capability surface. Actually the single highest-leverage: make the public HUD serve the same build as local (single source of truth), because a client-facing URL that advertises stale capabilities is the fastest way to over-claim. But also the peer IPs — three live peer faces on a public VPS is an attack surface / discovery surface. Hmm. Which is highest leverage for "real contract readiness"? The WAN HUD version skew is the one that can cause you to lie. Peer reduction is security hygiene. I'd rank: (1) version-stamp + retire :8795 → one truth; (2) reduce peers to 1; (3) Syd memory.

Actually let me reconsider: the "single highest-leverage next action" should be one action. I'll say: cut the WAN HUD to the exact local commit (build stamp + version endpoint) and delete the fossil :8795 in the same change — one advertised surface, one truth. Why: it's the only DONE item that is currently a false claim to an outsider.

B. Local AI + Comfy
DONE: services reachable, cross-gate place, Wave J neural eval qwen3:8b 3/3, hermes4:14b 0/3 short probes. Comfy T2I smoke.
LEFT: hermes empty/fail on short think probes (HUD uses higher num_predict) — that's a config/parameter issue, likely num_predict too low so reasoning model burns budget on thinking tokens and returns empty. LoRA/i2i not done, wall $/kWh unknown. gaia-tissue-* still listed on east/biome — must not pin production. No sustained concurrent load / thermal soak.

Highest leverage for B: pin the model roster to a single verified model (qwen3:8b) and remove gaia-tissue-* from east/biome listings; i.e., make the advertised model set equal the tested model set. Why: 0/3 hermes means you're advertising a capability that fails; the cheapest fix is not to fix hermes but to not offer it. Also the num_predict thing is a 30-min fix worth doing but it's not leverage.

Actually the highest leverage might be: run a sustained soak (concurrency + thermal + wall power) because "no sustained concurrent load" means every number you'd put in a proposal is a single-shot number. Hmm. But contract readiness — the thing that fails first under a deadline is unmeasured performance. But the thing that makes you lie is the untested model being advertised.

I'll pick: freeze the model roster to what passed (qwen3:8b), demote/remove hermes4:14b and gaia-tissue-* from every advertisement, and record the exact num_predict/params that produced 3/3. Why: it converts "we have models" into "we have a measured, reproducible model" — and it's the only B item that removes a false claim. Then note the soak as the second.

Hmm, but the ask says one action each. I'll give one action with a tight why, and mention the runner-up briefly.

C. Contract / LiTHIUM / Springs
DONE: 521 spring methods harvested into capability surface; LiTHIUM repo with bioinformatics working rehearsal; client workspace isolation proof; commercial projection without LAN IPs; wetSpring×groundSpring Shannon+bootstrap+report, reference ln(4) pass.
LEFT: paid_work_established=false, ~5 Mercor opps pending_review (human apply); full DADA2/FASTQ not in v0.1; primalSpring tree missing; coralForge/rustChip registry gaps; analytical-chemistry and other packages are manifests only.

Highest leverage for C: pick ONE Mercor/Kolabtree opportunity that maps to the bioinformatics rehearsal that actually ran, and have Kevin apply manually with a scope statement that matches the rehearsal exactly (no DADA2/FASTQ claims). Why: 521 methods and manifests-only packages are inventory, not evidence; the only thing that converts is one real paid engagement, and the fastest path is the narrowest true scope.

Alternatively: turn the manifests into a single honest "capability manifest with evidence column" (ran / rehearsed / manifest-only). That's high leverage because it prevents over-claiming across all 5. Hmm — but the ask is "maximizes real contract readiness without lying about capability." I think the evidence-tier manifest is actually the highest-leverage single artifact because it's reusable across all 5 pending opps and it's the thing that stops you from lying. But the single highest-leverage for C... I'd say: build the evidence-tiered capability manifest (one row per claim: ran-on-this-hardware / rehearsal-only / manifest-only) and use it as the only source for proposals. Why: it's the artifact that makes every other C item safe to talk about, and it's ~1 day.

Hmm, but "real contract readiness" — the bottleneck is paid_work_established=false and 5 opps pending human apply. The manifest is enabling. I'll go with the manifest but explicitly say the apply is Kevin's and must be narrow. Actually let me combine: highest leverage = write the evidence manifest, then apply to exactly one opp whose scope it fully covers. That's arguably two actions. I'll state one action (the manifest) and note the apply is downstream and human.

Hmm, actually I think I should be more decisive. Let me pick: **one narrow, true proposal** — because nothing else converts. But the manifest is what makes the proposal honest. I'll frame it as: "Produce a one-page evidence-tiered scope note for the single Mercor opp that the bioinformatics rehearsal actually covers, and have Kevin submit it manually." That's one action, includes the manifest idea, and is contract-facing. Good.

2. What should we explicitly NOT do yet?
- Don't fix hermes4:14b by raising num_predict until HUD; don't tune models to make the eval pass. Don't advertise hermes.
- Don't do LoRA/i2i or Comfy expansion — it's a demo nicety, not contract leverage; wall $/kWh unknown means you can't even price it.
- Don't build primalSpring tree / fill coralForge/rustChip registry gaps — inventory expansion is not selection pressure.
- Don't add DADA2/FASTQ to LiTHIUM v0.1 before a client asks for it and pays for it.
- Don't auto-submit to Mercor/Kolabtree; don't batch-apply to all 5.
- Don't stand up a parallel commercial stack or cloud fallback (violates the law).
- Don't do a thermal/concurrent soak as a "performance claim" before you have a client number to target — actually you should do the soak, but not to produce marketing numbers. Hmm, I'd say: don't publish benchmark numbers from single-shot probes.
- Don't cut Willis to a single peer AND stamp HUD AND do Syd memory in one change window — sequence them.
- Don't expose :8095/:8795/:8188/:18080 etc. to WAN; keep the thin mouth = one HTTPS origin.
- Don't migrate Syd off Ollama/nucleus tower yet — do it after you know what actually serves the WAN.

3. 7-day plan, max 5 bullets, ordered.
Day 1: Freeze truth. Stamp WAN HUD to local commit, retire :8795, add /version + build SHA to both. Reduce Willis peer faces to 1. (These are all "one truth / one mouth" changes.)
Day 2: Evidence manifest + Syd memory triage: move Ollama off the 3.8GB nucleus tower or cap it; get dromedary under ~70%; document what actually runs where.
Day 3: Model roster freeze + one reproducible run: qwen3:8b, pinned params, 3/3 recorded, hermes/gaia-tissue-* demoted from all advertisements.
Day 4: Sustained soak (concurrency + thermal + wall meter) — produce a measured envelope, not a headline number. Buy/attach a plug meter if wall $/kWh unknown.
Day 5: One narrow proposal from the manifest; Kevin applies manually to exactly one Mercor opp. No batch.
Day 6: Client workspace isolation dry-run against that one scope, with LAN IPs scrubbed from the projection; rehearse the disconnect/reconnect demo on the WAN HUD (not local).
Day 7: Write the gap list honestly (DADA2/FASTQ, primalSpring, analytical chem manifests) as "not in v0.1, roadmap" and decide what to build only if the opp converts.

That's 6. Need max 5. Merge.

1. Truth cut (Day 1-2): stamp WAN HUD = local commit, retire :8795, peers→1, /version on both.
2. Syd triage (Day 2-3): Ollama off the nucleus tower or memory-capped; record what runs where.
3. Model freeze + measured envelope (Day 3-4): qwen3:8b pinned params 3/3; demote hermes/gaia-tissue-*; run concurrency+thermal+wall soak; publish envelope not headline.
4. One narrow proposal (Day 5): evidence manifest → one Mercor opp, Kevin manual apply, no batch, no auto-submit.
5. Rehearse on WAN (Day 6-7): isolation dry-run + disconnect/reconnect against the WAN HUD; write honest gap list; build nothing new unless the opp converts.

Good, 5 bullets.

4. Architectural smells.

LiTHIUM:
- 521 spring methods harvested into "existing capability-surface" — that's inventory inflation. A method count is not a capability count. Smell: the capability surface is a registry of names, not of verified executables. Need evidence tiers.
- Manifest-only packages (analytical chemistry etc.) look like capability in a repo listing but are unimplemented. Smell: repo surface area reads as breadth to a client; breadth is being mistaken for depth.
- primalSpring tree missing while wetSpring×groundSpring passes — the passing test is on the one subtree that exists. Survivorship bias in the test suite.
- DADA2/FASTQ absent from v0.1 while bioinformatics is the rehearsal domain — the rehearsal is on the shallowest part of the domain. Risk of a proposal that implies amplicon pipeline capability.
- Commercial projection without LAN IPs is good, but check the projection doesn't leak hostnames/topology in error paths, logs, or tracebacks.

HUD:
- Two HUDs (:8095 local, :8795 fossil) with a history of confusion = no single source of truth for "what Gaia can do." The HUD is being used as the capability oracle but it's a view, not the registry.
- WAN HUD older than local = the public surface advertises a stale capability set. That's the inverse of over-claiming — it's under-claiming, but it also means the demo you rehearse locally is not the demo that ships.
- mesh-capabilities / spring-capabilities / lithium / capability-place as separate layers on one HUD: risk that the HUD renders advertisement without checking liveness. Demo-passed disconnect/reconnect is a good sign but a single demo ≠ invariant.
- Sessions on the HUD: if the HUD holds session state and is public, that's a stateful public surface behind a proxied origin — check auth.

Willis thin-mouth:
- proxied=true with Origin CA is fine, but "thin mouth" is only thin if there's exactly one origin and one peer. Three live peer faces (2.28.141.35, 40.160.96.29, 155.138.203.137) means the mouth is not thin, it's frayed — and those IPs are discoverable/scan-visible.
- Syd 3.8GB running full nucleus tower + Ollama with dromedary at ~55% RAM: the thin mouth is backed by a fat, overloaded body. Under load the mouth will be the first thing to 502/timeout, and it will do so in a way that looks like a capability failure to a client.
- Single VPS, no fallback: local-first law means no cloud fallback, which is correct, but it means Willis is a single point of failure for the entire public surface. That's an accepted risk, not a bug — but it should be written down as an accepted risk with an RTO.
- Cache purged once ≠ cache policy. If CF caches capability endpoints, a client can see stale capabilities.

5. Risk ranking: what fails first under a real client deadline?

1. Syd RAM exhaustion / OOM under concurrent load — the WAN origin dies first, and it dies visibly. Highest probability, fastest failure.
2. Capability over-claim discovered in a technical screen — 521 methods + manifests-only packages + hermes 0/3. A competent client asks "show me it run on my FASTQ" and there's no DADA2.
3. WAN/local HUD version skew — you demo the wrong surface, or a client reads stale capabilities and the contract scope is wrong.
4. Unmeasured performance — no soak, no wall $/kWh; you can't answer "how long / how much" and the engagement is priced blind.
5. Peer face sprawl / security incident on Willis — lower probability but highest blast radius; a compromised or scanned peer surface ends the sovereign claim.
6. hermes4:14b — lowest risk, because the fix is to not offer it.

Also: Mercor/Kolabtree conversion latency — you may not get paid work inside 7 days regardless. That's a schedule risk not a technical one. Worth calling out: the binding constraint on "contract readiness" is human application throughput, not engineering.

Framing bullets: which DONE items are demos vs load-bearing.
- Load-bearing: CF DNS Willis-only + proxied origin (real, single origin, but peer sprawl undercuts it); local HUD :8095 capability layers (real but local-only); client workspace isolation proof (load-bearing, this is the actual commercial control); wetSpring×groundSpring Shannon+bootstrap with ln(4) reference (load-bearing — it's a real statistical check).
- Demo: disconnect/reconnect demo passed (one run, not an invariant); Comfy T2I smoke (single-shot, no LoRA/i2i, no cost data); Wave J neural eval 3/3 (short probes, not a workload); LiTHIUM "working rehearsal" (bioinformatics domain but no DADA2/FASTQ — rehearsal ≠ pipeline).
- Neither: 521 spring methods (inventory, not capability).

Let me write it tight. Format required exactly. Keep reasoning brief in the output.

I should be careful not to fabricate. I'll phrase things as conditional where I don't know.

Length: moderate. Use the exact headers.