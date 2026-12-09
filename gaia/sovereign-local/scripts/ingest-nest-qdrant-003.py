#!/usr/bin/env python3
"""ITERATION_003 P1 — NestGate CAS → Fleet embed → Qdrant derived index.

Deterministic point UUID = uuid5(NS, f"{namespace}|{content_id}|{chunk_index}|{chunker}|{embed_rev}")
Does NOT use raw CAS hex as Qdrant point id.
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.request
import uuid
from pathlib import Path

NEST = os.environ.get("NESTGATE_URL", "http://127.0.0.1:9500").rstrip("/")
FLEET = os.environ.get("FLEET_URL", "http://127.0.0.1:11435").rstrip("/")
QDRANT = os.environ.get("QDRANT_URL", "http://127.0.0.1:6333").rstrip("/")
NS = "gaia"
CHUNKER = "v1"
EMBED_MODEL = "nomic-embed-text"
EMBED_REV = "nomic-embed-text"  # pin digest later when available
COLLECTION = "gaia_cas_003"
UUID_NS = uuid.UUID("6ba7b810-9ddd-11d1-80b4-00c04fd430c8")  # DNS ns for uuid5


def http_json(method: str, url: str, body=None, timeout=120):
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


def rpc(method: str, params: dict, rpc_id="1"):
    """NestGate JSON-RPC over HTTP POST /jsonrpc (id must be string)."""
    p = dict(params)
    p.setdefault("family_id", os.environ.get("NESTGATE_FAMILY_ID", "gaia"))
    payload = {"jsonrpc": "2.0", "id": str(rpc_id), "method": method, "params": p}
    # Prefer /jsonrpc — other paths 404 or reject int ids
    try:
        return http_json("POST", f"{NEST}/jsonrpc", payload)
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors="replace")
        raise RuntimeError(f"NestGate RPC HTTP {e.code}: {detail}") from e


def point_id(content_id: str, chunk_index: int) -> str:
    key = f"{NS}|{content_id}|{chunk_index}|{CHUNKER}|{EMBED_REV}"
    return str(uuid.uuid5(UUID_NS, key))


def embed(text: str) -> list:
    out = http_json(
        "POST",
        f"{FLEET}/api/embeddings",
        {"model": EMBED_MODEL, "prompt": text},
        timeout=180,
    )
    # ollama: {"embedding":[...]}
    if isinstance(out, dict) and "embedding" in out:
        return out["embedding"]
    if isinstance(out, dict) and "embeddings" in out:
        return out["embeddings"][0]
    raise RuntimeError(f"unexpected embed response: {out!r}")


def ensure_collection(dim: int):
    try:
        http_json("GET", f"{QDRANT}/collections/{COLLECTION}")
        return "exists"
    except Exception:
        pass
    http_json(
        "PUT",
        f"{QDRANT}/collections/{COLLECTION}",
        {"vectors": {"size": dim, "distance": "Cosine"}},
    )
    return "created"


def upsert(content_id: str, text: str, vector: list, active=True):
    pid = point_id(content_id, 0)
    body = {
        "points": [
            {
                "id": pid,
                "vector": vector,
                "payload": {
                    "source": f"nest://{content_id}",
                    "chunk_index": 0,
                    "chunk_hash": hashlib.sha256(text.encode()).hexdigest(),
                    "embedding_model": EMBED_MODEL,
                    "embedding_revision": EMBED_REV,
                    "chunker_version": CHUNKER,
                    "visibility": "private",
                    "namespace": NS,
                    "active": active,
                },
            }
        ]
    }
    http_json("PUT", f"{QDRANT}/collections/{COLLECTION}/points?wait=true", body)
    return pid


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--text", default="Gaia ITERATION_003 P1 fixture — durable knowledge.")
    ap.add_argument("--tombstone", action="store_true")
    ap.add_argument("--skip-nest", action="store_true", help="Use synthetic content id (NestGate DN)")
    ap.add_argument("--out", default="")
    args = ap.parse_args()
    report = {"stamp": "ingest-nest-qdrant-003", "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}

    content_id = None
    if not args.skip_nest:
        b64 = base64.b64encode(args.text.encode()).decode()
        try:
            put = rpc(
                "content.put",
                {
                    "content_base64": b64,
                    "source": "sovereign-local/p1-003",
                    "pipeline": "ingest-nest-qdrant-003",
                    "stored_by": "polaris-desk",
                },
            )
            report["nest_put"] = put
            # hash may be in result.hash / result.content_hash / result
            res = put.get("result") if isinstance(put, dict) else None
            if isinstance(res, dict):
                content_id = res.get("hash") or res.get("content_hash") or res.get("id")
            elif isinstance(res, str):
                content_id = res
        except Exception as e:
            report["nest_put_error"] = str(e)
            print(json.dumps(report, indent=2))
            return 2
    if not content_id:
        content_id = hashlib.blake2b(args.text.encode(), digest_size=16).hexdigest()
        report["content_id_synthetic"] = True

    report["content_id"] = content_id
    report["point_id"] = point_id(content_id, 0)

    try:
        vec = embed(args.text)
        report["embed_dim"] = len(vec)
        st = ensure_collection(len(vec))
        report["collection"] = {"name": COLLECTION, "state": st}
        pid = upsert(content_id, args.text, vec, active=not args.tombstone)
        report["upsert_id"] = pid
        # idempotent second upsert
        pid2 = upsert(content_id, args.text, vec, active=not args.tombstone)
        report["idempotent"] = pid == pid2
        # search
        hits = http_json(
            "POST",
            f"{QDRANT}/collections/{COLLECTION}/points/search",
            {"vector": vec, "limit": 3, "with_payload": True},
        )
        report["search"] = hits
        report["ok"] = True
    except Exception as e:
        report["index_error"] = str(e)
        report["ok"] = False
        print(json.dumps(report, indent=2))
        return 3

    out = Path(args.out) if args.out else Path(__file__).resolve().parents[1] / "results" / "ingest-nest-qdrant-003.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report.get("ok") else 1


if __name__ == "__main__":
    sys.exit(main())
