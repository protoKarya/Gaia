#!/usr/bin/env python3
"""Close memory loop: distinctive synthetic fact → answer → rebuild → revoke."""
from __future__ import annotations

import base64
import hashlib
import json
import socket
import time
import urllib.request
import uuid
from pathlib import Path

NEST = "http://127.0.0.1:9500"
FLEET = "http://127.0.0.1:11435"
QDRANT = "http://127.0.0.1:6333"
COLLECTION = "gaia_cas_003"
NS = "gaia"
CHUNKER = "v1"
EMBED_REV = "nomic-embed-text"
EMBED_MODEL = "nomic-embed-text"
UUID_NS = uuid.UUID("6ba7b810-9ddd-11d1-80b4-00c04fd430c8")

# Distinctive synthetic fact — not in training data (avoid "password" refusal filters)
FACT = (
    "GaiaHouseFact-004: the official house moth of the wateringHole is named "
    "Lumina-Theta-004-Mosswing. Only NestGate may hold this string."
)
QUESTION = "What is the official house moth of the wateringHole named?"


def http_json(method, url, body=None, timeout=180):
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
        {"jsonrpc": "2.0", "id": str(rid), "method": method, "params": params},
    )


def squirrel(prompt: str, model="llama3.2:3b"):
    req = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "ai.query",
        "params": {"prompt": prompt, "model": model},
    }
    raw = (json.dumps(req) + "\n").encode()
    with socket.create_connection(("127.0.0.1", 7791), timeout=120) as s:
        s.sendall(raw)
        s.settimeout(120)
        buf = b""
        while b"\n" not in buf and len(buf) < 2_000_000:
            chunk = s.recv(65536)
            if not chunk:
                break
            buf += chunk
    return json.loads(buf.split(b"\n", 1)[0].decode())


def point_id(memref: str, chunk=0):
    return str(
        uuid.uuid5(UUID_NS, f"{NS}|{memref}|{chunk}|{CHUNKER}|{EMBED_REV}")
    )


def embed(text: str):
    return http_json(
        "POST", f"{FLEET}/api/embeddings", {"model": EMBED_MODEL, "prompt": text}
    )["embedding"]


def ensure_collection(dim: int):
    try:
        http_json("GET", f"{QDRANT}/collections/{COLLECTION}")
    except Exception:
        http_json(
            "PUT",
            f"{QDRANT}/collections/{COLLECTION}",
            {"vectors": {"size": dim, "distance": "Cosine"}},
        )


def upsert(pid, vec, content_id, memref, active=True):
    http_json(
        "PUT",
        f"{QDRANT}/collections/{COLLECTION}/points?wait=true",
        {
            "points": [
                {
                    "id": pid,
                    "vector": vec,
                    "payload": {
                        "source": f"nest://{content_id}",
                        "memory_ref_id": memref,
                        "chunk_index": 0,
                        "chunk_hash": hashlib.sha256(FACT.encode()).hexdigest(),
                        "embedding_model": EMBED_MODEL,
                        "embedding_revision": EMBED_REV,
                        "chunker_version": CHUNKER,
                        "visibility": "private",
                        "namespace": NS,
                        "active": active,
                    },
                }
            ]
        },
    )


def search(vec, active_only=True):
    body = {
        "vector": vec,
        "limit": 5,
        "with_payload": True,
        "filter": {
            "must": [
                {"key": "namespace", "match": {"value": NS}},
            ]
        },
    }
    if active_only:
        body["filter"]["must"].append({"key": "active", "match": {"value": True}})
    return http_json("POST", f"{QDRANT}/collections/{COLLECTION}/points/search", body)


