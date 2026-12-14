# Basalt Wave K review (qwen4)

finish=stop usage={'prompt_tokens': 1166, 'completion_tokens': 6126, 'total_tokens': 7292, 'prompt_tokens_details': {'cached_tokens': 0}, 'completion_tokens_details': {'reasoning_tokens': 3619}}

## Grade A/B/C

**A. Truth-cut — PARTIAL.** You proved what is *bound*, not what is *running* or what *stays true tomorrow*.

- `/api/version` returning `730054099` proves an endpoint answered. It does not prove the PID serving it has that worktree as cwd, or that the process didn't start before the sync. Add a boot-time self-check that prints `git_sha`, catalog sha, and module import count into the journal, and assert PID→exe→cwd at probe time.
- Killing `:8795` is not killing it. Nothing in the record shows the fossil unit is masked or that no timer/cron respawns it. `systemctl mask` + a post-reboot listener assertion, or this reverts on the next reboot.
- The real finding is not "WAN HUD rebuilt." It is that **five modules were missing and nobody noticed** — capability_mesh, spring_capabilities, lithium, gaia_session, science_workspace. That is silent import rot. The fix is an `import-all` test in CI that fails loudly, not a manual sync.
- No rollback artifact. If the rebuilt HUD is broken, what is the previous known-good? Tag it.
- sha parity across two hosts says nothing about config drift, which is the usual failure mode. And a WAN-exposed HUD with capability endpoints is a surface — confirm auth.

**B. Roster — PARTIAL.** Direction correct, verification absent.

- "Demoted" is a routing change. If hermes4:14b is still resident in VRAM it is still costing you. Show `ollama ps` and set `keep_alive`.
- Catalog *regenerated* ≠ catalog *validated*. You need a test that every role route resolves to an existing catalog entry, and that the entry's declared capability survives a probe. Otherwise this is names again.
- "Production pin qwen3:8b" with no eval is a preference. 20 golden prompts, pass/fail, recorded. Cheap.
- `gaia-tissue-*` stripped from *role routes* — grep the whole tree for hardcoded model strings. Router tables are not the only call site.
- No degradation path. If qwen3:8b is down, does the HUD error explicitly or silently fall through?
- Report catalog sha alongside git_sha in `/api/version`, or you cannot attribute an answer to a roster.

**C. Commercial — DONE on the honesty cut, PARTIAL on the artifact.** This is the strongest of the three. Two gaps: the scope note lives in a repo but is not yet the literal text you paste into the application (drift risk), and "Kevin must apply manually" has no deadline and no evidence of submission. Add a one-line *negative* list of forbidden claims — more durable than a positive scope note. And the artifact must verify from a logged-out browser.

---

## Wave K vs prior advice

**No conflict on intent. Real conflict on scope and ordering. §3 is currently unbuildable as written.**

My prior advice was sequencing, not prohibition. It still holds with one refinement:

| Wave K item | Verdict |
|---|---|
| §2 "harvest wetSpring FASTQ/DADA2/tax/diversity/LC-MS/PFAS" | **BLOCKED.** Ground truth says the wetSpring callable surface in the nest is whitePaper ingest + sporePrint toml. There is no FASTQ/DADA2 tree. You cannot harvest through an interface that does not exist. |
| §3 "12-step microbial E2E" | **BLOCKED by §1 and §2.** Depends on interfaces that are not there. |
| §2 read as "write new DADA2/taxonomy/PFAS science code" | **DON'T-YET.** Unchanged from prior advice. |
| §3 read as "run existing interfaces on public data to prove composition" | **DO.** That is an integration test, not speculative science. |

The reconciled stance: **the E2E is legitimate; the 12 steps are not.** Cap it. If the interface chain only supports 4 steps, run 4 steps and record the rest as blocked with the named missing interface. A recorded BLOCKED with a specific cause is a valid acceptance outcome and is worth more than a fabricated 12.

