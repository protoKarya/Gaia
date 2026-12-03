#!/usr/bin/env python3
"""Publish FULL NUCLEUS ecoPrimals pack → GitHub release + Forgejo + gate inject + pony mesh."""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEPOT = ROOT / "depot" / "ecoprimal-nucleus" / "windows-x86_64"
MANIFEST = DEPOT / "NUCLEUS_BINS.json"
HANDOFF = ROOT / "wateringHole" / "handoffs" / "ECOPRIMAL_NUCLEUS_DEPLOY_2026-12-03.md"
MESH_NOTE = ROOT / "data" / "neutron" / "ecoprimal-nucleus-publish.json"

# Gate inject targets (user, host, password, remote plasmid path)
GATES = [
    ("eastgate", "192.168.4.248", "eastgate", "~/Gaia/primals/biomeOS/plasmidBin/primals"),
    ("eastgate", "192.168.4.244", "eastgate", "~/Gaia/primals/biomeOS/plasmidBin/primals"),
    ("irongate", "192.168.4.237", "irongate", "~/Gaia/primals/biomeOS/plasmidBin/primals"),
    ("sporegate", "192.168.4.3", "sporegate", "~/Gaia/primals/biomeOS/plasmidBin/primals"),
    ("eastgate", "192.168.4.3", "eastgate", "~/Gaia/primals/biomeOS/plasmidBin/primals"),
    ("southgate", "192.168.4.148", "southgate", "~/Gaia/primals/biomeOS/plasmidBin/primals"),
]


def run(cmd: list[str], check: bool = True, cwd: Path | None = None) -> subprocess.CompletedProcess:
    print("+", " ".join(cmd))
    return subprocess.run(cmd, cwd=str(cwd or ROOT), check=check, text=True, capture_output=True)


def load_manifest() -> dict:
    if not MANIFEST.exists():
        raise SystemExit(f"missing {MANIFEST} — run stage-ecoprimal-bins.ps1 first")
    return json.loads(MANIFEST.read_text(encoding="utf-8-sig"))


def make_zip() -> Path:
    man = load_manifest()
    tag = datetime.now(timezone.utc).strftime("%Y%m%d")
    out = ROOT / "depot" / "ecoprimal-nucleus" / f"ecoprimal-nucleus-windows-x86_64-{tag}.zip"
    out.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(MANIFEST, arcname="NUCLEUS_BINS.json")
        readme = DEPOT / "README.md"
        if readme.exists():
            zf.write(readme, arcname="README.md")
        redox = DEPOT.parent / "DAILY_DRIVER_REDOX.md"
        if redox.exists():
            zf.write(redox, arcname="DAILY_DRIVER_REDOX.md")
        for row in man.get("bins", []):
            name = row["dest"]
            src = DEPOT / name
            if src.exists():
                zf.write(src, arcname=name)
    mb = out.stat().st_size / (1024 * 1024)
    print(f"zip → {out} ({mb:.1f} MB)")
    return out


def write_handoff(man: dict, zip_path: Path) -> None:
    HANDOFF.parent.mkdir(parents=True, exist_ok=True)
    lines = [
        "# ECOPRIMAL NUCLEUS deploy — 2026-12-03",
        "",
        "**Law:** polaris stages · mesh publishes · gates follow",
        "",
        f"- generated: `{man.get('generated')}`",
        f"- host: `{man.get('host')}` · family `{man.get('family')}` · node `{man.get('node')}`",
        f"- bins ok: **{man.get('count_ok')}** · miss: **{man.get('count_miss')}**",
        f"- pack: `{zip_path.name}`",
        f"- depot: `depot/ecoprimal-nucleus/windows-x86_64/`",
        "",
        "## Channels",
        "",
        "1. GitHub release asset (protoKarya/Gaia or ecoPrimal/Gaia)",
        "2. Forgejo eastgate remote push (manifest + scripts)",
        "3. Direct inject → gate `plasmidBin/primals/`",
        "4. Pony Express mesh announce",
        "",
        "## Gate follow",
        "",
        "```powershell",
        "powershell -NoProfile -File scripts\\deploy-ecoprimal-gate.ps1 -GatePath <gate-root>",
        "```",
        "",
        "Or unpack zip into `plasmidBin/primals/` then boot `biomeos` Full · family `gaia-pi`.",
        "",
        "## Windows redox (in this biomeos stamp)",
        "",
        "- pid-first readiness (no 10s×N UDS false WARNs)",
        "- tarpc TCP sidecar + `.tarpc.port`",
        "- topology.rescan prefers TCP `:31415`",
        "",
        "*lub-DUB*",
        "",
    ]
    HANDOFF.write_text("\n".join(lines), encoding="utf-8")
    print(f"handoff → {HANDOFF}")


