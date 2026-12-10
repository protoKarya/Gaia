#!/usr/bin/env python3
"""Scan nest barraCuda → data/gut/barracuda-dogfood.json · eat our own work."""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NEST = ROOT / "primals" / "barraCuda"
OUT = ROOT / "data" / "gut" / "barracuda-dogfood.json"

TENSOR_AI = {
    "tensor",
    "attention",
    "activation",
    "loss",
    "optimizer",
    "conv",
    "norm",
    "pooling",
    "gnn",
    "ml",
    "reduce",
    "linalg",
}


def family_id(path: Path) -> str:
    rel = path.relative_to(NEST).as_posix()
    parts = rel.split("/")
    if "shaders" in parts:
        i = parts.index("shaders")
        if i + 1 < len(parts) - 1:
            return parts[i + 1]
    return path.parent.name


def main() -> None:
    wgsl = sorted(NEST.rglob("*.wgsl"))
    rs = sorted(NEST.rglob("*.rs"))
    by_dir: dict[str, int] = {}
    for p in wgsl:
        d = family_id(p)
        by_dir[d] = by_dir.get(d, 0) + 1
    families = sorted(
        (
            {
                "id": k,
                "n": v,
                "lab": f"barracuda-{k.replace('_', '-')}",
            }
            for k, v in by_dir.items()
        ),
        key=lambda x: -x["n"],
    )
    tensorish = [f for f in families if f["id"] in TENSOR_AI]
    out = {
        "ok": True,
        "organ": "barracuda-dogfood",
        "law": "eat our own work · nest scan is the proof · crown + Zenodo orbit the measured tree",
        "scanned_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "nest_path": "primals/barraCuda",
        "counts": {
            "wgsl": len(wgsl),
            "rs": len(rs),
            "shader_families": len(families),
        },
        "crown": {
            "href": "https://protokarya.github.io/sporePrint/primals/barracuda/",
            "entity": "barracuda",
            "registry_loc": 239984,
            "registry_tests": 5030,
            "registry_files": 1208,
        },
        "zenodo": {
            "doi": "10.5281/zenodo.23600720",
            "record": 23600720,
            "claimed_shaders": 859,
            "measured_wgsl": len(wgsl),
            "delta": len(wgsl) - 859,
        },
        "families": families[:50],
        "tensor_ai_families": tensorish,
        "mesh": {
            "live": "https://hud.primals.eco/barracuda",
            "api": "/api/barracuda/dogfood",
            "stamp": "/data/gut/barracuda-dogfood.json",
        },
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {OUT} wgsl={len(wgsl)} rs={len(rs)} families={len(families)}")
    print("tensor_ai", [(f["id"], f["n"]) for f in tensorish])


if __name__ == "__main__":
    main()
