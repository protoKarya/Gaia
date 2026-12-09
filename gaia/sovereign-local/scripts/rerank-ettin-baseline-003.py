#!/usr/bin/env python3
"""Ettin 68M reranker baseline (CPU). Installs deps if missing."""
from __future__ import annotations

import json
import subprocess
import sys
import time
from pathlib import Path


def ensure_deps():
    try:
        import sentence_transformers  # noqa: F401
        return
    except Exception:
        pass
    subprocess.check_call(
        [
            sys.executable,
            "-m",
            "pip",
            "install",
            "--quiet",
            "torch",
            "--index-url",
            "https://download.pytorch.org/whl/cpu",
        ]
    )
    subprocess.check_call(
        [sys.executable, "-m", "pip", "install", "--quiet", "sentence-transformers"]
    )


def main():
    report = {
        "stamp": "rerank-ettin-68m-003",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "model": "cross-encoder/ettin-reranker-68m-v1",
    }
    try:
        ensure_deps()
        from sentence_transformers import CrossEncoder

        t0 = time.time()
        model = CrossEncoder(report["model"], device="cpu")
        report["load_s"] = round(time.time() - t0, 3)
        query = "Where does Gaia store canonical content?"
        docs = [
            "NestGate is the authoritative content-addressed store.",
            "Qdrant is only a derived vector index.",
            "Open WebUI is a lab mouth and not memory.",
            "The weather in Detroit is unrelated.",
            "Fleet routes inference across local gates.",
        ]
        pairs = [[query, d] for d in docs]
        t1 = time.time()
        scores = model.predict(pairs)
        report["predict_s"] = round(time.time() - t1, 3)
        ranked = sorted(
            [{"doc": d, "score": float(s)} for d, s in zip(docs, scores)],
            key=lambda x: x["score"],
            reverse=True,
        )
        report["ranked"] = ranked
        report["top1"] = ranked[0]["doc"]
        report["ok"] = "NestGate" in report["top1"]
    except Exception as e:
        report["ok"] = False
        report["error"] = str(e)

    out = Path(__file__).resolve().parents[1] / "results" / "rerank-ettin-68m-003.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report.get("ok") else 1


if __name__ == "__main__":
    raise SystemExit(main())
