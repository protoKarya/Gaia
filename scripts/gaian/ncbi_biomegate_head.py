#!/usr/bin/env python3
"""NCBI study lookup and 16S BLAST for the public FASTQ heads.

Meant to run on biomeGate. The two archives already live at
/opt/gaia/fastq/public/. This reads the first 48 records of each,
applies the same quality window as fastq-core, and searches the kept
reads with local blastn against NCBI 16S_ribosomal_RNA.

Synthetic fixture motifs are not sent here.
"""

from __future__ import annotations

import gzip
import json
import shutil
import subprocess
import time
import urllib.parse
import urllib.request
from collections import Counter
from pathlib import Path

EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
FASTQ = Path("/opt/gaia/fastq/public")
OUT = Path("/opt/gaia/ncbi")
DB = OUT / "db" / "16S_ribosomal_RNA"
HEAD_N = 48
RUNS = (
    {
        "run": "SRR5452557",
        "bioproject": "PRJNA382322",
        "fastq": FASTQ / "SRR5452557_1.fastq.gz",
    },
    {
        "run": "SRR7760408",
        "bioproject": "PRJNA488170",
        "fastq": FASTQ / "SRR7760408_1.fastq.gz",
    },
)


def eutils(endpoint: str, params: dict) -> bytes:
    params = dict(params)
    params["tool"] = "gaia"
    url = f"{EUTILS}/{endpoint}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"User-Agent": "gaia-biomegate/ncbi-head"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        body = resp.read()
    time.sleep(0.4)
    return body


def esearch(db: str, term: str) -> dict:
    return json.loads(eutils("esearch.fcgi", {"db": db, "term": term, "retmax": "5", "retmode": "json"}))


def esummary(db: str, uid: str) -> dict:
    data = json.loads(eutils("esummary.fcgi", {"db": db, "id": uid, "retmode": "json"}))
    result = data.get("result", {})
    return result.get(str(uid), {})


def runinfo(uid: str) -> dict:
    text = eutils("efetch.fcgi", {"db": "sra", "id": uid, "rettype": "runinfo", "retmode": "text"}).decode("utf-8", "replace")
    lines = [line for line in text.splitlines() if line.strip()]
    if len(lines) < 2:
        return {"raw": text[:500]}
    header = lines[0].split(",")
    values = lines[1].split(",")
    wanted = {
        "Run",
        "Experiment",
        "BioProject",
        "BioSample",
        "ScientificName",
        "LibraryStrategy",
        "LibrarySource",
        "LibrarySelection",
        "LibraryLayout",
        "Instrument",
        "spots",
        "bases",
        "avgLength",
        "TaxID",
        "SampleName",
    }
    return {key: values[i] for i, key in enumerate(header) if key in wanted and i < len(values)}


def head_records(path: Path, n: int) -> list[dict]:
    records = []
    with gzip.open(path, "rt", encoding="ascii", errors="replace") as handle:
        while len(records) < n:
            title = handle.readline()
            if not title:
                break
            seq = handle.readline()
            plus = handle.readline()
            qual = handle.readline()
            if not qual:
                raise RuntimeError(f"short record in {path}")
            if not title.startswith("@") or not plus.startswith("+"):
                raise RuntimeError(f"not FASTQ at record {len(records) + 1} of {path}")
            records.append({"id": title[1:].strip().split()[0], "seq": seq.strip(), "qual": qual.strip()})
    return records


def quality_filter(records: list[dict], min_qual: float = 20, window: int = 4, min_len: int = 50) -> list[dict]:
    kept = []
    for rec in records:
        scores = [ord(ch) - 33 for ch in rec["qual"]]
        trim = len(scores)
        for i in range(0, len(scores) - window + 1):
            mean = sum(scores[i : i + window]) / window
            if mean < min_qual:
                trim = i
                break
        if trim >= min_len:
            kept.append({"id": rec["id"], "seq": rec["seq"][:trim], "qual": rec["qual"][:trim]})
    return kept


def write_fasta(records: list[dict], path: Path) -> None:
    with path.open("w", encoding="ascii") as handle:
        for rec in records:
            handle.write(f">{rec['id']}\n{rec['seq']}\n")


