#!/usr/bin/env python3
"""Wave I concurrency sample + simulated service recovery."""
from __future__ import annotations

import json
import subprocess
import threading
import time
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
OUT = ROOT / "data" / "gut" / "wave-i-concurrent-recovery.json"
results = []
lock = threading.Lock()


def add(rec):
    with lock:
        results.append(rec)


def gpu_snap():
    try:
        p = subprocess.run(
            [
                "nvidia-smi",
                "--query-gpu=power.draw,utilization.gpu,memory.used",
                "--format=csv,noheader,nounits",
            ],
            capture_output=True,
            text=True,
            timeout=5,
        )
        parts = [x.strip() for x in (p.stdout or "").split(",")]
        return {
            "power_w": float(parts[0]) if parts else None,
            "util": float(parts[1]) if len(parts) > 1 else None,
            "vram_mib": float(parts[2]) if len(parts) > 2 else None,
        }
    except Exception:
        return {}


def http_get(url, timeout=8):
    t0 = time.time()
    try:
        with urllib.request.urlopen(url, timeout=timeout) as r:
            body = r.read(200)
            add({"name": url, "ok": True, "ms": round((time.time() - t0) * 1000), "bytes": len(body)})
    except Exception as e:
        add({"name": url, "ok": False, "ms": round((time.time() - t0) * 1000), "error": str(e)[:120]})


def generate_short():
    t0 = time.time()
    body = json.dumps(
        {
            "model": "qwen3:8b",
            "prompt": "Say HI",
            "stream": False,
            "think": False,
            "options": {"num_predict": 8},
        }
    ).encode()
    try:
        req = urllib.request.Request(
            "http://127.0.0.1:11434/api/generate",
            data=body,
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=120) as r:
            d = json.loads(r.read().decode())
        add({
            "name": "interactive_generate",
            "ok": bool((d.get("response") or "").strip()),
            "ms": round((time.time() - t0) * 1000),
            "response": (d.get("response") or "")[:40],
        })
    except Exception as e:
        add({"name": "interactive_generate", "ok": False, "error": str(e)[:120]})


def qdrant_ready():
    http_get("http://127.0.0.1:6333/readyz")


def comfy_stats():
    http_get("http://127.0.0.1:8188/system_stats")


def hud_local():
    http_get("http://127.0.0.1:8095/api/local-ai")


def main():
    t0 = time.time()
    before = gpu_snap()
    threads = [
        threading.Thread(target=generate_short),
        threading.Thread(target=qdrant_ready),
        threading.Thread(target=comfy_stats),
        threading.Thread(target=hud_local),
        threading.Thread(target=lambda: http_get("http://192.168.4.248:8443/pulse")),
        threading.Thread(target=lambda: http_get("http://192.168.4.114:11434/api/tags")),
    ]
    for t in threads:
        t.start()
    for t in threads:
        t.join(timeout=150)
    after = gpu_snap()

    # Simulated recovery: stop is not done here; probe missing port then restore by re-check
    missing = {"ok": False}
    try:
        urllib.request.urlopen("http://127.0.0.1:59999/", timeout=1)
    except Exception:
        missing = {"ok": True, "simulated": "dead_port_59999", "status": "capability_unavailable"}
    # recovery: use alternate seat
    alt = {"ok": False}
    try:
        with urllib.request.urlopen("http://127.0.0.1:11434/api/tags", timeout=5) as r:
            alt = {"ok": r.status == 200, "fallback": "polaris_ollama", "status": "recovered_via_alternate_seat"}
    except Exception as e:
        alt = {"ok": False, "error": str(e)[:120]}

    interactive = next((r for r in results if r.get("name") == "interactive_generate"), {})
    rec = {
        "ok": bool(interactive.get("ok")) and alt.get("ok") and missing.get("ok"),
        "organ": "wave-i-concurrent-recovery",
        "elapsed_s": round(time.time() - t0, 2),
        "gpu_before": before,
        "gpu_after": after,
        "concurrent": results,
        "failure_simulation": missing,
        "recovery": alt,
        "note": "GPU telemetry ≠ wall power; usd_per_kwh unresolved",
        "interactive_preserved": bool(interactive.get("ok")),
    }
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": rec["ok"], "interactive_ms": interactive.get("ms"), "out": str(OUT)}))
    return 0 if rec["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