The 521 method names are the same error in a new costume. "Harvest via interfaces" must mean *call them and record exit codes*, not *copy strings into JSON*.

Paid work and the E2E are the same track, not competing tracks — the E2E is a portfolio artifact that supports the Mercor application. The conflict only materialises if the E2E becomes a three-week science project. Time-box it at 4 days.

---

## 7-14 day plan (max 8)

1. **[infra]** Freeze the truth. Boot self-check printing git_sha + catalog_sha + import count; `import-all` CI test; `systemctl mask` the fossil unit; post-reboot assertion that 8095 is the only listener. *Exit: reboot both hosts, sha matches, 8795 absent.*
2. **[infra]** Syd thin-mouth first — strip Ollama + nucleus tower from the 3.8GB VPS, record before/after RSS and disk. Then Willis peer reduce-to-1 as a *reversible config change*, other two IPs commented for 7 days, not deleted. *Syd before Willis or your resource numbers measure the wrong machine.*
3. **[lithium]** Pin topology. One canonical remote, one clone path, `TOPOLOGY.md` in-repo recording `git remote -v` and `git log --oneline -5`. Decide nest-vs-clone explicitly. Search for primalSpring; if absent, **declare it absent in writing**. Do not recreate.
4. **[lithium]** Surface probe over all 521 names — dry/null-arg call, record `{name, exists, callable, exit_code, output_shape}` to JSON the HUD reads. Converts names into evidence. Scriptable, 2–3 days.
5. **[lithium]** Capped microbial E2E. One public dataset, minimum adapter chain, existing interfaces only, one published reference number. **Hard cap 4 days.** Blocked is an acceptable exit.
6. **[lithium]** Three isolation negative tests (cross-workspace read, cross-workspace write, env leak) that must FAIL. Write them *before* confidential data exists, or they get written to pass.
7. **[commercial]** Mercor SWE application submitted with the literal blurb and a logged-out-verifiable artifact link. Deadline 48h.
8. **[human]** Kevin: 30-min review of probe output to rank which springs are real; keep `$/kWh = UNKNOWN` in every document until a meter reading exists.

---

## First Wave K engineering action

**`spring_surface_probe.py`.** One file. Enumerate the 521 names, call each with null/dry args, write one JSON. That is it.

Why this and not topology: topology is a 30-minute decision that must precede it (you need to know which tree to probe), but it is not engineering. The probe is the only action that converts Wave K's central unknown — *names ≠ executables* — into data, and it gates §2, §3, §4, §5, and §11 simultaneously. Everything else in Wave K is speculation until that JSON exists.

Non-negotiable constraint: the probe must not mutate state. Dry args only, no network writes, no file creation outside a scratch dir.

---

## Kevin hands this week

Ranked by value per hour of your hands:

1. **Mercor application — day 1.** Only thing that moves `paid_work_established=false`. Requires hands and 48 hours. Non-negotiable.
2. **Syd thin-mouth — day 2, ~3 hours.** A 3.8GB VPS running Ollama + a nucleus tower is actively harmful: swap thrash, real cost, and it invalidates every resource measurement you take on it.
3. **Willis peer reduce-to-1 — day 3, ~1 hour.** After Syd, so you can measure the delta.
4. **Probe review — day 5, 30 minutes.** You decide which springs are real. The agent cannot.

**Scientific E2E is not your hands this week.** It is agent work with a Kevin review gate at the end. You should not be doing bioinformatics. Measured soak and $/kWh stay blocked until Syd is thin.

---

## Acceptance criteria that fail first

Ranked by probability of failure if the E2E is rushed:

