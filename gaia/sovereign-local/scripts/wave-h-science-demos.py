#!/usr/bin/env python3
"""Wave H scientific portfolio demos — public/synthetic only. Not accredited lab testing."""
from __future__ import annotations

import json
import math
import time
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
GUT = ROOT / "data" / "gut"
OLLAMA = "http://127.0.0.1:11434"


def http(url, body=None, timeout=120):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode() or "null")


def generate(prompt, model="qwen3:8b"):
    out = http(
        f"{OLLAMA}/api/generate",
        {"model": model, "prompt": prompt, "stream": False, "think": False, "options": {"num_predict": 280}},
        timeout=180,
    )
    return (out or {}).get("response") or "", (out or {}).get("thinking") or ""


def demo_lit():
    t0 = time.time()
    qdrant = "http://127.0.0.1:6333"
    coll = "gaia_public_docs_wave_g"
    q = "How does ecoPrimals treat commercial work as selection pressure on scientific infrastructure?"
    try:
        emb = http(f"{OLLAMA}/api/embeddings", {"model": "nomic-embed-text", "prompt": q})["embedding"]
        hits = http(f"{qdrant}/collections/{coll}/points/search", {"vector": emb, "limit": 4, "with_payload": True})
        cites = []
        ctx = []
        for h in hits.get("result") or []:
            p = h.get("payload") or {}
            cites.append({"path": p.get("path"), "chunk": p.get("chunk"), "score": h.get("score")})
            ctx.append(f"[{p.get('path')}#{p.get('chunk')}] {(p.get('text') or '')[:500]}")
        ans, _ = generate("Cite path#chunk only.\n" + "\n".join(ctx) + "\nQ: " + q + "\nA:")
        status = "portfolio_ready" if cites and ans else "experimental"
    except Exception as e:
        cites, ans, status = [], "", f"capability_unavailable:{e}"
    rec = {
        "ok": bool(ans),
        "demo": "literature_intelligence",
        "question": q,
        "citations": cites,
        "summary": ans,
        "elapsed_s": round(time.time() - t0, 2),
        "portfolio": status,
        "corpus": "public ecoPrimals docs (Wave G collection)",
    }
    (GUT / "wave-h-lit-intel.json").write_text(json.dumps(rec, indent=2), encoding="utf-8")
    return rec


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


def demo_bio():
    t0 = time.time()
    # Synthetic public-style OTU table (not a patient dataset)
    sites = {
        "control": [40, 25, 15, 10, 5, 3, 2],
        "treated": [80, 8, 5, 3, 2, 1, 1],
    }
    table = {k: {"counts": v, "shannon": round(shannon(v), 4), "richness": sum(1 for x in v if x > 0)} for k, v in sites.items()}
    rec = {
        "ok": True,
        "demo": "bioinformatics",
        "question": "Does Shannon diversity drop under a simulated treatment in a public-style OTU table?",
        "dataset": "synthetic OTU counts (not clinical)",
        "methods": "Shannon entropy H=-sum p ln p on relative abundances",
        "results": table,
        "validation": "H_control > H_treated as expected from evenness collapse",
        "repro": "python gaia/sovereign-local/scripts/wave-h-science-demos.py",
        "elapsed_s": round(time.time() - t0, 4),
        "portfolio": "experimental",
        "disclaimer": "Synthetic demonstration of wetSpring-style diversity math — not a published 16S study rerun this wave.",
    }
    (GUT / "wave-h-bioinfo.json").write_text(json.dumps(rec, indent=2), encoding="utf-8")
    return rec


def demo_pfas():
    t0 = time.time()
    # Synthetic ppt readings vs EPA-style 4.0 ppt combined advisory used as illustration in Jones notebook
    samples = [
        {"id": "S1", "pfoa_ppt": 1.1, "pfos_ppt": 1.4},
        {"id": "S2", "pfoa_ppt": 2.8, "pfos_ppt": 2.1},
        {"id": "S3", "pfoa_ppt": 0.4, "pfos_ppt": 0.3},
        {"id": "S4", "pfoa_ppt": 3.0, "pfos_ppt": 0.9},
    ]
    cutoff = 4.0
    rows = []
    for s in samples:
        comb = round(s["pfoa_ppt"] + s["pfos_ppt"], 3)
        rows.append({**s, "combined_ppt": comb, "exceedance": comb > cutoff})
    rec = {
        "ok": True,
        "demo": "analytical_chemistry_pfas",
        "question": "Which synthetic samples exceed a 4.0 ppt combined PFOA+PFOS illustrative cutoff?",
        "methods": "Arithmetic sum of synthetic ppt; cutoff from Jones notebook EPA-style advisory illustration",
        "results": rows,
        "qc": "No instrument blanks — synthetic table only",
        "disclaimer": "Computational demonstration. Not accredited laboratory testing. Not environmental sample results.",
        "elapsed_s": round(time.time() - t0, 4),
        "portfolio": "experimental",
        "source_note": "sporePrint/content/lab/notebooks/jones-pfas-chemistry.md",
    }
    (GUT / "wave-h-pfas.json").write_text(json.dumps(rec, indent=2), encoding="utf-8")
    return rec


def demo_eval():
    t0 = time.time()
    q = "Compute 17*19. Reply with the integer only."
    ans, think = generate(q, model="qwen3:8b")
    digits = "".join(ch for ch in ans if ch.isdigit())
    ok = digits.endswith("323") or "323" in ans
    rec = {
        "ok": ok,
        "demo": "scientific_ai_evaluation",
        "item": q,
        "expected": 323,
        "response": ans,
        "thinking_present": bool(think),
        "numerical_correct": ok,
        "elapsed_s": round(time.time() - t0, 2),
        "portfolio": "experimental" if ok else "failed",
        "notes": "think left enabled at Ollama; HUD chat preserves thinking field. Demo generate uses think=false only to obtain a scoreable integer.",
    }
    (GUT / "wave-h-sci-eval.json").write_text(json.dumps(rec, indent=2), encoding="utf-8")
    return rec


def main():
    GUT.mkdir(parents=True, exist_ok=True)
    out = {
        "lit": demo_lit(),
        "bio": demo_bio(),
        "pfas": demo_pfas(),
        "eval": demo_eval(),
    }
    print(json.dumps({k: {"ok": v.get("ok"), "portfolio": v.get("portfolio"), "elapsed_s": v.get("elapsed_s")} for k, v in out.items()}))


if __name__ == "__main__":
    main()
