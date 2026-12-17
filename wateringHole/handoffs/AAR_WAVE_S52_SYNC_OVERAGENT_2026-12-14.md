# Overagent handoff — Waves S.5.2, S.5.3, sync, and HUD restart

14 Dec 2026, evening. Measured again at the close of this pass. Do not reopen a closed measurement. Do not treat a source file, a page, or an HTTP 200 as a passing experiment.

Earlier same-day records, already on the branch: `AAR_WAVE_S_2026-12-14.md`, `AAR_WAVE_S1_SURFACE_2026-12-14.md`, `AAR_WAVE_S1_LAN1_2026-12-14.md`, `AAR_WAVE_S2_2026-12-14.md`, `AAR_WAVE_S3_2026-12-14.md`, `AAR_WAVE_S31_2026-12-14.md`, `AAR_WAVE_S_MEMBRANE_2026-12-14.md`, `AAR_WAVE_S4_ATLAS_2026-12-14.md`, `AAR_WAVE_S41_2026-12-14.md`, `AAR_WAVE_S_CALIBRATION_2026-12-14.md`, `AAR_WAVE_S52_S53_2026-12-14.md`.

## Tips, as of this check

| Tree | Branch | Commit |
|---|---|---|
| Gaia | `northgate/redox-living-mesh-2026-11-29` | `a173fa8e5` |
| footPrint | `orrery-onto-main` (public entry is `main` `75595da`) | `ede3d9e` |
| sporePrint | `main` | `9347be5` |
| lithoSpore | `main` | `3cd2677` |
| groundSpring | `main` | `cddc855` |
| wetSpring | `main` | `d4c0c0a` |
| petalTongue | `main` | `15a52a3` |
| LiTHIUM | `main` | `de3f41b` |

Gaia `a173fa8e5` is on GitHub `protoKarya/Gaia` and the eastGate forge. `forge-103` was not pushed. The house sporePrint URL is a read-only mirror and returned 403. Pages deployed from GitHub: run `49415325663` completed success.

lithoSpore had been archived. It was unarchived so `3cd2677` could land on `protoKarya/lithoSpore`.

## Live, re-checked

| URL | Result |
|---|---|
| `https://footprint.primals.eco/footprint/` | 200, 4,985 bytes, static membrane |
| `https://footprint.primals.eco/footprint/harvest.html` | 200, 8,129 bytes |
| `https://footprint.primals.eco/footprint/gis.html` | still the previous full GIS, 10,653 bytes |
| `http://192.168.4.114:8096/footprint/harvest.html` | 200, 8,129 bytes |
| `https://primals.eco/static/does-not-exist-s53.js` | 404, body `/* missing */`, 14 bytes |
| `https://primals.eco/` | 200, 24,933 bytes |

Willis `gaia-hud.service` was restarted after the new static-pie musl binary replaced `/opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud`. The previous binary is `gaia-hud.bak-s53`. The service was active after the restart. The chair was not rebooted. barraCuda was not restarted.

## Inventories that stay separate

- 606 live `validate_*.rs` sources under `gardens/springs`, excluding `target`.
- 319 fossil validator sources, all under wetSpring `fossilRecord`.
- 489 method-name keys.
- 97 method-name keys that occur more than once.
- 247 declared Spring capability entries: airSpring 57, wetSpring 54, neuralSpring 51, ludoSpring 33, hotSpring local 20, healthSpring 16, groundSpring 16.

groundSpring and hotSpring have niche modules. They do not have a file named `niche.rs`. A repeated method name is not a second implementation. A validator source is not a passing experiment.

## What executed

