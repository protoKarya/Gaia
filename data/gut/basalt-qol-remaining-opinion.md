# Basalt remaining + QoL (qwen4)

finish=stop usage={'prompt_tokens': 852, 'completion_tokens': 4958, 'total_tokens': 5810, 'prompt_tokens_details': {'cached_tokens': 0}, 'completion_tokens_details': {'reasoning_tokens': 2608}}

# Basalt review — 2026-12-13

## Scorecard

**Item-count parity is misleading.** ~20 DONE items vs ~19 LEFT items looks like 50/50. But the DONE items are structural and cheap (routes, doors, version strings, comments); the LEFT items are empirical and expensive (soak, real FASTQ, auth, measurement). Weighted by effort, the arc is **~55–60% done**, not 50/50.

| Axis | % | One sentence | Primary blocker |
|---|---|---|---|
| (a) Contract readiness | **55%** | The scope note exists and is the hard part, but nothing is submitted, there's no rate card, and no buyer-clickable proof artifact — `paid_work_established=false`. | Human action (Kevin), not engineering. Cheapest blocker on the list. |
| (b) LiTHIUM scientific service | **45%** | Structure is genuinely done (topology, 8 springs, 292 methods dry-probed, isolation negatives 3/3, Shannon ref_ok) but the empirical layer is empty: FASTQ/DADA2 blocked, no real client FASTQ, capped E2E only. | No real input data + no uncapped E2E. |
| (c) HUD living / redox | **72%** | Version parity, 5 route families, 3 API endpoints, 15 living pages, and redox v3 doors all shipped; what's left is discovery, a manual emit step, and density. | Curated-not-exhaustive science list + manual rustscript→emitted. |
| (d) Willis thin-mouth honesty | **62%** | Claims now match config (tower+Ollama off, peer=1, HOLD_7D), but honesty is *asserted*, not measured — no soak, no $/kWh, no RSS trend. | A claim you can't falsify is a comment, not a measurement. |

**Top 3 leftover blockers, ranked:**

1. **No measurement layer** (soak / $ / kWh / RSS trend). Blocks (b), (d), and every latency QoL claim. Highest leverage, ~1 day.
2. **FASTQ/DADA2 interface + one real client FASTQ.** Blocks (b) from 45%→~70%. Nothing else in science moves without it.
3. **Session auth on WAN.** Blocks shipping anything public with confidence. Small, but it's the only item that can cause real damage.

**Data integrity flag:** `521/292 names` is internally inconsistent. If 521 is disjoint from 292, method-level reachability is **~36%**. Reconcile to one number with one source of truth before anyone quotes it — including Willis.

---

## Stop polishing

Already good enough this week. Touch none of it:

- **Version parity** (`git_sha` + `catalog_sha16`). Done. Stop.
- **Isolation negatives 3/3.** Sufficient as a regression gate. Don't add a 4th.
- **The 8 springs / 292 methods dry-probe.** The *probe* is fine. The problem is what's behind it, not the probe.
- **tideglass-redox v3 doors.** Shipped. No new doors.
- **15 living pages (8 science + 7 methodology).** Good enough. Automate discovery instead of curating more.
- **Roster pins** (qwen3:8b production, hermes/gaia-tissue demoted). Correct. Don't re-litigate.
- **fossil `:8795` masking, peer reduce-to-1.** Done. The HOLD_7D window is *observation*, not work.
- **Experiments desk defaulting to lithium-suite.** Correct default. Density is a separate, smaller problem.
- **Mercor scope note content.** Written. Do not rewrite it. Submit it.

---

## QoL humans

Ranked by leverage. Effort: S <½ day, M = ½–2 days, L >2 days.

1. **Global command palette (Ctrl/⌘+K)** over pages + springs + methods + endpoints. **M.** One entry point kills door-hunting *and* fixes "curated not discover-all" without adding a single door. Highest leverage item on this list.
2. **Harden session auth on WAN.** **S.** Cookie flags, expiry, origin check, one middleware. This is the only item on the entire review that can cause damage. Do it first.
3. **`/api/healthz` with p50/p95, RSS, and token spend.** **S.** You currently cannot make *any* latency or cost claim. This is the prerequisite for QoL item 4 and for scorecard (d).
4. **Latency budget + fix the worst two routes.** **M.** Measure with #3 first. Likely candidates: `/api/lithium/pages` and anything touching the emit pipeline. Don't optimize blind.
5. **One "what's on / what's off / why" page.** **S.** State is currently smeared across TOPOLOGY.md, HOLD_7D comments, and the Mercor scope note. Humans keep asking because there's no single falsifiable answer. This *is* thin-mouth, made legible.
6. **Mobile breakpoint pass on exactly 3 faces** — experiments desk, `/lithium`, tideglass-redox. **M.** Not all faces. The dark-mode-dashboard-ish ones nobody opens on a phone get nothing.
7. **Experiments desk: 3 primary actions + progressive disclosure.** **M.** Density is a cognitive-load problem, not a layout problem. Hide the rest behind a disclosure.
8. **Archive pass with tombstones.** **S.** Anything dark-mode-dashboard-ish and unopened for 30 days → archived, with a visible tombstone. Reduces nav surface. Silent deletion is worse than archiving.

