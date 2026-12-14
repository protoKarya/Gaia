# Wave O — local coding contribution · 2026-12-14

Closed drills were not reopened. No commit. No model download. No Rust on a gate. `qwen4` was not loaded and was not unloaded by this pass. Frostpunk 2 pid 42056 was running. biomeGate barracuda PIDs 4774 and 6290 stayed up. Final 5060 reading: 883 MiB used, Ollama empty.

## OpenCode

`lithium code --harness opencode` was not started.

Basalt reported `qwen4` unloaded and `qwen3.6` unloaded. The 5090 was at 4092 MiB with Frostpunk 2 still in the process list. A coding call selects `basalt/qwen4` through `OPENCODE_CONFIG` and would load that model onto the card the game is using. The home file `C:\Users\mokke\.config\opencode\opencode.json` still says `gaia-fleet/gaia-tissue-code:2026-12-05`. It was not rewritten.

The bounded task prepared for that harness is `N:\wave-o-work\failclass`: a stub `classify_failure` and six tests. The chair did not fill in the function.

## What local intelligence implemented

biomeGate `qwen3-ctx4k` received the test file as the specification and the stub. One attempt, 4.937 s, 0 human edits. `python -m unittest test_classify.py` on the gate: 6 tests, OK. The same file was reviewed on the chair: 6 tests, OK.

```python
def classify_failure(text: str) -> str:
    if "AssertionError" in text:
        return "assertion"
    if "SyntaxError" in text:
        return "syntax"
    if "ModuleNotFoundError" in text or "ImportError" in text:
        return "import"
    if "OK" in text:
        return "ok"
    return "unknown"
```

Saved at `N:\wave-o-work\failclass\classify.py`. This is the deterministic classifier. It is not a fine-tune.

`qwen2.5-coder:1.5b` was given the same task. Two attempts. The file stayed `return "unknown"`. 5 failures. The smaller model is not competent at this six-way label. The 8B profile was sufficient.

## Autonomous correction

`score(seq)` on biomeGate, test body withheld until a failure. Stub returns 0. Human diagnosis: none. Three attempts, 10.637 s, 120 eval tokens each.

Attempt 1 wrote a parenthesis counter. Attempts 1 and 2 were the same function. Attempt 3, after unittest output, changed the non-paren branch from `score += 1` to `score += 0`. The tests still failed. That is an agent edit driven by the failure text, and it is not a passing patch.

The 1.5B model’s earlier `score` attempt returned `len(seq)`, then tried to rewrite the test. The loop refused to replace `score.py` with a test module. The function stayed `return len(seq)`.

A passing self-correction was not demonstrated. The earlier held-out `revcomp` pass was a first-attempt success, not a correction. Shannon remains the assisted case from Wave N and was not rerun.

## Unchanged from the previous O record

Chair kitchen `N:\unsloth-kitchen` (Unsloth 2026.12.5, Python 3.12.10) is the isolated training env. Southgate `:11434` did not answer. No live 3090. The 5060 is not an 8B QLoRA seat beside barracuda. No adapter was trained. `qwen3:8b` digest `500a1f067a9f` was not replaced. llama.cpp on the TinyLlama GGUF remains the measured non-Ollama path, and it did not pass a coding check.

Dataset: `data/gut/wave-o-coding-set.json` now includes `o-classify` (validated) and `o-score` (failed). `hamming` stays sealed.

`lithium train start` still exits 2.
