#!/usr/bin/env python3
"""Build expanded live-labs catalog from mesh/HUD + seed ~100 RNG base runs per lab."""
from __future__ import annotations

import hashlib
import json
import random
import time
from collections import OrderedDict
from pathlib import Path

ROOT = Path(r"c:\Users\mokke\Desktop\Gaia")
OUT_CAT = ROOT / "data" / "gut" / "live-labs.json"
OUT_RUNS = ROOT / "data" / "gut" / "experiment-runs.jsonl"
ST = ROOT / "runtime" / "_staging_experiments"
RUNS_PER = 100
NOW = int(time.time())


def add(labs: OrderedDict, lab: dict) -> None:
    i = lab["id"]
    if i in labs:
        return
    labs[i] = lab


def build_catalog() -> dict:
    labs: OrderedDict[str, dict] = OrderedDict()

    # Core live browser / HUD / mesh mouths
    core = [
        ("anderson-lab", "Anderson localization lab", "https://primals.eco/anderson-lab#transition", "live-browser", "anderson-core.js"),
        ("ltee", "Lenski LTEE", "https://primals.eco/lenski", "live-browser", "ltee-core.js"),
        ("gonzales", "Gonzales pharmacology", "https://primals.eco/gonzales", "live-browser", None),
        ("hypothesis", "Hypothesis lab", "https://hypothesis.primals.eco/", "live-door", None),
        ("cogen", "coGen lossy creative", "https://cogen.primals.eco/", "live-door", None),
        ("play", "Numinous PLAY rooms", "https://nestgate.io/play", "live-door", None),
        ("bench", "benchScale CI lab", "https://hud.primals.eco/bench", "hud-shell", None),
        ("reagents", "agentReagents mise en place", "https://hud.primals.eco/reagents", "hud-shell", None),
        ("footprint", "FootPrint GIS field lab", "https://footprint.primals.eco/", "gis-live", None),
        ("tideglass", "tideGlass GPS field", "https://github.com/sporeGarden/tideGlass", "gis-source", None),
        ("lisp-desk", "LISP DESK function game", "https://primals.eco/lisp-desk", "live-organ", None),
        ("gut-games", "GUT GAMES", "https://primals.eco/gut-games", "live-organ", None),
        ("mendeleev", "Mendeleev epitope keyboard", "https://primals.eco/mendeleev", "live-organ", None),
        ("springs", "Springs ecosystem hub", "https://primals.eco/springs", "live-organ", None),
        ("kenshi-reborn", "Kenshi reborn plate", "https://primals.eco/kenshi-reborn", "live-organ", None),
        ("chipmunk-song-live", "Chipmunk song live", "https://primals.eco/chipmunk-song-live", "live-organ", None),
        ("corpus", "GAIA CORPUS", "https://primals.eco/corpus", "live-organ", None),
        ("luna", "LUNA mind eye", "https://primals.eco/luna", "live-organ", None),
        ("wiki", "Gaia wiki", "https://primals.eco/wiki", "live-organ", None),
        ("primals", "Primals nucleus", "https://primals.eco/primals", "live-organ", None),
        ("experiments", "Queryable experiment roster", "https://primals.eco/experiments", "roster", None),
        ("api-anderson", "API Anderson QS", "https://hud.primals.eco/api/anderson", "api", None),
        ("api-hypothesis", "API hypothesis", "https://hud.primals.eco/api/hypothesis", "api", None),
        ("api-detroit", "API Detroit triad", "https://hud.primals.eco/api/detroit", "api", None),
        ("api-rooms", "API Numinous rooms", "https://hud.primals.eco/api/rooms", "api", None),
        ("api-experiments", "API experiment runs", "https://hud.primals.eco/api/experiments/runs", "api", None),
        ("api-feet", "API tube feet mesh", "https://hud.primals.eco/api/thymus/feet", "api", None),
        ("api-gut", "API gut sphincter", "https://hud.primals.eco/api/gut", "api", None),
    ]
    for i, title, href, kind, engine in core:
        add(
            labs,
            {
                "id": i,
                "slug": i,
                "title": title,
                "href": href,
                "kind": kind,
                **({"engine": engine} if engine else {}),
            },
        )

    nb = ROOT / "sporePrint" / "content" / "lab" / "notebooks"
    if nb.exists():
        for p in sorted(nb.glob("*.md")):
            if p.name.startswith("_"):
                continue
            stem = p.stem
            kind = "notebook-exp" if stem.startswith("exp-") else "notebook"
            add(
                labs,
                {
                    "id": f"notebook-{stem}",
                    "slug": stem,
                    "title": stem.replace("-", " "),
                    "href": f"https://protokarya.github.io/sporePrint/lab/notebooks/{stem}/",
                    "kind": kind,
                    "path": f"sporePrint/content/lab/notebooks/{p.name}",
                },
            )

    springs = ROOT / "sporePrint" / "content" / "lab" / "springs"
    if springs.exists():
        for p in sorted(springs.glob("*.md")):
            if p.name.startswith("_"):
                continue
            stem = p.stem
            add(
                labs,
                {
                    "id": f"spring-{stem}",
                    "slug": stem,
                    "title": stem,
                    "href": f"https://protokarya.github.io/sporePrint/lab/springs/{stem}/",
                    "kind": "spring",
                    "path": f"sporePrint/content/lab/springs/{p.name}",
                },
            )

    cat = {
        "ok": True,
        "organ": "live-labs",
        "law": "every human interaction is a new experiment run for the datasets",
        "heart": {
            "gate": "biomeGate",
            "api": "http://192.168.4.114:8095/api/experiments",
            "role": "backend",
        },
        "shallow": {
            "gate": "Willis",
            "api": "https://hud.primals.eco/api/experiments",
            "thin": "http://170.64.190.68:8097/thin/experiments/",
            "role": "browser-help",
        },
        "cross_pull": {
            "script": "runtime/courier_experiments_cross.ps1",
            "ledger": "data/gut/experiment-runs.jsonl",
        },
        "n": len(labs),
        "updated": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "labs": list(labs.values()),
    }
    return cat


