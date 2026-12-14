#!/usr/bin/env python3
"""Wave J preferred workload: wetSpring diversity × groundSpring uncertainty × Gaia report.

Public/synthetic OTU table shaped like multi-site 16S summary counts — not a patient dataset.
Math mirrors wetSpring barracuda::bio::diversity + groundSpring bootstrap CI pattern.
"""
from __future__ import annotations

import json
import math
import random
import time
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
GUT = ROOT / "data" / "gut"
OUT = GUT / "wave-j-cross-spring-deliverable.json"
CLIENT = ROOT / "data" / "client-workspaces" / "client-alpha-demo" / "artifacts" / "wave-j-bioinfo-deliverable.json"


def shannon(counts):
    n = sum(counts)
    if n <= 0:
        return 0.0
    h = 0.0
    for c in counts:
        if c <= 0:
            continue
        p = c / n
        h -= p * math.log(p)
    return h


def simpson(counts):
    n = sum(counts)
    if n <= 0:
        return 0.0
    return 1.0 - sum((c / n) ** 2 for c in counts if c > 0)


def observed(counts):
    return float(sum(1 for c in counts if c > 0))


def chao1(counts):
    # classic Chao1; halfwidth 0.5 for singleton/doubleton match wetSpring note
    s_obs = observed(counts)
    f1 = sum(1 for c in counts if 0.5 <= c < 1.5)
    f2 = sum(1 for c in counts if 1.5 <= c < 2.5)
    if f2 == 0:
        return s_obs + f1 * (f1 - 1) / 2.0
    return s_obs + (f1 * f1) / (2.0 * f2)


def bootstrap_shannon(counts, n_boot=2000, seed=42, alpha=0.05):
    rng = random.Random(seed)
    n = int(sum(counts))
    if n <= 0:
        return {"estimate": 0.0, "ci_lower": 0.0, "ci_upper": 0.0, "std_error": 0.0}
    # multinomial resample of counts
    probs = [c / n for c in counts]
    est = shannon(counts)
    samples = []
    for _ in range(n_boot):
        draw = [0] * len(counts)
        for _r in range(n):
            # roulette
            u = rng.random()
            acc = 0.0
            for i, p in enumerate(probs):
                acc += p
                if u <= acc:
                    draw[i] += 1
                    break
        samples.append(shannon(draw))
    samples.sort()
    lo = samples[int(alpha / 2 * n_boot)]
    hi = samples[int((1 - alpha / 2) * n_boot) - 1]
    mean = sum(samples) / len(samples)
    var = sum((x - mean) ** 2 for x in samples) / max(1, len(samples) - 1)
    return {
        "estimate": est,
        "bootstrap_mean": mean,
        "ci_lower": lo,
        "ci_upper": hi,
        "std_error": math.sqrt(var),
        "n_bootstrap": n_boot,
        "confidence": 1 - alpha,
        "method": "measurement.bootstrap · groundSpring pattern",
    }


def gaia_report(context: str) -> str:
    body = json.dumps(
        {
            "model": "qwen3:8b",
            "prompt": (
                "You are packaging a scientific consulting deliverable. "
                "Using ONLY the numbers below, write 4 short client-facing paragraphs: "
                "(1) what was measured, (2) diversity results, (3) uncertainty, (4) limits. "
                "No fabricated citations. No accredited-lab claims.\n\n"
                + context
                + "\n\nReport:"
            ),
            "stream": False,
            "think": False,
            "options": {"num_predict": 420},
        }
    ).encode()
    try:
        req = urllib.request.Request(
            "http://127.0.0.1:11434/api/generate",
            data=body,
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=180) as r:
            d = json.loads(r.read().decode())
        return (d.get("response") or "").strip()
    except Exception as e:
        return f"capability_unavailable: local report generate failed ({e})"