---

## QoL AI agents

LAN first. Ranked. The goal is zero tribal knowledge for Cursor / Cline / gaia_agent / Fleet.

1. **`/api/manifest` — single machine-readable entry point.** **M.** Endpoints, params, schemas, auth mode, rate limits, capability states, and **one copy-pasteable curl per endpoint**. This is the highest-leverage anti-tribal-knowledge move available. Everything else is downstream.
2. **Uniform error envelope with `capability_unavailable`.** **M.** Every failure returns `{code, reason, blocked_by, next_action, docs_url}`. Uneven discoverability means agents guess; guessing means wrong routes and wasted turns.
3. **`/api/capabilities` — per-method state.** **M.** `{state: present|registry_only|blocked, reason, blocked_by}`. This turns the 521 registry_only problem from a shame into a feature: agents stop probing dead endpoints. Directly serves scorecard (b).
4. **Echo `catalog_sha16` in every response.** **S.** Agents can detect skew without asking. You already compute it for the HUD — reuse it.
5. **`/api/models` — route truth.** **S.** Pinned models, deprecations (hermes/gaia-tissue), fallback chain. Agents are currently routing to demoted models because nothing tells them not to.
6. **hermes: fail fast + typed error + named fallback.** **S.** Flaky-and-slow is worse than broken-and-fast. Circuit breaker now; sustained soak later.
7. **LAN binding + documented discovery.** **S.** Static hosts entry or mDNS, documented in the manifest. LAN agents should never round-trip the WAN. State the auth rule explicitly: no auth on LAN, token on WAN.
8. **`dry_run` + idempotency on mutating endpoints.** **M.** Lets agents probe safely instead of reading docs to figure out what's safe.

---

## 7-day plan

1. **[HUMAN — Kevin]** Submit the Mercor apply. Do not rewrite the scope note. This is the single cheapest blocker on the list and it's day-1 work.
2. **[AGENT]** Harden WAN session auth (item H2) + ship `/api/healthz` with p50/p95/RSS/$ (H3). Both small; together they unblock every claim you want to make.
3. **[AGENT]** Ship `/api/manifest` with one curl per endpoint (A1). This is the day that most reduces agent friction.
4. **[AGENT]** Ship `/api/capabilities` + uniform `capability_unavailable` envelope (A2, A3). Reconcile the 521/292 number to one source of truth as a byproduct.
5. **[AGENT]** Stand up the soak harness and run 72h continuous with $/kWh/RSS logged. Wire boot self-check/import-all as a **blocking** CI gate — it's deterministic, so blocking is safe.
6. **[AGENT]** FASTQ/DADA2 interface stub + one real client FASTQ, uncapped E2E. This is the only thing that moves (b) meaningfully.
7. **[HUMAN]** Command palette (H1) + the "what's on / what's off" page (H5) + archive pass (H8). Human judgment required for what to archive; the palette is delegable if you want it on day 3 instead.

---

## Do NOT

- **No new doors, cards, or pages without an equal-or-greater delete.** Net-negative surface area is the failure mode you're already in.
- **No new suite modes.** Five route families is enough. A sixth is noise.
- **No new springs** until the existing 8 are empirically proven with real input. Breadth over unproven depth is the exact problem scorecard (b) is showing.
- **No more registry entries without a probe.** An unprobed name is a lie with a URL.
- **No cloud or managed hosting.** Everything above fits on LAN + one WAN box.
- **No dark-mode restyle pass** on faces nobody opens. Styling is not QoL when discovery is broken.
- **No re-plumbing Fleet or adding agent frameworks.** ATOMIC/Fleet/Basalt/Ollama are reachable. The problem is discoverability, not architecture.
- **No more manual curation of living pages.** Automate discovery from the registry; curation doesn't scale and it's why the science list isn't discover-all.
- **Don't quote the 521/292 number** until it's reconciled. A wrong number in a manifest is worse than no number.

## Reasoning trace

The user wants a sober review. I'm "Basalt for Gaia/LiTHIUM". Precise, ranked, skeptical. Quantify remaining work. Optimize QoL for humans and AI on WAN+LAN. No cloud upsell. Answer all 6 Ask items fully in content. Required sections: Scorecard, Stop polishing, QoL humans, QoL AI agents, 7-day plan, Do NOT.