1. **"Springs consumed" — fails first, near-certain.** The wetSpring surface is whitePaper ingest + sporePrint toml. There is no FASTQ/DADA2 tree. Making this pass requires writing new science code, which is on the DON'T list. Record it BLOCKED with the named missing interface.
2. **"Reference compare" — fails second, and fails quietly.** Published reference numbers only exist for benchmark datasets with known outputs. A random public 16S set does not have one. You will end up comparing your pipeline against its own output — circular, and it will look like a pass.
3. **"Clean clone build" — fails third** if §1 slips. Nest-vs-clone ambiguity, submodules, AGPL dependency resolution.
4. **"Isolation negatives" — fails if written after the fact.** They will be written to pass.
5. **"Resources" — guaranteed fail.** `$/kWh` will be reported as unknown, or worse, estimated from elapsed_s.
6. **"HUD initiate" — likely PARTIAL.** Triggering something is easy; end-to-end with artifacts is not.
7. **"AI report assist" — most likely to pass and be worthless.** Prose over numbers. Flag it explicitly as unverified-numbers.
8. **"primalSpring" — already known missing.** Will be reported blocked. Fine.

---

## Wave K DO NOT

- Do **not** write new DADA2, taxonomy, PFAS, or LC-MS science code inside LiTHIUM.
- Do **not** recreate primalSpring. Find it or declare it absent in writing.
- Do **not** count the 521 method names as capability in any acceptance claim.
- Do **not** build a separate frontend for LiTHIUM.
- Do **not** admit confidential or client data before the isolation negatives pass.
- Do **not** report `$/kWh` or any dollar figure without a meter reading. `elapsed_s` is not cost.
- Do **not** let local AI produce a number. Planning and prose only.
- Do **not** start parallel spring lanes (wet/neural/ground/primal/hot) before the single microbial E2E resolves. Parallelism on an unverified base is five times the failure surface.
- Do **not** claim Mercor SWE standing from LiTHIUM bio work.
- Do **not** auto-submit anything. Human authorisation per submission.
- Do **not** delete the two Willis peer IPs before reduce-to-1 has been observed stable for 7 days.
- Do **not** put Ollama back on Syd.
- Do **not** let "harvest" mean "copy names into a JSON."
- Do **not** mark any criterion DONE without a reproducible command and an artifact path.

## Reasoning trace

The user wants a sober technical review. I need to answer all 7 asks completely, in the required sections. Let me be precise, ranked, skeptical, actionable, no cloud upsell.

Let me think about the content carefully.

**Grade A/B/C** — the just-executed truth-cut work:

A. Truth-cut: local + Willis HUD `/api/version` both report git_sha=730054099; Fossil Willis :8795 killed; systemd :8095 only HUD; WAN HUD rebuilt after syncing missing modules.
- What's still wrong/incomplete:
  - `/api/version` reporting a sha is necessary but not sufficient. It doesn't prove the *process* is running that sha — it proves the endpoint served by whatever is bound to that port. Need: `systemctl show -p ExecStart`, PID→exe→cwd→git worktree, and a startup log line that prints sha at boot. Also need to confirm no other process can bind 8095 (socket activation, stale unit, user-level systemd, docker-proxy).
  - Killing :8795 doesn't prove it stays dead. No watchdog/enable-mask check. Need `systemctl mask` or removal of the fossil unit + confirm no cron/timer respawns it. Also check for the reverse: something that restarts it on reboot.
  - "WAN HUD rebuilt after syncing missing modules" — module sync is a copy operation, not a build. Missing modules (capability_mesh, spring_capabilities, lithium, gaia_session, science_workspace) means the prior tree was incomplete and *nobody noticed* — that's the real finding. There's no import-time smoke test / no CI that asserts every module in the tree imports. That's the actual defect: silent import rot. Need an `import-all` test and a startup self-check that fails loudly.
  - No evidence of a rollback path: if the rebuilt WAN HUD is broken, what's the previous known-good? Need a tagged artifact.
  - git_sha equality across two hosts proves nothing about data/config parity. Config drift is the usual failure.
  - No mention of whether the HUD is authenticated/exposed. WAN HUD on a public IP with capability endpoints is a risk surface.

