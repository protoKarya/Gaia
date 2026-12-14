#!/usr/bin/env python3
"""Build LiTHIUM FASTQ fixture pack for ~20% use-case coverage."""
from __future__ import annotations

import gzip
import random
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "protoKarya" / "LiTHIUM" / "validation" / "fixtures" / "fastq"


def phred(q: int, n: int) -> str:
    return chr(33 + q) * n


def write_fastq(path: Path, records: list, gz: bool = False) -> None:
    open_fn = gzip.open if gz else open
    with open_fn(path, "wt", encoding="utf-8") as f:
        for rid, seq, qual in records:
            f.write(f"@{rid}\n{seq}\n+\n{qual}\n")


def rand_seq(n: int, alphabet: str = "ACGT") -> str:
    return "".join(random.choice(alphabet) for _ in range(n))


def main() -> int:
    random.seed(42)
    OUT.mkdir(parents=True, exist_ok=True)

    motif_a = "ACGT" * 62 + "ACGTAC"  # 254bp
    motif_b = "TGCA" * 62 + "TGCATG"
    motif_c = "GGCC" * 62 + "AATTAA"
    motif_d = "AATT" * 62 + "CCGGCC"
    assert len(motif_a) == 254

    # UC01 plain SE
    recs = []
    for i, m in enumerate([motif_a] * 8 + [motif_b] * 5 + [motif_c] * 3 + [motif_d] * 2):
        recs.append((f"plain.{i + 1}", m, phred(37, len(m))))
    write_fastq(OUT / "uc01_plain_se.fastq", recs)

    # UC02 gzip SE
    write_fastq(OUT / "uc02_gzip_se.fastq.gz", recs, gz=True)

    # UC03 paired
    r1, r2 = [], []
    for i in range(12):
        full = [motif_a, motif_b, motif_c, motif_d][i % 4]
        left = full[:150]
        right = full[-150:]
        right_rc = right[::-1].translate(str.maketrans("ACGT", "TGCA"))
        r1.append((f"pair.{i + 1} 1:N:0", left, phred(36, len(left))))
        r2.append((f"pair.{i + 1} 2:N:0", right_rc, phred(35, len(right_rc))))
    write_fastq(OUT / "uc03_paired_R1.fastq", r1)
    write_fastq(OUT / "uc03_paired_R2.fastq", r2)
    write_fastq(OUT / "uc03_paired_R1.fastq.gz", r1, gz=True)
    write_fastq(OUT / "uc03_paired_R2.fastq.gz", r2, gz=True)

    # UC04 / UC12 quality trim
    trim_recs = []
    for i in range(10):
        seq = rand_seq(200)
        qual = phred(38, 120) + phred(12, 80)
        trim_recs.append((f"trim.{i + 1}", seq, qual))
    write_fastq(OUT / "uc04_qc_trim.fastq", trim_recs)

    # UC05 low retention
    low = [(f"low.{i + 1}", rand_seq(100), phred(8, 100)) for i in range(15)]
    write_fastq(OUT / "uc05_qc_low.fastq", low)

    # UC08 sparse
    sparse = [(f"sparse.{i + 1}", motif_a, phred(37, len(motif_a))) for i in range(20)]
    sparse += [("sparse.rare", motif_b, phred(37, len(motif_b)))]
    write_fastq(OUT / "uc08_sparse.fastq", sparse)

    # UC09 rich
    rich = [(f"rich.{i + 1}", rand_seq(180), phred(35, 180)) for i in range(40)]
    write_fastq(OUT / "uc09_rich.fastq", rich)

    # UC11 empty
    (OUT / "uc11_empty.fastq").write_text("", encoding="utf-8")

    # UC13 MiSeq amplicon
    miseq = []
    pool = [motif_a, motif_b, motif_c, motif_d]
    for i in range(30):
        m = pool[i % 4]
        miseq.append((f"miseq.{i + 1}", m, phred(38, len(m))))
    write_fastq(OUT / "uc13_miseq_amplicon.fastq", miseq)
    write_fastq(OUT / "uc13_miseq_amplicon.fastq.gz", miseq, gz=True)

    # UC14 algae pond
    algae_motifs = [rand_seq(280) for _ in range(3)]
    algae = []
    for i, w in enumerate([12, 8, 5]):
        for j in range(w):
            algae.append((f"algae.t{i}.{j + 1}", algae_motifs[i], phred(36, 280)))
    write_fastq(OUT / "uc14_algae_pond.fastq.gz", algae, gz=True)

    # UC15 soil
    soil_m = [rand_seq(250) for _ in range(5)]
    soil = []
    for i in range(25):
        m = soil_m[i % 5]
        q = phred(34, 200) + phred(20, 50)
        soil.append((f"soil.{i + 1}", m, q))
    write_fastq(OUT / "uc15_soil_amplicon.fastq", soil)

    # UC10 truncated gzip — complete member, then cut the tail so inflate hits EOF
    import io

    trunc_recs = [(f"trunc.{i + 1}", motif_a, phred(37, len(motif_a))) for i in range(8)]
    buf = io.BytesIO()
    with gzip.GzipFile(fileobj=buf, mode="wb", mtime=0) as gz:
        for rid, seq, qual in trunc_recs:
            gz.write(f"@{rid}\n{seq}\n+\n{qual}\n".encode())
    raw = buf.getvalue()
    cut = raw[: max(64, len(raw) - 48)]
    (OUT / "uc10_truncated.fastq.gz").write_bytes(cut)

    # UC16 paired overlap — 220bp insert, 160bp reads, unique 100bp overlap
    rng = random.Random(16016)

    def uniq_insert(n: int) -> str:
        alphabet = "ACGT"
        s: list[str] = []
        while len(s) < n:
            c = rng.choice(alphabet)
            if len(s) >= 3 and s[-1] == s[-2] == s[-3] == c:
                continue
            s.append(c)
        return "".join(s)

    ov_r1, ov_r2 = [], []
    for i in range(10):
        seq = uniq_insert(220)
        left = seq[:160]
        right = seq[-160:]
        right_rc = right[::-1].translate(str.maketrans("ACGT", "TGCA"))
        ov_r1.append((f"ov.{i + 1} 1:N:0", left, phred(36, 160)))
        ov_r2.append((f"ov.{i + 1} 2:N:0", right_rc, phred(35, 160)))
    write_fastq(OUT / "uc16_overlap_R1.fastq", ov_r1)
    write_fastq(OUT / "uc16_overlap_R2.fastq", ov_r2)

    # UC17 chimera-like — two parents + breakpoint concatenations (not DADA2)
    parent_a = ("ACAC" * 50) + ("GTGT" * 50)  # 400
    parent_b = ("CGCG" * 50) + ("TATA" * 50)
    parents = [
        ("parent.A", parent_a, phred(38, 400)),
        ("parent.B", parent_b, phred(38, 400)),
    ]
    chimeras = []
    for i, k in enumerate((80, 160, 240, 320)):
        chim = parent_a[:k] + parent_b[k:]
        chimeras.append((f"chim.{i + 1}", chim, phred(30, 400)))
    write_fastq(OUT / "uc17_parents.fastq", parents)
    write_fastq(OUT / "uc17_chimeras.fastq", chimeras)

    # Keep legacy alias
    legacy = ROOT / "protoKarya" / "LiTHIUM" / "validation" / "fixtures" / "synth_16s.fastq"
    if not legacy.exists():
        write_fastq(legacy, recs[:5])

    files = sorted(p.name for p in OUT.iterdir() if p.is_file())
    print(f"wrote {len(files)} files under {OUT}")
    for f in files:
        print(f"  {f}  {(OUT / f).stat().st_size}b")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
