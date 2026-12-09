#!/usr/bin/env python3
"""Retrieve: embed query → Qdrant (active) → NestGate content.get → optional Squirrel note.

Squirrel has no native RAG method yet — this is the durable orchestration path
that Squirrel (or Hermes adapter) should call.
"""
from __future__ import annotations

import json
import socket
import time
import urllib.request

NEST = "http://127.0.0.1:9500"
FLEET = "http://127.0.0.1:11435"
QDRANT = "http://127.0.0.1:6333"
COLLECTION = "gaia_cas_003"


def http_json(method, url, body=None, timeout=120):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        url, data=data, method=method, headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode() or "null")


def nest_get(content_id: str):
    return http_json(
        "POST",
        f"{NEST}/jsonrpc",
        {
            "jsonrpc": "2.0",
            "id": "r1",
            "method": "content.get",
            "params": {"hash": content_id, "family_id": "gaia"},
        },
    )


def squirrel_note(prompt: str):
    """Prove Squirrel still routes inference; not a memory owner."""
    req = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "ai.query",
        "params": {
            "prompt": prompt,
            "model": "llama3.2:3b",
        },
    }
    raw = (json.dumps(req) + "\n").encode()
    with socket.create_connection(("127.0.0.1", 7791), timeout=60) as s:
        s.sendall(raw)
        buf = b""
        s.settimeout(60)
        while b"\n" not in buf and len(buf) < 1_000_000:
            chunk = s.recv(65536)
            if not chunk:
                break
            buf += chunk
    line = buf.split(b"\n", 1)[0].decode()
    return json.loads(line)


def main():
    query = "Gaia durable knowledge ITERATION_003"
    report = {
        "stamp": "retrieve-cas-003",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "query": query,
    }
    emb = http_json(
        "POST", f"{FLEET}/api/embeddings", {"model": "nomic-embed-text", "prompt": query}
    )
    vec = emb["embedding"]
    hits = http_json(
        "POST",
        f"{QDRANT}/collections/{COLLECTION}/points/search",
        {
            "vector": vec,
            "limit": 5,
            "with_payload": True,
            "filter": {"must": [{"key": "active", "match": {"value": True}}]},
        },
    )
    report["hits"] = hits.get("result", [])
    resolved = []
    for h in report["hits"]:
        src = (h.get("payload") or {}).get("source", "")
        if src.startswith("nest://"):
            cid = src[len("nest://") :]
            g = nest_get(cid)
            resolved.append(
                {
                    "point_id": h["id"],
                    "score": h.get("score"),
                    "content_id": cid,
                    "get_ok": bool(g.get("result")),
                    "size": (g.get("result") or {}).get("size"),
                    "source": (g.get("result") or {}).get("source"),
                }
            )
    report["resolved"] = resolved
    try:
        sq = squirrel_note(
            "Reply with exactly: RETRIEVE_ORCH_OK (memory is NestGate/Qdrant, not you)"
        )
        report["squirrel"] = sq
    except Exception as e:
        report["squirrel_error"] = str(e)

    report["ok"] = bool(resolved) and all(x["get_ok"] for x in resolved)
    out = r"N:\Gaia\gaia\sovereign-local\results\retrieve-cas-003.json"
    open(out, "w", encoding="utf-8").write(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
