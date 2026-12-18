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

## Historical plots and native HTTPS

Experiments and Middle read data/gut/hud-history/<lab>.json alongside live HUD receipts. Each history file is a JSON array from the Willis producer ledger with the original IDs, times, seed fields, parameters and results. Keep the export out of Git. Each lab needs exactly 100 suite-100 records and 1,000 suite-wide records. The loader checks the lab, gate, source, ID uniqueness and expected finite metric. It merges human receipts by ID and refuses conflicting copies. Legacy run IDs must match the producer timestamp and first twelve lab characters. A missing batch is reported as unavailable. The live endpoint still has a 500-row window per lab.

The blue and green histograms show the fraction of each batch in each bin. Gold marks the reported human values, with individual IDs below. One occupied bin with no spread is a fixed value. Receipt times and import times are distinct.

Build the sync_hud and check_pages examples with cargo build --release --locked --example sync_hud --example check_pages. The primary watcher loads sync_hud.exe from the primary release directory under examples. Watch-NestReceipts.ps1 -ClientId <primary PID> uses SongBird IPC by default, stops with the primary, and does not install a service. The operator capture switch is only for an explicit HTTPS fallback. Run check_pages.exe --windows to exercise all fifteen selectors and both histogram series on both native pages. Add --watch when providing a fresh pull during each page check.

## Upper to Lower continuity

The regular SongBird importer tracks the total row count plus the most recent ID and producer timestamp per lab. Under append-only ordering, the previous head has to appear at the offset given by the increase in total rows. A reset, missing overlap or a truncated initial window keeps the lab unlinked until a complete producer check. The missing count is a lower bound on unseen ledger rows, including non-scientific traffic. It is not an estimate of missing experiments. The display warns after 12 minutes without a successful import.

Repair-NestReceipts.ps1 is a foreground operator command. Pass the configured producer Destination and IdentityFile. It streams a bounded read-only export of the fifteen labs through sync_hud.exe --producer-stdin and never schedules SSH. Use an account with read access to the Willis producer ledger. Routine polling uses the native SongBird path. Both paths take the same exclusive file lock and refuse conflicting identities. The producer path also refuses snapshots omitting any cached receipt. Keep the report with the archive. A failed import retains the previous checkpoint, and a retry can reconcile records already written before a report failure.

This detects continuity of the observed tail under the producer's append-only contract. It cannot prove an unchanged prefix or detect substitution of an older row that leaves the count and head intact. The immutable reference distributions have their own independent archive manifest.
