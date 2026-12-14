# Wave O — Unsloth, specialist evolution, Ollama decoupling

2026-12-14. No commit. No model download. No adapter trained. No production tag changed. Northgate Basalt `qwen4` stayed loaded. biomeGate barracuda PIDs 4774 and 6290 stayed up. Final biomeGate GPU: 883 MiB used, Ollama empty.

## Acceptance

| # | Criterion | Result |
|---|---|---|
| 1 | Unsloth compatibility on a suitable gate | Chair kitchen already installed. Not a trainer on the 5060. |
| 2 | Isolated training environment | `N:\unsloth-kitchen`, Python 3.12.10, not the scientific interpreter. |
| 3 | Existing weights reused | TinyLlama GGUF already in the kitchen. No new weights. |
| 4 | One non-Ollama inference path | `llama-cli` 1.1.0-dev, CPU, same TinyLlama file. It did not pass the coding check. |
| 5 | Curated coding set | `data/gut/wave-o-coding-set.json`. Failures kept separate from the assisted Shannon row. |
| 6 | Prompt-specialized baseline | Held-out `revcomp`. Base and specialist both passed on attempt 1. |
| 7 | First adapter | Not trained. Validated autonomous corrections before this task: 0. |
| 8 | Held-out evaluation | `revcomp` scored. `hamming` was declared and not sent to a model. |
| 9 | Deployment and rollback | No deployment. biomeGate `qwen3:8b` remains digest `500a1f067a9f`. |
| 10 | Ollama dependencies | Classified below. Nothing uninstalled. |

## Seats

Southgate `192.168.4.148:11434` did not answer (timeout). The live fleet roster has no southGate entry and no RTX 3090. Older notes put a 3090 on biomeGate; the rebuild record says that card did not fit. The live biomeGate GPU is an RTX 5060, 8151 MiB, driver 580.196.07, compute 12.0. Idle with barracuda is 883 MiB used. RAM is 247 GiB with about 219 GiB available. Disk has 783 GiB free. System Python is only 3.14.4. No nvcc, no llama.cpp binary, no project venv.

A 5060 inference of `qwen3:8b` already used 6391 MiB beside barracuda. That is not spare room for an 8B QLoRA. Host RAM does not remove that limit. A 1.5B QLoRA might fit later. It was not started.

The isolated Unsloth env is the chair kitchen, away from biomeGate's system Python:

| Piece | Value |
|---|---|
| Path | `N:\unsloth-kitchen` |
| Python | 3.12.10 |
| unsloth | 2026.12.5 |
| torch | 2.11.0+cu128 |
| Prior export | `out\tinyllama-q4km-009_gguf\tinyllama-chat.Q4_K_M.gguf` (667815584 bytes) → Ollama tag `kitchen-tinyllama:q4km` |

The installed package contains `gguf_packed` load and `offload_layers`. Upstream notes from 11 Dec 2026 describe Qwen4 GGUF LoRA and Studio. This install is 2026.12.5. Studio was not launched. Core license is Apache-2.0. Studio UI is AGPL-3.0. Base-model licenses stay with the weights. No redistribution this wave.

Northgate disk: C: 92 GB free, N: 1910 GB free. Ollama store was listed, not deleted. Basalt packs still present: Qwen3.6 NVFP4 22642604981 bytes, Qwen4 NVFP4 34384266513 bytes. `qwen3.6` was not loaded.

## Held-out coding

Declared in `data/gut/wave-o-coding-set.json` before the model call. Stub `reverse_complement` returned `seq[::-1]`. Tests: `ACGT` → `ACGT`, `A` → `T`, empty → empty. The sealed `hamming` task was not sent anywhere.

biomeGate `qwen3-ctx4k` (`qwen3:8b` weights, context 4096), `think` off, temperature 0, endpoint `127.0.0.1:11434` only:

