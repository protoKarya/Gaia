# Wave N.3 — Runtime-agnostic agentic HPC

2026-12-14. Chair Northgate stayed on resident Basalt `qwen4` (context 65536, loaded). biomeGate did the work. No commit. No Rust install on either gate. No model download. No Northgate reboot. Basalt on the 5060 remains `capability_unavailable`.

Shannon from Wave N is still assisted coding. The first implementation returned `4*ln(4)`. The accepted patch came after one human diagnosis. This wave did not reuse that task and did not supply a formula.

## Acceptance

| # | Criterion | Result |
|---|---|---|
| 1 | Local-only coding harness on biomeGate | Met by `packages/coding-loop/run.py` against `http://127.0.0.1:11434/api/chat`. Process sockets were only loopback `:11434`. OpenCode did not meet this. |
| 2 | One bounded task passes with no human diagnosis | Not met. `overlap` failed all four runs. |
| 3 | Agent-driven test correction | Partial. `qwen3-ctx4k` changed the function after unittest output and still failed. `qwen2.5-coder:1.5b` repeated the same function. No human diagnosis was sent. |
| 4 | Scientific workloads stay available | Met. Both barracuda processes stayed up. UC19/UC20 reran during a GPU generate. |
| 5 | CPU inference measured | Met. See throughput. |
| 6 | Smaller specialist evaluated | Met. `qwen2.5-coder:1.5b` failed the same task and did not revise it. |
| 7 | LiTHIUM consumes the capability | Met. `--harness loop` with no endpoint exits 2 and does not call Basalt. Four results imported into `experiment-runs.jsonl`. |
| 8 | Northgate undisturbed | Met. `qwen4` still loaded, `qwen3.6` unloaded, GPU about 15.4 GiB. |
| 9 | Existing ledger reused | Met. `lab=lithium`, `kind=code-loop`, session `lithium-agents`. |
| 10 | Blockers explicit | Below. |

## Task

Isolated dirs under `/tmp/wave-n3-*`. Stub `overlap.py` returns `0`. The test is the only specification:

- `overlap(160, 220) == 100`
- `overlap(100, 300) == 0`
- `overlap(150, 150) == 150`

Bounds: 3 attempts, `think: false`, temperature 0, `num_ctx` 4096, `num_predict` 280, one endpoint. The retry message is the raw unittest output plus an instruction to return the whole file. No formula. Human interventions on the patch: 0.

One harness change after the fact: the first runs put the failure in a fresh user message and temperature 0 made retries identical. The loop was then changed to a multi-turn transcript (assistant code, then the unittest text). That is a harness edit, not a diagnosis. It still did not pass.

### qwen3-ctx4k (alias of existing `qwen3:8b`, no new weights)

| Run | Wall | Eval tokens | What it wrote | Tests |
|---|---|---|---|---|
| Single message | 3.91 s | 180 | ended on `min(read, insert)` with a `total > 1000` branch | fail, 2 failures |
| Multi-turn | 6.47 s (load 3575 ms on turn 1) | 124 | turn 1 `min(...)`; turn 2 `max(0, read_len + insert_len - 100)`; turn 3 the same formula | fail, 3 failures |

GPU during the multi-turn run: 6685 MiB used, 1019 free. Unloaded back to 883 MiB. Barracuda stayed resident.

### qwen2.5-coder:1.5b

| Run | Wall | Eval tokens | What it wrote | Tests |
|---|---|---|---|---|
| Single message | 2.75 s (load 2091 ms) | 84 | `return read_len - insert_len` on every turn | fail, 3 failures |
| Multi-turn | 2.92 s (load 2218 ms) | 84 | the same line on every turn | fail, 3 failures |

GPU peak about 2323 MiB used, then unloaded to 883 MiB.

A passing patch after this would have been bounded autonomous coding. These runs are failed autonomous attempts. They are not assisted passes.

## OpenCode 1.19.6

Project config at `/tmp/wave-n-bg/opencode.json` selects `biome-ollama/qwen3-ctx4k` at `http://127.0.0.1:11434/v1` and names npm package `@ai-sdk/openai-compatible`. That package is not in `/opt/gaia/opencode/node_modules` (only `opencode-ai` and the linux binaries).

Unrestricted `opencode run`, killed after 8 seconds:

- Connected to `127.0.0.1:11434`.
- Also an established TLS session to `104.18.10.66:443`.
- GPU moved from 883 MiB idle to 6687 MiB used, 64% util.
- Stdout had reached `step_start` only.
- Log showed llm runtime `ai-sdk`, provider `biome-ollama`.

