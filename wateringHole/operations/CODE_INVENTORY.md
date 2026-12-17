# Code inventory

**When:** 2 December 2026
**Where:** `C:\Development\FORGE`, every living checkout
**Why:** The next redox wave should land on the mass, not on a small shelf.

Counted: `.rs`, `.py`, `.css`, `.html`. A line is a newline. Volume is bytes on disk. Skipped: `.git`, `target`, `node_modules`, `__pycache__`, `venv`, `dist`. `ingested/` is the fossil body already inside a parent. The focus numbers below leave that out.

## The whole forge

| Kind | Living files | Living lines | Living volume | Fossil files already inside a parent |
|------|-------------:|-------------:|--------------:|-------------------------------------:|
| `.rs` | 19,946 | 5,482,666 | 183 MB | 312 files, 79,403 lines |
| `.py` | 1,312 | 318,506 | 11.6 MB | 36 files, 7,685 lines |
| `.html` | 1,778 | 445,799 | 50.3 MB | 41 files, 1,608 lines |
| `.css` | 57 | 13,053 | 0.45 MB | 5 files, 1,198 lines |

Rust is the mass. CSS is not a wave.

## Living lines by org

| Org | `.rs` lines | `.py` lines | `.html` lines | `.css` lines |
|-----|------------:|------------:|--------------:|-------------:|
| ecoPrimals | 3,690,788 | 60,392 | 248,919 | 3,852 |
| syntheticChemistry | 1,406,187 | 121,647 | 3,198 | 0 |
| protoKarya | 373,407 | 114,702 | 89,976 | 3,966 |
| amicusContra | 0 | 18,553 | 2,758 | 1,680 |
| sporeGarden | 8,744 | 776 | 391 | 1,620 |
| defendDetroit | 3,540 | 2,436 | 100,557 | 1,935 |

## Where the rust sits

These twelve repos are the rust volume. Lines are living lines.

| Repo | Files | Lines | Volume |
|------|------:|------:|-------:|
| `ecoPrimals/toadStool` | 2,900 | 718,846 | 23.0 MB |
| `ecoPrimals/bearDog` | 2,007 | 541,164 | 17.2 MB |
| `ecoPrimals/songBird` | 1,776 | 480,197 | 15.9 MB |
| `ecoPrimals/nestGate` | 1,668 | 413,728 | 12.9 MB |
| `syntheticChemistry/hotSpring` | 1,361 | 394,371 | 14.0 MB |
| `syntheticChemistry/wetSpring` | 1,136 | 367,391 | 13.2 MB |
| `ecoPrimals/biomeOS` | 1,440 | 323,480 | 10.4 MB |
| `ecoPrimals/barraCuda` | 1,222 | 297,180 | 9.7 MB |
| `ecoPrimals/petalTongue` | 979 | 238,329 | 7.5 MB |
| `ecoPrimals/squirrel` | 636 | 196,571 | 6.3 MB |
| `protoKarya/amoeba` | 339 | 187,682 | 8.5 MB |
| `syntheticChemistry/neuralSpring` | 577 | 164,912 | 5.5 MB |

`toadStool`, `bearDog`, `songBird`, and `nestGate` together are 2,153,935 lines. That is 39% of the living rust.

## Where the other kinds sit

Python, by living lines:

| Repo | Files | Lines |
|------|------:|------:|
| `ecoPrimals/hud` | 142 | 48,031 |
| `protoKarya/Gaia` | 334 | 47,952 |
| `protoKarya/sporePrint` | 135 | 45,696 |
| `syntheticChemistry/hotSpring` | 77 | 24,670 |
| `syntheticChemistry/neuralSpring` | 95 | 24,483 |
| `syntheticChemistry/airSpring` | 76 | 23,562 |

HTML, by living lines:

| Repo | Files | Lines | Volume |
|------|------:|------:|-------:|
| `ecoPrimals/hud` | 915 | 219,015 | 31.6 MB |
| `defendDetroit/publicRecord` | 451 | 97,285 | 11.4 MB |
| `protoKarya/Gaia` | 215 | 87,345 | 4.7 MB |
| `ecoPrimals/wateringHole` | 76 | 14,804 | 1.1 MB |

CSS never piles up. The largest shelves are Gaia (9 files, 2,218 lines) and hud (14 files, 2,208 lines).

## Long files

The longest rust files are inside `protoKarya/amoeba`, the RustDesk fork. Fifteen of them are over 1,800 lines. The longest is `src/server/connection.rs` at 7,876 lines. A wave spent inside that fork is a fork wave.

