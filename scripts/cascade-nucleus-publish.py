#!/usr/bin/env python3
"""CASCADE: polaris stages → GitHub release → Willis pulls → local/eastgate follow.

Publishes FULL NUCLEUS packs (windows + linux) as GitHub release assets.
Commits only manifests/scripts/law (not the fat binaries) so git stays lean.
Bins live on the release; Willis is the persistent WAN mirror.
"""
from __future__ import annotations

import json
import subprocess
import zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEPOT_ROOT = ROOT / "depot" / "ecoprimal-nucleus"
TARGETS = {
    "windows-x86_64": DEPOT_ROOT / "windows-x86_64",
    "linux-x86_64": DEPOT_ROOT / "linux-x86_64",
    # arm packs land here when harvested:
    # "linux-aarch64": DEPOT_ROOT / "linux-aarch64",
}
REPOS = ["protoKarya/Gaia", "ecoPrimal/Gaia"]
CASCADE_LAW = ROOT / "data" / "zk-public" / "nucleus-cascade.json"
MESH_NOTE = ROOT / "data" / "neutron" / "ecoprimal-nucleus-cascade.json"
HANDOFF = ROOT / "wateringHole" / "handoffs" / "NUCLEUS_CASCADE_GITHUB_WILLIS_2026-12-05.md"


def run(cmd: list[str], check: bool = True) -> subprocess.CompletedProcess:
    print("+", " ".join(cmd))
    return subprocess.run(cmd, cwd=str(ROOT), check=check, text=True, capture_output=True)


