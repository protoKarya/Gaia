# HANDOFF — Wave N addendum · biomeGate agentic HPC · 2026-12-14

Northgate stayed the chair. Frostpunk 2 was running on the 5090, so this pass did not load another Northgate model. The nest working tree was not edited by the biomeGate task. Nothing was committed. Rust was not installed on biomeGate. No public FASTQ download. Barracuda on the 5060 was left running.

## Live biomeGate

| | |
|---|---|
| Host | `biomegate` · `192.168.4.114` · Linux 7.0.0-48 · x86_64 |
| CPU | Threadripper 3970X · 32 cores / 64 threads |
| RAM | 247 GiB, about 227 GiB available, swap empty |
| GPU | NVIDIA GeForce RTX 5060 · 8151 MiB · driver 580.196.07 · compute capability 12.0 |
| Disk | 784 GiB free on `/` |
| Already resident on the GPU | two `barracuda` processes, about 724 MiB. Idle card was 883 MiB used, 6821 MiB free |
| Ollama | `:11434` · 17 tags. Production pin `qwen3:8b` is present (5.2 GB). Also `qwen2.5-coder:1.5b` |
| Python | 3.14.4 |
| Node | `/usr/local/bin/node` · npm 10.9.9 |
| Rust | absent |
| OpenCode / Aider / Basalt | absent at the start of the pass |
| Science already on disk | `/opt/gaia/fastq` (3.5 GB) · `/tmp/uc19_uc20` |

`qwen3-ctx4k` was created with `ollama create` from the existing `qwen3:8b` layers. `PARAMETER num_ctx 4096`. No second weight download.

## Basalt on the 5060 — blocked

The nest only has the Windows engine: `gaia/sovereign-local/engines/basalt/current/bin/basalt.exe`. There is no `basalt-*-linux-x64.tar.gz` here. The packs on disk are the 5090 files:

| Pack | Bytes |
|---|---:|
| `Qwen3.6-35B-A3B-NVFP4.basalt` | 22,642,604,981 |
| `Qwen4-35B-A3B-NVFP4.basalt` | 34,384,266,513 |

The documented 8 GB pack, `Qwen4-35B-A3B-STQ-2.500bpw-8GB.basalt`, is not local. Its published size is 24.68 GiB. Routed-expert VRAM for that pack is 9.52 GiB, with experts that do not fit staying in host RAM, and a fixed overhead of about 4.0–4.5 GiB before KV cache. This card has 8151 MiB and already shares it with barracuda. The pack was not downloaded. Basalt inference on this 5060 is `capability_unavailable` until a Linux binary and a pack that fits beside barracuda are both present.

## What ran on local Ollama

`qwen2.5-coder:1.5b`, context 2048, then unloaded:

- Load 4029 ms. Prompt 37 tokens in 123 ms. 2 tokens in 13 ms. Reply `ready`.
- VRAM 883 → 2134 MiB.

`qwen3:8b` with `num_predict` 8 and thinking left on returned an empty string. Those 8 tokens were thinking. VRAM peaked at 6388 MiB and unloaded back to about 900 MiB.

`qwen3-ctx4k` with `think: false`:

- Load 3600 ms. Prompt 111 ms. 2 tokens in 77 ms. Reply `ready`. Thinking length 0.
- Tool call succeeded: `read_file` with `{"path": "README.md"}`.
- VRAM 6523 MiB used, 1181 MiB free, barracuda still resident.

## OpenCode

Installed to `/opt/gaia/opencode` (`opencode-ai` 1.19.6, three npm packages). Aider was not installed.

`opencode run` against `http://127.0.0.1:11434/v1` sat for three minutes with the GPU at 883 MiB and 0% utilization. Its log stopped at `init`. The process held established TLS sessions to `104.16.2.34:443` and `104.18.10.66:443`. It was killed. It did not call Ollama. That is an external dependency before any local token, so it is not a local coding run.

## Bounded task

Isolated tree `/tmp/wave-n-bg`. Not the nest. Not `N:\wave-n-work\agents-inventory`.

`shannon([1,1,1,1])` must equal `math.log(4)`. The first local `qwen3-ctx4k` reply was rejected. It returned 5.545177444479562, which is `4 * ln(4)`, and `python3 -m unittest` failed. Wall 5.9 s, 116 tokens in 2046 ms.

A second turn included that failure and the probability formula. The reply matched `math.log(4)` exactly (1.3862943611198906). Unittest passed. Wall 6.1 s, 118 tokens in 2114 ms, prompt 226 ms, load 3707 ms. The model was then unloaded. GPU returned to 917 MiB used, 6787 MiB free.

That second prompt was written here, so the accepted patch took one human diagnosis. The file is `/tmp/wave-n-bg/shannon.py`.

## Science and compile

`/tmp/uc19_uc20 /opt/gaia/fastq/fixtures/uc01_plain_se.fastq` on the gate CPU: 18 reads, 4 ASVs, UniFrac identical 0, disjoint 0.7142857142857143. Same numbers as Northgate. No Rust toolchain on the gate. The binary is the musl build copied earlier from the chair.

The Shannon task was validated by biomeGate `python3 -m unittest`. Northgate cargo was not invoked for it.

## LiTHIUM

Existing discovery, no new registry. From the chair, `lithium gates` and `lithium doctor` both show `biomeGate up` at `http://192.168.4.114:11434/api/tags`, beside Northgate `basalt up` at `127.0.0.1:18080`. Pin remains `qwen3:8b`.

## Comparison, not a speedup

These are different models on different cards. Do not divide them.

| Seat | Model | Load | Prompt | Generation | VRAM while loaded |
|---|---|---:|---:|---:|---:|
| biomeGate 5060 | `qwen2.5-coder:1.5b` | 4.0 s | 123 ms / 37 tok | 13 ms / 2 tok | 2134 MiB |
| biomeGate 5060 | `qwen3-ctx4k` (`qwen3:8b`, 4096 ctx, think off) | 3.6 s | 111 ms | 77 ms / 2 tok | 6523 MiB |
| Northgate 5090 | Basalt `qwen4`, already resident, 65536 ctx | none | 127 ms / 31 tok | 90 ms / 2 tok | card already ~29 GiB with Frostpunk |

neuralSpring was not run. Specialists were not promoted. The 1.5b coder was not asked to edit code. The 8b alias needed a second turn and a written diagnosis before the test passed.

## Still blocked

- Basalt serve on this 5060: no Linux binary in the nest, no 8 GB pack on disk.
- OpenCode as a local agent on biomeGate: process starts, then waits on external TLS and never reaches Ollama.
- A paired same-model timing against the 5090 while Frostpunk and resident `qwen4` hold that card.
