#!/usr/bin/env python3
"""Wave L P2 — short soak: latency p50/p95 for key HUD mouths + optional continuous."""
from __future__ import annotations

import argparse
import json
import statistics
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "data" / "gut" / "wave-l-soak.json"

DEFAULT_PATHS = [
    "/api/healthz",
    "/api/manifest",
    "/api/capabilities",
    "/api/lithium",
    "/api/lithium/pages",
    "/api/fastq-capped",
    "/api/tombstones",
]


def one(base: str, path: str, timeout: float = 8.0) -> dict:
    url = f"{base.rstrip('/')}{path}"
    t0 = time.perf_counter()
    try:
        req = urllib.request.Request(url, headers={"Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            body = r.read()
            ms = (time.perf_counter() - t0) * 1000
            ok = r.status == 200
            return {"path": path, "ok": ok, "ms": round(ms, 3), "bytes": len(body)}
    except Exception as e:
        ms = (time.perf_counter() - t0) * 1000
        return {"path": path, "ok": False, "ms": round(ms, 3), "error": str(e)}


def pct(vals: list[float], p: float) -> float:
    if not vals:
        return 0.0
    s = sorted(vals)
    if len(s) == 1:
        return s[0]
    k = (len(s) - 1) * p
    f = int(k)
    c = min(f + 1, len(s) - 1)
    if f == c:
        return s[f]
    return s[f] + (s[c] - s[f]) * (k - f)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:8095")
    ap.add_argument("--rounds", type=int, default=20)
    ap.add_argument("--sleep", type=float, default=0.05)
    args = ap.parse_args()

    by_path: dict[str, list[dict]] = {p: [] for p in DEFAULT_PATHS}
    t_start = time.time()
    for _ in range(args.rounds):
        for p in DEFAULT_PATHS:
            by_path[p].append(one(args.base, p))
            time.sleep(args.sleep)

    summary = []
    for p, rows in by_path.items():
        ok_n = sum(1 for r in rows if r.get("ok"))
        ms = [r["ms"] for r in rows if "ms" in r]
        summary.append(
            {
                "path": p,
                "n": len(rows),
                "ok": ok_n,
                "p50_ms": round(pct(ms, 0.50), 3),
                "p95_ms": round(pct(ms, 0.95), 3),
                "mean_ms": round(statistics.fmean(ms), 3) if ms else None,
                "max_ms": round(max(ms), 3) if ms else None,
            }
        )

    # Enrich live healthz with soak note (read-only merge into stamp, not mutating HUD)
    hz = one(args.base, "/api/healthz")
    rec = {
        "ok": all(s["ok"] == s["n"] for s in summary),
        "organ": "wave-l-soak",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "base": args.base,
        "rounds": args.rounds,
        "elapsed_s": round(time.time() - t_start, 3),
        "healthz_sample": hz,
        "routes": summary,
        "worst_p95": max(summary, key=lambda s: s["p95_ms"] or 0) if summary else None,
        "law": "measure before optimize · Wave L P2",
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": rec["ok"], "worst_p95": rec["worst_p95"], "out": str(OUT)}, indent=2))
    return 0 if rec["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
