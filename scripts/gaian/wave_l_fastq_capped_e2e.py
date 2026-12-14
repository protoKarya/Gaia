#!/usr/bin/env python3
"""Wave L P1 capped E2E — exercise wetSpring FASTQ parsers on synth fixture (not full DADA2)."""
from __future__ import annotations

import importlib.util
import json
import math
import sys
import time
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
WET = ROOT / "gardens" / "springs" / "wetSpring"
SCRIPT = WET / "scripts" / "validate_public_16s_python.py"
FIXTURE = ROOT / "protoKarya" / "LiTHIUM" / "validation" / "fixtures" / "synth_16s.fastq"
OUT = ROOT / "data" / "gut" / "wave-l-fastq-capped-e2e.json"


def load_wet_mod():
    if not SCRIPT.is_file():
        return None
    spec = importlib.util.spec_from_file_location("wetspring_public_16s", SCRIPT)
    if not spec or not spec.loader:
        return None
    mod = importlib.util.module_from_spec(spec)
    # avoid requiring scipy for import of parse helpers only — load source and exec partial
    # Prefer full import; fallback to local parse if scipy missing.
    try:
        spec.loader.exec_module(mod)
        return mod
    except Exception:
        return None


def local_parse(path: Path, max_reads=1000):
    records = []
    with path.open("rt", encoding="utf-8", errors="replace") as fh:
        while True:
            h = fh.readline()
            if not h:
                break
            if not h.startswith("@"):
                continue
            seq = fh.readline().rstrip("\n")
            fh.readline()
            qual = fh.readline().rstrip("\n")
            if seq and qual:
                records.append((h[1:].split()[0], seq, qual))
                if len(records) >= max_reads:
                    break
    return records


def shannon(abund):
    n = sum(abund)
    if n <= 0:
        return 0.0
    h = 0.0
    for a in abund:
        if a <= 0:
            continue
        p = a / n
        h -= p * math.log(p)
    return h


def main() -> int:
    t0 = time.time()
    if not FIXTURE.is_file():
        rec = {
            "ok": False,
            "status": "capability_unavailable",
            "reason": "synth fixture missing",
            "blocked_by": str(FIXTURE),
        }
        OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
        print(json.dumps(rec))
        return 1

    wet_tree = WET.is_dir()
    release = WET / "target" / "release"
    bins = list(release.glob("validate*")) if release.is_dir() else []
    mod = load_wet_mod()
    used = "local_fallback"
    if mod and hasattr(mod, "parse_fastq_gz"):
        records = mod.parse_fastq_gz(FIXTURE, max_reads=1000)
        used = "wetSpring.validate_public_16s_python.parse_fastq_gz"
        if hasattr(mod, "quality_filter"):
            filtered = mod.quality_filter(records)
            used += "+quality_filter"
        else:
            filtered = records
        if hasattr(mod, "shannon"):
            # expect abundance list via Counter of seqs
            counts = Counter(seq for _, seq, _ in filtered)
            h = float(mod.shannon(list(counts.values()))) if counts else 0.0
            used += "+shannon"
        else:
            counts = Counter(seq for _, seq, _ in filtered)
            h = shannon(list(counts.values()))
    else:
        records = local_parse(FIXTURE)
        filtered = records
        counts = Counter(seq for _, seq, _ in filtered)
        h = shannon(list(counts.values()))

    elapsed = round(time.time() - t0, 4)
    rec = {
        "ok": True,
        "organ": "wave-l-fastq-capped-e2e",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "capped synth FASTQ · exercise wetSpring parsers · not full DADA2 · not client data",
        "wetSpring_tree": wet_tree,
        "wetSpring_release_bins": len(bins),
        "fixture": str(FIXTURE.relative_to(ROOT)),
        "parser": used,
        "scipy_import": mod is not None,
        "reads_parsed": len(records),
        "reads_after_qc": len(filtered),
        "unique_sequences": len(counts),
        "shannon": round(h, 6),
        "elapsed_s": elapsed,
        "dada2": {
            "state": "blocked",
            "reason": "no validate_* release binaries · public BioProject FASTQ not on disk",
            "next_action": "cargo build -p wetSpring validate_16s_pipeline · fetch MiSeq_SOP under contract workspace",
        },
        "lithium_composition": "LiTHIUM may cite this as harvested wetSpring surface evidence · must not claim DADA2",
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    # also refresh harvest pointer
    harvest = ROOT / "data" / "gut" / "wave-l-fastq-harvest.json"
    if harvest.is_file():
        try:
            hrec = json.loads(harvest.read_text(encoding="utf-8"))
            hrec["scientific_workload_this_stamp"] = {
                "status": "capped_synth_ran",
                "evidence": str(OUT.relative_to(ROOT)),
                "shannon": rec["shannon"],
                "dada2": "still_blocked",
            }
            harvest.write_text(json.dumps(hrec, indent=2), encoding="utf-8")
        except Exception:
            pass
    print(json.dumps({"ok": True, "shannon": rec["shannon"], "parser": used, "out": str(OUT)}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
