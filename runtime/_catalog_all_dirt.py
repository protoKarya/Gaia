#!/usr/bin/env python3
"""Catalogue + sort ALL dirt: ignored, untracked, fossil vaults, gitlinks — with prefix rollup."""
from __future__ import annotations

import json
import re
import subprocess
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(r"C:\Users\mokke\Desktop\Gaia")
STAMP = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
OUT = ROOT / "data" / "gut" / "dirt-catalog.json"
INDEX_MD = ROOT / "wateringHole" / "fossils" / "DIRT_CATALOG_2026-12-07.md"

CLASS_ORDER = [
    "secret",
    "pulse",
    "log",
    "archive",
    "cache",
    "ide_local",
    "runtime_oneshot",
    "fossil_vault",
    "ingest_island",
    "geojson_twin",
    "submodule_dirt",
    "script_root_glue",
    "data_ops_glue",
    "vendor_or_build",
    "other_ignored",
]

ZONE_Y = {
    "head": 11,
    "brain": 22,
    "heart": 34,
    "arms": 40,
    "torso": 46,
    "gut": 58,
    "legs": 74,
    "feet": 90,
}

VIT_ZONE_HINTS = [
    ("head", re.compile(r"university|thesis|hypothesis|forehead|gaiau", re.I)),
    ("brain", re.compile(r"ide|desk|neural|reedit|continue|cline|kilo|\.vscode|\.kilo", re.I)),
    ("heart", re.compile(r"willis|mesh|primals|pulse|heart|akida|fan", re.I)),
    ("torso", re.compile(r"nestgate|numinous|play|atlas|corona|hud", re.I)),
    ("arms", re.compile(r"detroit|tuebor|library|reach|blisspixel", re.I)),
    ("gut", re.compile(r"water|rss|membrane|mastic|neutron|hands/|gut/|fossil", re.I)),
    ("legs", re.compile(r"footprint|earth|geojson|reality|orrery|globe", re.I)),
    ("feet", re.compile(r"paintings|kevin|spore|crown|github\.io|cert", re.I)),
]

# Collapse noisy trees into prefix seats (count children, keep sample paths)
ROLLUP_PREFIXES = [
    "data/fossils/",
    "wateringHole/fossils/",
    "data/eaten/",
    "data/neutron/mailbag/",
    "data/neutron/",
    "data/hands/",
    "data/spine/",
    "data/gut/",
    "cellMembrane/",
    "__pycache__/",
    "ingested/blisspixel/",
    "ingested/eastgate-footprint/",
    "runtime/_staging_fp_live/",
    "runtime/_staging_experiments/",
    "runtime/_crate_publish_stage/",
    "runtime/",
    "depot/",
    "primals/",
    "gardens/",
    "static/",
    "scripts/",
    "tools/",
]

# Always roll these classes by first 2 path segments when count under prefix is large
FORCE_ROLLUP_CLASSES = {
    "other_ignored",
    "fossil_vault",
    "cache",
    "pulse",
    "log",
    "vendor_or_build",
    "ingest_island",
}


def run(*args: str) -> str:
    return subprocess.check_output(list(args), cwd=ROOT, text=True, encoding="utf-8", errors="replace")


def classify(path: str) -> str:
    p = path.replace("\\", "/")
    low = p.lower()
    if any(x in low for x in (".pem", "portal-keys", "credentials", "-key.", "tls.json", "saved_key", "invite.json")):
        return "secret"
    if (
        p.endswith("/now.json")
        or p.endswith("/heart-pull.json")
        or p.endswith(".jsonl")
        or p.startswith("data/neutron/")
        or p.startswith("data/hands/")
        or p.startswith("data/spine/")
    ):
        return "pulse"
    if low.endswith((".err", ".out", ".log")) or "/log" in low:
        return "log"
    if low.endswith((".zip", ".tgz", ".tar", ".safetensors")):
        return "archive"
    if any(x in low for x in ("__pycache__", "node_modules", "/target/", ".pyc", "/dist/", ".egg-info")):
        return "cache"
    if p.startswith(".vscode/") or p.startswith(".kilo/") or p.startswith(".cursor/"):
        return "ide_local"
    if p.startswith("runtime/_fp_") or p.startswith("runtime/_dirt_") or p.startswith("runtime/_staging"):
        return "runtime_oneshot"
    if "wateringHole/fossils/" in p or p.startswith("data/fossils/"):
        return "fossil_vault"
    if p.startswith("ingested/blisspixel/") or p.startswith("gates/biomegate/"):
        return "ingest_island"
    if "/public/data/reality/" in p and p.endswith(".geojson"):
        return "geojson_twin"
    if p.startswith("cellMembrane/") or "/win64/" in low or low.endswith(".port"):
        return "vendor_or_build"
    if re.match(r"^[^/]+\.(py|ps1|sh)$", p):
        return "script_root_glue"
    if p.startswith("data/") and p.endswith(".py"):
        return "data_ops_glue"
    return "other_ignored"


