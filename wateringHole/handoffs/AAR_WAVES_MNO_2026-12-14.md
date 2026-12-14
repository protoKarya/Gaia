# AAR — Waves M, N, and O
### 2026-12-14

Nest `N:\Gaia`. Chair is Northgate / Polaris. eastGate is `192.168.4.248`. biomeGate is `192.168.4.114`. Nothing in this arc was committed. Northgate was not rebooted. Rust was not installed on either gate. No public FASTQ was fetched after the authorized Wave L download. No second inference router, session ledger, or scientific engine was added inside LiTHIUM.

The approved cut is done. It removed **38,678,060,021 bytes (36.02 GiB)** of blobs that no remaining manifest referenced. Production tags still answer `/api/tags`. Basalt `qwen4` was already unloaded when this cut started. The pack file is the same 34,384,266,513 bytes. This pass did not load it and did not send unload.

## Cut

Shared layers were left in place. `qwen3:8b`, `qwen3-ctx4k`, `nomic-embed-text`, `hermes4:14b`, the Ollama `qwen4:35b-a3b` GGUF, both Basalt packs, and the kitchen TinyLlama export were not in the delete set. `kitchen-tinyllama:q4km` still shows on the chair and on Fleet. That name contains “tinyllama” and was kept on purpose.

| Seat | Removed | Bytes | Blobs after |
|---|---|---:|---:|
| Chair `N:\ollama\models` | `rpmax:12b`, ArliAI RPMax Q4_K_M, moonlight-dusk 26B-A4B and its short alias | 21,787,105,976 | 212,529,131,548 |
| eastGate | 23 manifests: `gaia-tissue-*`, `gaia`, `gaia-self`, `gemma2` / `gemma2-2b`, `tinyllama`, `llama3.2:1b`, `moondream`, `sulphur-3` | 16,890,947,792 | 106,093,347,621 |
| biomeGate | 8 alias manifests for `gaia` and `gaia-tissue-*`. The weights stayed, because those names shared the kept blobs | 6,253 | 36,590,939,971 |

eastGate’s first delete was permission denied as user `eastgate`. The same script then ran under `sudo -n`. Nothing had been unlinked on the failed attempt.

After the cut, live `/api/tags`:

- Chair, 22 names. `qwen3:8b`, `nomic-embed-text`, `hermes4:14b`, and `qwen4:35b-a3b` are present. `rpmax` and `moonlight` are absent.
- biomeGate, 10 names. `qwen3:8b`, `qwen3-ctx4k`, and `nomic-embed-text` are present. Tissue names are absent.
- eastGate, 16 names. `nomic-embed-text` is present. eastGate did not have the `qwen3:8b` pin before this cut. None of the 23 retired names remain.
- Fleet `:11435`, 33 names. It dropped the retired names on the next read. No Fleet restart.

No model was loaded for the check. `ollama ps` was empty on all three seats before the delete. Qdrant collections stay 768-d cosine (`gaia_public_docs_wave_g` 21 points, `gaia_cas_003` 1 point), so `nomic-embed-text` remains the required embed. Stamp: `data/gut/model-roster.json`.

## Wave M — LiTHIUM and FASTQ

Closed. Detail: `HANDOFF_WAVE_M_LITHIUM_NATIVE_2026-12-14.md` and `AAR_WAVE_M_LITHIUM_FASTQ_REDOX_2026-12-14.md`.

FASTQ catalog is 20/20 in `data/gut/wave-l-fastq-coverage20.json`. Both public runs were fetched with `GAIA_FETCH_FASTQ=1`: `SRR7760408_1.fastq.gz` 2,152,841,856 bytes and `SRR5452557_1.fastq.gz` 1,524,389,320 bytes. biomeGate holds the same bytes at `/opt/gaia/fastq`. UC19/UC20, Windows example and biomeGate musl `/tmp/uc19_uc20`, both return 18 reads, 4 ASVs, identical 0, disjoint 0.7142857142857143. That is not QIIME2 or R DADA2 parity, and UC16/UC17 were not claimed as DADA2 merge or uchime.

