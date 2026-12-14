#!/usr/bin/env python3
"""Wave I validated model capability catalog — demonstrated presence + light probes. No silent cloud."""
from __future__ import annotations

import json
import time
import urllib.request
from pathlib import Path

ROOT = Path(r"N:\Gaia")
OUT = ROOT / "data" / "local-ai" / "model-capability-catalog.json"
GUT = ROOT / "data" / "gut" / "wave-i-model-catalog.json"

SEATS = {
    "polaris": "http://127.0.0.1:11434",
    "eastGate": "http://192.168.4.248:11436",
    "biomeGate": "http://192.168.4.114:11434",
}

# role → preferred tags (open only). Production pin = what Wave J short probes passed.
# hermes4:14b demoted (0/3 short probes) — keep as demoted_candidate, never primary until re-proven.
PRODUCTION_PIN = {
    "tag": "qwen3:8b",
    "wave_j_short_probes": "3/3",
    "params": {"think": False, "num_predict_min": 8},
    "law": "advertise only what passed · do not paper over with higher num_predict",
}

ROLES = {
    "general_conversation": ["qwen3:8b", "gemma3:12b"],
    "scientific_reasoning": ["qwen3.8:27b", "qwen3:14b", "qwen3:8b"],
    "mathematical_reasoning": ["qwen3.8:27b", "qwen3:8b"],
    "rust_development": ["qwen3.6:35b-a3b", "qwen4:35b-a3b", "qwen2.5-coder:32b", "qwen2.5-coder:14b"],
    "python_development": ["qwen3.6:35b-a3b", "qwen2.5-coder:14b", "deepseek-coder-v2:16b"],
    "tool_calling": ["qwen3:8b"],
    "structured_extraction": ["qwen3:8b"],
    "long_document_analysis": ["qwen3.8:27b", "qwen3:14b", "qwen3:8b"],
    "embeddings": ["nomic-embed-text", "nomic-embed-text:latest", "mxbai-embed-large"],
    "vision": ["qwen3-vl:8b", "qwen3-vl:4b"],
    "creative_generation": ["moonlight-dusk:26b-a4b", "qwen3:8b"],
    "lightweight_classification": ["qwen3:8b", "llama3.2:3b", "phi3"],
}

DEMOTED = {
    "hermes4:14b": {
        "reason": "wave_j_short_probes_0_of_3",
        "status": "demoted_do_not_advertise_primary",
        "reentry": "re-run probe with fixed params; only then re-advertise",
    },
}

MELTED = [
    "gaia-tissue-code",
    "gaia-tissue-cortex",
    "gaia-tissue-forge",
    "gaia-tissue-reason",
    "gaia-tissue-heart",
    "gaia-tissue-spatial",
    "gaia-tissue-sentinel",
]


def tags(base):
    try:
        with urllib.request.urlopen(urllib.request.Request(f"{base}/api/tags"), timeout=8) as r:
            d = json.loads(r.read().decode())
        return {m.get("name") for m in d.get("models") or []}
    except Exception:
        return set()


def present(name, tagset):
    if name in tagset:
        return True
    return any(t == name or t.startswith(name + ":") or name.startswith(t.split(":")[0]) for t in tagset)


def smoke_generate(base, model):
    body = json.dumps(
        {
            "model": model,
            "prompt": "Reply with exactly PONG",
            "stream": False,
            "think": False,
            "options": {"num_predict": 8},
        }
    ).encode()
    t0 = time.time()
    try:
        req = urllib.request.Request(
            f"{base}/api/generate", data=body, headers={"Content-Type": "application/json"}
        )
        with urllib.request.urlopen(req, timeout=90) as r:
            d = json.loads(r.read().decode())
        text = (d.get("response") or "").strip()
        return {
            "ok": bool(text),
            "response": text[:80],
            "elapsed_s": round(time.time() - t0, 2),
            "empty_with_thinking": (not text) and bool(d.get("thinking")),
        }
    except Exception as e:
        return {"ok": False, "error": str(e)[:160], "elapsed_s": round(time.time() - t0, 2)}


def main():
    seat_tags = {k: tags(v) for k, v in SEATS.items()}
    inventory = {
        k: {"count": len(v), "sample": sorted(v)[:20], "url": SEATS[k]} for k, v in seat_tags.items()
    }

    role_map = {}
    for role, prefs in ROLES.items():
        found = []
        for tag in prefs:
            seats = [s for s, ts in seat_tags.items() if any(t == tag or t.startswith(tag) for t in ts)]
            found.append({"tag": tag, "seats": seats, "available": bool(seats)})
        primary = next((f for f in found if f["available"]), None)
        role_map[role] = {
            "candidates": found,
            "route": primary,
            "status": "routable" if primary else "capability_unavailable",
        }

    # light smokes — production pin only (hermes demoted; do not greenwash)
    smokes = {}
    pin = PRODUCTION_PIN["tag"]
    if any(t == pin or t.startswith(pin.split(":")[0] + ":") for t in seat_tags["polaris"]):
        smokes[pin] = smoke_generate(SEATS["polaris"], pin)

    melted_still_listed = {}
    for s, ts in seat_tags.items():
        hits = sorted(t for t in ts if "gaia-tissue" in t or t.startswith("gaia-self") or t == "gaia:latest")
        melted_still_listed[s] = hits

    # strip melted tags from role candidates visibility in commercial projection
    for role, block in role_map.items():
        clean = []
        for c in block.get("candidates") or []:
            tag = c.get("tag") or ""
            if any(m in tag for m in MELTED) or tag.startswith("gaia-tissue") or tag in DEMOTED:
                continue
            clean.append(c)
        block["candidates"] = clean
        primary = next((f for f in clean if f.get("available")), None)
        block["route"] = primary
        block["status"] = "routable" if primary else "capability_unavailable"

    rec = {
        "ok": True,
        "organ": "model-capability-catalog",
        "wave": "I",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "open models only · no gaia-tissue-* for production · no silent cloud",
        "continuity": "Gaia identity persists independent of model tag; tags are interchangeable tissue",
        "production_pin": PRODUCTION_PIN,
        "demoted": DEMOTED,
        "seats": inventory,
        "roles": role_map,
        "smokes": smokes,
        "melted_aliases": {
            "policy": "do_not_pin_production · demote from every advertisement",
            "still_present_on_seats": melted_still_listed,
            "action": "weights may remain on disk; must not appear as routable/primary",
            "archive": "gaia/sovereign-local/configs/modelfiles/_archived_tissue_experiment_2026-12-09/",
        },
        "routing": {
            "factors": ["workload", "quality", "latency", "context", "vram", "seat_load", "cost"],
            "cloud": "forbidden_unless_explicit_human_authorize",
            "commercial_primary": PRODUCTION_PIN["tag"],
        },
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    GUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": True, "roles_routable": sum(1 for r in role_map.values() if r["status"] == "routable"), "out": str(OUT)}))


if __name__ == "__main__":
    main()