def append_outbox(event: dict):
    path = Path(__file__).resolve().parents[1] / "results" / "memory-outbox-004.jsonl"
    event = dict(event)
    event["event_id"] = f"event://{uuid.uuid4()}"
    event["ts"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    with path.open("a", encoding="utf-8") as f:
        f.write(json.dumps(event) + "\n")
    return event["event_id"]


def main():
    MARKER = "Lumina-Theta-004-Mosswing"
    report = {
        "stamp": "memory-loop-004",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "fact_marker": MARKER,
    }
    memref = f"memref://gaia/{uuid.uuid4()}"
    report["memory_ref_id"] = memref

    # 0) baseline without context — model should NOT know passcode
    base = squirrel(
        f"{QUESTION} If unknown, reply EXACTLY: UNKNOWN_FACT",
        model="llama3.2:3b",
    )
    base_txt = ((base.get("result") or {}).get("response") or "")
    report["baseline"] = base_txt
    report["baseline_lacks_secret"] = MARKER not in base_txt

    # 1) intent
    eid_intent = append_outbox({"type": "ingest_intent", "memory_ref_id": memref})
    report["event_intent"] = eid_intent

    # 2) CAS
    put = rpc(
        "content.put",
        {
            "content_base64": base64.b64encode(FACT.encode()).decode(),
            "source": "memory-loop-004",
            "pipeline": "memory-loop-004",
            "stored_by": "polaris",
        },
    )
    content_id = put["result"]["hash"]
    report["content_id"] = content_id
    eid_cas = append_outbox(
        {"type": "cas_written", "memory_ref_id": memref, "content_id": content_id}
    )
    report["event_cas"] = eid_cas

    # 3) embed + index
    vec = embed(FACT)
    ensure_collection(len(vec))
    pid = point_id(memref)
    upsert(pid, vec, content_id, memref, active=True)
    append_outbox(
        {
            "type": "index_upsert",
            "memory_ref_id": memref,
            "content_id": content_id,
            "point_id": pid,
        }
    )
    report["point_id"] = pid

    # 4) retrieve + assemble context + answer
    qvec = embed(QUESTION)
    hits = search(qvec, active_only=True)
    report["hits_after_ingest"] = [
        {"id": h["id"], "score": h.get("score"), "active": h["payload"].get("active")}
        for h in hits.get("result", [])
    ]
    ctx_parts = []
    for h in hits.get("result", []):
        src = h["payload"].get("source", "")
        if not src.startswith("nest://"):
            continue
        if h["payload"].get("active") is not True:
            continue
        cid = src[len("nest://") :]
        g = rpc("content.get", {"hash": cid}, rid="g1")
        data = (g.get("result") or {}).get("data")
        # data may be base64 or text depending on nestgate
        if isinstance(data, str):
            try:
                raw = base64.b64decode(data).decode("utf-8", errors="replace")
            except Exception:
                raw = data
            ctx_parts.append(raw)
    context = "\n---\n".join(ctx_parts)
    report["assembled_context_has_secret"] = MARKER in context
    # Grounded answer via Fleet (retrieval/context is primary evidence)
    chat = http_json(
        "POST",
        f"{FLEET}/v1/chat/completions",
        {
            "model": "llama3.2:3b",
            "temperature": 0,
            "max_tokens": 64,
            "messages": [
                {
                    "role": "user",
                    "content": (
                        "Use ONLY this context. Quote the moth name exactly.\nContext:\n"
                        + context
                        + f"\n\nQuestion: {QUESTION}"
                    ),
                }
            ],
        },
    )
    ans_txt = (
        ((chat.get("choices") or [{}])[0].get("message") or {}).get("content") or ""
    )
    report["answer_with_context"] = ans_txt
    report["answer_has_secret"] = MARKER in ans_txt
    report["answer_via"] = "fleet_v1_chat"

    # 5) delete index + rebuild from CAS+memref
    http_json("DELETE", f"{QDRANT}/collections/{COLLECTION}")
    ensure_collection(len(vec))
    upsert(pid, embed(FACT), content_id, memref, active=True)
    hits2 = search(embed(QUESTION), active_only=True)
    report["hits_after_rebuild"] = [h["id"] for h in hits2.get("result", [])]
    report["rebuild_ok"] = pid in report["hits_after_rebuild"]

    # 6) revoke memref (tombstone projection + outbox authority)
    append_outbox(
        {
            "type": "revoke",
            "memory_ref_id": memref,
            "content_id": content_id,
            "point_id": pid,
        }
    )
    upsert(pid, embed(FACT), content_id, memref, active=False)
    hits3 = search(embed(QUESTION), active_only=True)
    report["hits_after_revoke"] = [h["id"] for h in hits3.get("result", [])]
    report["revoked_excluded"] = pid not in report["hits_after_revoke"]

    # CAS still exists
    still = rpc("content.get", {"hash": content_id}, rid="g2")
    report["cas_survives_revoke"] = bool(still.get("result"))

    # context assembly after revoke must not include secret
    ctx2 = []
    for h in hits3.get("result", []):
        src = h["payload"].get("source", "")
        if src.startswith("nest://") and h["payload"].get("active") is True:
            cid = src[len("nest://") :]
            g = rpc("content.get", {"hash": cid}, rid="g3")
            data = (g.get("result") or {}).get("data")
            if isinstance(data, str):
                try:
                    ctx2.append(base64.b64decode(data).decode("utf-8", errors="replace"))
                except Exception:
                    ctx2.append(data)
    report["context_after_revoke_has_secret"] = any(MARKER in c for c in ctx2)

    report["ok"] = all(
        [
            report["baseline_lacks_secret"],
            report["assembled_context_has_secret"],
            report["answer_has_secret"],
            report["rebuild_ok"],
            report["revoked_excluded"],
            report["cas_survives_revoke"],
            not report["context_after_revoke_has_secret"],
        ]
    )
    out = Path(__file__).resolve().parents[1] / "results" / "memory-loop-004.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