Grade: PARTIAL. Truth about *what is bound* established; truth about *what is running* and *what stays true tomorrow* not established.

B. Roster: production pin qwen3:8b; hermes4:14b demoted; gaia-tissue-* stripped from role routes; catalog regenerated.
- Still wrong/incomplete:
  - "Demoted" is a routing change, not a capability change. If hermes4:14b is still loaded in VRAM it's still costing you. Need `ollama ps` evidence of what's resident and idle-TTL/keep_alive settings.
  - Catalog regenerated ≠ catalog *validated*. Is there a test that every role route resolves to a catalog entry that exists, and that the catalog entry's declared capabilities match a probe? Names again.
  - No measured evidence that qwen3:8b is actually better for the pinned roles than hermes4:14b — "production pin" without an eval is a preference, not a decision. At minimum a 20-prompt golden set with pass/fail.
  - gaia-tissue-* stripped from role routes: are they stripped from *all* call sites, or just the router table? Grep for hardcoded model strings.
  - No fallback/degradation path: if qwen3:8b is unavailable, what happens? Silent failure or explicit error?
  - Catalog is a data file; is it versioned and does the HUD report the catalog sha alongside git_sha? Otherwise you can't tell which roster a given answer came from.

Grade: PARTIAL. Direction right, verification absent.

C. Commercial: evidence scope note for Mercor SWE standing only; explicit LiTHIUM bio ≠ Mercor SWE listing; no DADA2 claims.
- This is the best of the three. It's honest. What's incomplete:
  - A scope note that lives in a repo is not a scope note until it's the text you actually paste into the application. Need the literal 150-word submission blurb, reviewed, so there's no drift between the note and the claim.
  - "Kevin must apply manually" — correct, but there's no deadline and no evidence of a submission. Unbounded intent.
  - No rejection criteria: what claims are *forbidden* in any future application? A one-line negative list is more durable than a positive scope note.
  - No artifact that a reviewer can actually verify. Mercor SWE standing needs a repo/PR/demo link that works from a logged-out browser.

Grade: DONE-ish / PARTIAL. Call it DONE for the honesty cut, PARTIAL for the artifact.

**Wave K vs prior advice** — does Wave K conflict with "don't build DADA2 before paid work"?

Reconciled stance: No conflict, *if* you read Wave K correctly. The conflict is only real if section 2 (harvest wetSpring FASTQ/DADA2/tax/diversity/LC-MS/PFAS) is read as "build a DADA2 stack." My prior advice was: don't build speculative science capability before paid work. Wave K section 3 says "first complete microbial E2E on public dataset with reference comparison." That's different from building DADA2 — it's *consuming* an existing interface on a public dataset to prove the composition end-to-end.

Key distinction:
- Building DADA2 = writing new science code. Still DON'T-YET.
- Running an existing wetSpring interface on a public dataset = integration test. DO.
- But: the ground truth says wetSpring's callable surface in the nest is *sparse* — whitePaper ingest + sporePrint toml. There is no FASTQ/DADA2 tree discovered. So Wave K section 3 is currently *unimplementable as written*. You cannot run a 12-step microbial E2E through interfaces that don't exist.
- Therefore the reconciled stance: Wave K section 3 is BLOCKED by section 1 and 2. The honest reordering is: topology resolution → discover or declare-absent the wetSpring surface → then either (a) run E2E on what exists (which may be a 3-step, not 12-step), or (b) write the *minimum* adapter to reach a public dataset. Writing that minimum adapter is not "building DADA2" — it's the smallest possible thing that makes section 3 true.
- Also: the 521 spring method names are names, not executables. Wave K section 2 says "harvest via interfaces" — harvesting names is not harvesting capability. Need a probe that actually calls each and records exit code / output hash.
- And the paid-work gate: my prior advice was sequencing, not prohibition. Paid work still comes first for *Kevin's hands* (Mercor application), but the engineering E2E is a portfolio artifact that *supports* paid work. So they're not in conflict — they're the same track. The conflict only appears if the E2E becomes a 3-week science project. Cap it.