def main():
    t0 = time.time()
    # Public-style synthetic OTU table (multi-site) — rehearsal data
    sites = {
        "site_A_control": [120, 80, 45, 30, 15, 8, 3, 1, 1, 0, 0],
        "site_B_treated": [200, 40, 35, 10, 5, 2, 1, 0, 0, 0, 0],
        "site_C_reference": [90, 90, 90, 60, 40, 20, 10, 5, 2, 1, 1],
    }
    wet = {}
    for name, counts in sites.items():
        wet[name] = {
            "shannon": shannon(counts),
            "simpson": simpson(counts),
            "observed_features": observed(counts),
            "chao1": chao1([float(c) for c in counts if c > 0] + ([0.0] if False else [])),
            "n_reads": sum(counts),
        }
        # chao1 on positive integers
        wet[name]["chao1"] = chao1([float(c) for c in counts])

    # groundSpring uncertainty on primary contrast site
    unc = {name: bootstrap_shannon(counts) for name, counts in sites.items()}

    # reference check: uniform 4-class Shannon = ln(4)
    ref_h = shannon([25, 25, 25, 25])
    ref_ok = abs(ref_h - math.log(4)) < 1e-12

    ctx = json.dumps({"wetSpring_diversity": wet, "groundSpring_uncertainty": unc, "reference_uniform_shannon": {"H": ref_h, "expected": math.log(4), "pass": ref_ok}}, indent=2)
    report = gaia_report(ctx)

    # place via HUD if up
    place = {"ok": False}
    try:
        req = urllib.request.Request(
            "http://127.0.0.1:8095/api/capability-place",
            data=json.dumps({"workload": "literature"}).encode(),
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=30) as r:
            place = json.loads(r.read().decode())
    except Exception as e:
        place = {"ok": False, "status": "capability_unavailable", "error": str(e)[:120]}

    rec = {
        "ok": bool(report) and ref_ok and all(v["shannon"] > 0 for v in wet.values()),
        "organ": "wave-j-cross-spring-deliverable",
        "workload": "wetSpring.bioinformatics × groundSpring.uncertainty × Gaia.report",
        "initiated_via": "HUD/capability-place + local spring math",
        "placement": place,
        "inputs": {
            "format": "OTU count table (site × features)",
            "dataset": "synthetic_public_style_rehearsal",
            "not_patient_data": True,
        },
        "wetSpring": {
            "methods": ["science.diversity"],
            "metrics": wet,
            "reference": "barracuda::stats::diversity / wetSpring bio::diversity",
            "validation": {"uniform_shannon_ln4": ref_ok},
        },
        "groundSpring": {
            "methods": ["measurement.bootstrap"],
            "uncertainty": unc,
            "reference": "groundSpring measurement.uncertainty_budget pattern",
        },
        "artifacts": {
            "client_report": report,
            "machine_readable": "this JSON",
        },
        "reproducibility": {
            "seed": 42,
            "n_bootstrap": 2000,
            "shannon_log_base": "e (skbio default)",
            "commands": [
                "python gaia/sovereign-local/scripts/harvest-spring-capabilities.py",
                "python gaia/sovereign-local/scripts/wave-j-wetspring-groundspring.py",
            ],
        },
        "limitations": [
            "Not accredited laboratory testing",
            "Synthetic OTU table for rehearsal — replace with authorized client FASTQ/OTU under contract workspace",
            "Full DADA2/UniFrac Rust pipeline not invoked this wave (math harvest + uncertainty)",
            "AGPL-3.0-or-later spring license constraints apply to derivative distribution",
        ],
        "commercial": {
            "customer_problem": "Need reproducible microbial diversity summary with confidence intervals",
            "deliverable": "diversity table + bootstrap CIs + plain-language report",
            "not_revenue": True,
            "not_customer_acceptance": True,
        },
        "resources": {
            "elapsed_s": None,
            "gpu_note": "CPU math this path; GPU diversity available in wetSpring validate_diversity_gpu when stamped",
        },
        "license": "AGPL-3.0-or-later (spring lineage)",
    }
    rec["resources"]["elapsed_s"] = round(time.time() - t0, 2)
    GUT.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    CLIENT.parent.mkdir(parents=True, exist_ok=True)
    CLIENT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": rec["ok"], "sites": list(wet), "ref_ok": ref_ok, "elapsed_s": rec["resources"]["elapsed_s"], "out": str(OUT)}))
    return 0 if rec["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
