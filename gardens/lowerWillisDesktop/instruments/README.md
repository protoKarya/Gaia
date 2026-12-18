# Lower Willis scientific receipts

Open Experiments in the primary petalTongue window on NorthGate with N:\Gaia selected. Choose a lab above the reference histogram. Run lab and Run all 15 append locally. Sweep 20 uses the Anderson disorder schedule. Sweep 32 uses the first 32 successive Gonzales seeds starting at 20000. A sweep keeps every attempt. Purple points show retained observations and orange points show rejections among the latest 32 records per lab. Receipt counts include older records.

Reconcile reads the recovery index and up to 500 recent Upper rows per lab through SongBird. Publish verified · all labs is a separate public write. It checks input and solver hashes, replays each new candidate and compares its primary metric and decision. It sends measured in-band and out-of-band observations. An execution failure stays local. An API with no supplied instrument version keeps a null version and the compiled solver digest.

The public kind is instrument-trial and its source is lower-willis. The measurement is in result.observed, with result.metric, result.outcome and result.reason beside it. Do not fold these rows into the historical baseline or count them as browser human-run events. The operator time is params.at. Upper ts is ingestion time. A seed is null where no seed was used. The compact receipt carries the input manifest digest and result digest. It omits raw data and machine paths.

## Build on NorthGate

From gardens/lowerWillisDesktop build the helper with cargo +stable build --locked --offline --release --example run_lab. Copy run_lab.exe into examples beside the primary release executable. Rebuild the helper when the HUD solver, core files, driver or fixture manifest change. The helper uses the installed Node runtime under Program Files and the SongBird loopback transport on port 9901. It runs fixed embedded scripts. No npm install or additional server is needed.

Run node --test instruments/test.cjs for isolated transport tests. Run the check_pages example with --hud --windows --linked --trials for a read-only native chart walk. For the 18 December cohort add --verify-trials to open the Gonzales receipt list and run a live reconciliation.

## Recovery

Keep data/gut/lower-trials intact. Each JSONL records an attempt before evaluation, a manifest, an observation and a decision. Failed executions may end earlier. A SHA-256 link covers each previous event. The summary is disposable. A local upper-lower-*.json reservation prevents repeat sends. If acknowledgement is lost, use Reconcile and inspect the producer by ID before any manual recovery. Never delete the reservation to retry blindly. Previously verified receipts may age out of the current window. Local hash links are integrity checks, not digital signatures.

The Upper recovery index labels historical exclusions separately. Scheduled and statistically reconstructed exclusions are never posted as witnessed trials.

## NorthGate stability check

Run the following command in PowerShell 7. It uses the local process table, listener ownership, two loopback HTTP checks, the watcher mutex and the local receipt reports. It never opens, focuses, screenshots or sends input to a window.

```powershell
pwsh -NoProfile -File N:\Gaia\gardens\lowerWillisDesktop\Invoke-NorthGate.ps1
```

Ready covers the local experiment stack. The check requires five service ports plus the local GIS port, a single primary client, its watcher, all 15 linked feeds via SongBird, a checkpoint younger than 12 minutes, and an intact trial summary. A 401 response to an unauthenticated IDE boot request is expected. The local model engine has its own lifecycle and is outside this check.

### Recovery after a reboot

Use the status command first. For a missing role, use the same command with `-Role BearDog`, `-Role SongBird`, `-Role IDE` or `-Role GIS`, in that order. Each runs in its own foreground terminal. Existing matching services are reused. Conflicting listeners and unknown binaries stop the operation. The watcher uses the normal Lower Willis desktop shortcut's primary window. Once the client is running, use `-Role Watcher` if WatcherPresent is false. The watcher ends with the window. No automatic startup task is installed.

The pinned NorthGate SongBird 0.2.1 executable is in `N:\Gaia\runtime\lower-willis\songbird.exe`. Its SHA-256 is checked by the script. Keep it when cleaning Cargo artifacts. The earlier November binary lacks the compatible BearDog RPC mapping. The provider hint `N:\var\run\biomeos\neural-api.sock.port` must name port 7717. Only an obsolete pre-boot SongBird PID file can be archived automatically. The recovery script never stops an existing process.

### Receipt integrity

The two helpers take separate operating system locks. Trial execution, reconciliation and publishing share `lower-trials.lock`. Imports use `hud-sync.lock`. The empty lock files can remain after exit. Lock ownership ends with the process. The importer writes each new archive or checkpoint to a unique sibling and flushes it before replacement. A checkpoint only advances after receipt persistence. If the checkpoint is damaged, preserve both files and use the documented producer recovery path. A fresh 500-row window cannot reconstruct the older history.

A partial, wrong-gate or wrong-lab feed prevents publication. Reconcile is read-only on Upper. The operator must choose Publish verified separately. Previously acknowledged rows and unresolved sends retain their per-ID reservations.