def blast(fasta: Path, tsv: Path) -> list[dict]:
    cmd = [
        "blastn",
        "-query",
        str(fasta),
        "-db",
        str(DB),
        "-out",
        str(tsv),
        "-outfmt",
        "6 qseqid sacc pident length evalue bitscore ssciname staxid",
        "-max_target_seqs",
        "1",
        "-max_hsps",
        "1",
        "-evalue",
        "1e-5",
        "-num_threads",
        "32",
    ]
    env = dict(**{k: v for k, v in __import__("os").environ.items()})
    env["BLASTDB"] = str(DB.parent)
    subprocess.run(cmd, check=True, env=env)
    hits = []
    if not tsv.exists():
        return hits
    for line in tsv.read_text(encoding="utf-8").splitlines():
        parts = line.split("\t")
        if len(parts) < 8:
            continue
        hits.append(
            {
                "read": parts[0],
                "accession": parts[1],
                "pident": float(parts[2]),
                "length": int(parts[3]),
                "evalue": parts[4],
                "bitscore": float(parts[5]),
                "name": parts[6],
                "taxid": parts[7],
            }
        )
    return hits


def project_record(spec: dict) -> dict:
    bp = esearch("bioproject", f"{spec['bioproject']}[Project Accession]")
    bp_ids = bp.get("esearchresult", {}).get("idlist", [])
    summary = esummary("bioproject", bp_ids[0]) if bp_ids else {}
    sra = esearch("sra", f"{spec['run']}[Accession]")
    sra_ids = sra.get("esearchresult", {}).get("idlist", [])
    info = runinfo(sra_ids[0]) if sra_ids else {}
    records = head_records(spec["fastq"], HEAD_N)
    kept = quality_filter(records)
    fasta = OUT / f"{spec['run']}.head.kept.fa"
    tsv = OUT / f"{spec['run']}.head.blast.tsv"
    write_fasta(kept, fasta)
    hits = blast(fasta, tsv)
    by_read = {hit["read"]: hit for hit in hits}
    names = Counter(hit["name"] for hit in hits)
    mode_name, mode_n = names.most_common(1)[0] if names else ("", 0)
    return {
        "run": spec["run"],
        "bioproject": spec["bioproject"],
        "title": summary.get("project_title", ""),
        "organism": summary.get("organism_name", ""),
        "description": (summary.get("project_description") or "")[:400],
        "data_type": summary.get("project_data_type", ""),
        "runinfo": info,
        "head_reads": len(records),
        "head_kept": len(kept),
        "head_hits": len(hits),
        "first_id": records[0]["id"] if records else "",
        "first_seq": records[0]["seq"][:60] if records else "",
        "first_hit": by_read.get(records[0]["id"]) if records else None,
        "mode_name": mode_name,
        "mode_n": mode_n,
        "names": [{"name": name, "n": n} for name, n in names.most_common(12)],
        "hits": hits,
    }


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    if not shutil.which("blastn"):
        raise SystemExit("blastn missing")
    if not DB.with_suffix(".nsq").exists() and not Path(str(DB) + ".nsq").exists():
        raise SystemExit(f"missing BLAST db {DB}")
    projects = [project_record(spec) for spec in RUNS]
    payload = {
        "seat": "biomeGate",
        "method": "NCBI eutils + local blastn 16S_ribosomal_RNA",
        "database": "16S_ribosomal_RNA",
        "head_n": HEAD_N,
        "evalue": "1e-5",
        "quality": {"min_qual": 20, "window": 4, "min_len": 50},
        "fixtures": "unassigned",
        "projects": projects,
    }
    dest = OUT / "head-tie.json"
    dest.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(json.dumps({
        "wrote": str(dest),
        "projects": [
            {
                "run": p["run"],
                "title": p["title"][:120],
                "organism": p["organism"],
                "scientific": p["runinfo"].get("ScientificName", ""),
                "strategy": p["runinfo"].get("LibraryStrategy", ""),
                "head_reads": p["head_reads"],
                "head_kept": p["head_kept"],
                "head_hits": p["head_hits"],
                "first_id": p["first_id"],
                "first_hit": p["first_hit"],
                "mode_name": p["mode_name"],
                "mode_n": p["mode_n"],
            }
            for p in projects
        ],
    }, indent=2))


if __name__ == "__main__":
    main()
