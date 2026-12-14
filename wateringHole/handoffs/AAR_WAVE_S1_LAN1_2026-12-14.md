# Wave S.1 — LAN 1 scientific sovereignty

2026-12-14. No commit. No download. No Rust installed on either gate. Barracuda on biomeGate was left running (pids 4774 and 6290). The Northgate GPU was not touched. LAN 2 was not probed.

## Availability

| class | what |
|---|---|
| Available on LAN 1 | Northgate (chair), biomeGate, eastGate |
| Known archival, offline | westGate. Historical manifest: 50.7 TB ZFS, 153 datasets, cold storage. Not deleted. Not re-copied. |
| Offline, not probed | LAN 2. Marked unavailable from the operator statement. |
| Advertised, unverified | Public sporePrint dataset names that were not opened on a LAN 1 disk this pass. |
| Missing as a compatible instrument | An Akida-generation model the installed SDK can map. |
| Present and counted | The two public FASTQ files on biomeGate. |

The roster update is in `data/local-ai/fleet-gates.json`. Historical pages were not rewritten into a deletion.

## biomeGate — working data

Threadripper 3970X, 32 cores / 64 threads. RAM 247 GB total, about 174 GB available. RTX 5060, 883 MiB used / 6821 free. No `/dev/akida0`. Rust is not installed. Root ZFS has 740 GB free of 836 GB.

`/opt/gaia` holds the working set: weights 17 GB, kitchen 9.7 GB, FASTQ 3.5 GB.

| file | bytes | reads | mean length | sha256 |
|---|---:|---:|---:|---|
| SRR5452557_1.fastq.gz | 1,524,389,320 | 12,605,885 | 301 | `7e6ec17d7f4a8b1df109bdd771170ad07abfff1dbd4cc333a496f0104a48b158` |
| SRR7760408_1.fastq.gz | 2,152,841,856 | 11,891,123 | 301 | `e8c5ca71a541a241237f9a2bcc13f6737197cf248127cc66f98449d0df91fd6b` |
| uc01_plain_se.fastq | 9,459 | 18 | 254 | `ab5a8ea5bc8b27900982d77bed08d5b4964e6715c90bc33af96d8e5074c32cb2` |
| uc15_soil_amplicon.fastq | 12,916 | 25 | 250 | `14cb217a0d231a18842bf12f21ca666790800b1d9b2a838e4fe900b8a821b8c5` |

The two public runs are on biomeGate. They were absent from a filename search of the chair tree. They were not fetched again. This count is a quality census, not a DADA2 or QIIME2 result.

## eastGate — second backend

i9-12900K, 16 cores / 24 threads. RAM 62.5 GB total, about 52 GB available. Disk 1.8 TB, 561 GB free. RTX 4070, 334 MiB used / 11,540 free. Ollama is installed. Rust is not installed. A small Barracuda server is already running there (pid 1886); it was not restarted.

Akida AKD1000 at `0000:07:00.0`. `/dev/akida0` is present. Module `akida_pcie` is loaded. The existing `akida` binary reported 80 neural processors and 10 MB SRAM. The existing Python package (2.19.3 in `akida-reference`, 2.19.1 for Python 3.10) opened a `HardwareDevice`: version `BC.00.000.002`, description `PCIe/NSoC_v2/0`, IP version v1, and read the NP mesh from the chip.

Mapped inference did not run. The zoo `.fbz` files, including the 561-byte smoke file, were refused by SDK 2.19 (`Unable to parse any layer` or `Unable to parse model`). The SDK package contains no `.fbz`. `/dev/vfio/22` does not exist, so `hw_vs_sw_npu` could not open the chip. Its CPU reference still ran: output −0.495253, 2.9 µs per step, 339,052 steps/s. That binary's sentence that the software result matches the chip was not measured. Power was not available. No driver was rebound and no SDK was installed.

## Composition

biomeGate holds the sequences. eastGate holds the neuromorphic device. A microbial-to-Akida classifier was not run, because no parsed model accepts those reads and the saved models do not load. The composition that did execute is the split itself: sequence identity and read counts on biomeGate, device identity on eastGate, and an explicit stop where the model generation does not match the SDK.

## Surfaces

`fleet-gates.json` now says westGate and LAN 2 are unavailable, and records the two live seats' disk and Akida facts. The public dataset card says an offline archive is still a known archive. It does not name a private address. The public site itself is still the 2026-09-27 build; local Zola 0.23.6 still cannot rebuild `base.html`.
