# GAIA_QOL_WAVE_F_ROUTE_INDEXING_EVIDENCE_2026-12-10

**MODE:** Read-only discovery · evidence collection · proposed remediation (**NOT EXECUTED**).  
**Invariant:** Intended-public deep links must preserve **semantic destination**, not merely HTTP 200.  
**Ethic:** Borrowed crawler/docs guidance; do not weaken intentional private boundaries.

## Executive limitation (F0)

| Item | Status |
|---|---|
| GSC notification domain | **primals.eco only** (per over-agent) |
| Exact 403 URL(s) | **Unavailable** |
| Exact canonical-mismatch URL(s) | **Unavailable** |
| Authenticated URL Inspection / Test Live | **Unavailable** |
| nestgate.io / hud.primals.eco GSC claims | **Not established** — do not generalize |

**F0 verdict:** Investigations A and B are **BLOCKED** until Kevin (or GSC) supplies one URL each.

Spot checks below are **OBSERVED — PUBLIC SPOT CHECK** only. They are **not** confirmed Search Console examples.

Observation window: **2026-12-10 ~18:49–18:55 UTC** · agent `GaiaWaveF-SpotCheck/1.0` · no Googlebot spoofing · no ACL/sitemap/routing changes.

---

## Investigation A — Intended-public 403

| Field | Value |
|---|---|
| Investigation ID | **WF-A-001** |
| Evidence classification | **BLOCKED — SEARCH CONSOLE EXAMPLE UNAVAILABLE** |
| Exact source URL | — |
| Observation timestamp | 2026-12-10 |
| Intended behavior | Unknown without URL |
| Observed behavior | Cannot inspect |
| HTTP / redirect / final / content / canonical / GSC | n/a |
| Suspected layer | n/a |
| Smallest proposed fix | **Obtain one GSC 403 example** → then re-open A as CONFIRMED |
| Regression check | After fix: Test Live URL succeeds; equivalent private route remains gated |
| Remaining uncertainty | Whether 403s are historical, bot-challenge, CF WAF, or true ACL |

**Condition classes (pending URL):** A historical · B incorrect public ACL · C intentional private · D redirect/upstream · E insufficient evidence.

---

## Investigation B — Intended-public canonical mismatch

| Field | Value |
|---|---|
| Investigation ID | **WF-B-001** |
| Evidence classification | **BLOCKED — SEARCH CONSOLE EXAMPLE UNAVAILABLE** |
| Exact source URL | — |
| Smallest proposed fix | **Obtain one GSC “Google chose different canonical” example** |
| Remaining uncertainty | May be intentional alias consolidation vs defect |

---

## PUBLIC SPOT CHECKS (not GSC-confirmed)

### WF-S-001 · primals.eco home

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| URL | `https://primals.eco/` |
| Timestamp | 2026-12-10T18:49Z |
| Intended | Public orientation / science landing |
| Observed | **200** · final same · title *Gaia — Sovereign Living Digital Organism…* · H1 *Gaia — ecoPrimals* |
| Declared canonical | `https://primals.eco/` |
| Google-selected canonical | unknown |
| Sitemap membership | Yes (listed twice in live `sitemap.xml`) |
| Suspected layer | Content OK; sitemap hygiene separate |
| Proposed fix | **PROPOSED — NOT EXECUTED:** dedupe `<loc>https://primals.eco/</loc>` in generator |
| Regression | Home still 200 with same title; science deep links unchanged |

### WF-S-002 · Live primals.eco / hud.primals.eco sitemap cross-host mix

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| URL | `https://primals.eco/sitemap.xml` (also mirrored pattern on `hud.primals.eco/sitemap.xml`) |
| Timestamp | 2026-12-10T18:49Z |
| Intended | Indexable map for **that** host’s public ownership |
| Observed | **200** XML listing **cross-host** locs: `kevin.primals.eco`, `me.primals.eco`, `hud.primals.eco/senses`, `sporeprint…`, `thesis…`, `detroit…`, plus fragment `hud.primals.eco/senses#watering`, duplicate `primals.eco/` |
| Declared canonical | n/a (sitemap) |
| Suspected layer | **Sitemap generator** (not access-control) |
| Proposed fix | **PROPOSED — NOT EXECUTED:** host-scoped sitemaps — primals.eco lists only primals.eco public URLs; HUD/sporePrint keep own sitemaps; remove `#fragment` locs; remove duplicates |
| Regression | Each host’s robots `Sitemap:` points to host-owned file; intentional aliases still resolve |
| Uncertainty | Strong candidate for GSC “different canonical” noise — **not confirmed** without GSC URL |