def write_mesh_note(man: dict, zip_path: Path, results: dict) -> None:
    MESH_NOTE.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "ts": datetime.now(timezone.utc).isoformat(),
        "type": "ecoprimal-nucleus-publish",
        "law": "FULL NUCLEUS atomics · gates follow polaris",
        "count_ok": man.get("count_ok"),
        "count_miss": man.get("count_miss"),
        "zip": zip_path.name,
        "zip_bytes": zip_path.stat().st_size,
        "bins": [b["name"] for b in man.get("bins", [])],
        "channels": results,
    }
    MESH_NOTE.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    # also append pony-express style line
    pony = ROOT / "data" / "neutron" / "pony-express.jsonl"
    with pony.open("a", encoding="utf-8") as f:
        f.write(
            json.dumps(
                {
                    "ts": payload["ts"],
                    "from": "polaris",
                    "to": "mesh",
                    "kind": "ecoprimal-nucleus-publish",
                    "body": f"FULL NUCLEUS {man.get('count_ok')}/21 windows pack {zip_path.name} published — gates follow",
                }
            )
            + "\n"
        )
    print(f"mesh note → {MESH_NOTE}")


def git_publish() -> dict:
    out: dict = {"commit": None, "pushes": {}}
    files = [
        "scripts/stage-ecoprimal-bins.ps1",
        "scripts/deploy-ecoprimal-gate.ps1",
        "scripts/publish-ecoprimal-nucleus.py",
        "depot/ecoprimal-nucleus/DAILY_DRIVER_REDOX.md",
        "depot/ecoprimal-nucleus/windows-x86_64/NUCLEUS_BINS.json",
        "depot/ecoprimal-nucleus/windows-x86_64/README.md",
        "wateringHole/handoffs/ECOPRIMAL_NUCLEUS_DEPLOY_2026-12-03.md",
        "data/neutron/ecoprimal-nucleus-publish.json",
    ]
    for rel in files:
        p = ROOT / rel
        if p.exists():
            run(["git", "add", "-f", rel], check=False)

    st = run(["git", "status", "--porcelain"], check=False)
    if not st.stdout.strip():
        print("git: nothing new to commit")
    else:
        msg = "publish: FULL NUCLEUS ecoPrimals windows pack + gate deploy scripts (polaris)"
        run(["git", "commit", "-m", msg], check=False)
        out["commit"] = run(["git", "rev-parse", "--short", "HEAD"]).stdout.strip()

    for remote, ref in [
        ("origin", "HEAD"),
        ("eastgate", "HEAD"),
        ("forge-gaia", "HEAD"),
    ]:
        r = run(["git", "push", remote, ref], check=False)
        ok = r.returncode == 0
        out["pushes"][remote] = {
            "ok": ok,
            "stderr": (r.stderr or "")[-400:],
            "stdout": (r.stdout or "")[-200:],
        }
        print(f"push {remote}: {'OK' if ok else 'FAIL'}")
    return out


def gh_release(zip_path: Path, man: dict) -> dict:
    tag = f"ecoprimal-nucleus-windows-{datetime.now(timezone.utc).strftime('%Y%m%d-%H%M')}"
    title = f"FULL NUCLEUS ecoPrimals windows-x86_64 ({man.get('count_ok')} bins)"
    notes = (
        f"Deployable FULL NUCLEUS atomics from polaris.\n\n"
        f"- ok: {man.get('count_ok')} · miss: {man.get('count_miss')}\n"
        f"- family: {man.get('family')} · node: {man.get('node')}\n"
        f"- See DAILY_DRIVER_REDOX.md inside the zip.\n"
        f"- Inject: unpack into plasmidBin/primals/ then biomeos Full.\n"
    )
    repos = ["protoKarya/Gaia", "ecoPrimal/Gaia"]
    result: dict = {"tag": tag, "repos": {}}
    for repo in repos:
        # create release (ignore if exists)
        c = run(
            [
                "gh",
                "release",
                "create",
                tag,
                str(zip_path),
                "--repo",
                repo,
                "--title",
                title,
                "--notes",
                notes,
            ],
            check=False,
        )
        result["repos"][repo] = {
            "ok": c.returncode == 0,
            "stderr": (c.stderr or "")[-500:],
            "stdout": (c.stdout or "")[-300:],
        }
        print(f"gh release {repo}: {'OK' if c.returncode == 0 else 'FAIL'}")
        if c.returncode != 0:
            # try upload to existing
            u = run(
                ["gh", "release", "upload", tag, str(zip_path), "--repo", repo, "--clobber"],
                check=False,
            )
            result["repos"][repo]["upload"] = u.returncode == 0
            print(f"gh upload {repo}: {'OK' if u.returncode == 0 else 'FAIL'}")
    return result