Let me think about the numbers.

(a) Contract readiness — Mercor scope note written, Kevin owns apply, paid_work_established=false. So the artifact exists but the commercial loop is not closed. Estimate ~60-65%? The scope note is written but apply pending, no paid work established, no rate card, no invoicing, no references/proof artifacts. I'd say 55-60%.

(b) LiTHIUM scientific service — TOPOLOGY.md, primalSpring PRESENT, spring dry-probe 8 springs/292 methods, isolation negatives 3/3, bioinformatics ref_ok (Shannon), FASTQ/DADA2 blocked. 521/292 names registry_only. No real client FASTQ. Capped E2E only. So the structural layer is done, the empirical layer is not. I'd say ~45-50%.

(c) HUD living/redox — version parity, /lithium suite modes, /api/lithium endpoints, experiments desk defaults, tideglass-redox v3 doors, 8 science + 7 methodology living pages, Willis stamped. Remaining: science list curated not discover-all, rustscript→emitted manual, experiments desk dense, some faces dark-mode dashboard-ish. ~70-75%.

(d) Willis thin-mouth honesty — tower+Ollama off, dromedary still ~2.2GiB, peer reduce-to-1 with HOLD_7D comments. Honest about what's off. But no soak/$/kWh meter means honesty is asserted not measured. ~65%.

Top 3 leftover blockers overall — I should give per-item top 3 or overall top 3? "One sentence each + top 3 leftover blockers." Probably top 3 blockers overall, or per item. I'll do per-item top blocker plus an overall top 3. Actually to be safe: one sentence each, then a "top 3 leftover blockers" list. I'll give both: per-item primary blocker in the sentence, then overall top 3.

Let me quantify remaining work in concrete units:
- 521 registry_only names → need to be classified. Actually "521/292 names still mostly registry_only" is confusing — 521 of 292? Probably 521 names total, 292 methods dry-probed. Let me interpret: 521 names in registry, 292 methods probed, most of the 521 are registry_only. I'll treat it as: ~521 registry names, ~292 methods reachable by dry-probe, remainder registry_only. I should flag the ambiguity rather than pretend. Actually being skeptical is part of the brief — I should note the number is internally inconsistent and needs a single source of truth. That's good skeptical advisor behavior.

Let me estimate: if 292 methods probed and 521 names registry_only, then coverage is roughly 292/(292+521) ≈ 36% method-level. Hmm, but 292 methods across 8 springs. Let me just say: method-level reachability ≈ 36% if the 521 is disjoint; needs reconciliation.

QoL humans — max 8, ranked, high-leverage. Include navigation, latency, documentation, auth, mobile, cognitive load.

1. Global search / command palette (Ctrl+K) over pages+springs+methods+endpoints — one entry point instead of door-hunting. This kills "curated not discover-all" problem for humans without adding doors.
2. Auth hardening on sessions — soft auth is the WAN risk. One middleware, cookie flags, expiry, origin check.
3. Mobile: the HUD faces are desktop-density. A single responsive breakpoint pass on the 3 faces humans actually open (experiments desk, /lithium, tideglass-redox) — not all faces.
4. Latency: measure first. No soak/$/kWh meter means you can't claim anything. Add a /api/healthz with p50/p95 + RSS + token spend. Cheap.
5. Documentation: one page "what is on, what is off, why" — the thin-mouth page. Humans keep asking because the state is distributed across TOPOLOGY.md, HOLD_7D comments, scope note.
6. Cognitive load: experiments desk density — collapse to 3 primary actions + progressive disclosure.
7. Delete/archive pass: pages that are dark-mode dashboard-ish and unused → archive with a tombstone, not delete silently. Reduces nav surface.
8. Mercor apply — that's human work, not QoL, but it's the top human task. Maybe put in 7-day plan instead.

Actually QoL humans should be UX/ops. Mercor is in the 7-day plan.

QoL AI agents — max 8, LAN first. Cursor/Cline/gaia_agent/Fleet.

1. `/.well-known/ai` or `/api/manifest` — single machine-readable entry point: endpoints, schemas, auth mode, rate limits, capability states. Agents shouldn't need tribal knowledge.
2. Uniform error envelope with `capability_unavailable` + `reason` + `next_action` + `docs_url`. Right now uneven discoverability means agents guess.
3. Capability registry endpoint `/api/capabilities` returning per-method: state (present|registry_only|blocked), reason, blocked_by, eta. This directly serves the 521 registry_only problem — turn it into a feature instead of a shame.
4. Deterministic catalog: `/api/lithium` with `?mode=` and stable IDs + `catalog_sha16` echoed in every response so agents can detect skew.
5. Model/route truth: `/api/models` returning pinned models, deprecations (hermes/gaia-tissue demoted), and fallback chain. Agents currently route to demoted models.
6. hermes flaky → make it fail fast with a typed error and a named fallback, rather than timeout. Soak needed but at minimum a circuit breaker.
7. LAN-first: bind + advertise on LAN, mDNS or a static hosts entry documented; agents on LAN shouldn't need WAN round trip. Also: no auth on LAN vs token on WAN — one clear rule.
8. Idempotency + dry_run on mutating endpoints so agents can probe safely. Plus a `--json` / machine mode for any CLI.

