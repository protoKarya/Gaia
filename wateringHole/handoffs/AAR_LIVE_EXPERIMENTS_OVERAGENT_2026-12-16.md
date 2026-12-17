# Overagent AAR — pivot to live experiments

16 Dec 2026, afternoon into evening. The morning face note is `AAR_HUD_VITRUVIAN_RINGS_OVERAGENT_2026-12-16.md`. This note is the experiment desk. The served desk hash is in `AAR_NEST_DESK_SWEETGRASS_OVERAGENT_2026-12-16.md`.

The pivot: a Run button executes an instrument and posts that result. A lab with no instrument refuses. The desk does not stamp a dwell score.

## What is live

Static files on Willis `root@170.64.190.68` under `/opt/Gaia/static`. No `gaia-hud` rebuild. No service restart. Cloudflare purge is by full URL. Hard reload is Ctrl+F5 on `https://hud.primals.eco/experiments`.

The desk protein is `experiments-desk.js?v=11`.

| File | SHA-256 | Seat |
|---|---|---|
| `static/js/redox/emitted/experiments-desk.js` | `743fa17290d2ce59791c3d48cf71ea13c3756dcbbde8beb5b88c2024ad9d1dca` | `?v=11` |
| `static/fastq-core.js` | `0ad65ee265f72c4296d3648de63fa278a8d0bc3a1e492b369274bb92cd2ecce8` | fastq-core 3 |
| `static/fastq/ncbi-head.json` | `95b7b9d939e97ad364630e249559c94ae8731552f8ac744fbf060a55f35e7464` | biomeGate BLAST record |
| `static/experiments/suite-wide.json` | `0423b7d781e428b03cac77ec01a0ab56636d1ef9f59200e3dc46a485e69aaa7b` | 1000-wide plot array, 124126 bytes |
| `static/js/redox/emitted/campfire-stories.js` | `6584eddc418e6903f139355835d74c471150c50ac60a51c1702abc5b029c7fea` | bare URL and `?v=98` |

Scripts, not served: `scripts/gaian/ncbi_biomegate_head.py`, `prerun_suite_100.js`, `prerun_suite_wide.js`.

## The instrument chain

1. **Read.** Twenty fixture FASTQ files plus the first 48 reads of `SRR5452557_1`. Twenty of twenty-one parse. The truncated gzip fails. Reader checks 10/10.

2. **Trim and collapse.** A window of 4 bases under mean Phred 20 ends the read. A read stays if at least 50 bases remain. Identical sequences collapse. `uc01` keeps 18 reads as 4 exact variants, top abundance 8. `uc05` keeps 0 of 15. The public head keeps 46 of 48, and those 46 are 46 sequences. The Rust DADA2 error model stays in wetSpring.

3. **Chimera scan.** A sequence is flagged when it is one parent up to a breakpoint and the other parent after it. `uc17`: 4 of 4 flagged, 0 parent flags.

4. **NCBI, on biomeGate.** Both archives were already at `/opt/gaia/fastq/public/`. BLAST 2.16 and `16S_ribosomal_RNA` were installed there. The search is the first 48 reads of each run, local `blastn`, e-value `1e-5`, 32 threads, one top hit. The millions of spots were not walked again.

NCBI names both studies as the bacterial community growing with *Nannochloropsis* sp. CCAP211/78. The run record is the alga: scientific name *Nannochloropsis*, taxid 5748, amplicon, paired. `SRR5452557` lists 12,605,885 spots and average length 602. The file on the seat is read 1, 301 bp. `SRR7760408` lists 11,891,123 spots.

A top hit is a species-rank call only at 97% identity or better and an alignment of at least 250 bp. On the `SRR5452557` head, 43 of 46 kept reads have a top hit and 5 clear that bar:

| Read | Name | Identity | Length | Accession |
|---|---|---:|---:|---|
| 25 | *Parabacteroides distasonis* ATCC 8503 | 99.634% | 273 | NR_074376 |
| 30 | *Streptococcus salivarius* | 100% | 270 | NR_042776 |
| 36 | *Rhodococcus ruber* | 100% | 257 | NR_026185 |
| 38 | *Seohaeicola saemankumensis* | 98.431% | 255 | NR_044437 |
| 42 | *Cereibacter changlensis* JA139 | 100% | 262 | NR_042564 |

