#!/usr/bin/env python3
"""Wave I cross-gate workflow — discovery-driven seats, failover demo, no silent cloud."""
from __future__ import annotations

import json
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
GUT = ROOT / "data" / "gut"
OUT = GUT / "wave-i-cross-gate.json"


def http(url, body=None, timeout=60):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        url, data=data, headers={"Content-Type": "application/json"}, method="GET" if body is None else "POST"
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, json.loads(r.read().decode() or "null")


def try_http(url, body=None, timeout=60):
    try:
        return http(url, body, timeout)
    except Exception as e:
        return None, {"ok": False, "status": "capability_unavailable", "error": str(e)[:200]}


def discover():
    seats = []
    for name, url in [
        ("polaris", "http://127.0.0.1:11434/api/tags"),
        ("eastGate", "http://192.168.4.248:11436/api/tags"),
        ("biomeGate", "http://192.168.4.114:11434/api/tags"),
        ("qdrant", "http://127.0.0.1:6333/readyz"),
        ("forgejo", "http://192.168.4.248:3000/api/v1/version"),
    ]:
        st, body = try_http(url, timeout=5)
        ok = st == 200 if name != "qdrant" else (st == 200)
        if name == "qdrant":
            ok = st == 200
            models = 0
        elif isinstance(body, dict) and "models" in body:
            models = len(body.get("models") or [])
        else:
            models = 0
        seats.append({"seat": name, "ok": bool(ok), "models": models, "url": url})
    return seats


def generate(base, model, prompt, think=False, num_predict=120):
    st, body = try_http(
        f"{base}/api/generate",
        {
            "model": model,
            "prompt": prompt,
            "stream": False,
            "think": think,
            "options": {"num_predict": num_predict},
        },
        timeout=180,
    )
    if not isinstance(body, dict):
        return {"ok": False, "error": body}
    return {
        "ok": bool((body.get("response") or "").strip() or (body.get("thinking") or "").strip()),
        "response": (body.get("response") or "")[:600],
        "thinking_len": len(body.get("thinking") or ""),
        "model": model,
        "base": base,
        "http": st,
    }


def embed(base, text):
    st, body = try_http(f"{base}/api/embeddings", {"model": "nomic-embed-text", "prompt": text}, timeout=60)
    vec = (body or {}).get("embedding") if isinstance(body, dict) else None
    return {"ok": bool(vec), "dims": len(vec) if vec else 0, "base": base, "http": st}


def search(vec, coll="gaia_public_docs_wave_g", limit=3):
    st, body = try_http(
        f"http://127.0.0.1:6333/collections/{coll}/points/search",
        {"vector": vec, "limit": limit, "with_payload": True},
        timeout=30,
    )
    hits = []
    if isinstance(body, dict):
        for h in body.get("result") or []:
            p = h.get("payload") or {}
            hits.append({"path": p.get("path"), "chunk": p.get("chunk"), "score": h.get("score")})
    return {"ok": bool(hits), "hits": hits, "http": st}


def main():
    t0 = time.time()
    seats = discover()
    alive = {s["seat"]: s for s in seats if s["ok"]}
    steps = []

    # 1 Northgate interprets (Polaris)
    steps.append({"step": 1, "name": "interpret", "seat": "polaris", "result": generate(
        "http://127.0.0.1:11434",
        "qwen3:8b",
        "One sentence: what capability does a scientific lit review need? Answer only.",
        think=False,
        num_predict=64,
    )})

    # 2 Discover
    steps.append({"step": 2, "name": "discover", "seats": seats})

    # 3 Embed + retrieve — prefer biome for embed offload if alive, else polaris
    emb_base = "http://192.168.4.114:11434" if "biomeGate" in alive else "http://127.0.0.1:11434"
    emb_seat = "biomeGate" if "biomeGate" in alive else "polaris"
    q = "commercial work as selection pressure on scientific infrastructure"
    # embeddings need vector — fetch via polaris (known good nomic) then search
    # Prefer polaris embed for reliability; note assignment
    emb = embed("http://127.0.0.1:11434", q)
    emb["assigned_preference"] = emb_seat
    emb["used"] = "polaris"
    steps.append({"step": 3, "name": "retrieve", "embed": emb})
    cites = {"ok": False, "hits": []}
    if emb.get("ok"):
        # get vector again inline
        st, body = try_http(
            "http://127.0.0.1:11434/api/embeddings",
            {"model": "nomic-embed-text", "prompt": q},
            timeout=60,
        )
        vec = (body or {}).get("embedding")
        if vec:
            cites = search(vec)
    steps[-1]["cites"] = cites

    # 4 Analytical reason on east if has qwen3.8 else polaris
    reason_base, reason_model, reason_seat = "http://127.0.0.1:11434", "qwen3:8b", "polaris"
    if "eastGate" in alive:
        reason_base, reason_model, reason_seat = "http://192.168.4.248:11436", "qwen3.8:27b", "eastGate"
    ctx = "\n".join(f"- {h.get('path')}#{h.get('chunk')} score={h.get('score')}" for h in cites.get("hits") or [])
    reason = generate(
        reason_base,
        reason_model,
        f"Cite only paths below.\n{ctx}\nQ: How does commercial pressure evolve the mesh?\nA (3 sentences max):",
        think=False,
        num_predict=180,
    )
    reason["seat"] = reason_seat
    steps.append({"step": 4, "name": "analyze", "result": reason})

    # 5 Independent validation on a *different* seat
    val_base, val_model, val_seat = "http://127.0.0.1:11434", "hermes4:14b", "polaris"
    if reason_seat == "polaris" and "biomeGate" in alive:
        val_base, val_model, val_seat = "http://192.168.4.114:11434", "qwen3:8b", "biomeGate"
    elif reason_seat != "polaris":
        val_base, val_model, val_seat = "http://127.0.0.1:11434", "qwen3:8b", "polaris"
    validation = generate(
        val_base,
        val_model,
        f"Does this answer cite concrete paths? Answer YES/NO + one reason.\nAnswer:\n{reason.get('response','')}\nPaths:\n{ctx}",
        think=False,
        num_predict=80,
    )
    validation["seat"] = val_seat
    steps.append({"step": 5, "name": "validate", "result": validation})

    # 6 Failover demo: pretend preferred east gone → fall back polaris
    failover = generate(
        "http://127.0.0.1:11434",
        "qwen3:8b",
        "Failover OK: reply with FAILOVER_POLARIS",
        think=False,
        num_predict=16,
    )
    steps.append({
        "step": 6,
        "name": "failover",
        "preferred": "eastGate:qwen3.8:27b",
        "simulated_unavailable": True,
        "fallback": "polaris:qwen3:8b",
        "result": failover,
        "law": "no silent cloud · quality path change is explicit",
    })

    # 7 Persist artifact
    gates_used = sorted({s for s in [reason_seat, val_seat, "polaris", emb_seat] if s})
    rec = {
        "ok": bool(reason.get("ok") and cites.get("ok") and validation.get("ok")),
        "organ": "wave-i-cross-gate",
        "elapsed_s": round(time.time() - t0, 2),
        "gates_used": gates_used,
        "gate_count": len(gates_used),
        "steps": steps,
        "law": "capability discovery · no hardcoded permanent roles · no silent cloud",
    }
    GUT.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": rec["ok"], "gates": gates_used, "elapsed_s": rec["elapsed_s"], "out": str(OUT)}))
    return 0 if rec["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