No claim about what the TLS session carried. Source upload was not observed.

A systemd unit with `IPAddressDeny=any` and allows for `127.0.0.0/8` and `192.168.4.0/24` reached `init` and was killed by an 18 s timeout (exit 124). No stdout. GPU util stayed 0%. It did not finish a local reply. OpenCode was not repaired after that.

## Throughput on the 5060

Same prompt, 17 generated tokens, `num_ctx` 2048, `think: false`. Idle GPU with barracuda resident is 883 MiB used / 6821 free.

| Placement | Model | Load | Eval | tok/s | GPU after generate |
|---|---|---|---|---|---|
| GPU (`num_gpu` 999) | `qwen2.5-coder:1.5b` | 2219 ms | 73.6 ms | 230.9 | 2135 MiB |
| CPU (`num_gpu` 0) | `qwen2.5-coder:1.5b` | 1298 ms | 309.1 ms | 55.0 | 883 MiB |
| Partial (`num_gpu` 1) | `qwen2.5-coder:1.5b` | 2018 ms | 264.8 ms | 64.2 | 1283 MiB |
| GPU | `qwen3:8b` | 2731 ms | 283.1 ms | 60.0 | 6391 MiB |
| CPU | `qwen3:8b` | 4814 ms | 1342.5 ms | 12.7 | 883 MiB |

CPU placement did not grow VRAM. One GPU layer on the 1.5b model added about 400 MiB and stayed near CPU speed. A longer `qwen3:8b` GPU generate (80 tokens) ran at 72.4 tok/s while UC19/UC20 completed on the same machine: 18 reads, 4 ASVs, UniFrac identical 0, disjoint 0.7142857142857143. Final GPU 883 MiB, `ollama ps` empty, both barracuda PIDs still present (4774 and 6290).

These numbers are not a 5060-versus-5090 speedup. Northgate was not asked to run this prompt.

## LiTHIUM

`lithium code --harness loop` requires `--endpoint` and `--model`. Missing either is exit 2: `capability_unavailable`, and it does not call `:18080`. The script refuses a public host. `lithium agents import` appends a finished `result.json` to `data/gut/experiment-runs.jsonl` and session `lithium-agents`.

Imported lines (same second, so they share id `lithium-1797269450-code-loop`; the binary now uses millisecond ids):

- `qwen3-single.json`
- `qwen3-mt.json`
- `coder-single.json`
- `coder-mt.json`

Import exits 1 because the result field is `"ok": false`. The lines are still on the ledger.

## What was composed

Squirrel already has a tool loop in `primals/squirrel/gaia-hands-rs/src/agent.rs` (ask, run the tool, hand the result back). Its context is fixed at 32768, which does not fit this 5060 beside barracuda. It was not pointed at biomeGate. The new loop is the small coding path: one Ollama chat endpoint, three tries, unittest as the tool result. It does not add an inference router, a registry, or a scientific implementation. wetSpring stayed the musl binary `/tmp/uc19_uc20`.

## Blockers

- OpenCode 1.19.6 on biomeGate does not complete with WAN denied. Unrestricted, it opens TLS to `104.18.10.66:443` before a finished local reply.
- `qwen3:8b` and `qwen2.5-coder:1.5b` did not produce a passing `overlap` patch in three tries. Bounded autonomous coding is not established.
- Basalt on biomeGate is `capability_unavailable`. No Linux binary and no pack that fits beside barracuda. The 24.68 GiB pack was not downloaded.
- `gaia-hands` context 32768 is the wrong size for this card.
- Cline has no CLI. Continue was not retargeted. Aider was not run.
- The four imported ledger rows share one second-resolution id.

## Files

Nest, uncommitted:

- `protoKarya/LiTHIUM/packages/coding-loop/run.py`
- `protoKarya/LiTHIUM/src/harness.rs`
- `protoKarya/LiTHIUM/src/main.rs`
- `protoKarya/LiTHIUM/src/ledger.rs`
- `protoKarya/LiTHIUM/docs/CLI.md`
- `data/gut/experiment-runs.jsonl` (four appended rows)
- this handoff

Outside the nest: `N:\wave-n-work\wave-n3\`, `N:\wave-n-work\wave-n3-results\`, and the scripts `n3-*.sh`. On the gate: `/tmp/wave-n3-seed`, `/tmp/wave-n3-overlap`, `/tmp/wave-n3-overlap-mt`, `/tmp/wave-n3-coder`, `/tmp/wave-n3-coder-mt`.
