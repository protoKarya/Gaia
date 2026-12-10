#!/usr/bin/env python3
"""Dogfood P≠NP enzyme thesis against nest evidence · generation vs verification."""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "gut" / "pnp-enzyme-dogfood.json"
STAMP = ROOT / "data" / "gut" / "pnp-enzyme-thesis.json"

# claimed crown face
CROWN = "https://protokarya.github.io/sporePrint/methodology/p-np-enzyme-thesis/"

# thesis sources on nest (must exist to dogfood)
THESIS_SOURCES = [
    "sporePrint/content/methodology/P_NP_ENZYME_THESIS.md",
    "sporePrint/content/thesis/04_pnp_enzyme.md",
    "whitePaper/gen3/P_NP_ENZYME_THESIS.md",
    "whitePaper/gen3/thesis/04_pnp_enzyme.md",
]

# related living/related pages that instantiate or cite the claim
RELATED = [
    "sporePrint/content/science/42_pnp_physical_law.md",
    "sporePrint/content/science/01_anderson_qs.md",
    "sporePrint/content/science/STRUCTURE_PREDICTION_ROADMAP.md",
    "sporePrint/content/cogen/NULL_IS_BANG.md",
]

# generation organs (AI / search / heuristic) — thesis § constrained evolution
GENERATORS = [
    ("barracuda_shaders", "primals/barraCuda", "*.wgsl"),
    ("local_ai_diaspora", "data/local-ai/model-diaspora-2026-12.json", None),
    ("hermes_catalog", "gaia/sovereign-local/MODEL_CATALOG.md", None),
]

# verification organs (compiler / tests / ledger) — thesis: compiler = verify
VERIFIERS = [
    ("experiment_runs_db", "data/gut/experiment-runs.jsonl", None),
    ("barracuda_dogfood", "data/gut/barracuda-dogfood.json", None),
    ("gps_zenodo", "data/gut/gps-zenodo-17653393.json", None),
    ("gaia_hud_rs", "primals/gaia-hud-rs/src", "*.rs"),
]


def exists(rel: str) -> bool:
    return (ROOT / rel).exists()


def count_glob(base: str, pattern: str | None) -> int:
    p = ROOT / base
    if pattern is None:
        return 1 if p.is_file() else (1 if p.is_dir() else 0)
    if not p.exists():
        return 0
    if p.is_file():
        return 1
    return sum(1 for _ in p.rglob(pattern))


def words(rel: str) -> int:
    p = ROOT / rel
    if not p.is_file():
        return 0
    return len(p.read_text(encoding="utf-8", errors="ignore").split())


