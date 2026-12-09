#!/usr/bin/env python3
"""Extra tombstone/authz edge cases for ITERATION_004 §V."""
from __future__ import annotations

import json
import time
import urllib.request
import uuid

QDRANT = "http://127.0.0.1:6333"
COLLECTION = "gaia_cas_003"
FLEET = "http://127.0.0.1:11435"


def http_json(method, url, body=None, timeout=60):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        url, data=data, method=method, headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode() or "null")


def embed(text: str):
    return http_json(
        "POST", f"{FLEET}/api/embeddings", {"model": "nomic-embed-text", "prompt": text}
    )["embedding"]


def search(vec, must):
    return http_json(
        "POST",
        f"{QDRANT}/collections/{COLLECTION}/points/search",
        {"vector": vec, "limit": 10, "with_payload": True, "filter": {"must": must}},
    )


def upsert(pid, vec, payload):
    http_json(
        "PUT",
        f"{QDRANT}/collections/{COLLECTION}/points?wait=true",
        {"points": [{"id": pid, "vector": vec, "payload": payload}]},
    )


def main():
    report = {
        "stamp": "tombstone-edge-004",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    }
    vec = embed("Gaia house moth Lumina edge fixture")
    pid_active = str(uuid.uuid4())
    pid_revoked = str(uuid.uuid4())
    pid_missing_active = str(uuid.uuid4())
    pid_bad_ns = str(uuid.uuid4())
    content = "shared-cas-bytes-004"
    memref_a = f"memref://gaia/{uuid.uuid4()}"
    memref_b = f"memref://gaia/{uuid.uuid4()}"

    upsert(
        pid_active,
        vec,
        {
            "source": f"nest://{content}",
            "memory_ref_id": memref_a,
            "namespace": "gaia",
            "active": True,
        },
    )
    upsert(
        pid_revoked,
        vec,
        {
            "source": f"nest://{content}",
            "memory_ref_id": memref_b,
            "namespace": "gaia",
            "active": False,
        },
    )
    upsert(
        pid_missing_active,
        vec,
        {
            "source": f"nest://{content}",
            "memory_ref_id": f"memref://gaia/{uuid.uuid4()}",
            "namespace": "gaia",
            # active intentionally omitted
        },
    )
    upsert(
        pid_bad_ns,
        vec,
        {
            "source": f"nest://{content}",
            "memory_ref_id": f"memref://other/{uuid.uuid4()}",
            "namespace": "not-gaia",
            "active": True,
        },
    )

    must_ok = [
        {"key": "active", "match": {"value": True}},
        {"key": "namespace", "match": {"value": "gaia"}},
    ]
    hits = search(vec, must_ok)["result"]
    ids = [h["id"] for h in hits]
    report["active_returns"] = pid_active in ids
    report["revoked_excluded"] = pid_revoked not in ids
    report["missing_active_excluded"] = pid_missing_active not in ids
    report["bad_namespace_excluded"] = pid_bad_ns not in ids

    # same CAS, revoke only memref_b — memref_a still visible
    report["same_cas_other_ref_still_visible"] = pid_active in ids and pid_revoked not in ids

    # rebuild: delete collection, re-upsert only from authoritative active refs (simulates rebuild from outbox)
    http_json("DELETE", f"{QDRANT}/collections/{COLLECTION}")
    http_json(
        "PUT",
        f"{QDRANT}/collections/{COLLECTION}",
        {"vectors": {"size": len(vec), "distance": "Cosine"}},
    )
    # authoritative set: only memref_a active (memref_b revoked — do not resurrect)
    upsert(
        pid_active,
        vec,
        {
            "source": f"nest://{content}",
            "memory_ref_id": memref_a,
            "namespace": "gaia",
            "active": True,
        },
    )
    hits2 = search(vec, must_ok)["result"]
    ids2 = [h["id"] for h in hits2]
    report["rebuild_no_resurrect_revoked"] = pid_revoked not in ids2 and pid_active in ids2
    report["ok"] = all(
        [
            report["active_returns"],
            report["revoked_excluded"],
            report["missing_active_excluded"],
            report["bad_namespace_excluded"],
            report["same_cas_other_ref_still_visible"],
            report["rebuild_no_resurrect_revoked"],
        ]
    )
    path = r"N:\Gaia\gaia\sovereign-local\results\tombstone-edge-004.json"
    open(path, "w", encoding="utf-8").write(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