Read 1 stays a top hit: *Stanieria cyanosphaera* PCC 7437, NR_102468, 84.337% over 166 bp. The most frequent top-hit label on that head is *Stigonema lichenoides*, 16 reads, and those alignments miss the bar. `SRR7760408` has 48 top hits and 7 species-rank calls. The strongest is *Comamonas testosteroni*, 98.955% over 287 bp, NR_029161. Synthetic fixture motifs stay unassigned.

5. **Suite button.** `lithium-suite` had no instrument, so Run this lab refused and the plots stayed empty. It now counts package files in `/api/lithium`. The live count is 6. Thesis counts 18 present chapters. Pages count 171 (148 science, 23 methodology). The button stays on the desk. Open live face is the link.

## Campfire

The fire was a fixed bar across the top of the desk, `left: 64px; right: 64px`, and the skin rule `width: 100%` stretched it over the suite. It is now a left rail, 220px, top to bottom. `body.exp-desk` is padded 236px. Headless check at 1456×900: the rail holds the campfire text, and Live experiments plus the package cards sit to its right.

## The runs

First pass, `kind: suite-100`. Fifteen labs, 100 runs each, 1,500 heard. Seeds and disorder values were shuffled.

| Lab | Assortment | Span |
|---|---|---|
| Anderson | disorder 1 to 30, five lattice seeds | spacing ratio 0.4344 to 0.5504, mean 0.5040 |
| Gonzales | disorder held at 16, 100 seeds | 0.4819 to 0.5520, mean 0.5195 |
| LTEE | 100 population bootstraps, fitness at generation 50,000 | 1.6123 to 1.7609, mean 1.6910 |
| MolSearch | 100 search seeds on the LEAD descriptors | reward 0.7895 to 0.9306, mean 0.8767 |
| GPS Zenodo, RCL, GPS4Drug | fixture battery, repeated | 1.000, signal-to-noise 43.1335, log2 fold change 3.735 |
| FASTQ pack | the same 21 files | 20 files parsed |
| LiTHIUM suite, thesis, pages | the live catalogs | 6, 18, 171 |
| tideGlass kingdoms | the GPS fixture fraction | 1.000 |

Second pass, `kind: suite-wide`. Ten times that hundred, as a wide array, kept inside the mean ± 2 standard deviations of the first hundred. 15,000 heard. The plot file is `https://hud.primals.eco/static/experiments/suite-wide.json`. The desk draws that array. Dashes mark the band when the width is above zero.

| Lab | Band from the first hundred | The thousand |
|---|---|---|
| Anderson | 0.4395 to 0.5685 | 0.4395 to 0.5586. Nineteen of twenty slices filled. The top slice is empty. |
| Gonzales | 0.4932 to 0.5458 | 0.4933 to 0.5454. Every slice filled. |
| LTEE | 1.6292 to 1.7528 | 1.6293 to 1.7528. Every slice filled. |
| MolSearch | 0.7900 to 0.9633 | 0.7965 to 0.9306. Four slices at the top are empty. The search did not reach 0.963. |
| GPS fixtures and the catalogs | width 0 | a thousand copies of the measured point |

Anderson's grid is disorder crossed with seed, on the 3×6×6 lattice, 8 realizations. Gonzales stays at disorder 16. LTEE refits the power law on population bootstraps and reads fitness at generation 50,000.

The ledger list in `gaia-hud` clamps a request at 500. This wave did not rebuild it. The table still asks for 100 rows. The plots read the static array, so the thousand is what the histogram shows.

## Do not

- Treat HTTP 200, a flat GPS line, or a thousand identical catalog counts as a new measurement. Width zero means the instrument does not move with the seed.
- Call the quality window and the exact collapse a DADA2 error model.
- Call a 16S top hit a species when identity is under 97% or the alignment is under 250 bp.
- Assign a genus to the synthetic FASTQ motifs.
- Rebuild `gaia-hud` to publish these static files.
- Open `/senses` in the IDE browser.
- Treat the desk hash in the table above as the live file. The nest note has the hash that is served.

## Next over-agent

The empty top of the Anderson band and the empty top of the MolSearch band are ceilings of those instruments on this lattice and this LEAD search. Filling them means a larger lattice or a longer search, and a new band computed from that run. The first hundred remains the reference that set today's band.