### WF-S-003 · Nest repo sitemap index vs live sitemap

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** (code vs live) |
| Source | Nest `hud/site/public/sitemap.xml` = **sitemapindex** → `sitemap-hud.xml`, sporeprint, hypothesis, detroit, tuebor |
| Live | Dynamic **urlset** of triad faces (different shape) |
| Suspected layer | Stale deploy / alternate generator / CF face |
| Proposed | **PROPOSED — NOT EXECUTED:** reconcile single generator ownership; document which face owns which sitemap |
| Regression | robots.txt Sitemap URL returns expected schema |

### WF-S-004 · hypothesis.primals.eco science ownership split

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| URL | `https://hypothesis.primals.eco/` |
| Timestamp | 2026-12-10 |
| Intended | Spring / hypothesis science surface on primals |
| Observed | **200** after redirect → final `https://protokarya.github.io/sporePrint/hypothesis/` · title *hypothesis · H₁ on sporePrint* · H1 matches |
| Declared canonical | none seen |
| Sitemap | Live primals sitemap lists `https://hypothesis.primals.eco/`; `hypothesis…/sitemap.xml` **redirects to HTML** on GitHub Pages (not XML) |
| Suspected layer | Redirect + **canonical metadata** + sitemap membership |
| Proposed | **PROPOSED — NOT EXECUTED:** either (1) declare canonical to GitHub Pages and list that in sitemap, or (2) serve science on hypothesis.primals.eco without bounce and declare that canonical — pick ownership; fix sitemap.xml to be XML |
| Regression | Exact science deep link renders H₁ document; unknown routes ≠ successful science |
| Note | Destination content appears correct — alias may be **intentional**; still a canonical/sitemap hygiene issue |

### WF-S-005 · Generic GUT catch-and-release on unknown paths (200 ≠ content)

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| URLs | `https://primals.eco/admin`, `https://primals.eco/.env` (sample) |
| Timestamp | 2026-12-10 |
| Intended | Private / nonexistent → **not** pretend science |
| Observed | **200** · title *Uncollapsed · GUT catch & release* · H1 *ψ(path) Uncollapsed Superposition* — **same shell for both** |
| Declared canonical | none |
| Suspected layer | **Frontend fallback / content resolver** |
| Proposed | **PROPOSED — NOT EXECUTED:** return **404** (or gated 401/403) for non-public paths; do not soft-200 GUT dissolve as success for arbitrary paths. Do **not** whitelist Googlebot. |
| Regression | Known public pages unchanged; `/admin` and `/.env` not indexed as real docs; legitimate GUT entry (`me.primals.eco`) still works |
| Science integrity | Flags §5 risk: HTTP 200 + unrelated organism surface |

### WF-S-006 · hud.primals.eco dissolve + senses

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** / **EXPECTED — INTENTIONAL** workspace |
| URLs | `https://hud.primals.eco/` · `/senses` |
| Observed | **200** · home *DISSOLVE* · senses *OUTER Trefoil · HUD persistent IDE* |
| Canonical | home declares `https://hud.primals.eco/`; senses none seen |
| Proposed | Optional: add senses canonical; do **not** force HUD dissolve to primals.eco canonical |
| Note | Not evidence nestgate/HUD share primals.eco GSC faults |

### WF-S-007 · nestgate.io INNER

| Field | Value |
|---|---|
| Classification | **EXPECTED — INTENTIONAL** BODY/GUT face |
| URL | `https://nestgate.io/` · `/play` |
| Observed | **200** · Klein / PLAY titles · `/play` has canonical |
| Proposed | No public-indexing expansion; keep INNER ownership |

### WF-S-008 · FootPrint entry

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| URLs | `https://primals.eco/footprint` · `https://hud.primals.eco/footprint` |
| Observed | **200** · title *FootPrint — Home Planner* · both hosts |
| Suspected | Possible duplicate GIS entry across faces → canonical ownership = **FootPrint** |
| Proposed | **PROPOSED — NOT EXECUTED:** pick one indexable FootPrint URL; other as alias with matching canonical — after GSC evidence if listed |
| Regression | Orrery/GIS semantic destination preserved |

