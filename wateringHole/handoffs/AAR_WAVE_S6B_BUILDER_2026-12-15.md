# AAR — Wave S.6-B builder

Date: 2026-12-15. No commit, no push, no deploy, no service restart.

ChatGPT keeps representation, sporePrint content, and instrument source. This record is publication topology, the LTEE asset path, the existing registry, and the provenance stages that were not called.

## Publication topology

Two publishers are live.

| Mouth | What answered | Revision |
|---|---|---|
| `https://protokarya.github.io/sporePrint/` | GitHub Pages. Zola 0.22.1 from `.github/workflows/deploy.yml`, on push to `sporePrint` `main`. | Deploy `49415325663` succeeded 2026-12-14T23:03:36Z for `9347be5` ("Record gallery status from the packages that are actually on disk.") |
| `https://sporeprint.primals.eco/` | Willis `gaia-hud` on `127.0.0.1:8095`, `--repo /opt/Gaia`. Hosts beginning `sporeprint` read `sporePrint/public` first (`primals/gaia-hud-rs/src/static_fs.rs`). | Those HTML files are dated 2026-11-04. |
| `https://primals.eco/lab/...` | Same Willis HUD, without the sporePrint root. | The three lab URLs below are HTTP 404 on this host. |
| `https://hud.primals.eco/` | Willis HUD. | `/ltee` is a 1,460-byte page, a different document from `primals.eco/ltee`. |

The eastGate dromedary config still names `gaia.home:8443` (the Python gate) as the upstream for `primals.eco` and `sporeprint.primals.eco`. That upstream is not the public origin. Loopback sizes on Willis match the public pages. The Python gate on eastGate returns HTTP 404 JSON for the FAO notebook and HTTP 200 for the CSV.

Measured 2026-12-15:

| URL | Result |
|---|---|
| Pages FAO notebook | HTTP 200, 109,870 bytes. Contains `64/64` and `273.15`. |
| sporeprint.primals.eco FAO notebook | HTTP 200, 62,309 bytes. Contains neither marker. |
| Willis loopback, same path | HTTP 200, 61,942 bytes. `64/64` count 0. |
| Pages CompChem | HTTP 200, 27,123 bytes. Contains `PARTIAL` and `COMPLETE`. |
| sporeprint.primals.eco CompChem | HTTP 200, 32,318 bytes. `COMPLETE` only. |
| Willis loopback CompChem | HTTP 200, 31,951 bytes. `PARTIAL` 0, `COMPLETE` 1, `7 of 8` 1. |
| Pages provenance dashboard | HTTP 200, 28,432 bytes. Contains the NestGate receipt digest. |
| sporeprint.primals.eco provenance | HTTP 200, 34,428 bytes. Digest absent. `COMPLETE` is the older seven-stage banner. |
| `primals.eco` copies of those three lab paths | HTTP 404. |

The public body is 367 bytes longer than the Willis loopback body on the FAO, CompChem, and LTEE pages. The scientific markers agree with Willis. `sporePrint` `HEAD` is `9347be5`. `content/lab/provenance-dashboard.md` is dirty in the working tree and already contains the digest at `HEAD`, which is why Pages has it. The sovereign tree was not rebuilt from that commit.

Cause: GitHub Actions publishes the current Zola build. The sovereign host still serves the 2026-11-04 `sporePrint/public` tree through Willis HUD. They are not the same artifact.

## LTEE asset

The instrument at `https://primals.eco/ltee` is HTTP 200, 40,748 bytes, title "Fit Lenski's long-term evolution experiment in your browser". It loads `/static/ltee-core.js` (HTTP 200, 19,736 bytes) and asks for `/static/ltee-data/Concatenated.LTEE.data.all.csv`.

That CSV URL is HTTP 404 on `primals.eco`. Willis loopback returns HTTP 404, `text/html`, and the title names the requested path as `/static/ltee-data/concatenated.ltee.data.all.csv`.

The file is on disk and readable by the `gaia` user:

- Chair: `N:\Gaia\static\ltee-data\Concatenated.LTEE.data.all.csv`, 68,275 bytes, MD5 `295cae6114ea687b2b140935c71ccebc`.
- Willis: same path under `/opt/Gaia/static`, same size, same MD5, dated 2026-11-27.
- eastGate: `/opt/Gaia/static/ltee-data/Concatenated.LTEE.data.all.csv`, 68,275 bytes.

