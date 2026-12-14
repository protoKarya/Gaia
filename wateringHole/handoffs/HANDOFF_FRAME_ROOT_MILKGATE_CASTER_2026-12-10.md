# HANDOFF · Frame safe root + milkGate caster · 2026-12-10

## Why we blocked unlock by default

Our brick: `steamos-readonly disable` + Gaia under home → vision dead. Valve *does* document unlock for Frame debugging; community shows Frame is easy to soft-brick (dotfiles, menu factory). Default scripts stay locked; humans may unlock **briefly**.

## Safe root (do this)

1. Dev Mode + password → `ssh steamos@frame` (Valve user = **steamos**).
2. `sudo steamos-readonly disable` → one change → `sudo steamos-readonly enable`.
3. Persist in home / Flatpak / Nix / `~/devkit-game` — not rootfs.
4. QDL pack ready; re-prove vision after.

Law file: `infra/FRAMEGATE_INJECT_LAW.md`

## milkGate inside → remote caster

Kevin bringing milkGate in from midbrain. Use it as:

- **Remote cast origin** to Steam Frame (Steam Remote Play / Link / Sunshine→Moonlight / inkFish)
- **octoPus arm host** (`steam-provision/deploy-to-device.sh` — already milkGate|eastGate)
- Keep heavy models/games off Frame’s 200 GB Gaia slice — milkGate holds weight; Frame wears

Next when milkGate DHCP/IP known: stamp IP in gut + wire cast target hostname to Frame.
