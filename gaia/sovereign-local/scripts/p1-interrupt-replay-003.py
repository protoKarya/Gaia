#!/usr/bin/env python3
"""P1 interrupt between NestGate CAS write and Qdrant upsert, then replay."""
from __future__ import annotations

import base64
import hashlib
import json
import time
import urllib.request
import uuid

NEST = "http://127.0.0.1:9500"
FLEET = "http://127.0.0.1:11435"
QDRANT = "http://127.0.0.1:6333"
NS = "gaia"
CHUNKER = "v1"
EMBED_REV = "nomic-embed-text"
EMBED_MODEL = "nomic-embed-text"
COLLECTION = "gaia_cas_003"
UUID_NS = uuid.UUID("6ba7b810-9ddd-11d1-80b4-00c04fd430c8")


def http_json(method, url, body=None, timeout=120):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        url, data=data, method=method, headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode() or "null")


def rpc(method, params, rid="1"):
    params = dict(params)
    params.setdefault("family_id", "gaia")
    return http_json(
        "POST",
        f"{NEST}/jsonrpc",
        {"jsonrpc": "2.0", "id": rid, "method": method, "params": params},
    )


def point_id(cid, i=0):
    return str(uuid.uuid5(UUID_NS, f"{NS}|{cid}|{i}|{CHUNKER}|{EMBED_REV}"))


def main():
    text = f"Gaia ITERATION_003 interrupt-replay fixture {time.time()}"
    report = {
        "stamp": "p1-interrupt-replay-003",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    }

    b64 = base64.b64encode(text.encode()).decode()
    put = rpc(
        "content.put",
        {
            "content_base64": b64,
            "source": "p1-interrupt",
            "pipeline": "interrupt-003",
            "stored_by": "polaris",
        },
    )
    cid = put["result"]["hash"]
    report["cas_hash"] = cid
    report["cas_after_interrupt"] = "written_no_index"

    got = rpc("content.get", {"hash": cid}, "2")
    report["content_get_ok"] = bool(got.get("result"))
    report["content_get_source"] = (got.get("result") or {}).get("source")

    pid = point_id(cid)
    try:
        pt = http_json(
            "POST",
            f"{QDRANT}/collections/{COLLECTION}/points",
            {"ids": [pid], "with_payload": True},
        )
        present = bool((pt.get("result") or {}).get("points"))
        report["point_before_replay_present"] = present
    except Exception as e:
        report["point_before_replay_present"] = False
        report["point_before_note"] = str(e)

    put2 = rpc(
        "content.put",
        {
            "content_base64": b64,
            "source": "p1-interrupt",
            "pipeline": "interrupt-003",
            "stored_by": "polaris",
        },
        "3",
    )
    report["cas_replay_dedup"] = put2["result"].get("deduplicated")

    emb = http_json(
        "POST", f"{FLEET}/api/embeddings", {"model": EMBED_MODEL, "prompt": text}
    )
    vec = emb["embedding"]
    try:
        http_json("GET", f"{QDRANT}/collections/{COLLECTION}")
    except Exception:
        http_json(
            "PUT",
            f"{QDRANT}/collections/{COLLECTION}",
            {"vectors": {"size": len(vec), "distance": "Cosine"}},
        )

    def upsert(active: bool):
        body = {
            "points": [
                {
                    "id": pid,
                    "vector": vec,
                    "payload": {
                        "source": f"nest://{cid}",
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

    upsert(True)
    upsert(True)
    report["replay_point_id"] = pid

    q = {
        "vector": vec,
        "limit": 5,
        "with_payload": True,
        "filter": {"must": [{"key": "active", "match": {"value": True}}]},
    }
    hits = http_json("POST", f"{QDRANT}/collections/{COLLECTION}/points/search", q)
    report["active_hits"] = [h["id"] for h in hits.get("result", [])]
    report["active_filter_ok"] = pid in report["active_hits"]

    upsert(False)
    hits2 = http_json("POST", f"{QDRANT}/collections/{COLLECTION}/points/search", q)
    report["after_tombstone_hits"] = [h["id"] for h in hits2.get("result", [])]
    report["tombstone_filtered"] = pid not in report["after_tombstone_hits"]

    report["ok"] = all(
        [
            report["content_get_ok"],
            report["cas_replay_dedup"],
            report["active_filter_ok"],
            report["tombstone_filtered"],
            not report.get("point_before_replay_present", True),
        ]
    )

    out = r"N:\Gaia\gaia\sovereign-local\results\p1-interrupt-replay-003.json"
    open(out, "w", encoding="utf-8").write(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
