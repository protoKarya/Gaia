#!/usr/bin/env python3
"""Wave L P1 — harvest wetSpring FASTQ/DADA2 (honest). Do not reimplement in LiTHIUM."""
from __future__ import annotations

import json
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "data" / "gut" / "wave-l-fastq-harvest.json"

CANDIDATES = [
    ROOT / "gardens" / "springs" / "wetSpring",
    ROOT / "gardens" / "wetSpring",
    ROOT / "primalSpring" / "wetSpring",
    ROOT / "springs" / "wetSpring",
    ROOT / "protoKarya" / "wetSpring",
]


def find_tree() -> dict:
    hits = []
    for p in CANDIDATES:
        hits.append({"path": str(p.relative_to(ROOT)) if p.is_relative_to(ROOT) else str(p), "present": p.is_dir()})
    # shallow name scan (bounded)
    extras = []
    for base in (ROOT / "gardens", ROOT / "primalSpring", ROOT / "protoKarya"):
        if not base.is_dir():
            continue
        for child in base.rglob("*"):
            if child.is_dir() and "wetspring" in child.name.lower():
                extras.append(str(child.relative_to(ROOT)))
            if len(extras) > 20:
                break
    return {"candidates": hits, "name_hits": extras}


def public_refs() -> list:
    """Reference public datasets — download NOT performed (human/contract gate)."""
    return [
        {
            "id": "MiSeq_SOP",
            "note": "Mothur MiSeq SOP teaching set — classic DADA2 demo",
            "action": "human fetch under client workspace when wetSpring tree restored",
        },
        {
            "id": "PRJNA488170",
            "note": "cited in projectFOUNDATION COMPOSITION_GAPS — needs download script",
            "action": "do not auto-download on desk",
        },
    ]


def main() -> int:
    tree = find_tree()
    present = any(c["present"] for c in tree["candidates"]) or bool(tree["name_hits"])
    probe = ROOT / "data" / "gut" / "spring-surface-probe.json"
    probe_j = json.loads(probe.read_text(encoding="utf-8")) if probe.is_file() else {}
    rec = {
        "ok": True,
        "organ": "wave-l-fastq-harvest",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "evolve wetSpring · never duplicate DADA2 inside LiTHIUM",
        "wetSpring_tree": {
            "state": "present" if present else "missing",
            **tree,
        },
        "fastq_dada2": {
            "state": "blocked",
            "blocked_by": (
                "wetSpring tree absent"
                if not present
                else "no target/release validate_* bins · public BioProject FASTQ absent · IPC unproven"
            ),
            "probe": (probe_j.get("fastq_dada2") if isinstance(probe_j, dict) else None),
            "callable_surfaces": {
                "python_baseline_script": str(
                    (ROOT / "gardens/springs/wetSpring/scripts/validate_public_16s_python.py").is_file()
                ),
                "workload_toml": str(
                    (ROOT / "gardens/springs/wetSpring/workloads/wetspring-16s-rust-validation.toml").is_file()
                ),
                "capped_synth_e2e": "scripts/gaian/wave_l_fastq_capped_e2e.py",
            },
            "next_action": "run capped synth E2E · cargo build wetSpring validate bins · fetch public FASTQ under workspace",
        },
        "lithium": {
            "may_do": ["Shannon ln(4) reference", "workspace isolation", "compose via /api/capability-place"],
            "must_not": ["reimplement DADA2", "claim FASTQ pipeline", "auto-download SRA"],
        },
        "public_data_refs": public_refs(),
        "scientific_workload_this_stamp": {
            "status": "not_run",
            "reason": "no callable wetSpring FASTQ interface to exercise",
            "fallback_validated": "protoKarya/LiTHIUM bioinformatics Shannon rehearsal (prior wave)",
        },
        "capability_unavailable": {
            "code": "capability_unavailable",
            "organ": "lithium.fastq_dada2",
            "reason": "wetSpring FASTQ/DADA2 not invocable on nest",
            "blocked_by": "missing_tree" if not present else "unproven_ipc",
            "next_action": "restore wetSpring · harvest IPC · one public FASTQ under contract workspace",
            "docs_url": "/api/manifest",
        },
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": True, "wetSpring": rec["wetSpring_tree"]["state"], "out": str(OUT)}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