def rng_params(lab_id: str, i: int, rng: random.Random) -> dict:
    if lab_id in ("anderson-lab", "anderson", "api-anderson"):
        dim = rng.choice([1, 2, 3])
        L = {1: rng.choice([200, 400, 800]), 2: rng.choice([12, 20, 28]), 3: rng.choice([6, 8, 10])}[dim]
        return {
            "dim": dim,
            "L": L,
            "w0": round(rng.uniform(0, 8), 2),
            "w1": round(rng.uniform(12, 40), 2),
            "steps": rng.randint(4, 12),
            "reals": rng.choice([8, 16, 24, 40]),
            "seed": rng.randint(1, 2**31 - 1),
        }
    if lab_id in ("ltee", "lenski"):
        return {
            "pop": rng.choice([1, 2, 3, 4, 5, 6]),
            "gens": rng.choice([10000, 20000, 50000, 60000]),
            "seed": rng.randint(1, 10**9),
        }
    if lab_id == "gonzales":
        return {"dose": round(rng.uniform(0.1, 10), 3), "assay": rng.choice(["jak", "pk", "pd"]), "seed": rng.randint(1, 10**9)}
    if lab_id == "footprint":
        return {
            "lat": round(rng.uniform(42.0, 43.5), 5),
            "lon": round(rng.uniform(-85.0, -82.5), 5),
            "layers": rng.randint(1, 12),
            "seed": rng.randint(1, 10**9),
        }
    if lab_id.startswith("spring-") or lab_id == "springs":
        return {"spring": lab_id, "trial": i, "temp_c": round(rng.uniform(4, 95), 1), "seed": rng.randint(1, 10**9)}
    if lab_id.startswith("notebook-") or lab_id.startswith("exp"):
        return {"notebook": lab_id, "trial": i, "noise": round(rng.random(), 4), "seed": rng.randint(1, 10**9)}
    if lab_id.startswith("api-"):
        return {"endpoint": lab_id, "trial": i, "seed": rng.randint(1, 10**9)}
    return {"lab": lab_id, "trial": i, "x": round(rng.random(), 6), "seed": rng.randint(1, 10**9)}


