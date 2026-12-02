# RustDesk — pause gates · local KEY sandbox

**When:** 2026-12-02  
**Why:** Production still feels Key mismatch. Pivot to **see and feel** the pin on local lab before more gate surgery.

## Pivot

- **Pause** east/spore remoting chase as primary.
- **Play** in `runtime/rd-sandbox/` — docker alpha/beta hbbs (different keys).
- **benchScale** topology: `FORGE/.../benchScale/topologies/rustdesk-key-lab.yaml` (+ copy under `runtime/rd-sandbox/`).
- **agentReagents** later: `test-ubuntu24-rustdesk-only.yaml` for full GNOME VMs when libvirt/Hyper-V available (Hyper-V currently Disabled; Docker is the local substrate).

## Automated test of OUR process

```powershell
docker compose -f runtime/rd-sandbox/docker-compose.yml up -d
python runtime/rd-sandbox/test_our_process.py
# → 28/28 PASS (2026-12-02): reproduces keep-pin mismatch, proves clear-pin heal, restores Willis ORIGIN
```

See `runtime/rd-sandbox/PROCESS.md` (docs + checklist).

## Feel script

```powershell
powershell -File runtime/rd-sandbox/show-keys.ps1
powershell -File runtime/rd-sandbox/experiment-mismatch.ps1 -Phase alpha
powershell -File runtime/rd-sandbox/experiment-mismatch.ps1 -Phase beta-keep-pin   # EXPECT mismatch class
powershell -File runtime/rd-sandbox/experiment-mismatch.ps1 -Phase beta-clear-pin  # heal
powershell -File runtime/rd-sandbox/experiment-mismatch.ps1 -Phase restore         # Willis ORIGIN
```

**Tooling bugs fixed while testing:** restore must use `backup-ORIGIN` (not LATEST overwritten by alpha); `beta-keep-pin` must re-seed old pin after mouth write.

## Law unchanged

ID = one pin. Relay = ring. Key empty in prod KEYLESS. `keys_confirmed` is the mismatch memory. House hbbs stays masked.
