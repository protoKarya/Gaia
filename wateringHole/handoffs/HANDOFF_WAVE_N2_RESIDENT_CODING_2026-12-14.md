# HANDOFF — Wave N.2 · resident coding · 2026-12-14

`qwen4` was not unloaded. `qwen3.6` was not loaded. The home OpenCode file was not rewritten. Nothing was committed. Rust was not installed on a gate. Frostpunk 2 stayed running.

## OpenCode reaches Basalt without a per-repo file

Home config `C:\Users\mokke\.config\opencode\opencode.json` still says `"model": "gaia-fleet/gaia-tissue-code:2026-12-05"`. That file was left as it was.

`OPENCODE_CONFIG` merges over it. With `protoKarya/LiTHIUM/config/opencode.basalt.json` set, `opencode debug config` resolves `"model": "basalt/qwen4"` and `http://127.0.0.1:18080/v1`. The stale tissue providers remain visible in the merge and are not the selected model.

`lithium code --harness opencode` now sets that variable itself, prints the model and config path before the process starts, and does not need an `opencode.json` in the work directory. Proof directory `N:\wave-n-work\no-config` contained only `README.md`.

The run read that file and replied `local`. Exit 0 in 4.4 s. Ledger `lithium-1797268888-code-harness`. Session `ses_d8a6d3268ffedgBD4i1yyepEx5`. `cost` 0. The README hash stayed `6AB522E96F5DF1879384CDB7259899145E81EF4E4AB375D040E277CE5582048B`. GPU after the call: 15278 MiB used, 16910 MiB free, 25% utilization. No second model was loaded.

## Placement

`lithium profile` only reports. It does not load, unload, or kill.

| Profile | Advice |
|---|---|
| interactive | Keep the chair. Use resident `qwen4`. Do not load another Northgate model. |
| development | OpenCode through `config/opencode.basalt.json`. Do not load `qwen3.6`. |
| gaming, batch, scientific | Background work on biomeGate `:11434` `qwen3:8b`. |
| idle | Change nothing. Unloading `qwen4` still requires an explicit authorization. |

Live reading during `profile gaming`: Basalt up, context `qwen4` 65536, biomeGate up, GPU `15259 MiB / 32607 MiB`. Frostpunk 2 pid 42056 was running. Basalt pid 25800 was resident. This pass did not call sleep or unload, so sleep-releases-memory was not measured. The earlier note still stands: Windows Basalt has no Linux-style idle-sleep; soft unload is `POST /v1/unload` and was not sent.

## biomeGate

Basalt on the RTX 5060 stays `capability_unavailable`. No Linux `basalt` binary is in the nest. The 8 GB STQ pack is not on disk. The NVFP4 packs are the 5090 files.

The independent coding task from the previous pass still stands: `/tmp/wave-n-bg/shannon.py` passed `unittest` on the second local `qwen3-ctx4k` turn, after the first reply (`4 * ln(4)`) was rejected. OpenCode on the gate still dies on external TLS (`104.16.2.34`, `104.18.10.66`) before it calls Ollama. That was not retried as a cloud session.

`lithium gates` already lists both seats: Northgate Basalt `:18080` and biomeGate `:11434`.

## Not done, and why

- No VS Code Cline or Continue task. Cline 4.1.28 has no shell entrypoint. Continue is FIM pointed at `127.0.0.1:7780`. Their config files were not rewritten.
- Aider was not started. It is on the chair PATH. Pointing it at resident `qwen4` while Frostpunk is up would take the same GPU. It is not installed on biomeGate.
- DeepSeek Harness and ARML still have no project to run.
- neuralSpring was not scored. The coding evidence is the tested Rust `discover` patch (11.9 s, no human edit) and the Shannon fix (first reply rejected, second accepted after one written diagnosis). A two-token `ready` is not that evidence.

## Constraints held

Nest dirty tree preserved. No commit. No Northgate reboot. No Rust on the gates. No public FASTQ fetch. No new router or ledger. Production pin on Ollama and Fleet remains `qwen3:8b`. Basalt's loaded model remains `qwen4`.
