#!/usr/bin/env python3
"""Wave J neuralSpring-inspired local AI eval → feed model capability catalog.

Not kernel parity. End-to-end competence probes only.
"""
from __future__ import annotations

import json
import re
import time
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
OUT = ROOT / "data" / "gut" / "wave-j-neural-eval.json"
CATALOG = ROOT / "data" / "local-ai" / "model-capability-catalog.json"
OLLAMA = "http://127.0.0.1:11434"

PROBES = [
    {
        "id": "math",
        "prompt": "Compute 17*19. Reply with ONLY the integer.",
        "check": lambda s: "323" in s.replace(" ", ""),
    },
    {
        "id": "structured",
        "prompt": 'Reply with ONLY valid JSON: {"ok":true,"spring":"wetSpring"}',
        "check": lambda s: '"ok"' in s and "wetSpring" in s and s.strip().startswith("{"),
    },
    {
        "id": "scientific_reason",
        "prompt": "In one sentence: does higher Shannon diversity mean more even communities? Answer YES or NO then one clause.",
        "check": lambda s: bool(re.search(r"\b(YES|NO)\b", s, re.I)),
    },
]


def generate(model, prompt):
    body = json.dumps(
        {
            "model": model,
            "prompt": prompt,
            "stream": False,
            "think": False,
            "options": {"num_predict": 64},
        }
    ).encode()
    t0 = time.time()
    try:
        req = urllib.request.Request(
            f"{OLLAMA}/api/generate", data=body, headers={"Content-Type": "application/json"}
        )
        with urllib.request.urlopen(req, timeout=120) as r:
            d = json.loads(r.read().decode())
        text = (d.get("response") or "").strip()
        return {"ok": bool(text), "response": text[:240], "elapsed_s": round(time.time() - t0, 2)}
    except Exception as e:
        return {"ok": False, "error": str(e)[:160], "elapsed_s": round(time.time() - t0, 2)}


def main():
    models = ["qwen3:8b", "hermes4:14b"]
    results = {}
    for model in models:
        scores = []
        detail = []
        for p in PROBES:
            g = generate(model, p["prompt"])
            passed = bool(g.get("ok") and p["check"](g.get("response") or ""))
            scores.append(passed)
            detail.append({"probe": p["id"], "pass": passed, **g})
        results[model] = {
            "passed": sum(scores),
            "total": len(scores),
            "score": sum(scores) / len(scores),
            "probes": detail,
        }

    # merge into catalog
    if CATALOG.exists():
        cat = json.loads(CATALOG.read_text(encoding="utf-8"))
    else:
        cat = {"ok": True, "organ": "model-capability-catalog"}
    cat["wave_j_neural_eval"] = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "end-to-end competence ≠ numerical kernel parity",
        "results": results,
        "routing_hint": sorted(results.items(), key=lambda kv: (-kv[1]["score"], kv[1]["probes"][0]["elapsed_s"] if kv[1]["probes"] else 99)),
    }
    CATALOG.write_text(json.dumps(cat, indent=2), encoding="utf-8")
    rec = {"ok": True, "organ": "wave-j-neural-eval", "results": results, "catalog": str(CATALOG)}
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({m: {"score": results[m]["score"], "passed": results[m]["passed"]} for m in results} | {"out": str(OUT)}))


if __name__ == "__main__":
    main()