Also: examples in the manifest — one curl per endpoint, copy-pasteable. That's the highest-leverage anti-tribal-knowledge move.

7-day plan — max 7 bullets, mark human vs agent.

Day 1-2: Auth hardening (agent) + Mercor apply (human, Kevin).
Day 2-3: /api/manifest + capability registry (agent).
Day 3-4: error envelope + capability_unavailable (agent).
Day 4-5: soak meter + /api/healthz (agent).
Day 5-6: command palette + mobile breakpoint pass (agent or human).
Day 6-7: FASTQ/DADA2 interface stub with real-ish synthetic FASTQ so E2E is uncapped (agent).
Day 7: delete/archive pass + thin-mouth page (human).

Do NOT list:
- No new doors/cards/pages without a delete of equal or greater count.
- No more suite modes.
- No new springs until the 8 existing ones are empirically proven.
- No cloud/managed hosting.
- No more registry entries without a probe.
- No dark-mode restyle pass on faces nobody opens.
- No new agent frameworks / no re-plumbing Fleet.
- No more "living page" curation — automate discovery instead.
- Don't wire CI gate as always-on before it's green for 7 days (flaky gate = ignored gate). Hmm, actually the brief says boot self-check/import-all CI not wired as always-on gate. I should say: wire it, but as advisory for 3 days then blocking. Actually simpler: wire it blocking but only on the import-all check which is deterministic.

Let me also add a "remaining work quantified" framing at the top of Scorecard — DONE vs LEFT counts.

DONE count: infra 4 items, roster 2, LiTHIUM 6, HUD living 6, commercial 2 = ~20 items.
LEFT: human 1, infra 4, science 4, living 4, AI 4, WAN 2 = ~19 items.

So roughly item-count parity but the DONE items are structural/cheap and the LEFT items are empirical/expensive. That's the skeptical point: item count parity is misleading. Weighted by effort, DONE is maybe 55-60% of the arc.

Let me write it tight. Use tables where useful. Be precise. No flattery.

Let me be careful about the "521/292" ambiguity — flag it.

Also "Willis thin-mouth honesty" — Willis appears to be a persona/agent. "Willis stamped" under HUD living. So Willis is something that gets stamped. Thin-mouth = says less, doesn't overclaim. dromedary ~2.2GiB RAM still. So honesty = the system accurately reports its own state.

Let me write.

Format: headers as required. Use tables for scorecard. Ranked numbered lists. Keep it dense but scannable. Moderate length — this is a lot of content requested (6 sections, up to 8 items each). Aim for thorough but not bloated.

I'll add a short "remaining work, quantified" block at the top of Scorecard.

Let me draft the scorecard percentages with justification:

(a) Contract readiness — 55%. Scope note exists (the artifact), but apply not submitted, no rate card, no proof-of-work artifact a buyer can click, paid_work_established=false. The blocker is a human action, not engineering — which is good news, it's the cheapest blocker on the list.

(b) LiTHIUM scientific service — 45%. Structure done (topology, 8 springs, 292 methods dry-probed, isolation negatives 3/3, Shannon ref_ok), empirics not: FASTQ/DADA2 blocked, no real client FASTQ, capped E2E only, majority of registry names unprobed.

(c) HUD living/redox — 72%. Version parity, 5 route families, 3 API endpoints, 15 living pages, redox v3 doors all shipped. Left: discovery (curated not exhaustive), manual emit pipeline, desk density, face styling.

(d) Willis thin-mouth honesty — 62%. Claims are now conservative and match config (tower+Ollama off, peer=1, HOLD_7D). But honesty is asserted, not measured — no soak, no $/kWh, no RSS trend. A claim you can't falsify isn't honesty, it's a comment.

Top 3 leftover blockers:
1. No measurement layer (soak/$/kWh/RSS) — blocks (b), (d), and any latency QoL claim.
2. FASTQ/DADA2 interface + real client FASTQ — blocks (b) from 45%→70%.
3. Session auth on WAN — blocks shipping anything public-facing with confidence.

Good. Now write it out.

For QoL humans, ranked by leverage. Let me make each item concrete with an estimate of effort.

I'll include effort estimates (S/M/L) to quantify remaining work.

Let me write the final answer.