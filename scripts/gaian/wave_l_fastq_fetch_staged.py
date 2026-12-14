#!/usr/bin/env python3
"""Wave L — staged public FASTQ fetch. Refuses unless GAIA_FETCH_FASTQ=1 (human gate)."""
from __future__ import annotations

import gzip
import json
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DEST = ROOT / "protoKarya" / "LiTHIUM" / "client-workspaces" / "_public_refs" / "fastq"
OUT = ROOT / "data" / "gut" / "wave-l-fastq-fetch.json"

# Tiny public teaching sample via ENA FTP (human-authorized only).
# SRR7760408 is the wetSpring PRJNA488170 reference — full file is large;
# we stage a *manifest* by default; full fetch only with GAIA_FETCH_FASTQ=1.
MANIFEST = [
    {
        "id": "SRR7760408_1",
        "bioproject": "PRJNA488170",
        "use_case": "UC14_algae_pond_profile",
        "url": "https://ftp.sra.ebi.ac.uk/vol1/fastq/SRR776/008/SRR7760408/SRR7760408_1.fastq.gz",
        "note": "Nannochloropsis outdoor 16S — wetSpring python baseline dataset",
        "approx_size_hint": "large — confirm disk before fetch",
    },
    {
        "id": "SRR5452557_1",
        "bioproject": "PRJNA382322",
        "use_case": "UC14_algae_pond_profile",
        "url": "https://ftp.sra.ebi.ac.uk/vol1/fastq/SRR545/007/SRR5452557/SRR5452557_1.fastq.gz",
        "note": "AlgaeParc 2013 bacterial community — wetSpring python baseline",
        "approx_size_hint": "large — confirm disk before fetch",
    },
]


def head_len(url: str) -> int:
    """ENA refuses Python urllib here; curl reaches the same host."""
    out = subprocess.check_output(
        ["curl.exe", "-sSI", "--max-time", "40", url],
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    for line in out.splitlines():
        if line.lower().startswith("content-length:"):
            return int(line.split(":", 1)[1].strip())
    raise RuntimeError(f"no Content-Length from {url}")


def sample_reads(path: Path, n: int = 32) -> int:
    """Read the head of a FASTQ.gz and count complete records."""
    got = 0
    with gzip.open(path, "rt", encoding="utf-8", errors="replace") as fh:
        while got < n:
            header = fh.readline()
            if not header:
                break
            if not header.startswith("@"):
                continue
            seq = fh.readline().strip()
            fh.readline()
            qual = fh.readline().strip()
            if seq and qual and len(seq) == len(qual):
                got += 1
    return got


CHUNK = 48 * 1024 * 1024


def fetch_range(url: str, start: int, end: int, part: Path) -> None:
    if part.exists():
        part.unlink()
    cmd = [
        "curl.exe",
        "-L",
        "-sS",
        "--fail",
        "--retry",
        "5",
        "--retry-all-errors",
        "--retry-delay",
        "2",
        "-r",
        f"{start}-{end}",
        "--output",
        str(part),
        url,
    ]
    subprocess.check_call(cmd)
    want = end - start + 1
    got = part.stat().st_size
    if got != want:
        raise RuntimeError(f"range {start}-{end} returned {got} bytes, wanted {want}")


def ensure(url: str, dest: Path, expected: int) -> str:
    """Pull in 48 MiB ranges. A single TLS session to ENA was closing near 200 MB."""
    if dest.is_file() and dest.stat().st_size == expected:
        return "already_present"
    if dest.is_file() and dest.stat().st_size > expected:
        dest.unlink()
    dest.parent.mkdir(parents=True, exist_ok=True)
    part = dest.with_name(dest.name + ".part")
    have = dest.stat().st_size if dest.is_file() else 0
    print(f"fetching {dest.name} from {have}/{expected} …", file=sys.stderr, flush=True)
    if have > 0:
        probe_end = min(have, 4096) - 1
        fetch_range(url, 0, probe_end, part)
        with dest.open("rb") as fh:
            prefix = fh.read(probe_end + 1)
        if part.read_bytes() != prefix:
            part.unlink(missing_ok=True)
            raise RuntimeError(f"{dest.name} on disk does not match ENA bytes 0-{probe_end}")
        part.unlink(missing_ok=True)
    while have < expected:
        end = min(have + CHUNK, expected) - 1
        last_err: Exception | None = None
        for attempt in range(1, 6):
            try:
                fetch_range(url, have, end, part)
                last_err = None
                break
            except Exception as e:
                last_err = e
                print(f"  chunk {have}-{end} attempt {attempt} failed: {e}", file=sys.stderr, flush=True)
                time.sleep(2)
        if last_err:
            raise last_err
        with dest.open("ab") as out, part.open("rb") as src:
            out.write(src.read())
        part.unlink(missing_ok=True)
        have = dest.stat().st_size
        print(f"  {dest.name} {have}/{expected}", file=sys.stderr, flush=True)
    return "downloaded"


def main() -> int:
    allow = os.environ.get("GAIA_FETCH_FASTQ", "").strip() == "1"
    DEST.mkdir(parents=True, exist_ok=True)
    existing = list(DEST.glob("*.fastq*"))
    rec = {
        "ok": True,
        "organ": "wave-l-fastq-fetch",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "no auto-download · human sets GAIA_FETCH_FASTQ=1",
        "dest": str(DEST.relative_to(ROOT)),
        "existing_files": [p.name for p in existing],
        "manifest": MANIFEST,
        "fetched": [],
        "skipped": [],
    }
    if not allow:
        rec["status"] = "capability_unavailable"
        rec["blocked_by"] = "GAIA_FETCH_FASTQ!=1"
        rec["next_action"] = "Kevin: set GAIA_FETCH_FASTQ=1 after confirming disk · then re-run"
        rec["skipped"] = [m["id"] for m in MANIFEST]
        OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
        print(json.dumps({"ok": True, "fetched": 0, "gate": "human", "out": str(OUT)}, indent=2))
        return 0

    for m in MANIFEST:
        dest = DEST / f"{m['id']}.fastq.gz"
        try:
            expected = head_len(m["url"])
            status = ensure(m["url"], dest, expected)
            reads = sample_reads(dest, 32)
            if reads < 1:
                raise RuntimeError("gzip opened but no FASTQ records in the first sample")
            rec["fetched"].append(
                {
                    "id": m["id"],
                    "bioproject": m["bioproject"],
                    "path": str(dest.relative_to(ROOT)),
                    "bytes": dest.stat().st_size,
                    "expected_bytes": expected,
                    "reads_sampled": reads,
                    "status": status,
                }
            )
        except Exception as e:
            rec["ok"] = False
            rec["skipped"].append({"id": m["id"], "error": str(e), "bytes": dest.stat().st_size if dest.is_file() else 0})

    rec["status"] = "fetched" if rec["ok"] and len(rec["fetched"]) == len(MANIFEST) else "partial"
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": rec["ok"], "fetched": len(rec["fetched"]), "out": str(OUT)}, indent=2))
    return 0 if rec["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
