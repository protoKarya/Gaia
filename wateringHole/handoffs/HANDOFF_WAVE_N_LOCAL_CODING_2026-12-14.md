# HANDOFF — Wave N · local coding independence · 2026-12-14

Nest `N:\Gaia` was left dirty on purpose. About 569 tracked files were already modified before this pass. None of them were staged, discarded, or committed. Wave L/M drills were not reopened. No second inference router. No public FASTQ fetch. No Rust install on eastGate or biomeGate. No reboot. No commercial submit.

The bounded coding work lives outside the nest at `N:\wave-n-work\`. The reviewable patch is `wateringHole/handoffs/wave-n-agents-inventory.patch`. It is not applied to a nest crate and it is not committed.

## Inventory

| Harness | Where | What it can do here |
|---|---|---|
| OpenCode 1.19.6 | `C:\Users\mokke\AppData\Roaming\npm\opencode.cmd` | Terminal agent. `opencode run`. Tools, shell, session ids. This is the harness that ran. |
| Aider 0.86.2 | `Python312\Scripts\aider.exe` | Terminal editor. Prior Basalt/Fleet evidence exists. Not started this pass. One harness only. |
| Cline 4.1.28 | VS Code extension `saoudrizwan.claude-dev` | Not on PATH. Not installed in Cursor. Package ships OpenTelemetry exporters and an Account command. |
| Kilo 7.8.40 | VS Code extension `kilocode.kilo-code` | Same editor as Cline. Not in Cursor. |
| Continue 2.0.0 | VS Code extension, config `C:\Users\mokke\.continue\config.yaml` | FIM only. `apiBase` `http://127.0.0.1:7780/v1`, models `qwen2.5-coder:1.5b` and `:7b`. Not an agent. |
| Cursor | extensions installed: remote-containers, remote-ssh, remote-wsl | No local coding extension in this editor. |
| DeepSeek Harness | not found on PATH or as a project | Basalt's tree has DeepSeek model notes, not a coding-harness integration. |
| ARML | no authoritative project found | Left unidentified. |

Home OpenCode config `C:\Users\mokke\.config\opencode\opencode.json` still names `gaia-tissue-code:*` on Fleet `127.0.0.1:11435`. That file was not rewritten. The isolated runs carried their own `opencode.json` with provider `basalt` at `http://127.0.0.1:18080/v1`, model `qwen4`, `share: disabled`, webfetch denied. Event `cost` was 0.

`gaia-tissue-*` remains a melted tag. These runs did not call it.

## Basalt coding contracts

Seat `http://127.0.0.1:18080/v1`, model `qwen4`, loaded, `context_length` 65536. `qwen3.6` is present and unloaded. It was not loaded. Ollama/Fleet pin `qwen3:8b` was not changed. GPU stayed on the already-resident model: about 26–29 GB, 21–24% utilization, ~91 W. No second Northgate model was started.

| Contract | Result | Timing |
|---|---|---|
| Tool-call generation (`tool_choice: required`) | `read_file` with `{"path":"README.md"}`, `reasoning_tokens` 0 | 0.309 s. Prompt 961 tok/s. Generation 298 tok/s, 18 tokens. |
| Tool-result consumption | Follow-up reply was exactly `local` | 0.104 s |
| JSON schema `response_format` | `{"ok": true, "file": "lib.rs"}` | 0.190 s. Generation 220 tok/s. |
| File edit | OpenCode `edit` tool, one function body | inside the 11.9 s task |
| Compiler output | OpenCode ran `cargo test` and stopped on pass | test binary 0.61 s |
| Unsupported vs defect | Tools and json_schema are supported on this Basalt. The first `lithium code --harness` failure was a wrapper defect: OpenCode inherited the nest as its process directory and the work dir had no Basalt provider. Exit 1 in 1.5 s, ledger `lithium-1797268097-code-harness`. After `current_dir` plus a project `opencode.json`, the same command exited 0. | |

`--variant none` did not remove all reasoning tokens. The edit step still reported `reasoning: 376`.

## Demonstrated

1. Independent terminal harness. OpenCode, Basalt `qwen4`, session `ses_d8a7b3c72ffeb1MTqkbiKP2rFY`. Isolated crate `N:\wave-n-work\agents-inventory`. It read `src/lib.rs`, edited only `discover`, ran `cargo test`, and stopped. Wall clock 11.9 s. Exit 0. Human interventions on that patch: none.
2. The test `finds_exe_on_path` failed before the edit (`left: []`, `right: ["aider", "opencode"]`) and passed after. An independent `cargo test` of that crate also exited 0. Diff is one file, +19/−2.
3. Read-only review through LiTHIUM. `lithium code --harness opencode --dir N:\wave-n-work\invoke-probe` read `README.md` and replied `local`. The file hash stayed `6AB522E96F5DF1879384CDB7259899145E81EF4E4AB375D040E277CE5582048B`. No new source file. Wall 39.3 s, most of it before the first tool. Ledger `lithium-1797268159-code-harness`, exit 0. Session `lithium-agents`.
4. LiTHIUM 0.2.0, contract `lithium.cli.v1` unchanged for `ask` / `code` without `--harness`. New commands: `lithium agents list`, `lithium agents inspect <name>`, `lithium code --harness <opencode|aider> --dir <outside-nest>`. `agents list` found aider 0.86.2 and opencode 1.19.6. `agents inspect cline` exited 2. A harness `--dir` inside `N:\Gaia` exited 2. A missing `--dir` exited 1. Ledger kind `agents`: `lithium-1797268089-agents`.
5. Unit test `harness::tests::finds_exe_on_path` passes in the lithium crate. It is the same PATH rule the agent wrote.

## Partial

- Cursor itself has no Cline, Kilo, or Continue install. The local IDE extensions are in VS Code. Nothing was installed into Cursor, and Cline was not driven inside this editor. A repository read did happen, through OpenCode, on the isolated README.
- `lithium code --harness` does not inject a Basalt `opencode.json`. The work directory has to carry one. The home config still points at `gaia-tissue-*` on Fleet.
- Aider is installed and was not run. DeepSeek Harness and ARML were not found, so they were not evaluated.
- The 39 s read-only run is a single-agent baseline, not a soak. GPU utilization stayed near 21%. The earlier 80 s Fleet recovery is still explained by Basalt holding ~29 GB while another runtime wants the same card. This pass did not add Northgate concurrency.

## Untested

- Aider against Basalt on this pass.
- Cline or Kilo inside Cursor.
- Continue completion against `:7780`.
- JSON-schema inside OpenCode's own loop (the schema probe was a direct Basalt request).
- Secondary-gate specialists, multi-agent delegation, neuralSpring scoring.
- Training of any kind.

## Law for the next seat

One harness at a time. Basalt keeps `qwen4`. Ollama and Fleet keep `qwen3:8b`. Do not load `qwen3.6` on Basalt while `qwen4` is resident unless the card is actually free. Do not point a harness at the nest. Do not commit unless asked. The patch to bring back, if wanted, is `wave-n-agents-inventory.patch`.
