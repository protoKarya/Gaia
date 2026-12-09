#!/usr/bin/env python3
"""Ettin offline labeled corpus: keyword vs embed vs embed+rerank."""
from __future__ import annotations

import json
import time
import urllib.request
from pathlib import Path

FLEET = "http://127.0.0.1:11435"

CORPUS = [
    {
        "id": "c1",
        "text": "NestGate stores canonical content-addressed objects for Gaia.",
        "relevant_for": ["canonical storage", "where content lives"],
    },
    {
        "id": "c2",
        "text": "Qdrant holds derived semantic vectors and can be rebuilt from NestGate.",
        "relevant_for": ["vector index", "derived index"],
    },
    {
        "id": "c3",
        "text": "Open WebUI is a laboratory chat mouth and must not own memory.",
        "relevant_for": ["lab mouth", "not memory"],
    },
    {
        "id": "c4",
        "text": "ComfyUI generates images and video on the local GPU.",
        "relevant_for": ["images", "media"],
    },
    {
        "id": "c5",
        "text": "Fleet routes local inference; it is not the content store.",
        "relevant_for": ["inference routing"],
    },
    {
        "id": "c6",
        "text": "Squirrel assembles context and routes AI requests over JSON-RPC.",
        "relevant_for": ["agent dispatch"],
    },
    {
        "id": "c7",
        "text": "eastGate hosts Forgejo and a live Akida NPU on the LAN brain.",
        "relevant_for": ["eastGate", "akida"],
    },
    {
        "id": "c8",
        "text": "biomeGate is the house HPC backend and is parked during casing.",
        "relevant_for": ["biomeGate", "hpc"],
    },
]

QUERIES = [
    {
        "q": "What stores canonical Gaia content?",
        "relevant": ["c1"],
    },
    {
        "q": "Which service is only a derived vector index?",
        "relevant": ["c2"],
    },
    {
        "q": "What must not own Gaia memory among chat UIs?",
        "relevant": ["c3"],
    },
]


def embed(text: str):
    req = urllib.request.Request(
        f"{FLEET}/api/embeddings",
        data=json.dumps({"model": "nomic-embed-text", "prompt": text}).encode(),
        method="POST",
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read().decode())["embedding"]


def cos(a, b):
    import math

    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb + 1e-9)


def keyword_rank(q, docs, k=3):
    toks = set(q.lower().split())
    scored = []
    for d in docs:
        dt = set(d["text"].lower().split())
        scored.append((len(toks & dt), d["id"]))
    scored.sort(reverse=True)
    return [i for _, i in scored[:k]]


def main():
    report = {
        "stamp": "rerank-ettin-corpus-004",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "offline_weights": True,
        "queries": [],
    }
    from sentence_transformers import CrossEncoder

    model = CrossEncoder("cross-encoder/ettin-reranker-68m-v1", device="cpu")
    doc_vecs = {d["id"]: embed(d["text"]) for d in CORPUS}

    def recall_at(pred, gold, k=3):
        return len(set(pred[:k]) & set(gold)) / max(1, len(gold))

    for item in QUERIES:
        q = item["q"]
        gold = item["relevant"]
        kw = keyword_rank(q, CORPUS, 3)
        qv = embed(q)
        emb = sorted(
            ((cos(qv, doc_vecs[d["id"]]), d["id"]) for d in CORPUS), reverse=True
        )
        emb_ids = [i for _, i in emb[:5]]
        pairs = [[q, next(d["text"] for d in CORPUS if d["id"] == i)] for i in emb_ids]
        t0 = time.time()
        scores = model.predict(pairs)
        rr = sorted(zip([float(s) for s in scores], emb_ids), reverse=True)
        rr_ids = [i for _, i in rr[:3]]
        row = {
            "q": q,
            "gold": gold,
            "keyword_top3": kw,
            "embed_top5": emb_ids,
            "rerank_top3": rr_ids,
            "rerank_ms": round((time.time() - t0) * 1000, 1),
            "recall_keyword": recall_at(kw, gold),
            "recall_embed": recall_at(emb_ids, gold),
            "recall_rerank": recall_at(rr_ids, gold),
        }
        report["queries"].append(row)

    report["mean_recall_keyword"] = sum(r["recall_keyword"] for r in report["queries"]) / 3
    report["mean_recall_embed"] = sum(r["recall_embed"] for r in report["queries"]) / 3
    report["mean_recall_rerank"] = sum(r["recall_rerank"] for r in report["queries"]) / 3
    report["ok"] = report["mean_recall_rerank"] >= report["mean_recall_embed"]
    out = Path(__file__).resolve().parents[1] / "results" / "rerank-ettin-corpus-004.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
