# Lower Willis Desktop · nest client 0.3

The primary app is petaltongue ide --workspace N:\Gaia. This Windows companion links the same petal-tongue-ui IdeApp and connects to the same local biomeOS server on 127.0.0.1 port 3142. It does not spawn a server, bind a port, install models or open the public HUD. It has its own window identity for saved layout. An optional first argument chooses the initial workspace within server policy.

## Navigation

- Lineage → thread → Working note opens lower-willis-notes/thread-NN.md in the workspace. A fresh note is an unsaved buffer until Ctrl+S. Reopening preserves unsaved edits. Conflicts use the editor's normal save flow.
- Experiments and middle share the local experiment ledger. Filter by lab to show the latest numeric series in file order. The display uses up to 120 matching metric values and eight rows per page. It reads up to the most recent 2 MiB of experiment-runs.jsonl and the local live-labs.json catalog. Counts describe that window. The polling interval is ten seconds while the view is open. The fold below holds the separately sourced terminal or middle summary.
- A catalog engine check establishes file presence only. A target count reflects manifest flags. Neither action validates a scientific result.
- Full and the IDE status strip reflect local discovery. Missing reports say nothing about another gate. Cross owns differences from the mesh WAN face.
- If disconnected, the read-only disclosures show the local catalog and lineage. Look again reconnects after the nest service is available. The client never replaces that service.

## Build and checks

Use a matching Gaia checkout with the edited petalTongue module. Run cargo build --release --locked in this directory. The only direct dependency is the checkout's petal-tongue-ui. The binary is lower-willis-desktop.exe. No gaia-ide executable needs to be shipped beside it.

Run cargo run --release --locked --example check_pages -- --offline-render for a renderer test using a fixture connection state and real local files. Omit the trailing argument to use the nest session. These checks do not save a note. The separate check_routes example sends two bounded prompts to the local agent, and can retry a work question with hermes4:14b. It prints route and success flags only. Run it explicitly when agent compute is wanted. The work check expects package version 0.3.0.

The original 0.2.0 package is a separate installed program. Source changes belong in the nest. No rebuild of the public HUD is required.