The same spring file is checked out three times:

| Lines | Copies |
|------:|--------|
| 3,529 | `syntheticChemistry/hotSpring/control/plumed_nest/nest-validate/src/main.rs`, and the same path under `ecoPrimals/hud/site/public/sporeprint/commons/` and `protoKarya/sporePrint/static/commons/` |
| 1,846 | `syntheticChemistry/benchScale/src/io_surface/stone_book.rs`, and the same path under hud and sporePrint |

Other long files that are one body:

| Lines | File |
|------:|------|
| 3,730 | `protoKarya/Gaia/static/senses.html` |
| 3,547 | `ecoPrimals/hud/site/public/publications/science-2026-10-26.html` |
| 2,879 | `protoKarya/cellMembrane/deploy/golgi/scripts/scan_sweep_sort.py` |
| 2,875 | `ecoPrimals/hud/site/public/neutron/core.html` |
| 2,869 | `ecoPrimals/hud/site/public/core/index.html` |
| 2,059 | `ecoPrimals/petalTongue/crates/spore-words/src/wordlist.rs` |
| 1,921 | `ecoPrimals/songBird/crates/songbird-http-client/src/lineage.rs` |

`Gaia/hud/site/public/index.html` and `ecoPrimals/hud/site/public/index.html` are the same length, 1,936 and 1,938 lines.

## Where the next wave pays

1. The four heavy primals: `toadStool`, `bearDog`, `songBird`, `nestGate`.
2. The three heavy springs: `hotSpring`, `wetSpring`, `neuralSpring`.
3. The copied nests. One `main.rs` and one `stone_book.rs` should have one home before anyone rewrites them in three trees.
4. Python on `hud`, `Gaia`, and `sporePrint`. The one long script is `cellMembrane` `scan_sweep_sort.py`.
5. HTML on `hud`, then the twin pages in Gaia. CSS does not need a wave.
6. `sporeGarden` is 8,744 rust lines. The growth bench is not where the mass is.

## Nucleus, 2 December 2026

The order after this census was to evolve non-Rust into Rust, using the primals, and to nucleate on a 20% reduction. `sporeGarden/footPrint` stays TypeScript. That is rustScript. It was not touched.

Exact copies of one another were only 74,882 lines, 7.78% of the non-Rust base. The rest of the cut is shed skin: a rendered library the HUD was carrying, and Python the springs had already replaced.

Non-Rust base, outside footPrint, skipping `ingested/` and build dirs: 962,369 lines in 3,645 files (`.py`, `.js`, `.mjs`, `.css`, `.html`).

| What left | Lines | Why it was safe |
|-----------|------:|-----------------|
| `ecoPrimals/hud/site/public/sporeprint/` HTML, Python, JS, CSS | 175,466 | A digested copy. Articles live in `protoKarya/sporePrint` content. A one-page pointer remains. Rust files in that tree were left. |
| `protoKarya/sporePrint/static/commons/` Python that already exists at the same path under `syntheticChemistry/` | 29,648 | 96 scripts. The spring copy is the one that evolves, next to the barracuda Rust. 22 commons scripts with no spring home stayed. |

Removed 821 files, 205,114 lines. That is 21.31% of the base. The pointer page that replaced the mirror is a handful of lines and is not in that count.

What stayed, on purpose:

- footPrint TypeScript.
- Spring `control/` Python. That is the paper baseline. `airSpring` `control/fao56/penman_monteith.py` is the FAO-56 check, and `cross_validate.py` still imports it. The Rust twin is `barracuda/src/eco/evapotranspiration/penman_monteith.rs`. Retire a baseline only after the Rust tests cover the paper checks.
- Living HUD JS under `ecoPrimals/hud/site/public/js` (314 files, 138,988 lines). `gaia-globe-core.js` is behavior, not a mirror.
- Unique pages in `protoKarya/Gaia/hud`. Only 8 of those files matched the hud repo byte for byte. The other 21 are their own pages.
- `publicRecord` evidence HTML.
- Per-site CSS and JS that happen to share bytes with another site. Each site serves its own path.
- Package `__init__.py` files. An empty init is not a duplicate.

The nucleus for the next wave is the spring Python that already has a Rust twin, starting with the FAO-56 path in airSpring, then `cellMembrane` `scan_sweep_sort.py`. Do not count another HTML deletion as a port.

