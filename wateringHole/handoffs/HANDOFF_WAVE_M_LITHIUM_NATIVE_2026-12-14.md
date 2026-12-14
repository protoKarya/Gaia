# HANDOFF — Wave M · LiTHIUM native client · redox 2026-12-14

## What it is

`lithium` 0.2.0 · contract `lithium.cli.v1`. Thin applied client. It probes seats HUD already knows and writes the session file and experiment ledger HUD already serves.

It does not replace Basalt, Ollama, ATOMIC, Fleet, Gaia, HUD, or the primals. Production pin stays `qwen3:8b` on Ollama and Fleet. Basalt keeps its own loaded model (`qwen4` on this probe).

## Artifacts

| Where | What |
|---|---|
| `protoKarya/LiTHIUM/target/release/lithium.exe` | Northgate native, rebuilt with wall-clock `--max-seconds` |
| `protoKarya/LiTHIUM/target/x86_64-unknown-linux-musl/release/lithium` | static musl ELF, copied to eastGate `/tmp/lithium` |
| `gardens/springs/wetSpring/target/x86_64-unknown-linux-musl/release/examples/uc19_uc20` | musl denoise+UniFrac, copied to biomeGate `/tmp/uc19_uc20` |
| `protoKarya/LiTHIUM/docs/CLI.md` | command contract, exit 3, `--max-seconds` |
| `GET /api/manifest` → `discovery.lithium_cli` | `lithium discover --json` |
| `GET /api/gaia/session?id=lithium-desk` | shared turns |
| `GET /api/experiments/runs` | `lab=lithium` lines |
| `data/gut/fastq-host.json` | nest paths plus biomeGate mirror and engine |

## Demonstrated

- `lithium.exe` on Northgate (gate name POLARIS): doctor, discover (10 seats reachable), models pin present.
- Linux ELF on eastGate: `lithium version`, `lithium discover`, `lithium models --json`, `lithium ask --runtime fleet` → `ready.` in 10.8s, model `qwen3:8b`.
- Basalt through LiTHIUM, streamed: `lithium ask --runtime basalt --stream` printed tokens (`ready` in 11.8s on the short prompt; a long prompt emitted a paragraph before the cap). Model `qwen4`.
- Other runtimes: Ollama `--stream` `qwen3:8b` `ready` in 4.3s. Fleet `qwen3:8b` `ready` in 0.6s when the GPU was free.
- Concurrent generation: Fleet and Ollama asked together. Fleet exit 0 `ready` in 22.2s (`lithium-1797267160-ask`). Ollama exit 0 `ready` in 46.6s (`lithium-1797267185-ask`). Both `qwen3:8b`.
- Cancel: `--max-seconds` is a wall-clock cap. Exit 3, stderr `cancelled: basalt after 8.0s`, ledger `lithium-1797267328-ask` status `cancelled`. The reply stopped mid-sentence. A 2.0s cap (`lithium-1797267314-ask`) cut before the first token, same exit and status.
- Recovery after that cut: `lithium ask --runtime fleet --session redox-recover` → `ready`, exit 0, 80.2s, `qwen3:8b`. The GPU was still ~31 GB / 98% from Basalt, so the recovery was slow and it still completed. No runtime switch was inferred.
- Science on Northgate: `lithium run bioinformatics` `ref_ok` true. Shannon `ln(4)`.
- Science on eastGate: Python 3.12.3 ran `packages/bioinformatics/run.py` from `/tmp/lithium-science` → `{"ok": true, "ref_ok": true}`. No Rust toolchain installed there.
- FASTQ 20/20 on the stamp (`coverage_pct` 100). UC19/UC20 are covered by `wetspring-barracuda`, not a second pipeline. biomeGate ran the musl example on `/opt/gaia/fastq/fixtures/uc01_plain_se.fastq`: 18 reads, 4 ASVs, UniFrac identical 0, disjoint 0.7142857142857143. Same numbers as the Northgate Windows example.
- WAN denial: `cargo test --bin gaia-hud session_auth` → `wan_without_token_is_denied` ok, `loopback_and_lan_stay_open` ok. 8.8.8.8 + `example.com` classifies as Wan and `deny_private` contains `capability_unavailable`.
- Same workload in both places: session turns and `lab=lithium` ledger lines, including the cancelled rows. Manifest points at the CLI.
- Failure: `lithium ask --runtime nosuch` exit 2, no failover. eastGate Ollama does not host `qwen3:8b`; ask returned HTTP 404 and did not switch models.

## Partial

- The inference series is a handful of short asks plus one overlapping pair. It is not an hour-scale soak.
- `--max-seconds` stops the client read and records `cancelled`. The ledger GPU sample stayed ~31 GB and ~98% across the cut, so this pass does not show Basalt dropping the job the moment the socket closes.
- WAN denial is the unit test. A request from this desk to `127.0.0.1:8095` is loopback, so a live WAN peer was not exercised.
- eastGate science is the Python package under `/tmp/lithium-science`, not `lithium run` against a full tree.
- `cargo build --release` is the install. Reboot persistence was not cycled.

## Blocked

The earlier blocked list is closed: UC19/UC20 are covered, cancel is `--max-seconds` (exit 3), concurrent Fleet+Ollama both returned.

Standing constraint, unchanged: eastGate and biomeGate have no Rust toolchain, and none was installed. Native binaries are cross-compiled on Northgate and copied.

Still not claimed, and not opened in this pass: QIIME2 or R DADA2 parity, and a full sample tree inferred from the public FASTQ.

## Untested

- Process start after a reboot.
- A second process aborting an already-running ask.
- Model `response_format` / JSON-schema output.
- ComfyUI and Qdrant beyond the liveness probe.
- An ATOMIC chat completion (seat was up).
- Client-data authorization and any commercial submit path (still forbidden).
- wetSpring UniBin / guidestone release on Windows.

## Build notes

Windows client: `cargo build --release --manifest-path protoKarya/LiTHIUM/Cargo.toml`

Linux musl from Northgate needs `rust-lld -flavor gnu` as the linker (`linker-flavor=ld.lld`). The wrapper lived under `protoKarya/LiTHIUM/target/` and is not source. The same recipe built `uc19_uc20`.

## Law

One executable. Many providers. One ledger (`gaia-sessions` + `experiment-runs.jsonl`). No new inference router. No silent cloud.