def vit_zone(path: str, klass: str) -> str:
    if klass == "secret":
        return "feet"
    if klass == "pulse":
        return "gut"
    if klass in ("log", "archive", "cache", "runtime_oneshot", "fossil_vault"):
        return "gut"
    if klass == "ide_local":
        return "brain"
    if klass == "ingest_island":
        return "arms"
    if klass == "geojson_twin":
        return "legs"
    for zone, rx in VIT_ZONE_HINTS:
        if rx.search(path):
            return zone
    return "torso"


def list_ignored() -> list[str]:
    out = run("git", "status", "--ignored", "--porcelain", "-uall")
    paths = []
    for line in out.splitlines():
        if line.startswith("!! ") or line.startswith("?? "):
            paths.append(line[3:].strip().rstrip("/"))
    return paths


def list_fossil_files() -> list[str]:
    roots = [
        ROOT / "wateringHole" / "fossils" / "dirt-crush-2026-12-07",
        ROOT / "wateringHole" / "fossils" / "js-py-crush-2026-12-06",
        ROOT / "data" / "fossils",
    ]
    found = []
    for root in roots:
        if not root.exists():
            continue
        for p in root.rglob("*"):
            if p.is_file():
                found.append(str(p.relative_to(ROOT)).replace("\\", "/"))
    return found


def list_gitlinks() -> list[str]:
    out = run("git", "ls-files", "--stage")
    paths = []
    for line in out.splitlines():
        parts = line.split()
        if len(parts) >= 4 and parts[0] == "160000":
            paths.append(parts[-1].replace("\\", "/"))
    return paths


def rollup_prefix(path: str, klass: str) -> str | None:
    for pref in ROLLUP_PREFIXES:
        if path.startswith(pref) or path == pref.rstrip("/"):
            rest = path[len(pref) :] if path.startswith(pref) else ""
            seg = rest.split("/", 1)[0] if rest else ""
            return pref + seg if seg else pref.rstrip("/")
    if klass in FORCE_ROLLUP_CLASSES:
        parts = path.split("/")
        if len(parts) >= 2:
            return "/".join(parts[:2])
        if len(parts) == 1:
            return parts[0]
    return None