### WF-S-009 · sporePrint / tuebor / detroit / kevin

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| Observed | All **200** with distinct science/orientation titles (sporePrint Rust science; Tuebor public record; Detroit Cash for Kids; Kevin ME) |
| Canonical | tuebor + kevin declare self; sporePrint/detroit none seen in sample |
| Proposed | Add self-canonicals on science homes lacking them (**PROPOSED**) |

### WF-S-010 · No 403 in this spot-check sample

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| Observed | Sampled public and “sensitive” paths returned **200** (often fallback), not 403 |
| Meaning | Does **not** refute GSC 403 reports — those URLs are unknown; may be historical, bot-only, or unsampled paths |
| Proposed | Wait for GSC example before ACL changes |

### WF-S-011 · primals.eco/senses HEAD timeout

| Field | Value |
|---|---|
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| URL | `https://primals.eco/senses` |
| Observed | curl HEAD **timeout** (~20s); `hud.primals.eco/senses` **200** |
| Suspected | Route/upstream hang or intentional non-service on landing host |
| Proposed | **PROPOSED:** confirm intended owner of `/senses` (HUD vs primals); fix hang or 404 — no wildcard |
| Regression | HUD senses remains semantic destination |

---

## Cross-cutting proposed remediations (none executed)

| ID | Layer | Smallest fix | When |
|---|---|---|---|
| P1 | Human / GSC | Supply one 403 URL + one canonical URL | **F0 unlock** |
| P2 | Sitemap generator | Host-scope locs; drop fragments; dedupe | After F2 approve |
| P3 | Content resolver | Stop soft-200 GUT for unknown paths | After F2 approve |
| P4 | Redirect + canonical | hypothesis ownership decision | After F2 approve |
| P5 | Metadata | Self-canonical on science homes missing it | After F2 approve |

**Do not:** global redirect · wildcard Googlebot allow · bulk sitemap regen without inventory · force all faces onto one canonical · open nestgate INNER for crawlers.

---

## Regression template (for F3)

**403 fix:** intended-public URL = expected content; GSC Test Live OK; private twin still gated.  
**Canonical fix:** final destination = intended doc; declared canonical = ownership; sitemap lists indexable URL; aliases still resolve.  
**Science fallback fix:** exact science deep link = correct document; unknown ≠ success masquerade; GUT entry points live; query/bookmarks keep meaning.  
**Note:** Google indexed canonical may lag until recrawl — local fix ≠ instant index change.

---

## Addendum — DET-01 Forgejo evidence links (2026-12-10 parallel QoL)

Independent of GSC. Feeds Wave F as route/content integrity evidence.

| Field | Value |
|---|---|
| Investigation ID | **WF-S-012 / DET-01** |
| Classification | **OBSERVED — PUBLIC SPOT CHECK** |
| Exact URLs | `https://git.primals.eco/publicRecord/detroit/src/branch/main/content-manifest.toml` · `…/CITATION.cff` · repo root |
| Timestamp | 2026-12-10 |
| Intended | Forgejo file / repo for reproducibility + citation |
| Observed | **404** JSON gate response (Aperture “test chamber”) · not Forgejo · not file body |
| Final destination | Same URL (0 redirects) |
| Suspected layer | Reverse proxy / host face: git deep paths → Gaia gate 404 JSON |
| Smallest proposed fix | **PROPOSED — NOT EXECUTED:** route Forgejo paths to Forgejo; keep gate JSON for true unknowns |
| Regression | Named files serve content; private routes remain gated |
| Cross-ref | `GAIA_QOL_PARALLEL_SURFACE_PROGRESS_001.md` · prior `LINK_WALK_UNIFY_DEDUP_2026-12-07.md` |

---

## Stop condition

Evidence packet returned. **No routing / sitemap / ACL changes executed.**

**Next human action:** paste one GSC 403 URL and one GSC canonical URL (or grant authenticated console access) to clear F0.

Wave order remains F0 → F1 (this packet) → F2 review → F3 approved fixes only.