def inject_gates(zip_path: Path) -> dict:
    try:
        import paramiko
    except ImportError:
        return {"error": "paramiko missing"}

    results: dict = {}
    exe_files = list(DEPOT.glob("*.exe"))
    meta = [DEPOT / "NUCLEUS_BINS.json", DEPOT / "README.md"]
    for user, host, password, remote_dir in GATES:
        key = f"{user}@{host}"
        print(f"inject → {key} …")
        try:
            client = paramiko.SSHClient()
            client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
            client.connect(host, username=user, password=password, timeout=8, allow_agent=False, look_for_keys=False)
            # resolve home path
            _, stdout, _ = client.exec_command(f"mkdir -p {remote_dir} && echo OK && pwd")
            out = stdout.read().decode(errors="replace")
            sftp = client.open_sftp()
            # expand ~
            _, stdout, _ = client.exec_command(f"bash -lc 'echo {remote_dir}'")
            expanded = stdout.read().decode().strip() or remote_dir
            if expanded.startswith("~"):
                _, stdout, _ = client.exec_command("bash -lc 'echo $HOME'")
                home = stdout.read().decode().strip()
                expanded = expanded.replace("~", home, 1)
            client.exec_command(f"mkdir -p {expanded}")
            time.sleep(0.2)
            uploaded = 0
            failed = []
            for src in exe_files + [m for m in meta if m.exists()]:
                dest = f"{expanded}/{src.name}"
                try:
                    sftp.put(str(src), dest)
                    # also bare name without .exe for launcher parity
                    if src.suffix == ".exe":
                        bare = f"{expanded}/{src.stem}"
                        try:
                            sftp.put(str(src), bare)
                        except OSError:
                            pass
                    uploaded += 1
                except OSError as e:
                    failed.append(f"{src.name}: {e}")
            # drop zip too
            try:
                sftp.put(str(zip_path), f"{expanded}/{zip_path.name}")
            except OSError as e:
                failed.append(f"zip: {e}")
            sftp.close()
            client.close()
            results[key] = {"ok": True, "uploaded": uploaded, "failed": failed[:5], "dest": expanded}
            print(f"  OK {uploaded} files → {expanded}")
        except Exception as e:  # noqa: BLE001 — report per-gate
            results[key] = {"ok": False, "error": str(e)}
            print(f"  FAIL {e}")
    return results


def main() -> int:
    man = load_manifest()
    if man.get("count_miss", 1):
        print(f"WARN miss={man.get('missing')} — publishing anyway")
    zip_path = make_zip()
    write_handoff(man, zip_path)
    results = {
        "git": git_publish(),
        "github": gh_release(zip_path, man),
        "inject": inject_gates(zip_path),
    }
    write_mesh_note(man, zip_path, results)
    # refresh mesh note into git lightly (best-effort)
    run(["git", "add", "-f", "data/neutron/ecoprimal-nucleus-publish.json"], check=False)
    run(
        ["git", "commit", "-m", "mesh: ecoprimal nucleus publish receipt"],
        check=False,
    )
    run(["git", "push", "origin", "HEAD"], check=False)
    run(["git", "push", "eastgate", "HEAD"], check=False)

    print("\n=== PUBLISH SUMMARY ===")
    print(json.dumps({k: v for k, v in results.items() if k != "inject"}, indent=2)[:2000])
    print("inject:", json.dumps(results["inject"], indent=2)[:2000])
    ok_inject = sum(1 for v in results["inject"].values() if isinstance(v, dict) and v.get("ok"))
    print(f"gates injected OK: {ok_inject}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
