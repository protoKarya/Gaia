# Wave O addendum — model redox · 2026-12-14

No weights were deleted. No models were downloaded. No Northgate model was loaded. Frostpunk 2 pid 42056 was running and the 5090 was at 4074 MiB. Basalt’s `qwen4` status was `unloaded`. This pass did not load it and did not unload it. BarraCUDA was not touched. Nothing was committed.

## Physical stores

Ollama list sizes double-count aliases. These are blob bytes.

| Store | Bytes | GiB | Tags walked |
|---|---:|---:|---:|
| Chair `N:\ollama\models` | 234,316,237,524 | 218.22 | 22 manifests, plus short aliases (`hermes4`, `rpmax`, `kitchen-tinyllama`) |
| biomeGate `/usr/share/ollama/.ollama/models` | 36,590,946,224 | 34.08 | 9 library manifests. Tissue and `qwen3-ctx4k` names live in `manifests-v2` and share those blobs |
| eastGate same path | 122,984,295,413 | 114.54 | 39 |
| Basalt `Qwen4` NVFP4 | 34,384,266,513 | 32.02 | pack, not an Ollama blob |
| Basalt `Qwen3.6` NVFP4 | 22,642,604,981 | 21.10 | pack, unloaded |
| Unsloth kitchen TinyLlama Q4_K_M | 667,815,584 | 0.62 | loose GGUF, also ingested as `kitchen-tinyllama:q4km` |

Fleet and ATOMIC advertise the same Ollama tags with size 0 and an empty digest. They are not a third copy of the weights. llama.cpp on the chair is the Winget binary used earlier on the kitchen GGUF. No LoRA adapter is on disk.

Qdrant `gaia_public_docs_wave_g` has 21 points, and `gaia_cas_003` has 1. Both are 768-dimensional cosine. That dimension is `nomic-embed-text`. `mxbai-embed-large` is 1024 and is not the collection model. It stays.

## Lifecycle

| Class | What |
|---|---|
| PRODUCTION | `qwen3:8b` and the `qwen3-ctx4k` profile. Basalt `qwen4` (pack on disk, not loaded during the game). `nomic-embed-text`. `hermes4:14b` for the hands pin, same blobs as the bartowski tag |
| STANDBY | `qwen2.5-coder:1.5b` (failed the six-way classifier). `mxbai-embed-large`. `llama3.2:3b`. Chair vision tags `qwen3-vl`, `minicpm-v`, `glm-ocr`. Ollama `qwen4:35b-a3b` GGUF, a second format beside the Basalt pack |
| ARCHIVE | Unmeasured larger tags that stay on disk and leave ordinary placement later only if a task needs them: `qwen2.5-coder:32b`, `codestral:22b`, `flint:40b`, `qwen3.8:27b`, `qwen3.6` weights, `phi4`, `gemma3:12b` |
| RETIRE, not deleted | Melted `gaia-tissue-*`, `gaia` / `gaia-self` aliases, eastGate `gemma2`, `tinyllama`, `llama3.2:1b`, `moondream`, `sulphur-3`, chair RP pair `rpmax` / moonlight |
| BROKEN | No tag failed to open. `Qwen3.5-2B` is absent, so `lithium models inspect Qwen3.5-2B` exits 2 |
| TRAINABLE | TinyLlama in the kitchen, Apache-2.0, already exported. Not a model to promote |
| SPECIALIST | None. The passing `classify_failure` function is a deterministic tool, not a weight |

`lithium models` now hides the retire names. `lithium models inspect gaia-tissue-code` still finds the tags and marks them `archive · not placement`. `lithium models roster` prints the 12 hide patterns. Stamp: `data/gut/model-roster.json`.

## Proposed reclaim, if deletion is authorized later

Exclusive blobs, not the advertised tag size.

| Set | Exclusive bytes | GiB |
|---|---:|---:|
| eastGate tissues, gemma2, tinyllama, 1B, moondream, sulphur | 16,890,947,792 | 15.73 |
| Chair RP / moonlight | 21,787,105,976 | 20.29 |
| biomeGate tissue and `gaia` aliases | 6,253 | 0.00 |
| **Proposed total** | | **36.02** |

The loose kitchen GGUF is another 0.62 GiB beside the Ollama blob of the same TinyLlama. Cross-gate copies of `qwen3:8b`, `nomic-embed-text`, and the 14B coder were not proposed for deletion. Each runtime keeps its own store.

## Modern candidates, not downloaded

Checked as published weights, not as hosted API names.

| Candidate | Shape | Local file | License as published | 5060 note |
|---|---|---|---|---|
| Qwen3.5 0.8B and 2B | dense, 256K | absent | Apache-2.0. Unsloth has GGUF and full weights | Preferred Unsloth bases. A GGUF is not assumed to be the training checkpoint |
| Qwen3.5 4B and 9B | dense | absent | Apache-2.0 | 4B Q4 is about 3 GB in the Dec 9 compilation |
| Gemma 4 E2B / E4B | effective 2.3B / 4.5B, plus embedding tables | absent | Apache-2.0, Gemma 4 terms linked from the card | E2B Q4 is a 5060-sized candidate beside BarraCUDA. Not measured here |
| Gemma 4 26B-A4B and 31B | MoE / dense | absent | same family | Not a 5060 default |
| Granite 4.2 3B, 8B, 30B | dense, Apache-2.0 | absent | IBM checkpoints `ibm-granite/granite-4.2-*` | 3B is the only 5060-sized one |
| gpt-oss 20B and 120B | MoE, Apache-2.0 on the published cards | absent | | 20B Q4 is about 12 GB. Too large beside BarraCUDA |
| DeepSeek V4-class | not in the nest | `deepseek-coder-v2:16b` is the local DeepSeek weight | | HPC-scale, separate from this roster |

No challenger was loaded. The game was using the 5090, and the new files are not on disk.

## Tiers

T0 is `classify_failure` in `N:\wave-o-work\failclass`. T1 is `qwen2.5-coder:1.5b`, evaluated and not promoted. T3 is `qwen3:8b`. T4 is Basalt `qwen4` and the hands pin `hermes4:14b`. T5 is not promoted.

neuralSpring promotion rule, also in the stamp: a challenger replaces a pin only when the same held-out tasks are at least as good on accepted patches, autonomous correction, and human interventions, and the weights fit the gate beside BarraCUDA. Loss and tokens per second do not promote. Rollback is the previous digest, today `qwen3:8b` `500a1f067a9f` on biomeGate.

## Blockers that need authorization

- Download any Qwen3.5, Gemma 4, Granite 4.2, or gpt-oss weight.
- Delete the 36.02 GiB proposed above.
- Load `qwen4` or any other Northgate model while Frostpunk is running.
- Treat an inference GGUF as a training base without a training-format check.