So: reconciled stance = "No conflict on intent; real conflict on scope and ordering. Wave K §3 is currently unbuildable because §1/§2 are unresolved. Reorder: topology + surface probe first, then a *capped* E2E on public data using only existing interfaces, with a hard time-box. Do not write new DADA2/taxonomy/PFAS science code. If the interface doesn't exist, the E2E is BLOCKED and you record it as blocked — that is a valid acceptance outcome."

**7-14 day plan, max 8 bullets, marked infra/lithium/commercial/human.**

Let me draft:

1. [infra] Freeze the truth: startup self-check that prints git_sha + catalog_sha + module import count at boot; `import-all` test; mask the fossil unit; assert 8095 is the only listener. 1 day. Exit: reboot both hosts, sha matches, no 8795.
2. [infra] Willis peer reduce-to-1 — but do it as a *reversible config change with a rollback*, not a deletion. Keep the other two IPs in a commented block for 7 days. Then Syd thin-mouth: strip Ollama + nucleus tower from the 3.8GB VPS, record before/after RSS + disk. 2 days.
3. [lithium] Resolve repo topology: one canonical remote, one clone path, `git remote -v` + `git log --oneline -5` recorded in a TOPOLOGY.md inside the repo. Decide nest-vs-clone explicitly. primalSpring: search for it, then *declare it absent* if not found — do not recreate. 1-2 days.
4. [lithium] Surface probe: for each of the 521 method names, attempt a call with dry/empty args, record {name, exists, callable, exit_code, output_shape}. This converts names → evidence. Output is a JSON that the HUD reads. 2-3 days, scriptable.
5. [lithium] Capped microbial E2E: pick ONE public dataset (e.g. a small 16S set), write the minimum adapter chain using only existing interfaces, 12 steps or as many as exist, compare against one published reference number. Hard cap: 4 days. If blocked, record blocked with the specific missing interface. 4 days.
6. [lithium] Isolation negatives: 3 negative tests (cross-workspace read, cross-workspace write, env leak) that must FAIL. Write them before confidential data exists. 1 day.
7. [commercial] Mercor: Kevin submits the SWE application with the literal blurb + a logged-out-verifiable artifact link. Deadline: within 48h. 0.5 day.
8. [human] Kevin: Syd thin-mouth decision + one 30-min review of the surface probe output to decide which springs are real. Plus: keep $/kWh as UNKNOWN in all docs until a meter reading exists.

That's 8. Good. Maybe I should merge or reorder. Let me keep it at 8.

Actually let me reconsider ordering — the plan should be ordered. Let me order by dependency and by value-per-day.

**First Wave K engineering action** — single, not a manifesto.

The single first action: write and run the **surface probe** — a script that iterates the 521 spring method names and records callability. Because:
- It's the only thing that converts Wave K's central unknown (names ≠ executables) into data.
- It gates §2, §3, §4, §5, §11.
- It's cheap, scriptable, non-destructive, and produces an artifact the HUD can read.
- Everything else in Wave K is speculation until this exists.

Alternative candidate: repo topology resolution. That's also cheap. But topology is a 1-hour decision; the probe is the engineering action. Actually — topology first is a prerequisite for the probe (you need to know which tree to probe). Hmm. But the probe can run against the nest tree you already have. Let me say: topology is a 30-minute decision that must precede; the *engineering action* is the probe. I'll state it as: the probe, run against the canonical tree once topology is pinned (30 min).

Actually, let me be sharper. The single first action: **`spring_surface_probe.py`** — enumerate, call with null/dry args, record. One file, one JSON output, one HUD field. That's it.

**Kevin hands this week** — Mercor vs scientific E2E vs Syd.

