# Inventory · experiment JS → RNA and the HUD brick

2026-12-16. The live desk is unchanged. This pass puts each instrument's source where the house keeps it.

## Where each file lives now

| What runs | RNA | Brick | Note |
|---|---|---|---|
| `/static/js/redox/emitted/experiments-desk.js?v=11` | `static/rustscript/src/petals/experiments-desk.ts` | `primals/gaia-hud-rs/src/experiment_lab.rs` serves the page | Already a petal. Band layer paints `suite-band.json`. |
| `/static/fastq-core.js` | `petals/fastq-core.ts` | `desk_instruments.rs` — quality window, exact collapse, chimera-like, Shannon of counts | New petal. Body matches the served file. Self-check 10/10. |
| `/static/gps-core.js` | `petals/gps-core.ts` | stays the fixture petal | New petal. Self-check 14/14. No Cell/LINCS refit. |
| `/static/molsearch-core.js` | `petals/molsearch-core.ts` | stays the fixture petal | New petal. Self-check 8/8. Seeded MCTS on LEAD. |
| `/static/anderson-core.js` | `petals/anderson-core.ts` | `anderson_qs.rs` is the separate QS face, not this lattice | Petal body now matches the served file, including the CSV comment. |
| `/static/ltee-core.js` | `petals/ltee-core.ts` | — | Byte-identical to `emitted/ltee-core.js`. Desk loads the static copy. |
| `/static/experiments/suite-band.json` | `petals/suite-band.ts` | `desk_instruments.rs` `band_read` | Snapshot the desk paints. The rule is the twenty-slice read. |
| `scripts/gaian/prerun_suite_100.js` | — | — | The runner that posted the first hundred. It stays the runner. |
| `scripts/gaian/prerun_suite_wide.js` | `suite-band.ts` holds the slice rule | `inside_band` / `band_read` | The runner that posted the thousand. It stays the runner. |
| `scripts/gaian/ncbi_biomegate_head.py` | — | blastn on biomeGate | Not a browser core. The desk reads `/static/fastq/ncbi-head.json`. |

Campfire rail is already `petals/campfire-stories.ts`, emitted.

## Not the desk file

`static/js/redox/emitted/anderson-core.js` is an amalgam emit. The desk and the worker load `/static/anderson-core.js`. These cores are classic files on purpose: a worker and Node have no amalgam bus, so `emit-protein` must not wrap them.

## Checks

- Node: fastq 10/10, GPS 14/14, MolSearch 8/8, suite-band hole fixture ok.
- `cargo test --bin gaia-hud desk_instruments`: 5 passed (trim to 59, collapse unassigned, chimera-like, Shannon of 2 and 1, one hole and one peak).
- gaia-hud was not rebuilt and was not restarted. The public desk still runs the served JavaScript.