`clip_path` in `primals/gaia-hud-rs/src/nest_unify.rs` lowercases every path segment before lookup. The Linux file name keeps its capitals, so the folded lookup misses it. The dataset was not modified. `hud.primals.eco` returns HTTP 200 HTML for the same CSV URL, 11,413 bytes, which is not the file.

## Registry

The existing checker is `primalSpring/ecoPrimal/src/bin/primalspring/registry_lint.rs`, documented in `primalSpring/config/capability_registry.toml` as `primalspring registry --check source|graphs|all`. It compares quoted method strings in Rust and graph TOML with that file. It does not create a second registry.

It did not run. The `primalspring_unibin` crate still fails to compile: `s_tower_stress_uds_hop_cost.rs` includes `../../../../../../primals/songBird/src/benchmark.rs`. That sixth `..` does not exist. The file is present at five levels up. The declaration file, read with the linter's own string rule and not executed as the linter, contains 580 unique method strings. That count is declared, not validated.

## Provenance

Preserved, not repeated: NestGate `content.put` / `content.get` of the 1,612-byte FAO-56 receipt, digest `b4dac017796b970f5047b5b42635443a27bd4be691d1788013a806727cc1d227`. rhizoCrypt session `01a276eb-74cb-7873-af11-bf72325c1654`, vertex `c3c33e434c5310e8a691a37204f0ab172a9c33fcaaf39b3b5716fa2b9f80cb95`. sweetGrass braid for that digest, `ledger_commit` null, witness `wave-s6` at 2026-12-14T23:38:16Z.

The remaining stages are already drawn, and they were not called.

- `primals/biomeOS/graphs/rootpulse_commit.toml` and `provenance_pipeline.toml` both require `${SESSION_ID}`, `${SPINE_ID}`, `${FAMILY_ID}`, and `${AGENT_DID}`.
- Order in `rootpulse_commit`: rhizoCrypt `dag.dehydration.trigger`, BearDog `crypto.sign` with `message`, NestGate `storage.store`, loamSpine `session.commit` with `spine_id`, `session_id`, `session_hash`, `committer`, then sweetGrass `braid.create`.
- `provenance_pipeline.toml` uses the same sign, `storage.store`, `session.commit`, and `braid.create` sequence. Its graph comment says dehydration, then permanence, then attribution.
- `content.replicate` needs a target gate. No target was authorized.

No `session.commit`, `crypto.sign`, or `content.replicate` was sent.

## Node and hardware, observed this turn

| Seat | State |
|---|---|
| Chair Ollama `127.0.0.1:11434` | Answered. Version `0.40.21`. Available. No generation was requested. |
| Chair RTX 5090 | Observed 2% utilization, 2,808 MiB of 32,607 MiB. No model was loaded for this wave. |
| biomeGate `:11434` | Answered `/api/tags` with 15 model names. Catalog available. None were executed. |
| eastGate Python gate `:8443` `/pulse` | Answered. `uptime_secs` 231986. Liveness only. |
| eastGate barracuda | Still pid 1886, the musl `barracuda` server. Not restarted. |
| Akida | Not touched. |

Advertised, observed, available, authorized, executed, and validated stay separate. A tags list is available. A pulse is observed liveness. Neither is an executed or validated scientific run.

## Files changed

- This handoff: `wateringHole/handoffs/AAR_WAVE_S6B_BUILDER_2026-12-15.md`.
- Scratch probes under `N:\wave-s-work\`: `s6b_pub_probe.py`, `s6b_ltee_url.py`, `s6b_east_probe.sh`, `s6b_registry_count.py`.

No sporePrint content, FootPrint, vault, or dataset file was edited.

## Awaiting authorization

- Rebuild or copy the current Zola `public/` onto the Willis `sporePrint/public` tree, if the sovereign host should match Pages.
- A case-preserving static lookup, or a lowercase alias, so the existing LTEE CSV is the object `/ltee` already requests.
- `primalspring registry --check` after the include path compiles. Not a new registry.
- loamSpine `session.commit`, BearDog `crypto.sign`, and `content.replicate` only when a spine id, family id, committer, and replication target are chosen.

## Contract for the representation seat

Use Pages as the current sporePrint publication. Use `sporeprint.primals.eco` as the 2026-11-04 sovereign paint. The CompChem `COMPLETE` line on that paint is the old row. The gallery source and Pages say the stored package is PARTIAL, 7 of 8. The FAO notebook's `64/64` and `273.15` notes, and the provenance receipt digest, are on Pages and in `sporePrint` `9347be5`. They are not on the sovereign paint. The LTEE calculation script is public. The experimental CSV is present and unchanged, and the public GET for it is a case-folded miss.
