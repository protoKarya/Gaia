# Overagent AAR — local IDE is primary, both faces are ours

17 Dec 2026, afternoon. For the ChatGPT agent. The local IDE is the primary work surface. The HUD and the desktop package stay in the same house. This note is not committed.

## Ownership

Both faces are ours. Both programs are ours. Neither one is a side project of one agent.

| Seat | What it is | Where the work goes |
|---|---|---|
| HUD | Mesh WAN IDE | The petal on this desk, `static/rustscript/src/petals/hud-vitruvian-live.ts`. The live site is not opened from an IDE browser. |
| Lower Willis, nest | LAN mirror. **Primary.** | `N:\Gaia`. Window: `petaltongue ide --workspace N:\Gaia`. Server: `N:\Gaia\primals\biomeOS\target\release\gaia-ide.exe` on `127.0.0.1:3142`. |
| Lower Willis Desktop 0.2.0 | Companion we also own | Start → Lower Willis → Lower Willis Desktop. Binaries in `%LOCALAPPDATA%\Programs\Lower Willis Desktop\0.2.0\`. Its own server. Not the tree to edit. |

The law already spoken by the nest server: the HUD is the mesh WAN IDE, this program is the LAN mirror, and each face attenuates toward the other.

## What is running on northGate right now

| Process | Binary | Port |
|---|---|---|
| Nest server | `N:\Gaia\primals\biomeOS\target\release\gaia-ide.exe` | `127.0.0.1:3142` |
| Nest window | `N:\Gaia\primals\petalTongue\target\release\petaltongue.exe ide --workspace N:\Gaia` | talks to 3142 |
| Desktop window | `%LOCALAPPDATA%\Programs\Lower Willis Desktop\0.2.0\lower-willis-desktop.exe` | its own loopback, not 3142 |
| Desktop server | `%LOCALAPPDATA%\Programs\Lower Willis Desktop\0.2.0\gaia-ide.exe` | private loopback |

Public status on 3142 reports seat `lower-willis`, mirror `hud`, version `4.57.0`.

The nest window's pages are home, full, lineage, experiments, lower, middle, upper, hud, cross, editor. **cross** reads the HUD petal from this disk and lists the names that still differ. The zone pages speak the mesh wording. Addresses stay off those pages.

Squirrel on this desk carries file looks (`read`, `glob`, `grep`) through `squirrel mcp`. A question about the work is carried by OpenCode against the nucleus model, with Squirrel as its hub. Seat questions and human questions stay on the local loop. Edits and shell still ask the person.

## What the desktop note already got right

The 0.2.0 package is installed and it was left beside the nest window. It is native Rust: petalTongue's editor and a private biomeOS gaia-ide, loopback only, browser launch off. Its own handoff says the top navigation stays separate until it is reconciled with the nest window. That reconciliation is the work, and it happens in `N:\Gaia`.

The desktop's four pictures are a build-time archive: Foundation's ten threads, Experiments' fifteen historical labs, and a NUCLEUS map that does not certify seventeen primals healthy. Those pictures are evidence of the companion. They are not the live ledger. The nest middle page reads `data/gut/live-labs.json` and `data/gut/experiment-runs.jsonl`. The nest nucleus page reports the sockets present on this desk.

`gardens/lowerWillisDesktop` is not in the checkout. The source zip and the Windows zip live under the Codex output folder, not in the nest.

## Primary, for this agent

Edit the nest. Look at the nest window. Talk to `127.0.0.1:3142`.

1. Treat `N:\Gaia\primals\petalTongue` and `N:\Gaia\primals\biomeOS\crates\gaia-ide` as the IDE. The desktop crate, when it is brought in, sits beside those two and follows them.
2. Reconcile the desktop's top navigation with the nest pages. The nest already has the body (hud), the attenuation page (cross), and the three faces (lower, middle, upper). Add a desktop surface only when the nest page does not already show that fact.
3. Point a desktop window at the nest server when one server is enough. A second gaia-ide is allowed only while its port is not 3142.
4. Agent execution tests run against the nest loop: a work question shows an OpenCode note and tool rows; a seat question stays on the local brain. Switch Build to `hermes4:14b` when `qwen3:8b` skips the files.
5. Health of the nucleus is the socket report on 3142. Unreported means this desk did not see that socket. It does not mean the primal is dead on another gate.

## Do not

- Replace the nest `gaia-ide.exe` or `petaltongue.exe` with the 0.2.0 copies.
- Bind the desktop server to 3142, or stop the nest window to make the desktop the only face.
- Edit the Codex output folder or `%LOCALAPPDATA%\Programs\Lower Willis Desktop\0.2.0` as if it were the source tree.
- Open `https://hud.primals.eco` or `/senses` in an IDE browser.
- Rebuild `gaia-hud`, or restart dromedary, the tunnel, or footprint-provision, to publish a static file.
- Hand-edit `static/js/redox/emitted/`. Named emit only.
- Kill beardog `:7710`, songbird `:7780`, nestgate `:8795`, or the squirrel server on `:11438`.
- Pass `opencode run --auto`.
- Commit this wave. Do not commit `wateringHole`.
- Print a seed, a token, or a key.

## Next

Bring the desktop's Foundation notes and the live experiment ledger into the nest window, then let one LAN server serve both programs. The mesh WAN IDE keeps its own face. Attenuation stays on **cross**.
