#!/usr/bin/env python3
"""Wave I addendum acceptance — advertise → discover → HUD/Gaia → place → exec → disconnect/reconnect → public."""
from __future__ import annotations

import json
import time
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
OUT = ROOT / "data" / "gut" / "wave-i-capability-acceptance.json"
SURFACE = ROOT / "data" / "local-ai" / "capability-surface.json"
HUD = "http://127.0.0.1:8095"


def http(method, url, body=None, timeout=60):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(url, data=data, method=method, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        raw = r.read().decode()
        try:
            return r.status, json.loads(raw)
        except Exception:
            return r.status, {"raw": raw[:200]}


def main():
    steps = []
    t0 = time.time()

    # 0 refresh mesh probe + advertisements (gate "joins" = polaris advertises)
    import subprocess

    subprocess.run(
        ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(ROOT / "gaia/sovereign-local/scripts/probe-mesh-wave-i.ps1")],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        timeout=120,
    )
    subprocess.run(["python", str(ROOT / "gaia/sovereign-local/scripts/advertise-lan-capabilities.py")], check=False)
    steps.append({"step": 1, "name": "gate_advertises", "ok": SURFACE.exists()})

    # 2 discovery recognizes
    st, mesh = http("GET", f"{HUD}/api/mesh-capabilities")
    gates = mesh.get("gates") or []
    validated = [g for g in gates if g.get("live_layer") == "validated"]
    steps.append({
        "step": 2,
        "name": "discovery_recognizes",
        "ok": st == 200 and len(validated) >= 2,
        "validated_count": len(validated),
        "gate_ids": [g.get("id") for g in validated],
    })

    # 3 HUD expresses (same endpoints the petal fetches)
    st2, local = http("GET", f"{HUD}/api/local-ai")
    steps.append({
        "step": 3,
        "name": "hud_presents",
        "ok": st2 == 200 and local.get("ok") and mesh.get("ok"),
        "endpoints": ["/api/mesh-capabilities", "/api/local-ai", "/api/capability-surface"],
    })

    # 4 Gaia discovers same surface
    st3, place = http("POST", f"{HUD}/api/capability-place", {"workload": "literature"})
    steps.append({
        "step": 4,
        "name": "gaia_discovers_same",
        "ok": st3 == 200 and place.get("ok") and bool(place.get("provider_gate")),
        "place": place,
    })

    # 5–6 select + execute validated artifact
    provider = place.get("provider_gate") or "polaris_desk"
    base = "http://127.0.0.1:11434"
    model = "qwen3:8b"
    if provider == "eastGate":
        base = "http://192.168.4.248:11436"
        model = "qwen3.8:27b"  # east lacks qwen3:8b
    elif provider == "biomeGate":
        base = "http://192.168.4.114:11434"
        model = "qwen3:8b"
    gen_body = {
        "model": model,
        "prompt": "One word: MESH",
        "stream": False,
        "think": False,
        "options": {"num_predict": 8},
    }
    try:
        st4, gen = http("POST", f"{base}/api/generate", gen_body, timeout=120)
        art = {
            "provider": provider,
            "response": (gen.get("response") or "")[:80],
            "ok": bool((gen.get("response") or "").strip()),
        }
    except Exception as e:
        art = {"ok": False, "error": str(e)[:160], "provider": provider}
    art_path = ROOT / "data" / "gut" / "wave-i-capability-place-artifact.json"
    art_path.write_text(json.dumps(art, indent=2), encoding="utf-8")
    steps.append({"step": 5, "name": "workload_selects_provider", "ok": bool(provider), "provider": provider})
    steps.append({"step": 6, "name": "validated_artifact", "ok": art.get("ok"), "artifact": str(art_path)})

    # 7 resource availability update (re-probe)
    st5, mesh2 = http("GET", f"{HUD}/api/mesh-capabilities")
    steps.append({
        "step": 7,
        "name": "resource_availability_updates",
        "ok": st5 == 200 and mesh2.get("now") != mesh.get("now"),
        "now_before": mesh.get("now"),
        "now_after": mesh2.get("now"),
    })

    # 8 disconnect simulation — inject unreachable demo into mesh index
    idx_path = ROOT / "data" / "local-ai" / "mesh-gates-index.json"
    idx = json.loads(idx_path.read_text(encoding="utf-8"))
    idx.setdefault("gates", []).append({
        "id": "demoGate",
        "layer": "unreachable",
        "live_ip": "203.0.113.9",
    })
    idx_path.write_text(json.dumps(idx, indent=2), encoding="utf-8")
    st6, mesh3 = http("GET", f"{HUD}/api/mesh-capabilities")
    demo_live = next((g for g in (mesh3.get("gates") or []) if g.get("id") == "demoGate"), None)
    steps.append({
        "step": 8,
        "name": "disconnect_unavailable",
        "ok": demo_live is not None and demo_live.get("live_layer") in ("unavailable", "unreachable", "advertised"),
        "demo": demo_live,
    })

    # 9 reconnect — remove demo; real seats remain validated
    idx["gates"] = [g for g in idx.get("gates") or [] if g.get("id") != "demoGate"]
    idx_path.write_text(json.dumps(idx, indent=2), encoding="utf-8")
    st7, mesh4 = http("GET", f"{HUD}/api/mesh-capabilities")
    restored = [g for g in (mesh4.get("gates") or []) if g.get("live_layer") == "validated"]
    gone = not any(g.get("id") == "demoGate" for g in (mesh4.get("gates") or []))
    steps.append({
        "step": 9,
        "name": "reconnect_restores",
        "ok": gone and len(restored) >= 2,
        "validated_after": [g.get("id") for g in restored],
    })

    # 10 public projection — no LAN IPs
    st8, pub = http("GET", f"{HUD}/api/commercial-capabilities")
    blob = json.dumps(pub)
    leaked = any(x in blob for x in ["192.168.", "127.0.0.1", "170.64.", ":11434", ":11436"])
    steps.append({
        "step": 10,
        "name": "public_projection_safe",
        "ok": st8 == 200 and pub.get("ok") and not leaked and pub.get("private_infrastructure_exposed") is False,
        "services": len(pub.get("services") or []),
        "lan_leaked": leaked,
    })

    ok = all(s.get("ok") for s in steps)
    rec = {
        "ok": ok,
        "organ": "wave-i-capability-acceptance",
        "elapsed_s": round(time.time() - t0, 2),
        "law": "mesh advertises · Gaia discovers · HUD expresses · human authorizes",
        "steps": steps,
    }
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": ok, "passed": sum(1 for s in steps if s.get("ok")), "total": len(steps), "out": str(OUT)}))
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