LiTHIUM 0.2.0, contract `lithium.cli.v1`, is the thin client. Exits are 0 ok, 1 error, 2 `capability_unavailable`, 3 `cancelled`. It writes `data/gut/gaia-sessions/` and `data/gut/experiment-runs.jsonl` with `lab=lithium`.

What the redox actually showed:

- Basalt stream prints tokens. A short `ready` took 11.8 s.
- `--max-seconds` is a wall clock. Exit 3. One ask was cut at 2.0 s before the first token, another at 8.0 s mid-sentence.
- After that 8 s cut, a Fleet ask returned `ready` on `qwen3:8b`. The GPU was still full. Basalt dropping the job because the socket closed was not shown.
- Fleet and Ollama ran together. Fleet 22.2 s, Ollama 46.6 s.
- eastGate science was the Python package under `/tmp`, `{"ok": true, "ref_ok": true}`. An ask to eastGate `:11436` for `qwen3:8b` 404s. Loopback Fleet on that machine does have the pin.
- HUD `session_auth` unit tests: WAN without a token is denied, loopback and LAN stay open. The live curl from this desk is loopback, so a WAN packet was not on the wire.
- `lithium ask --runtime nosuch` exits 2 and does not fail over.

Left untested on purpose: reboot survival, a second process aborting an ask, JSON-schema on the LiTHIUM ask path, a real WAN peer, commercial submit.

## Wave N — local coding

Handoffs: `HANDOFF_WAVE_N_LOCAL_CODING_2026-12-14.md`, `HANDOFF_WAVE_N_BIOMEGATE_HPC_2026-12-14.md`, `HANDOFF_WAVE_N2_RESIDENT_CODING_2026-12-14.md`, `HANDOFF_WAVE_N3_AGENTIC_HPC_2026-12-14.md`.

Northgate, while `qwen4` was loaded:

- Basalt tool call `read_file` of `README.md` in 0.309 s. The follow-up was the word `local` in 0.104 s. JSON schema returned `{"ok": true, "file": "lib.rs"}` in 0.190 s.
- OpenCode on that resident model wrote a Rust patch and `cargo test` passed. Wall 11.9 s. No human edit of the patch. The patch lives outside the nest at `N:\wave-n-work\` and was not applied to a nest crate.
- `OPENCODE_CONFIG` points LiTHIUM at `protoKarya/LiTHIUM/config/opencode.basalt.json`. The home file `C:\Users\mokke\.config\opencode\opencode.json` still says `gaia-fleet/gaia-tissue-code:2026-12-05` and was not rewritten. A read-only proof replied `local` in 4.4 s, exit 0, ledger `lithium-1797268888-code-harness`.
- Shannon is assisted. The first reply was `4*ln(4)`. The accepted patch came after one human rejection. Later N.3 work did not reuse that task.

biomeGate, RTX 5060 8151 MiB, Threadripper 3970X, 247 GiB RAM. Both barracuda processes stayed up (4774 and 6290).

- Basalt on that card is `capability_unavailable`. No Linux binary. The 24.68 GiB 8 GB pack was not downloaded. The NVFP4 packs are the 5090 files.
- OpenCode 1.19.6 opened TLS to `104.18.10.66:443` before a finished local reply and was killed. A WAN-denied systemd unit reached init and timed out at 18 s with no stdout. It was not repaired.
- The example-only overlap task failed all four runs. Assertions were `overlap(160, 220)==100`, `overlap(100, 300)==0`, `overlap(150, 150)==150`. `qwen3-ctx4k` changed the function after unittest text and still failed. `qwen2.5-coder:1.5b` repeated `return read_len - insert_len`. Human edits of the patch: 0. These are failed attempts.
- Short 17-token probes, not coding throughput. Coder GPU 230.9 tok/s, coder CPU 55.0 tok/s with VRAM left at 883 MiB, `qwen3:8b` GPU 60.0 tok/s (6391 MiB), `qwen3:8b` CPU 12.7 tok/s. A longer GPU generate ran at 72.4 tok/s while UC19/UC20 completed on the same machine.
- `lithium code --harness loop` refuses a missing endpoint and does not call Basalt. The four failed results were imported. They shared id `lithium-1797269450-code-loop` because the id was unix seconds. That history was not rewritten.

## Wave O — models, hands, one new eval

Handoffs: `HANDOFF_WAVE_O_UNSLOTH_SPECIALISTS_2026-12-14.md`, `HANDOFF_WAVE_O_LOCAL_CODING_2026-12-14.md`, `HANDOFF_WAVE_O_MODEL_REDOX_2026-12-14.md`, `AAR_WAVE_O_2026-12-14.md`.

What was built:

- `lithium models` hides the retire-name patterns in `data/gut/model-roster.json`. `inspect` of a hidden name marks it `archive · not placement`. `inspect Qwen3.5-2B` exits 2.
- A second import of the same result file returns the old id and does not append. Re-import of `qwen3-single.json` returned `lithium-1797269450-code-loop`. The ledger stayed at 13515 lines. New ids are milliseconds.
- `gaia-hands` context is `GAIA_NUM_CTX`: 2048, 4096, 8192, or an explicit 32768. Unset stays 32768. The unit test passed. Release binary: `primals/squirrel/target/release/gaia-hands.exe`. It still speaks only `OLLAMA_HOST`. Paths that leave the hands root are refused. There is a step cap and no wall-clock cancel in that loop. A Linux binary was not built.

What was measured and not promoted:

- `classify_failure` was written by `qwen3-ctx4k` in one attempt, 4.937 s, 6 tests OK, and the same file passed on the chair. `qwen2.5-coder:1.5b` left the stub.
- Held-out `revcomp` passed on the first attempt for both the base prompt and a specialist prompt. That is not a correction.
- `score(seq)` failed. Attempt 3 changed `score += 1` to `score += 0` after the unittest text and still failed.
- Spec-overlap, new wording and new assertions `overlap(100, 150)==50`, `overlap(100, 200)==0`, `overlap(90, 90)==90`. The formula was not in the prompt. Three attempts, 6.903 s, 0 human edits. It returned 0 when the insert was at least twice the read, then guessed the partial overlap wrong. Not a pass. The N.3 overlap numbers were not rerun.
- llama.cpp CPU and Ollama CPU on the kitchen TinyLlama both failed a complement check. Ollama stays the baseline. Nothing was uninstalled.
- Unsloth 2026.12.5 is installed in `N:\unsloth-kitchen` on Python 3.12.10. The only export is TinyLlama. No adapter was trained. Southgate `:11434` timed out. There is no live RTX 3090. biomeGate’s Python 3.14 was not modified.
- Qwen3.5, Gemma 4, Granite 4.2, and gpt-oss are published weights and are not in the nest. No challenger was loaded. The compact download still waiting on authorization is Qwen3.5 2B: about 1.6 GB for a Q4 GGUF, plus a separate full checkpoint if it is going to be trained.

`qwen4` status at the end of this AAR is `unloaded`. During Waves N and N.2 it was resident and those coding runs used it. It was already unloaded before the model census, with Frostpunk 2 pid 42056 on the 5090. Loading it again needs you to say so when the game is not using that card.

## Still open

- No autonomous test-correction has passed. Overlap, spec-overlap, and `score(seq)` failed. Shannon needed one human diagnosis.
- biomeGate OpenCode does not finish with WAN denied.
- Basalt on the 5060 is still `capability_unavailable`.
- Hands cannot select Basalt or Fleet, and the chair binary does not run on the gate.
- No modern small base is on disk, so none was compared, and no adapter exists to promote.
- A download of Qwen3.5 2B is the remaining acquisition. It was not part of this cut.

## Law that still holds

One executable, many providers, one ledger. Production pin `qwen3:8b` digest on biomeGate remains `500a1f067a9f` until a held-out replacement beats it on accepted patches, correction, and human interventions. Tokens per second do not promote. DADA2 and UniFrac stay in wetSpring. A commit still needs an explicit ask.