def refresh_manifest(target: str, depot: Path) -> dict:
    bins = []
    for p in sorted(depot.iterdir()):
        if not p.is_file():
            continue
        if p.suffix.lower() in {".json", ".md", ".zip"}:
            continue
        # skip duplicate bare PE siblings when .exe exists
        if not p.suffix and (depot / f"{p.name}.exe").exists():
            continue
        name = p.stem if p.suffix.lower() == ".exe" else p.name
        bins.append(
            {
                "name": name,
                "dest": p.name,
                "bytes": p.stat().st_size,
                "mb": round(p.stat().st_size / (1024 * 1024), 2),
            }
        )
    man = {
        "law": "FULL NUCLEUS atomics · cascade GitHub→Willis→local · gates follow polaris",
        "generated": datetime.now(timezone.utc).isoformat(),
        "host": subprocess.check_output(["hostname"], text=True).strip(),
        "family": "gaia-pi",
        "node": "polaris",
        "target": target,
        "depot": str(depot),
        "count_ok": len(bins),
        "count_miss": 0,
        "missing": [],
        "bins": bins,
    }
    (depot / "NUCLEUS_BINS.json").write_text(json.dumps(man, indent=2), encoding="utf-8")
    lines = [
        f"# FULL NUCLEUS — {target}",
        "",
        f"- generated: {man['generated']}",
        f"- ok: {man['count_ok']}",
        "",
        "| primal | MB |",
        "|--------|----|",
    ]
    for b in bins:
        lines.append(f"| {b['name']} | {b['mb']} |")
    (depot / "README.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    return man


def make_zip(target: str, depot: Path, man: dict) -> Path:
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d")
    out = DEPOT_ROOT / f"ecoprimal-nucleus-{target}-{stamp}.zip"
    with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(depot / "NUCLEUS_BINS.json", arcname="NUCLEUS_BINS.json")
        readme = depot / "README.md"
        if readme.exists():
            zf.write(readme, arcname="README.md")
        for row in man.get("bins", []):
            src = depot / row["dest"]
            if src.exists():
                zf.write(src, arcname=row["dest"])
    print(f"zip → {out.name} ({out.stat().st_size / 1048576:.1f} MB)")
    return out


def gh_release(tag: str, zips: list[Path], cascade: dict) -> dict:
    notes_path = DEPOT_ROOT / "_CASCADE_NOTES.md"
    notes = (
        "# FULL NUCLEUS cascade\n\n"
        "polaris stages → GitHub release → Willis pulls → local/eastgate/biomeOS follow.\n\n"
        f"- tag: `{tag}`\n"
        f"- packs: {', '.join(z.name for z in zips)}\n"
        f"- law: shared beardog genetic · vertical + lateral\n\n"
        "## Willis pull\n\n"
        "```bash\nbash scripts/cascade-nucleus-willis-pull.sh\n```\n\n"
        "## Local pull (from Willis)\n\n"
        "```powershell\npowershell -NoProfile -File scripts\\cascade-nucleus-local-pull.ps1\n```\n"
    )
    notes_path.write_text(notes, encoding="utf-8")
    title = f"FULL NUCLEUS cascade ({', '.join(cascade['targets'].keys())})"
    result: dict = {"tag": tag, "repos": {}}
    assets = [str(z) for z in zips] + [str(notes_path), str(CASCADE_LAW)]
    for repo in REPOS:
        c = run(
            [
                "gh",
                "release",
                "create",
                tag,
                *assets,
                "--repo",
                repo,
                "--title",
                title,
                "--notes-file",
                str(notes_path),
            ],
            check=False,
        )
        entry = {"create_ok": c.returncode == 0, "stderr": (c.stderr or "")[-400:]}
        if c.returncode != 0:
            # release may exist — upload/clobber assets
            for asset in assets:
                u = run(
                    ["gh", "release", "upload", tag, asset, "--repo", repo, "--clobber"],
                    check=False,
                )
                entry.setdefault("uploads", {})[Path(asset).name] = u.returncode == 0
        result["repos"][repo] = entry
        print(f"gh {repo}: {'OK' if entry.get('create_ok') or any(entry.get('uploads', {}).values()) else 'FAIL'}")
    return result


def write_cascade_law(tag: str, zips: dict[str, Path], mans: dict[str, dict]) -> dict:
    payload = {
        "ok": True,
        "organ": "nucleus-cascade",
        "law": "polaris stages · GitHub persists · Willis mirrors · local/eastgate/biomeOS pull the same genetic",
        "generated": datetime.now(timezone.utc).isoformat(),
        "tag": tag,
        "repos": REPOS,
        "flow": [
            "1. polaris harvest/stage → depot/ecoprimal-nucleus/<target>/",
            "2. cascade-nucleus-publish.py → GitHub release assets",
            "3. Willis: cascade-nucleus-willis-pull.sh → /home/gaia/tower/bin + /opt/Gaia/depot",
            "4. local/eastgate: cascade-nucleus-local-pull.ps1 ← Willis (or GitHub if Willis down)",
        ],
        "targets": {
            t: {
                "zip": zips[t].name,
                "bytes": zips[t].stat().st_size,
                "count_ok": mans[t].get("count_ok"),
                "bins": [b["name"] for b in mans[t].get("bins", [])],
            }
            for t in zips
        },
        "willis": {
            "origin": "golgiSydney",
            "bin_path": "/home/gaia/tower/bin",
            "depot_path": "/opt/Gaia/depot/ecoprimal-nucleus",
            "pull_script": "scripts/cascade-nucleus-willis-pull.sh",
        },
        "local": {
            "pull_script": "scripts/cascade-nucleus-local-pull.ps1",
            "depot": "depot/ecoprimal-nucleus",
            "follow": ["eastgate", "biomeOS plasmidBin", "irongate"],
        },
        "awaiting": ["linux-aarch64 / windows-arm64 packs when harvested"],
    }
    CASCADE_LAW.parent.mkdir(parents=True, exist_ok=True)
    CASCADE_LAW.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    MESH_NOTE.parent.mkdir(parents=True, exist_ok=True)
    MESH_NOTE.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    pony = ROOT / "data" / "neutron" / "pony-express.jsonl"
    with pony.open("a", encoding="utf-8") as f:
        f.write(
            json.dumps(
                {
                    "ts": payload["generated"],
                    "from": "polaris",
                    "to": "mesh",
                    "kind": "nucleus-cascade-publish",
                    "body": f"FULL NUCLEUS cascade {tag} → GitHub→Willis→local",
                }
            )
            + "\n"
        )
    return payload


def write_handoff(tag: str, cascade: dict) -> None:
    lines = [
        "# NUCLEUS CASCADE — GitHub → Willis → local",
        "",
        f"**When:** {datetime.now(timezone.utc).strftime('%Y-%m-%d')}",
        f"**Tag:** `{tag}`",
        "",
        "## Law",
        "",
        "polaris stages · GitHub persists packs · Willis is the WAN mirror ·",
        "eastgate / biomeOS / local pull the **same genetic** (vertical + lateral).",
        "",
        "## Packs",
        "",
    ]
    for t, info in cascade["targets"].items():
        lines.append(f"- `{t}`: {info['zip']} · {info['count_ok']} bins · {info['bytes'] // 1048576} MB")
    lines += [
        "",
        "## Commands",
        "",
        "```bash",
        "# on Willis",
        "bash scripts/cascade-nucleus-willis-pull.sh",
        "```",
        "",
        "```powershell",
        "# on polaris / eastgate",
        "powershell -NoProfile -File scripts\\cascade-nucleus-local-pull.ps1",
        "```",
        "",
        "*lub-DUB*",
        "",
    ]
    HANDOFF.write_text("\n".join(lines), encoding="utf-8")


def git_publish_thin() -> dict:
    files = [
        "scripts/cascade-nucleus-publish.py",
        "scripts/cascade-nucleus-willis-pull.sh",
        "scripts/cascade-nucleus-local-pull.ps1",
        "data/zk-public/nucleus-cascade.json",
        "data/neutron/ecoprimal-nucleus-cascade.json",
        "wateringHole/handoffs/NUCLEUS_CASCADE_GITHUB_WILLIS_2026-12-05.md",
        "depot/ecoprimal-nucleus/windows-x86_64/NUCLEUS_BINS.json",
        "depot/ecoprimal-nucleus/windows-x86_64/README.md",
        "depot/ecoprimal-nucleus/linux-x86_64/NUCLEUS_BINS.json",
        "depot/ecoprimal-nucleus/linux-x86_64/README.md",
        "data/zk-public/nucleus-on-vps.json",
        "cellMembrane/crates/cellmembrane-types/src/ecosystem.rs",
    ]
    for rel in files:
        if (ROOT / rel).exists():
            run(["git", "add", "-f", rel], check=False)
    st = run(["git", "status", "--porcelain"], check=False)
    out = {"commit": None, "pushes": {}}
    if st.stdout.strip():
        run(
            [
                "git",
                "commit",
                "-m",
                "cascade: FULL NUCLEUS GitHub→Willis→local genetic (manifests+scripts)",
            ],
            check=False,
        )
        out["commit"] = run(["git", "rev-parse", "--short", "HEAD"], check=False).stdout.strip()
    for remote in ("origin", "eastgate", "forge-gaia"):
        r = run(["git", "push", remote, "HEAD"], check=False)
        out["pushes"][remote] = r.returncode == 0
        print(f"push {remote}: {'OK' if r.returncode == 0 else 'FAIL'}")
    return out


def main() -> int:
    mans: dict[str, dict] = {}
    zips: dict[str, Path] = {}
    for target, depot in TARGETS.items():
        if not depot.is_dir():
            print(f"SKIP missing depot {depot}")
            continue
        man = refresh_manifest(target, depot)
        if man["count_ok"] < 1:
            print(f"SKIP empty {target}")
            continue
        mans[target] = man
        zips[target] = make_zip(target, depot, man)

    if not zips:
        raise SystemExit("no packs to publish")

    tag = f"ecoprimal-nucleus-cascade-{datetime.now(timezone.utc).strftime('%Y%m%d-%H%M')}"
    cascade = write_cascade_law(tag, zips, mans)
    write_handoff(tag, cascade)
    gh = gh_release(tag, list(zips.values()), cascade)
    git = git_publish_thin()

    summary = {"tag": tag, "github": gh, "git": git, "targets": {t: z.name for t, z in zips.items()}}
    print("\n=== CASCADE PUBLISH ===")
    print(json.dumps(summary, indent=2)[:3000])
    (DEPOT_ROOT / "LAST_CASCADE.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
