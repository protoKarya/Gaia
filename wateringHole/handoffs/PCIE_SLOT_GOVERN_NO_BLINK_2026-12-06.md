# PCIe slot govern · no blink terminals — 2026-12-06

## Blink cause

`gaia-hud` **and** `GaiaGpuEnvelope` (`gaia-gpu-watch`) both called `nvidia-smi` /
`tasklist` every 2s **without** `CREATE_NO_WINDOW` → dozens of conhost flashes.

## Fix

1. All watch child processes use `CREATE_NO_WINDOW` (0x08000000).
2. HUD `spawn_watch` is **follow-only** when `gpu-envelope.json` is fresh (<6s);
   SYSTEM task owns ACT. `/api/gpu` uses `envelope_for_api()`.
3. `gaia-hands` `run_shell` also CREATE_NO_WINDOW.

## Slot law (not a 5090 identity)

This plane is **PCIe governance** — same pattern as biomeOS boot/GRUB + toadStool
`pcie_topology` / NPU (Akida) / VFIO mouths:

| Layer | Role |
|-------|------|
| biomeOS GRUB / livespore | root boot · firmware path |
| toadStool PCIe topology | bridges, switches, NPU/GPU placement |
| `gaia-gpu-watch` ACT | Windows mouth: discover caps from **whatever** is in the slot |

Caps are **discovered** each tick:

- `soft_cap_w = 80% × power.max_limit`
- `hw_floor_w = power.min_limit`
- `lock_max_mhz = 80% × clocks.max.sm`
- `pci.bus_id` in envelope

No NVIDIA → `ok:false` envelope (honest empty slot). NPU / m.2 hyper still
governed at toadStool/biomeOS altitude; this watch is the NVIDIA smi mouth on
the same slot doctrine.

## Unified prompt

```powershell
. C:\Users\mokke\Desktop\Gaia\runtime\gaia-prompt.ps1
```

Add that line to `$PROFILE` once. Title: `GAIA · GAIA@HOME (lub-DUB)`.
