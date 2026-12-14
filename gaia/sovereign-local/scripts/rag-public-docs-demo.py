#!/usr/bin/env python3
"""Wave G — public ecoPrimals docs → Qdrant → local embed + reason.

Collection is permission-scoped public. No client/personal data.
"""
from __future__ import annotations

import json
import time
import uuid
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
OLLAMA = "http://127.0.0.1:11434"
QDRANT = "http://127.0.0.1:6333"
EMBED = "nomic-embed-text"
REASON = "hermes4:14b"
COLLECTION = "gaia_public_docs_wave_g"
SCOPE = "public"
UUID_NS = uuid.UUID("6ba7b810-9ddd-11d1-80b4-00c04fd430c8")

CORPUS = [
    ROOT / "AGENTS.md",
    ROOT / "gaia" / "sovereign-local" / "LAW.md",
    ROOT / "gaia" / "sovereign-local" / "MODEL_CATALOG.md",
    ROOT / "gaia" / "sovereign-local" / "STANDUP.md",
    ROOT / "wateringHole" / "handoffs" / "HANDOFF_COMMERCIAL_AS_ECOSYSTEM_EVOLUTION_2026-12-13.md",
]

QUERY = "How should Gaia route local AI and treat commercial work as ecosystem evolution?"


def http_json(method: str, url: str, body=None, timeout=180):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        url,
        data=data,
        method=method,
        headers={"Content-Type": "application/json", "Accept": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        raw = r.read()
        return json.loads(raw.decode() or "null")


def embed(text: str):
    out = http_json("POST", f"{OLLAMA}/api/embeddings", {"model": EMBED, "prompt": text})
    if isinstance(out, dict) and "embedding" in out:
        return out["embedding"]
    raise RuntimeError(out)


def chunks(text: str, size=900, overlap=120):
    text = text.replace("\r\n", "\n")
    i = 0
    n = 0
    while i < len(text):
        piece = text[i : i + size].strip()
        if piece:
            yield n, piece
            n += 1
        i += size - overlap


def ensure_collection(dim: int):
    try:
        http_json("GET", f"{QDRANT}/collections/{COLLECTION}")
        return
    except urllib.error.HTTPError:
        pass
    http_json(
        "PUT",
        f"{QDRANT}/collections/{COLLECTION}",
        {"vectors": {"size": dim, "distance": "Cosine"}},
    )


def generate(prompt: str) -> str:
    out = http_json(
        "POST",
        f"{OLLAMA}/api/generate",
        {
            "model": REASON,
            "prompt": prompt,
            "stream": False,
            "think": False,
            "options": {"num_predict": 400},
        },
        timeout=240,
    )
    return (out or {}).get("response", "")


def main():
    t0 = time.time()
    points = []
    sources = []
    dim = None
    for path in CORPUS:
        if not path.is_file():
            continue
        body = path.read_text(encoding="utf-8", errors="replace")
        rel = str(path.relative_to(ROOT)).replace("\\", "/")
        sources.append(rel)
        for idx, piece in chunks(body):
            vec = embed(piece)
            dim = len(vec)
            pid = str(uuid.uuid5(UUID_NS, f"{SCOPE}|{rel}|{idx}|{EMBED}"))
            points.append(
                {
                    "id": pid,
                    "vector": vec,
                    "payload": {
                        "scope": SCOPE,
                        "path": rel,
                        "chunk": idx,
                        "text": piece,
                    },
                }
            )
    if not points or dim is None:
        raise SystemExit("no corpus")
    ensure_collection(dim)
    http_json("PUT", f"{QDRANT}/collections/{COLLECTION}/points?wait=true", {"points": points})
    qvec = embed(QUERY)
    hits = http_json(
        "POST",
        f"{QDRANT}/collections/{COLLECTION}/points/search",
        {"vector": qvec, "limit": 5, "with_payload": True},
    )
    result = hits.get("result") or []
    ctx = []
    cites = []
    for h in result:
        p = h.get("payload") or {}
        cites.append({"path": p.get("path"), "chunk": p.get("chunk"), "score": h.get("score")})
        ctx.append(f"[{p.get('path')}#{p.get('chunk')}]\n{p.get('text')}")
    prompt = (
        "Answer using only the sources. Cite path#chunk. If missing, say capability_unavailable.\n\n"
        + "\n\n".join(ctx)
        + f"\n\nQuestion: {QUERY}\nAnswer:"
    )
    answer = generate(prompt)
    elapsed = round(time.time() - t0, 2)
    art = {
        "ok": True,
        "organ": "wave-g-rag-demo",
        "scope": SCOPE,
        "collection": COLLECTION,
        "embed_model": EMBED,
        "reason_model": REASON,
        "gate": "polarisLocal:11434",
        "query": QUERY,
        "sources": sources,
        "citations": cites,
        "answer": answer,
        "points": len(points),
        "elapsed_s": elapsed,
        "vector_dim": dim,
    }
    outp = ROOT / "data" / "gut" / "wave-g-rag-demo.json"
    outp.write_text(json.dumps(art, indent=2), encoding="utf-8")
    print(json.dumps({"ok": True, "points": len(points), "hits": len(result), "elapsed_s": elapsed, "out": str(outp)}))


if __name__ == "__main__":
    main()