Rank:
1. Mercor application — highest $/hour, only thing that changes paid_work_established=false, requires only hands + 48h. Do it first, this week, non-negotiable.
2. Syd thin-mouth — 3.8GB VPS running Ollama + nucleus tower is actively harmful (swap thrash, cost, and it invalidates any resource measurement you take). 2-3 hours. Do it second.
3. Willis peer reduce-to-1 — 1 hour, but do it after Syd so you can measure.
4. Scientific E2E — NOT Kevin's hands this week. It's agent work with a Kevin review gate at the end. Kevin should not be doing bioinformatics.
5. Measured soak + $/kWh — blocked until Syd is thin (otherwise you measure the wrong thing).

So: Mercor (day 1), Syd (day 2), Willis peer (day 3), then review probe output (day 5). E2E is not Kevin.

**Acceptance criteria that fail first if we rush the E2E.**

Ranked by probability:
1. "Springs consumed" — fails first and hardest. The wetSpring surface is sparse (whitePaper ingest + sporePrint toml). There is no FASTQ/DADA2 tree. You cannot consume an interface that doesn't exist. This is a near-certain fail unless you write new science code, which is on the DON'T list.
2. "Real dataset E2E" + "reference compare" — fails on reference comparison specifically. Getting a *published* reference number for a public dataset that your pipeline can be compared against requires the dataset to be a benchmark set with known outputs. Random public 16S sets don't have that. You'll end up comparing against your own output, which is circular.
3. "Clean clone build" — fails if topology is unresolved (nest vs clone, submodules, AGPL deps). Very likely if §1 slips.
4. "Isolation negatives" — fails if written after the fact; they'll be written to pass.
5. "Resources" — $/kWh will be reported as unknown or fabricated. Guaranteed fail if rushed.
6. "HUD initiate" — likely partial; the HUD can probably trigger something but end-to-end with artifacts is more work.
7. "AI report assist" — most likely to *pass* but be worthless (prose over numbers). Flag it.
8. "primalSpring" — already known missing; will be reported blocked.

So the top 3: Springs consumed, reference compare, clean clone build.

**Wave K DO NOT list.**

- Do NOT write new DADA2 / taxonomy / PFAS / LC-MS science code inside LiTHIUM.
- Do NOT recreate primalSpring. Declare absent or find it.
- Do NOT count the 521 method names as capability in any acceptance claim.
- Do NOT build a separate frontend for LiTHIUM.
- Do NOT put confidential/client data in before isolation negatives pass.
- Do NOT report $/kWh or any dollar figure without a meter reading. Elapsed_s ≠ cost.
- Do NOT let local AI produce a number. Planning/prose only.
- Do NOT start parallel spring lanes (wet/neural/ground/primal/hot) before the single microbial E2E resolves. Parallelism on an unverified base is 5x the failure.
- Do NOT claim Mercor SWE standing from LiTHIUM bio work.
- Do NOT auto-submit anything. Human authorization per submission.
- Do NOT delete the Willis peer IPs before the reduce-to-1 has been observed stable for 7 days.
- Do NOT add Ollama back to Syd.
- Do NOT let "harvest" mean "copy names into a JSON."
- Do NOT declare DONE on any acceptance criterion without a reproducible command + artifact path.

Let me also make sure I address "reconcile prior advice" explicitly: no speculative DADA2/FASTQ before paid work (still holds, with the nuance above); thin Willis mouth (still deferred, now scheduled); roster honesty (done in B, needs verification).

Let me write this up. Format: the required sections, with tight prose. Use tables sparingly. Be direct. No flattery.

Length: this is a substantive technical review with 7 asks. Should be thorough but not bloated. Maybe 1200-1600 words. Use headers, some bullets, a couple of compact tables.

Let me write.

One more thing on grading — I should give explicit DONE/PARTIAL/BLOCKED/DON'T-YET labels as requested.

A: PARTIAL
B: PARTIAL
C: DONE (honesty cut) / PARTIAL (artifact)

Let me write it out.