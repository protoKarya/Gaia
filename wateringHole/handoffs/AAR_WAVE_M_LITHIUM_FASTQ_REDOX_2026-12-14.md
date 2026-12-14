# AAR — Wave L FASTQ + Wave M LiTHIUM · redox close · 2026-12-14

**For the next over-agent.** Nest is `N:\Gaia`. Chair is Northgate / Polaris. This work is on disk. It is not committed. Do not commit unless Kevin asks. Do not reboot Northgate. Do not install Rust on eastGate or biomeGate. Do not silent-cloud. Do not start another public FASTQ download without `GAIA_FETCH_FASTQ=1`.

Detail ledger: `wateringHole/handoffs/HANDOFF_WAVE_M_LITHIUM_NATIVE_2026-12-14.md`.

## Status

Wave M’s prior partial/blocked list is closed. FASTQ catalog is 20/20. LiTHIUM 0.2.0 is the thin client (`lithium.cli.v1`). It discovers seats HUD already knows and writes the session and experiment ledger HUD already serves. It does not replace Basalt, Ollama, ATOMIC, Fleet, Gaia, HUD, or the primals.

Production pin stays `qwen3:8b` on Ollama and Fleet. Basalt keeps its own loaded model (`qwen4` on these probes).

## What was asked

1. Cover the FASTQ catalog, including public BioProject reads (both ENA runs) and UC19/UC20 through wetSpring.
2. Host the bytes on the nest and mirror them to biomeGate.
3. One FASTQ face. Deduped. LiTHIUM, HUD, and the stamp read the same artifacts.
4. Redox Wave M partials and blocks: Basalt token stream, cancel, concurrent generation, science off Northgate, WAN denial, DADA2/UniFrac.

## What happened

| Item | Result |
|---|---|
| FASTQ coverage | Stamp `data/gut/wave-l-fastq-coverage20.json` is `coverage_pct` 100, `n_covered` 20. HUD `GET /api/fastq-coverage` reads that file. |
| UC18 public FASTQ | Both files fetched with `GAIA_FETCH_FASTQ=1`. `SRR7760408_1.fastq.gz` 2,152,841,856 bytes. `SRR5452557_1.fastq.gz` 1,524,389,320 bytes. 48 MiB ranges via `curl.exe`. Python urllib to ENA is refused on this desk. |
| UC19 / UC20 | `wetspring-barracuda` `denoise` + `unifrac_distance_matrix`. Windows example and biomeGate musl binary both: 18 reads, 4 ASVs, identical 0, disjoint 0.7142857142857143 on `uc01_plain_se.fastq`. |
| biomeGate mirror | `192.168.4.114` `/opt/gaia/fastq`. Fixtures and both public gz files, byte sizes match. Engine `/tmp/uc19_uc20` (musl, built on Northgate, copied). Face: `data/gut/fastq-host.json`, `lithium fastq status`. |
| LiTHIUM Northgate | `protoKarya/LiTHIUM/target/release/lithium.exe`. Discover, pin, Basalt, Ollama stream, Fleet, bioinformatics Shannon `ln(4)`, shared session `lithium-desk` and `lab=lithium` ledger. |
| LiTHIUM eastGate | Musl ELF `/tmp/lithium`. `ask --runtime fleet` → `ready.` in 10.8s, `qwen3:8b`. eastGate `:11436` does not have `qwen3:8b`; that ask 404s and does not switch models. Loopback fleet on eastGate does have the pin. |
| Basalt stream | `lithium ask --runtime basalt --stream` emits tokens. Short prompt `ready` in 11.8s. Long prompt printed a paragraph, then the cap cut it. |
| Cancel | `--max-seconds` is a wall clock. Exit 3. Ledger status `cancelled`. `lithium-1797267314-ask` cut at 2.0s before the first token. `lithium-1797267328-ask` cut at 8.0s mid-sentence. The first implementation only timed out between socket reads, so a chatty stream ran to completion. That is fixed. Rebuild before trusting an older `lithium.exe`. |
| Recovery | After the 8s cut, `lithium ask --runtime fleet --session redox-recover` → `ready`, exit 0, 80.2s, `qwen3:8b`. GPU was still ~31 GB / 98%. No failover. |
| Concurrent | Fleet and Ollama together. Fleet exit 0 in 22.2s (`lithium-1797267160-ask`). Ollama exit 0 in 46.6s (`lithium-1797267185-ask`). |
| eastGate science | Python 3.12.3. `/tmp/lithium-science` ran `packages/bioinformatics/run.py` → `{"ok": true, "ref_ok": true}`. |
| WAN auth | `cargo test --bin gaia-hud session_auth`: `wan_without_token_is_denied` ok, `loopback_and_lan_stay_open` ok. A curl from this desk to `:8095` is loopback, so a live WAN peer was not on the wire. |
| Unknown runtime | `lithium ask --runtime nosuch` exit 2, `capability_unavailable`, no failover. |

