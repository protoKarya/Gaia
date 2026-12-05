#!/usr/bin/env python3
"""Willis cascade pull via public GitHub API (no gh auth required)."""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import urllib.request
import zipfile
from pathlib import Path

REPO = os.environ.get("NUCLEUS_REPO", "protoKarya/Gaia")
PATTERN = os.environ.get("NUCLEUS_TAG_PATTERN", "ecoprimal-nucleus-cascade-")
BINDIR = Path(os.environ.get("NUCLEUS_BINDIR", "/home/gaia/tower/bin"))
DEPOT = Path(os.environ.get("NUCLEUS_DEPOT", "/opt/Gaia/depot/ecoprimal-nucleus"))
TMP = Path(os.environ.get("NUCLEUS_TMP", "/tmp/nucleus-cascade"))
ARCH = os.uname().machine
PACK_SUB = "linux-x86_64" if ARCH in {"x86_64", "amd64"} else "linux-aarch64" if ARCH in {"aarch64", "arm64"} else None
SKIP_STOP = {
    "gaia-dromedary.service",
    "gaia-hud.service",
    "gaia-gis-ext.service",
    "gaia-willis-tend.service",
    "gaia-neutrino-smtp.service",
    "gaia-sourdough.service",
}
if not PACK_SUB:
    sys.exit(f"unsupported arch: {ARCH}")


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "gaia-nucleus-cascade"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def main() -> int:
    TMP.mkdir(parents=True, exist_ok=True)
    BINDIR.mkdir(parents=True, exist_ok=True)
    (DEPOT / PACK_SUB).mkdir(parents=True, exist_ok=True)
    Path("/opt/Gaia/data/zk-public").mkdir(parents=True, exist_ok=True)

    rels = json.loads(get(f"https://api.github.com/repos/{REPO}/releases?per_page=30"))
    tag = next((r["tag_name"] for r in rels if PATTERN in r.get("tag_name", "")), None)
    if not tag:
        print(f"no cascade release matching {PATTERN}")
        return 4
    rel = json.loads(get(f"https://api.github.com/repos/{REPO}/releases/tags/{tag}"))
    assets = {a["name"]: a["browser_download_url"] for a in rel.get("assets", [])}
    zip_name = next(
        (n for n in assets if n.startswith(f"ecoprimal-nucleus-{PACK_SUB}-") and n.endswith(".zip")),
        None,
    )
    if not zip_name:
        print(f"no zip for {PACK_SUB} in {tag}")
        return 5
    print(f"pulling {REPO} @ {tag} -> {zip_name}")
    zip_path = TMP / zip_name
    zip_path.write_bytes(get(assets[zip_name]))
    if "nucleus-cascade.json" in assets:
        law = get(assets["nucleus-cascade.json"])
        Path("/opt/Gaia/data/zk-public/nucleus-cascade.json").write_bytes(law)
        (TMP / "nucleus-cascade.json").write_bytes(law)

    unpack = TMP / "unpack"
    if unpack.exists():
        shutil.rmtree(unpack)
    unpack.mkdir(parents=True)
    with zipfile.ZipFile(zip_path) as zf:
        zf.extractall(unpack)

    shutil.copy2(zip_path, DEPOT / zip_name)
    for meta in ("NUCLEUS_BINS.json", "README.md"):
        src = unpack / meta
        if src.exists():
            shutil.copy2(src, DEPOT / PACK_SUB / meta)

    units = list(Path("/etc/systemd/system").glob("gaia-*.service"))
    subprocess.run(["systemctl", "stop", "gaia-nucleus.target"], check=False)
    for u in units:
        if u.name in SKIP_STOP:
            continue
        subprocess.run(["systemctl", "stop", u.name], check=False)

    installed = 0
    for src in unpack.iterdir():
        if not src.is_file():
            continue
        if src.suffix.lower() in {".json", ".md", ".zip"}:
            continue
        dest = BINDIR / src.name
        tmp = BINDIR / f"{src.name}.new"
        shutil.copy2(src, tmp)
        os.chmod(tmp, 0o755)
        os.replace(tmp, dest)
        shutil.copy2(src, DEPOT / PACK_SUB / src.name)
        installed += 1

    try:
        subprocess.run(["chown", "-R", "gaia:gaia", str(BINDIR), str(DEPOT)], check=False)
    except Exception:
        pass

    subprocess.run(["systemctl", "daemon-reload"], check=False)
    for u in units:
        if u.name in SKIP_STOP:
            continue
        subprocess.run(["systemctl", "start", u.name], check=False)

    print(f"installed {installed} bins -> {BINDIR}")
    for p in sorted(BINDIR.iterdir()):
        if p.is_file():
            print(f"  {p.name:16} {p.stat().st_size/1048576:6.2f} MB")
    print(f"WILLIS_PULL_OK tag={tag} zip={zip_name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())