def main() -> None:
    sources = []
    for rel in THESIS_SOURCES:
        sources.append(
            {
                "path": rel,
                "present": exists(rel),
                "words": words(rel),
                "role": "thesis-source",
            }
        )
    related = []
    for rel in RELATED:
        related.append(
            {
                "path": rel,
                "present": exists(rel),
                "words": words(rel),
                "role": "related-cite",
            }
        )

    generators = []
    for gid, base, pat in GENERATORS:
        n = count_glob(base, pat)
        generators.append(
            {
                "id": gid,
                "path": base,
                "n": n,
                "present": n > 0,
                "role": "generation",
                "lab": f"pnp-gen-{gid.replace('_', '-')}",
            }
        )

    verifiers = []
    for vid, base, pat in VERIFIERS:
        n = count_glob(base, pat)
        verifiers.append(
            {
                "id": vid,
                "path": base,
                "n": n,
                "present": n > 0,
                "role": "verification",
                "lab": f"pnp-verify-{vid.replace('_', '-')}",
            }
        )

    source_ok = sum(1 for s in sources if s["present"])
    related_ok = sum(1 for r in related if r["present"])
    gen_ok = sum(1 for g in generators if g["present"])
    ver_ok = sum(1 for v in verifiers if v["present"])
    thesis_words = max((s["words"] for s in sources), default=0)

    claims = [
        {
            "id": "generation-verification-asymmetry",
            "say": "generation is harder than verification · physical law candidate",
            "status": "dogfood",
            "lab": "pnp-enzyme-asymmetry",
        },
        {
            "id": "genome-as-library",
            "say": "DNA stores generative solutions · not computed on demand",
            "status": "dogfood",
            "lab": "pnp-enzyme-genome",
        },
        {
            "id": "ai-enzyme-compiler-verify",
            "say": "AI generates · compiler/tests verify · constrained evolution on nest",
            "status": "living" if gen_ok and ver_ok else "thin",
            "lab": "pnp-enzyme-ai-compiler",
        },
        {
            "id": "alphafold-is-memoization",
            "say": "learned models compress evolutionary libraries · do not collapse P≠NP",
            "status": "cite",
            "lab": "pnp-enzyme-alphafold",
        },
        {
            "id": "landauer-not-heisenberg",
            "say": "thermodynamic / combinatorial bound · not Heisenberg misuse",
            "status": "cite",
            "lab": "pnp-enzyme-landauer",
        },
    ]

    asymmetry = {
        "generators_present": gen_ok,
        "verifiers_present": ver_ok,
        "ratio_note": "generation organs invent · verification organs check · both required on nest",
        "collapsed": False,
        "law": "if generation collapsed into verification, genome + AI libraries would be unnecessary",
    }

    out = {
        "ok": True,
        "organ": "pnp-enzyme-dogfood",
        "law": "eat our own thesis · nest must instantiate generation≠verification · crown orbits the living face",
        "scanned_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "crown": {
            "href": CROWN,
            "title": "The Generation-Verification Asymmetry",
            "slug": "p-np-enzyme-thesis",
        },
        "counts": {
            "thesis_sources": source_ok,
            "thesis_sources_claimed": len(THESIS_SOURCES),
            "related": related_ok,
            "related_claimed": len(RELATED),
            "generators": gen_ok,
            "verifiers": ver_ok,
            "thesis_words_max": thesis_words,
            "claims": len(claims),
        },
        "delta": {
            "sources_missing": [s["path"] for s in sources if not s["present"]],
            "related_missing": [r["path"] for r in related if not r["present"]],
        },
        "sources": sources,
        "related": related,
        "generators": generators,
        "verifiers": verifiers,
        "claims": claims,
        "asymmetry": asymmetry,
        "springs": ["wetspring", "hotspring", "groundspring"],
        "mesh": {
            "live": "https://hud.primals.eco/enzyme",
            "api": "/api/enzyme/dogfood",
            "stamp": "/data/gut/pnp-enzyme-dogfood.json",
            "thesis": "/api/enzyme",
            "sibling_barracuda": "https://hud.primals.eco/barracuda",
            "sibling_gps": "https://hud.primals.eco/gps",
        },
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")

    thesis = {
        "ok": True,
        "organ": "pnp-enzyme-thesis",
        "law": "generation ≠ verification · enzymes + genome are physical evidence · AI+compiler dogfood the same asymmetry on nest",
        "stack": "crown>hud-skin>nest-body",
        "thesis": {
            "title": "The Generation-Verification Asymmetry: Biological Evidence for a Physical Law of Computation",
            "slug": "p-np-enzyme-thesis",
            "date": "2026-03-17",
            "status": "working thesis",
            "maturity": "architectural",
            "crown": CROWN,
            "nest_primary": "sporePrint/content/methodology/P_NP_ENZYME_THESIS.md",
            "lineage": "CONSTRAINED_EVOLUTION_FORMAL.md",
            "claim": "P != NP as empirical physical law · genome as primary evidence",
        },
        "domains": [
            {"id": "asymmetry", "label": "generation≠verification", "say": "stamp the core law", "lab": "pnp-enzyme-asymmetry"},
            {"id": "genome", "label": "genome as library", "say": "DNA stores solutions", "lab": "pnp-enzyme-genome"},
            {"id": "ai-compiler", "label": "AI enzyme · compiler verify", "say": "constrained evolution on nest", "lab": "pnp-enzyme-ai-compiler"},
            {"id": "alphafold", "label": "AlphaFold memoization", "say": "library compression ≠ collapse", "lab": "pnp-enzyme-alphafold"},
            {"id": "landauer", "label": "Landauer bound", "say": "thermodynamic not Heisenberg", "lab": "pnp-enzyme-landauer"},
        ],
        "dogfood": {
            "stamp": "/data/gut/pnp-enzyme-dogfood.json",
            "api": "/api/enzyme/dogfood",
            "scan": "scripts/pnp_enzyme_dogfood_scan.py",
            "law": "eat our own thesis · measured nest asymmetry",
        },
        "next_arc": {
            "id": "enzyme-ledger-runs",
            "law": "every generative AI act + compiler verify pair stamps a pnp-enzyme run",
            "face": "https://hud.primals.eco/enzyme#dogfood",
        },
        "mesh": {
            "live": "https://hud.primals.eco/enzyme",
            "aliases": ["/pnp", "/p-np", "/enzyme-thesis"],
            "crown": CROWN,
            "api": "/api/enzyme",
            "api_dogfood": "/api/enzyme/dogfood",
            "barracuda": "https://hud.primals.eco/barracuda",
            "gps": "https://hud.primals.eco/gps",
        },
    }
    STAMP.write_text(json.dumps(thesis, indent=2) + "\n", encoding="utf-8")
    print(
        f"wrote {OUT.name} sources={source_ok}/{len(THESIS_SOURCES)} "
        f"gen={gen_ok} verify={ver_ok} words={thesis_words}"
    )
    print(f"wrote {STAMP.name}")


if __name__ == "__main__":
    main()