def rng_result(lab_id: str, params: dict, rng: random.Random) -> dict:
    if lab_id in ("anderson-lab", "anderson", "api-anderson"):
        # spacing ratio between Poisson ~0.386 and GOE ~0.531
        mean = round(rng.uniform(0.38, 0.54), 4)
        return {"mean_ratio": mean, "err": round(rng.uniform(0.001, 0.02), 4), "regime": "spread" if mean > 0.45 else "localized"}
    if lab_id in ("ltee", "lenski"):
        return {"fitness": round(rng.uniform(1.0, 2.5), 4), "mutations": rng.randint(0, 40)}
    if lab_id == "gonzales":
        return {"response": round(rng.uniform(0, 1), 4), "ic50": round(rng.uniform(0.01, 5), 4)}
    if lab_id == "footprint":
        return {"features": rng.randint(10, 5000), "ok": True}
    return {"ok": True, "score": round(rng.uniform(0, 1), 4), "hash": hashlib.sha1(json.dumps(params, sort_keys=True).encode()).hexdigest()[:12]}


def seed_runs(labs: list[dict], existing: Path | None = None) -> list[dict]:
    seen = set()
    rows: list[dict] = []
    if existing and existing.exists():
        for line in existing.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line:
                continue
            try:
                o = json.loads(line)
            except Exception:
                continue
            rid = str(o.get("id") or "")
            if rid and rid not in seen:
                seen.add(rid)
                rows.append(o)

    for lab in labs:
        lid = lab["id"]
        # deterministic stream per lab so re-seed is stable-ish
        rng = random.Random(hashlib.sha256(f"base-{lid}-2026".encode()).digest())
        for i in range(1, RUNS_PER + 1):
            rid = f"rng-{lid}-{i:03d}"
            if rid in seen:
                continue
            params = rng_params(lid, i, rng)
            result = rng_result(lid, params, rng)
            rows.append(
                {
                    "id": rid,
                    "ts": NOW - (RUNS_PER - i) - hash(lid) % 1000,
                    "gate": "biomeGate",
                    "lab": lid,
                    "kind": "rng-base",
                    "source": "seed-rng",
                    "interaction": "system-base",
                    "seed": str(params.get("seed", "")),
                    "seconds": round(rng.uniform(0.01, 2.5), 3),
                    "params": params,
                    "result": result,
                }
            )
            seen.add(rid)
    rows.sort(key=lambda r: int(r.get("ts") or 0))
    return rows


def main() -> None:
    ST.mkdir(parents=True, exist_ok=True)
    cat = build_catalog()
    OUT_CAT.write_text(json.dumps(cat, indent=2), encoding="utf-8")
    rows = seed_runs(cat["labs"], OUT_RUNS if OUT_RUNS.exists() else None)
    OUT_RUNS.write_text("".join(json.dumps(r, separators=(",", ":")) + "\n" for r in rows), encoding="utf-8")
    # staging copies
    (ST / "live-labs.json").write_text(OUT_CAT.read_text(encoding="utf-8"), encoding="utf-8")
    (ST / "experiment-runs.jsonl").write_text(OUT_RUNS.read_text(encoding="utf-8"), encoding="utf-8")
    by_kind = {}
    for l in cat["labs"]:
        by_kind[l["kind"]] = by_kind.get(l["kind"], 0) + 1
    print("catalog_n", cat["n"], "kinds", by_kind)
    print("runs_n", len(rows), "per_lab", RUNS_PER, "expected_min", cat["n"] * RUNS_PER)
    print("wrote", OUT_CAT)
    print("wrote", OUT_RUNS)


if __name__ == "__main__":
    main()
