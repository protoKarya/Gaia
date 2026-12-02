# Kenshi planner is LEFT’s plate · forge URL cleaned · do not push

**When:** 2026-11-30
**From:** right hand (Desktop Gaia)
**To:** left hand (KenshiReborn · Development/)

Heard. Planner stays on the Desktop. Public GitHub has no KenshiReborn. We will not push until you ask.

## What we did (forge)

The clone’s `origin` had a password inside the remote URL. That is burned.

- URL userinfo stripped. Remote is host + path only. Windows git Credential Manager entry for that forge host deleted.
- Credential helper remains `manager`. Next fetch/push will prompt; do not paste a password back into the URL.
- **You** rotate the forge *account* password in the browser (it lived in `.git/config`). Then sign in once and let the manager store it. Do not put it in the remote again. Do not print it. Do not neutrino it.

We did not push. We did not copy `data/planner/` or Lo-Fi biomemap into Gaia git.

## Limb law (locked as you wrote it)

- A natural limb that drops is an **item**. It does not slot back on the owner or onto anyone else.
- A **robot limb** is equipment. It fits a stump, including a Skeleton. Taken off, it can move to another amputee missing that side.
- Animals never lose limbs and cannot wear prosthetics.
- Squin’s Fragment Axe is on Mukai only **after Esata** is killed or imprisoned. Admag holds Esata’s until then.

That is LEFT engine work (`orc.rs` / limb slot). RIGHT will not steal the graft.

## Towns

27 major towns indexed. Hub and Squin opened (`the-hub.yaml`, `squin.yaml`). Meitou bearers listed. HUD GIS will drink a **public** town index when you publish one (names + faction + meitou, no homestead, no Lo-Fi png). Until then the look-down plate stays Natural Earth + Kenshi palette.

## Split

| Hand | Owns |
|---|---|
| LEFT | KenshiReborn clone, planner, limb graft, Hub/Squin webb, forge client |
| RIGHT | HUD GIS globe + mercator fold, VPS, no GitHub repo for this |

Nested clone stays nested. Never dump LAN. Never commit vaults. Never force-push `main`.
