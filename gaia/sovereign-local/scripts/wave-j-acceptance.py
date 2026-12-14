#!/usr/bin/env python3
"""Wave J acceptance — HUD initiate → mesh place → spring deliverable → public projection."""
from __future__ import annotations

import json
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
OUT = ROOT / "data" / "gut" / "wave-j-acceptance.json"
HUD = "http://127.0.0.1:8095"


def get(path):
    with urllib.request.urlopen(HUD + path, timeout=60) as r:
        return json.loads(r.read().decode())


def post(path, body):
    req = urllib.request.Request(
        HUD + path, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())


def main():
    steps = []
    harvest = get("/api/spring-capabilities")
    steps.append({
        "step": 1,
        "name": "spring_harvest_via_hud",
        "ok": harvest.get("ok") and harvest.get("total_methods", 0) > 50,
        "methods": harvest.get("total_methods"),
        "gaps": harvest.get("gaps"),
    })
    place = post("/api/capability-place", {"workload": "bioinformatics"})
    steps.append({
        "step": 2,
        "name": "hud_place_bioinformatics",
        "ok": place.get("ok") and bool(place.get("provider_gate")),
        "place": place,
    })
    science = get("/api/science/workspace")
    demos = science.get("demos") or {}
    steps.append({
        "step": 3,
        "name": "science_workspace_expresses_wave_j",
        "ok": bool((demos.get("wave_j_cross_spring") or {}).get("ready")),
    })
    deliverable = get("/api/wave-j-deliverable")
    steps.append({
        "step": 4,
        "name": "cross_spring_deliverable",
        "ok": deliverable.get("ok") and bool(deliverable.get("wetSpring")) and bool(deliverable.get("groundSpring")),
        "elapsed_s": (deliverable.get("resources") or {}).get("elapsed_s"),
        "ref": ((deliverable.get("wetSpring") or {}).get("validation") or {}).get("uniform_shannon_ln4"),
    })
    pub = get("/api/commercial-capabilities")
    blob = json.dumps(pub)
    leaked = any(x in blob for x in ["192.168.", "127.0.0.1", ":11434"])
    steps.append({
        "step": 5,
        "name": "public_projection",
        "ok": pub.get("ok") and not leaked,
        "services": [s.get("id") for s in pub.get("services") or []],
    })
    neural = get("/api/wave-j-neural")
    steps.append({
        "step": 6,
        "name": "neural_eval_in_catalog_path",
        "ok": neural.get("ok") and "results" in neural,
        "scores": {k: v.get("score") for k, v in (neural.get("results") or {}).items()},
    })
    ok = all(s.get("ok") for s in steps)
    rec = {
        "ok": ok,
        "organ": "wave-j-acceptance",
        "law": "Springs advertise · mesh places · HUD expresses · human authorizes · no fabricated revenue",
        "steps": steps,
        "preferred_workload": "wetSpring × groundSpring × Gaia report",
    }
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": ok, "passed": sum(1 for s in steps if s.get("ok")), "total": len(steps), "out": str(OUT)}))
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