## Evolution, 2 December 2026

Same rules as the morning census: living checkouts, `ingested/` and build directories out, footPrint TypeScript left out of the non-Rust base. A generated Zola `public/` was built and then removed; it is gitignored and is not in these lines.

| Kind | Morning lines | After the nucleus | Change |
|------|-------------:|------------------:|-------:|
| `.rs` | 5,482,666 | 5,450,752 | −31,914 |
| `.py` | 318,506 | 248,084 | −70,422 |
| `.js` | 186,696 | 183,492 | −3,204 |
| `.html` | 445,799 | 313,272 | −132,527 |
| `.css` | 13,053 | 11,316 | −1,737 |
| non-Rust base | 962,369 | 757,266 | −21.31% |

The Rust drop is the second pass on the copied nests. 24 files, 15,957 lines, sat in both `ecoPrimals/hud/site/public/sporeprint/commons/` and `protoKarya/sporePrint/static/commons/` at the same path the spring already owns. The byte-identical HUD copies and the stale sporePrint copies are gone. 31 Rust files in each commons tree have no spring path. Those stayed.

footPrint is still TypeScript: 167 files, 26,562 lines.

What the second pass did not retire:

- FAO-56. `daily_et0` locks Example 18 (Uccle, 3.88 mm/day) at a tolerance of 0.25. The paper check in `control/fao56/benchmark_fao56.json` is 0.10. Examples 17 (Bangkok, monthly, soil heat flux 0.14) and 20 (Lyon, missing data) are not `daily_et0`. The Python baseline still runs all three, and `scripts/cross_validate.py` still imports it. The airSpring workspace path is `ecoPrimals/toadStool`. `gardens/` was the old folder name for what is now an org. A crate path is `FORGE/<org>/<repo>`.
- `protoKarya/cellMembrane/deploy/golgi/scripts/scan_sweep_sort.py` is still the runner. The fleet ladder is now `cellmembrane_types::classify_fleet`. Eighteen branches, the ten-mark score, and the clean-response table are locked by `fleet::sort` tests. `blame_ratio` is not a mark. The Python still reads the antibody file and writes `fleet-sort.json`.
- `protoKarya/rustChip` was carrying a second `akida-chip` and ten driver modules that matched `ecoPrimals/toadStool` byte for byte. The fork now depends on the primal for those. The driver modules that have diverged stay in the fork.
- Living HUD JavaScript under `site/public/js`.

The layer model is unchanged. Primals provide, springs prove, gardens are what a person uses, the fossil record is how we got here. The May garden names `esotericWebb`, `blueFish`, `helixVision`, and `initioChem` now live inside their parents. The placement to clone is `foundations/REPO_FAMILY_TREE.md`. `sporeGarden` is the growth bench. `protoKarya` is the later line.

## CSS and HTML, the next redox

These two are the target, and they go into Rust through petalTongue. `publicRecord` HTML is the evidence shelf and stays. footPrint CSS stays with its TypeScript.

| Repo | HTML lines | CSS lines |
|------|----------:|----------:|
| `defendDetroit/publicRecord` | 97,285 | 1,351 |
| `protoKarya/Gaia` | 87,345 | 2,218 |
| `ecoPrimals/hud` | 86,879 | 2,091 |
| `ecoPrimals/wateringHole` | 14,804 | 1,570 |
| `ecoPrimals/nestgate.io` | 9,330 | 74 |

nestgate.io is the face we start with. petalTongue `nestgate_faces()` emits the four tube pages (`index`, `signal`, `atlas`, `tube`). Senses and paintings stay snapshot bodies. The hoist script that had been pasted into every page is one file, `static/js/gaia-hoist.js`. The sheet on the Pages site remains `senses-redox.css`, owned by `nestgate_css()`. Gaia's `senses-redox.css` is a different sheet, the trefoil chrome, and is the next one.

## Three file types, 2 December 2026

The taxonomy now names the destination. Living files are `.rs`, rustScript, and `.md`. The shelves above are the work, not a fourth type.

| Shelf | Destination |
|-------|-------------|
| CSS and HTML on Gaia, hud, nestgate.io, wateringHole | Markdown. petalTongue renders it live. |
| `defendDetroit/publicRecord` HTML | A fossil of filed pages. Not a living face. Stays until the record is written as markdown. |
| Python and JavaScript | The `ecoPrimals` primal that owns the domain. |
| What does not compress into a primal | rustScript. Tighter than TypeScript. footPrint already consumes `@protokarya/rustscript`. The package sibling is not in this forge checkout. |
## The graph pack, 2 December 2026