## Still open (do not reopen the closed list)

**Partial**

- Short asks plus one overlapping pair. Not an hour-scale soak.
- Client cancel stops the read and writes `cancelled`. GPU stayed full across the cut, so Basalt dropping the job on socket close was not shown.
- WAN denial is the unit test, not a packet from a WAN address.
- eastGate science is the Python package under `/tmp`, not `lithium run` on a full tree.
- Install is `cargo build --release`. Reboot was not cycled.

**Untested**

- Process start after reboot.
- A second process aborting a running ask.
- `response_format` / JSON-schema output.
- ComfyUI and Qdrant past liveness.
- An ATOMIC chat completion (seat was up).
- Commercial submit. Still forbidden.
- wetSpring UniBin / guidestone release on Windows.

**Standing constraint**

eastGate and biomeGate have no Rust toolchain. None was installed. Cross-compile musl on Northgate with `rust-lld -flavor gnu` and `linker-flavor=ld.lld`. Wrapper lives under `protoKarya/LiTHIUM/target/` and is not source.

**Not claimed**

QIIME2 or R DADA2 parity. A full sample tree from the public FASTQ. UC16 is a local overlap merge (designed 100 bp), not DADA2 `mergePairs`. UC17 is a parent-breakpoint scan, not uchime.

## Law for the next seat

- One executable, many providers, one ledger (`data/gut/gaia-sessions/` + `data/gut/experiment-runs.jsonl`). No new inference router.
- DADA2 and UniFrac stay in wetSpring. Do not reimplement them inside LiTHIUM.
- Hermes and `gaia-tissue*` on Ollama/Fleet rewrite to `qwen3:8b`. Basalt/ATOMIC use the first listed model when `--model` is empty.
- Exits: 0 ok, 1 error, 2 `capability_unavailable`, 3 `cancelled`.
- SSH: `eastgate` (user `eastgate`, not root). `biomegate` (user `root`). Key `id_ed25519_vps`. `.244` is dead. eastGate is `.248`. biomeGate is `.114`.
- Public FASTQ dir is gitignored. Do not commit the gz files.
- Windows wetSpring example: `cargo build --release --example uc19_uc20 --features barracuda-lib --manifest-path gardens/springs/wetSpring/barracuda/Cargo.toml`. Unix sockets in `barracuda/src/ncbi/nestgate/rpc.rs` are `cfg(unix)`; Windows returns unavailable. Workspace target is `gardens/springs/wetSpring/target`, not `barracuda/target`.

## Working tree the next agent will see

Untracked or dirty on the nest, not committed:

- `protoKarya/LiTHIUM/`
- `scripts/gaian/wave_l_fastq_build_fixtures.py`
- `scripts/gaian/wave_l_fastq_coverage20.py`
- `scripts/gaian/wave_l_fastq_fetch_staged.py`
- `data/gut/wave-l-fastq-coverage20.json`
- `data/gut/fastq-host.json`
- `primals/gaia-hud-rs/src/session_auth.rs`
- `.gitignore` (public FASTQ dir)
- this AAR and `HANDOFF_WAVE_M_LITHIUM_NATIVE_2026-12-14.md`

## If there is a next move

Leave the closed drills alone. The useful leftovers are a real soak, a measured Basalt abort after the client disconnects, `lithium run` on a copied tree at eastGate, or a WAN peer that is not loopback. Any of those needs an explicit ask. A commit needs an explicit ask.
