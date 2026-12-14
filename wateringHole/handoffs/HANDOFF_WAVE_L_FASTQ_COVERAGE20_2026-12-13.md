# HANDOFF — FASTQ resources ≈20%+ use-case coverage · 2026-12-13

## Verdict

Local FASTQ resources cover **20/20 (100%)**.

UC19 calls wetSpring `denoise` (4 ASVs, 18/18 reads kept). UC20 calls wetSpring `unifrac_distance_matrix` (identical pair 0, disjoint 0.714).

The same pack is on the nest and on biomeGate at `/opt/gaia/fastq` (fixtures plus both public runs, byte-exact). One face: `lithium fastq status` and `GET /api/fastq-coverage`.

## Catalog

`protoKarya/LiTHIUM/validation/fastq_use_cases.json` — 20 use cases (io → qc → derep → diversity → amplicon → merge → denoise).

## Fixtures

`protoKarya/LiTHIUM/validation/fixtures/fastq/` — 20 files:

| Fixture | Use cases |
|---|---|
| plain / gzip SE | UC01, UC02, UC06, UC07 |
| paired R1/R2 (+gz) | UC03 |
| QC trim / low / Phred33 | UC04, UC05, UC12 |
| sparse / rich | UC08, UC09 |
| truncated gzip (2 reads recovered) | UC10 |
| empty | UC11 |
| MiSeq ~254bp | UC13 |
| algae pond gz | UC14 |
| soil amplicon | UC15 |
| overlap R1/R2 (100 bp, 10/10 merged) | UC16 |
| parents + breakpoint chimeras (4/4 flagged, 0 false positives) | UC17 |

UC16 overlap merge and UC17 parent-breakpoint scan are local checks. They are not DADA2 `mergePairs` or uchime.

## Evidence

- Runner: `scripts/gaian/wave_l_fastq_coverage20.py`
- Stamp: `data/gut/wave-l-fastq-coverage20.json`
- API: `GET /api/fastq-coverage` → `coverage_pct` 100.0
- Face: `lithium fastq status`

## Public fetch (UC18)

| Run | BioProject | Bytes | Reads sampled |
|---|---|---|---|
| SRR7760408_1 | PRJNA488170 | 2152841856 | 32 |
| SRR5452557_1 | PRJNA382322 | 1524389320 | 32 |

Path: `protoKarya/LiTHIUM/client-workspaces/_public_refs/fastq/` (gitignored).  
Pulled in 48 MiB ranges after ENA closed long TLS sessions. Stamp: `data/gut/wave-l-fastq-fetch.json`.

## Still not claimed

- QIIME2/R DADA2 parity and a full sample tree inferred from these reads. UC19/UC20 exercise wetSpring `denoise` and `unifrac_distance_matrix` on the fixture.
- Further public downloads still require `GAIA_FETCH_FASTQ=1`
- wetSpring UniBin (`guidestone`) release on Windows. The UC19 example builds without that feature.

## Commands

```bash
python scripts/gaian/wave_l_fastq_build_fixtures.py
python scripts/gaian/wave_l_fastq_coverage20.py
curl -s http://127.0.0.1:8095/api/fastq-coverage
```