| Mode | Attempts | Wall | Eval tokens | Result |
|---|---|---|---|---|
| Base prompt | 1 | 4.886 s (load 3629 ms, eval 993 ms) | 55 | pass |
| Specialist prompt | 1 | 4.798 s (load 3524 ms, eval 994 ms) | 55 | pass |

Both wrote the same complement map and reversed the sequence. Human interventions: 0. The specialist instructions did not change this result because the base prompt already passed. This does not reopen the Wave N.3 overlap failure. That task still failed for both `qwen3-ctx4k` and `qwen2.5-coder:1.5b`.

Overlap stays a failed trajectory. Shannon stays assisted (one human diagnosis). The Northgate `discover` patch stays a validated test pass. None of those rows were used as QLoRA targets.

## Direct inference

`llama-cli` 1.1.0-dev (build 12973) on the chair, `-ngl 0`, the existing TinyLlama GGUF. Prompt 32 tok/s, generation 49.5 tok/s, wall 3.8 s. The sample stopped mid-function. Northgate VRAM stayed near 15.3 GiB.

Ollama reference, same tag `kitchen-tinyllama:q4km`, `num_gpu` 0, `keep_alive` 0: load 1118 ms, 80 tokens in 1275.7 ms (62.7 tok/s). The reply reversed the string and did not complement it. `ollama ps` was empty afterward. VRAM stayed near 15.3 GiB.

That path is measured and not a replacement for biomeGate `qwen3:8b`. Production behavior stays on Ollama until a coding check of the same kind passes.

## LiTHIUM

Existing discovery, same ledger.

- `lithium models inspect qwen3-ctx4k` listed the tag on fleet, atomic, and biomeGate. The chair Ollama store does not have that alias.
- `lithium train status` reports no adapter and does not start a job. Exit 0.
- `lithium train start` exits 2.
- `lithium evaluate` → `lithium-1797269770769-evaluate`
- `lithium agents benchmark` → `lithium-1797269770777-benchmark`

Stamp: `data/gut/wave-o-status.json`.

## Ollama consumers

Required, still on Ollama:

- LiTHIUM's default ask pin `qwen3:8b`.
- biomeGate `:11434`, including the coding loop.
- Fleet `:11435`, which proxies the roster. It is serving `qwen3-ctx4k` from the biomeGate seat.
- ATOMIC `:7780`, which listed the same tag.
- `gaia-hands`, which dials `OLLAMA_HOST`.

Replaceable, not migrated:

- OpenCode, which can point at Basalt's OpenAI endpoint on the chair. The biomeGate project file still points at Ollama, and that harness still opens external TLS.
- llama.cpp on the TinyLlama GGUF. Measured above. Not promoted.

Experimental:

- `N:\unsloth-kitchen` and `kitchen-tinyllama:q4km`.
- `gaia-tissue-*` tags. They remain melted names, not a new runtime.

Redundant tags, left in place because they share blobs: `rpmax:12b` with the ArliAI Nemo id `2d6c578b75a6`; `hermes4:14b` with the bartowski Hermes id `ce5cb56a7898`; `gaia:latest` with `gaia-self:2026-12-08`. The proxy source still has a stale seed that calls biomeGate a 3090 and southGate a 4060. The live roster file is the one in use.

Nothing was uninstalled. `qwen3:8b` on biomeGate is still the production pin.

## neuralSpring

`gardens/springs/neuralSpring/workloads/neuralspring-inference-validation.toml` still describes load, tokenize, dispatch, and score via `neuralspring_unibin`. No adapter existed to promote, so that binary was not run and no weight was swapped. Rollback target is the current `qwen3:8b` digest.

## Blockers

- No live RTX 3090 seat. Southgate Ollama did not answer.
- biomeGate Python 3.14.4 is the wrong interpreter for this Unsloth kitchen. No isolated 3.12 env there.
- 5060 VRAM beside barracuda does not leave an 8B training budget.
- Validated autonomous repair examples are not enough to train. The held-out pass is one task, solved by the base model on the first try.
- llama.cpp did not match Ollama coding quality on the small GGUF, and it was not asked to replace `qwen3:8b`.