`defendDetroit/publicRecord/site/static/graph.json` was 46,095,472 bytes. The same short note was stored on 87,076 proximity edges, and six citation names were stored again on almost every edge. The file is now pack 1: a string dictionary plus `-(index + 1)` for each string value. Numbers, booleans, and null stay numbers. 19,682,168 bytes. The dictionary holds 50,607 strings. Expanding the pack matches the old document. The adjacency list is not a pure projection of the edges (2,693 sources differ), so it stayed inside the pack.

`rhizo_crypt_core::expand_pack` is the law. The two page readers (`squirrel.js`, `investigation-game.js`) expand before they count. `site/public/search_index.en.js` is a Zola build under a gitignored `public/` and was not in the repo.

sporePrint markdown and whitePaper markdown share no hash. sporePrint has no internal copy. whitePaper had 74 letters filed twice (the contact folder and again under `briefs/`, `correspondence/`, or `whitePaper_RootPulse/`). The second path is a one-line pointer at the letter that stays. That shelf is 606,254 bytes smaller. The essays that exist once stayed. They are already markdown.

## More redox, 2 December 2026

The HUD sporeprint path still held 249 files after the nucleus (26.8 MB): commons nests, atom.xml, wasm. Only the pointer `site/public/sporeprint/index.html` remains. `sporeprint-main.css` matched `main.css` and was unused; it is gone.

`tuebor-flat`, `clutch-flat`, and `lansing-flat` left the wateringHole desk (about 24.6 MB of Zola exports). The living case shelves are defendDetroit/tuebor and amicusContra. `foundations/FLAT_SITES.md` names them. Gaia kept a lean `wateringHole/` with those three flats, `vault/`, and a README pointing at ecoPrimals/wateringHole. Search indexes and atom feeds were stripped from the Gaia flats. Nested desk copy: 2,287 files removed from Gaia.

`bingo-klein.json` is pack 1: 1,852,860 → 1,326,339 bytes.

## Keep pushing, 2 December 2026

`compute-sharing` had `loamspine` and `skunkbat` blobs in the desk (7.6 MB). Gone. Checksums stay; binaries ship from the depot.

HUD `feed.xml` had 3,727 items (2.26 MB). It now keeps the newest 100 (63 KB). `site/public/api/graph.json` is pack 1: 518,168 → 317,595.

Gaia nested `hud/` is gone. Eastgate-only faces moved to `eastgate-hud-live.html` and `static/js/eastgate/`. The living HUD is ecoPrimals/hud.

`defendDetroit/detroit` is a pointer at publicRecord. Duplicate JS left; `network-graph-layout.js` moved into publicRecord.

Exact copies removed: Gaia/sporePrint suncloud page, Gaia pixel-tour-server nests, Gaia phase1 membrane-lens, three plumed archive copies of `FES_from_Reweighting.py` (reference stays).

## Mix and size law, 2 December 2026

Living code lines (skip `.git`, `target`, `node_modules`, `ingested`, `fossilRecord`, generated `public`):

| Kind | Files | Lines | Share of code |
|------|------:|------:|--------------:|
| `.rs` | 19,504 | 5,301,501 | **89.00%** |
| `.ts` | 168 | 26,805 | 0.45% |
| other (`.py` `.js` `.mjs` `.css` `.html`) | 2,286 | 628,277 | 10.55% |

Not 80/20. Rust is already past eighty. TypeScript is a thin footPrint shelf, not a fifth of the forge. Other code is the redox still open. Markdown is 7,234 files / 1,561,610 lines and is not in the code mix.

Size law (also in the taxonomy): **100 to 1000 lines**. Over 1000, even for `.md`, becomes a bound book of pages. Under 100 amalgamates or gets pruned (covers and `index.md` may stay short). First bind wave: **94** fat markdown files → **255** pages.

## FORGE face on nestgate.io

Org layers are live at the single nestgate home: `https://ecoprimals.github.io/nestgate.io/forge/`. sporePrint's single home is `https://protokarya.github.io/sporePrint/`. Painted brand hostnames are visits. Law: `foundations/SINGLE_HOME.md` — older origin wins history, always learns from newer, one home. Canon: `REPO_FAMILY_TREE`, `FORGE_MIRRORS`. GitHub living repos match local (48). Willis stays another agent's forge.