- `validate_ltee_fitness` against `benchmark_ltee_fitness.json`: `TOTAL: 10/10 PASS, 0/10 FAIL`. The fixture is synthetic, 3,331 bytes, from published Wiser 2013 parameters. Power-law won AIC and BIC. Jackknife SE(b) stayed inside the fixture bound. The same seed repeated. The optional dependency resolves as package `primal-bingocube-nautilus`. The other four LTEE modules were not run. The pseudoSpore archive is absent, so the package stays pending.
- NestGate `content.put` then `content.get` on the service that was already running. FAO-56 receipt, 1,612 bytes. BLAKE3 `b4dac017796b970f5047b5b42635443a27bd4be691d1788013a806727cc1d227`. `stored` true. `deduplicated` false. `health.liveness` answered on the same connection first. `content.get` returned the same 1,612 bytes.
- `upsert_registry` offline tests: one pass and one pending write PARTIAL. Two passes write COMPLETE. The stored CompChem row is PARTIAL, 7 of 8. The CompChem tar is not in the lithoSpore directory, so the package was not re-ingested.
- SU(3) package stays the recorded groups: beta scan 6/6, dual GPU 3/3, scaling 6/6. Those checks were not re-run. `su3.html` is the static table.

## What was not executed

- `validate_cross_spring_s62`. Its header requires `--features gpu`. A barraCuda server was already resident. The shader map is a lineage.
- The five drug-repurposing fossil bins. Live successors are `ops::transe_score_f64`, the drug IPC handler, and the experiment scenarios `exp_matrix_pharmacophenomics`, `exp_knowledge_graph_embedding`, and `exp_metalforge_drug_repurposing`. They were not re-run. They are not a clinical recommendation.
- petalTongue `render_grammar` / `render_binding_svg` for the LTEE table. The HTML table is the representation.
- DAG insertion, ledger write, signature, witness, braid, and replication for the FAO receipt.
- `primalspring registry --check`.
- Akida. westGate and LAN 2 were not probed.

## Canonical sources, left in place

Do not add another capability registry. Declarations already live in each primal `config/capability_registry.toml`, plus Rust `CAPABILITIES` arrays where those exist. Counts from the sweep: biomeOS 465 `method =` translation rows, toadStool 127, barraCuda 111, nestGate 106, songBird 84, petalTongue 63, loamSpine 55 registry and 35 Rust, sweetGrass 50 and 50, squirrel 42 and 42, rhizoCrypt 42, skunkBat 39 and 4, esotericWebb 28, coralReef 18, swarmVine 12, primalSpring 113 `methods` arrays. biomeOS rows are routing translations.

`content.put` and `content.get` are `nestgate-rpc` `content_handlers/cas.rs`. The hash is `blake3::hash(data).to_hex()`.

## Public surfaces

Static, no script, no private address: `harvest.html`, `primal.html`, `nestgate-cas.html`, `ltee-recorded.html`, `su3.html`. They are on the Willis docroot and the biomeGate docroot. `index.html` on both mouths is the membrane. `gis.html` was left as the previous full client.

sporePrint gallery: CompChem PARTIAL 7/8, LTEE row records the synthetic 10/10, FAO section records the NestGate retrieval. Historical `config.toml` totals dated 2026-09-27 stay a snapshot (`papers_reproduced = "175+"`, `content_pages = 338`). Do not propagate an unconfirmed 905-paper or 26-domain claim. Science pages excluding the index: 149. sporePrint HEAD for that count is `ca9afa8` plus the gallery commit `9347be5`.

The Jupiter orrery client is on `orrery-onto-main` at `ede3d9e`. It is not the public membrane.

## Desk clean

The Gaia commit `a28b4907a` absorbed the waiting HUD sources, static petals, and gut stamps. Ignored and still on the nest: financial files, client workspaces, `wateringHole/commercial`, engine weights, CUDA redistributables, FramePort binaries, `data/gut/_ws_nest`, and the gardens junctions back into this tree.

`gardens/infra/wateringHole` is still dirty. `vault/westgate_api_keys.json` is in that diff. Do not commit it.

## Do not redo

- FAO-56 reports 005.715 / 003.880 / 004.560, Python 64/64, receipt hash above. Historical Eq. 6 offset 273.15 stays. Published offset 273.0 stays. Radiation 273.16 stays. Hamon 273.3 stays.
- NestGate round trip above. Do not create another CAS.
- LTEE 10/10 on the synthetic fixture. Do not mark the five-module package complete.
- CompChem PARTIAL. Do not set COMPLETE while module 8 is pending and the tar is absent.
- The HUD 404. Missing javascript now returns 404. Do not restore the fly-shell fallthrough.
- Do not reboot the chair to "pick up" this HUD. The Willis service is already the new binary.