def main() -> int:
    ignored = list_ignored()
    fossils = list_fossil_files()
    gitlinks = list_gitlinks()

    raw_entries = []
    seen = set()

    def add(path: str, source: str) -> None:
        path = path.replace("\\", "/").rstrip("/")
        if not path or path in seen:
            return
        seen.add(path)
        klass = classify(path)
        if source == "fossil_vault" and klass == "other_ignored":
            klass = "fossil_vault"
        if source == "submodule_dirt":
            klass = "submodule_dirt"
        zone = vit_zone(path, klass)
        raw_entries.append({"path": path, "class": klass, "zone": zone, "source": source})

    for p in ignored:
        add(p, "git_ignored")
    for p in fossils:
        add(p, "fossil_vault")
    for p in gitlinks:
        add(p, "submodule_dirt")

    # Roll up noisy trees / large classes; keep secrets + archives + ide + gitlinks fine-grained
    KEEP_FINE = {"secret", "archive", "ide_local", "runtime_oneshot", "submodule_dirt", "script_root_glue", "data_ops_glue"}
    rolled: dict[str, dict] = {}
    fine: list[dict] = []
    for e in raw_entries:
        if e["class"] in KEEP_FINE:
            fine.append(e)
            continue
        pref = rollup_prefix(e["path"], e["class"])
        if pref:
            key = f"{e['class']}::{pref}"
            slot = rolled.get(key)
            if not slot:
                slot = {
                    "path": pref + "/**",
                    "class": e["class"],
                    "zone": e["zone"],
                    "source": "rollup",
                    "count": 0,
                    "samples": [],
                }
                rolled[key] = slot
            slot["count"] += 1
            if len(slot["samples"]) < 8:
                slot["samples"].append(e["path"])
        else:
            fine.append(e)

    entries = fine + list(rolled.values())
    class_rank = {c: i for i, c in enumerate(CLASS_ORDER)}
    entries.sort(
        key=lambda e: (
            class_rank.get(e["class"], 99),
            ZONE_Y.get(e["zone"], 50),
            e["path"],
        )
    )

    by_class = Counter(e["class"] for e in entries)
    by_zone = Counter(e["zone"] for e in entries)
    by_source = Counter(e.get("source", "?") for e in entries)
    raw_by_class = Counter(e["class"] for e in raw_entries)

    grouped_class: dict[str, list] = defaultdict(list)
    grouped_zone: dict[str, list] = defaultdict(list)
    for e in entries:
        grouped_class[e["class"]].append(
            {"path": e["path"], "count": e.get("count", 1), "zone": e["zone"]}
        )
        grouped_zone[e["zone"]].append(e["path"])

    catalog = {
        "ok": True,
        "organ": "dirt-catalog",
        "law": "ALL dirt catalogued · sorted class→Vitruvian zone→path · noisy trees rolled up · secrets local",
        "stamp": STAMP,
        "tip": run("git", "rev-parse", "--short", "HEAD").strip(),
        "counts": {
            "raw_paths": len(raw_entries),
            "catalog_seats": len(entries),
            "rollups": len(rolled),
            "by_class_raw": dict(sorted(raw_by_class.items(), key=lambda kv: class_rank.get(kv[0], 99))),
            "by_class": dict(sorted(by_class.items(), key=lambda kv: class_rank.get(kv[0], 99))),
            "by_zone": dict(sorted(by_zone.items(), key=lambda kv: ZONE_Y.get(kv[0], 50))),
            "by_source": dict(by_source),
        },
        "class_order": CLASS_ORDER,
        "sort_keys": ["class", "vitruvian_zone", "path"],
        "rollup_prefixes": ROLLUP_PREFIXES,
        "grouped_by_class": {k: grouped_class[k] for k in CLASS_ORDER if k in grouped_class},
        "grouped_by_zone": {
            z: grouped_zone[z]
            for z in ["head", "brain", "heart", "arms", "torso", "gut", "legs", "feet"]
            if z in grouped_zone
        },
        "entries": entries,
        "wire": {
            "sot": "/data/gut/dirt-catalog.json",
            "index": "wateringHole/fossils/DIRT_CATALOG_2026-12-07.md",
            "vitruvian": "/data/gut/vitruvian-site-sort.json",
            "gitignore": ".gitignore dirt-crush + redox blocks",
            "next": [
                "redox other_ignored seats into class homes or fossil vaults",
                "pulse/secrets never leave ignore",
                "rollup children stay on disk; catalog is the map",
            ],
        },
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(catalog, indent=2), encoding="utf-8")

    lines = [
        "# Dirt catalog · sorted · 2026-12-07",
        "",
        f"Tip `{catalog['tip']}` · raw **{catalog['counts']['raw_paths']}** → seats **{catalog['counts']['catalog_seats']}** (rollups {catalog['counts']['rollups']})",
        "",
        "SoT: `data/gut/dirt-catalog.json`",
        "",
        "## Law",
        "",
        catalog["law"],
        "",
        "## By class (raw → seats)",
        "",
    ]
    for c in CLASS_ORDER:
        raw_n = raw_by_class.get(c, 0)
        seat_n = by_class.get(c, 0)
        if not raw_n and not seat_n:
            continue
        samples = grouped_class.get(c, [])[:5]
        samp = ", ".join(
            f"`{s['path']}`" + (f"×{s['count']}" if s.get("count", 1) > 1 else "") for s in samples
        )
        lines.append(f"- **{c}** · raw {raw_n} · seats {seat_n} · {samp}")
    lines += ["", "## By Vitruvian zone (seats)", ""]
    for z in ["head", "brain", "heart", "arms", "torso", "gut", "legs", "feet"]:
        n = by_zone.get(z, 0)
        if n:
            lines.append(f"- **{z}** · {n}")
    lines += ["", f"Stamp {STAMP}", ""]
    INDEX_MD.parent.mkdir(parents=True, exist_ok=True)
    INDEX_MD.write_text("\n".join(lines), encoding="utf-8")

    print(
        json.dumps(
            {
                "raw": catalog["counts"]["raw_paths"],
                "seats": catalog["counts"]["catalog_seats"],
                "rollups": catalog["counts"]["rollups"],
                "by_class_raw": catalog["counts"]["by_class_raw"],
                "by_zone": catalog["counts"]["by_zone"],
                "bytes": OUT.stat().st_size,
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
