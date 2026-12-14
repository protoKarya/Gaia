#!/usr/bin/env python3
"""Wave J — harvest Spring capability_registry.toml into existing capability-surface.

No duplicate registry. Advertisement = claim; live validation stays separate.
"""
from __future__ import annotations

import json
import re
import time
from pathlib import Path

ROOT = Path(r"N:\Gaia")
SPRINGS = ROOT / "gardens" / "springs"
SURFACE = ROOT / "data" / "local-ai" / "capability-surface.json"
OUT = ROOT / "data" / "gut" / "wave-j-spring-harvest.json"
PUBLIC = ROOT / "data" / "gut" / "commercial-capability-projection.json"

# Effort allocation (Wave J) — informational for routing weight
WEIGHT = {
    "wetSpring": 0.30,
    "neuralSpring": 0.25,
    "primalSpring": 0.20,  # composition via mesh; tree may be external
    "groundSpring": 0.10,
    "hotSpring": 0.10,
    "airSpring": 0.02,
    "healthSpring": 0.01,
    "ludoSpring": 0.01,
    "coralForge": 0.005,
    "rustChip": 0.005,
}


def parse_toml_caps(text: str, spring: str) -> list:
    caps = []
    seen = set()

    def add(method, desc=None, stability="unknown", domain=None):
        if not method or method in seen:
            return
        seen.add(method)
        caps.append(
            {
                "id": method,
                "spring": spring,
                "description": desc or method,
                "stability": stability,
                "domain": domain,
                "claim": "advertisement_not_execution_proof",
                "license": "AGPL-3.0-or-later",
            }
        )

    # methods = [ "a", "b", ... ] (healthSpring / ludoSpring style)
    for m in re.finditer(r"methods\s*=\s*\[(.*?)\]", text, flags=re.S):
        for method in re.findall(r'"([^"]+)"', m.group(1)):
            add(method, stability="stable")

    # [capabilities.foo] / [[tools]] / [[capabilities]] with method =
    blocks = re.split(r"\n(?=\[)", text)
    for b in blocks:
        method = None
        m = re.search(r'method\s*=\s*"([^"]+)"', b)
        if m:
            method = m.group(1)
        n = re.search(r'name\s*=\s*"([^"]+)"', b)
        if not method and n and "[[tools]]" in b:
            method = n.group(1)
        d = re.search(r'description\s*=\s*"([^"]+)"', b)
        desc = d.group(1) if d else None
        s = re.search(r'stability\s*=\s*"([^"]+)"', b)
        stability = s.group(1) if s else "unknown"
        dom = re.search(r'domain\s*=\s*"([^"]+)"', b)
        domain = dom.group(1) if dom else None
        if method:
            add(method, desc=desc, stability=stability, domain=domain)
    return caps


def find_registries():
    found = []
    for p in SPRINGS.rglob("capability_registry.toml"):
        # skip deeply nested ingested copies
        parts = set(p.parts)
        if "ingested" in parts or "fossilRecord" in parts:
            continue
        spring = None
        for name in WEIGHT:
            if name in p.parts:
                spring = name
                break
        if not spring:
            # infer from parent under springs/
            try:
                rel = p.relative_to(SPRINGS)
                spring = rel.parts[0]
            except Exception:
                spring = p.parent.name
        found.append((spring, p))
    return found


def main():
    harvest = {
        "ok": True,
        "organ": "wave-j-spring-harvest",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "reuse spring capability_registry · no parallel registry · advertise≠proof",
        "effort_weights": WEIGHT,
        "springs": {},
        "gaps": [],
    }
    all_caps = []
    for spring, path in find_registries():
        text = path.read_text(encoding="utf-8", errors="replace")
        caps = parse_toml_caps(text, spring)
        entry = harvest["springs"].setdefault(
            spring,
            {
                "path": str(path.relative_to(ROOT)).replace("\\", "/"),
                "present": True,
                "capability_count": 0,
                "capabilities": [],
                "weight": WEIGHT.get(spring, 0.01),
            },
        )
        # merge unique by id
        seen = {c["id"] for c in entry["capabilities"]}
        for c in caps:
            if c["id"] not in seen:
                entry["capabilities"].append(c)
                seen.add(c["id"])
                all_caps.append(c)
        entry["capability_count"] = len(entry["capabilities"])

    for name in WEIGHT:
        if name not in harvest["springs"]:
            harvest["gaps"].append(
                {
                    "spring": name,
                    "status": "capability_unavailable" if name != "primalSpring" else "external_or_missing_tree",
                    "note": "no capability_registry.toml under gardens/springs"
                    if name != "primalSpring"
                    else "primalSpring not in gardens/springs — composition via /api/mesh-capabilities + Wave I place",
                }
            )
            harvest["springs"][name] = {
                "present": False,
                "capability_count": 0,
                "capabilities": [],
                "weight": WEIGHT[name],
            }

    # merge into capability-surface
    surface = {}
    if SURFACE.exists():
        surface = json.loads(SURFACE.read_text(encoding="utf-8"))
    surface["springs"] = {
        "organ": "spring-capability-advertisements",
        "ts": harvest["ts"],
        "source": "gardens/springs/*/capability_registry.toml",
        "springs": {
            k: {
                "present": v.get("present"),
                "capability_count": v.get("capability_count"),
                "weight": v.get("weight"),
                "path": v.get("path"),
                "stable_methods": [c["id"] for c in v.get("capabilities") or [] if c.get("stability") == "stable"][:40],
            }
            for k, v in harvest["springs"].items()
        },
        "law": "spring registries are SoT · this block is projection/cache",
    }
    SURFACE.parent.mkdir(parents=True, exist_ok=True)
    SURFACE.write_text(json.dumps(surface, indent=2), encoding="utf-8")

    # extend commercial projection (no LAN)
    wet = harvest["springs"].get("wetSpring", {}).get("capability_count", 0) > 0
    ground = harvest["springs"].get("groundSpring", {}).get("capability_count", 0) > 0
    neural = harvest["springs"].get("neuralSpring", {}).get("capability_count", 0) > 0
    hot = harvest["springs"].get("hotSpring", {}).get("capability_count", 0) > 0
    pub = {
        "ok": True,
        "organ": "commercial-capability-projection",
        "ts": harvest["ts"],
        "law": "public claim from spring registries + portfolio demos · discovery≠authorization · no LAN endpoints",
        "services": [
            {
                "id": "bioinformatics_16s_diversity",
                "available": wet,
                "spring": "wetSpring",
                "evidence": "capability_registry science.diversity + wave-j deliverable",
            },
            {
                "id": "analytical_chemistry_pfas_lcms",
                "available": wet,
                "spring": "wetSpring",
                "disclaimer": "computational demonstration · not accredited laboratory testing",
            },
            {
                "id": "scientific_uncertainty_analysis",
                "available": ground,
                "spring": "groundSpring",
                "evidence": "measurement.bootstrap / uncertainty_budget",
            },
            {
                "id": "scientific_ai_evaluation",
                "available": neural,
                "spring": "neuralSpring",
                "evidence": "neuralSpring registry + wave-j neural eval",
            },
            {
                "id": "gpu_accelerated_scientific_compute",
                "available": hot or wet,
                "spring": "hotSpring|wetSpring",
            },
            {
                "id": "research_literature_intelligence",
                "available": True,
                "evidence": "wave-i deliverable",
            },
            {
                "id": "private_ai_deployment",
                "available": True,
                "evidence": "HUD + workspace isolation",
            },
            {
                "id": "scientific_software_development",
                "available": True,
                "evidence": "wave-i coding agent",
            },
        ],
        "authorize": "human",
        "execute_requires": "contract_workspace",
        "private_infrastructure_exposed": False,
        "total_spring_methods_harvested": len(all_caps),
    }
    PUBLIC.write_text(json.dumps(pub, indent=2), encoding="utf-8")
    harvest["total_methods"] = len(all_caps)
    harvest["public"] = str(PUBLIC)
    OUT.write_text(json.dumps(harvest, indent=2), encoding="utf-8")
    print(
        json.dumps(
            {
                "ok": True,
                "springs_present": sum(1 for v in harvest["springs"].values() if v.get("present")),
                "methods": len(all_caps),
                "gaps": [g["spring"] for g in harvest["gaps"]],
                "out": str(OUT),
            }
        )
    )


if __name__ == "__main__":
    main()
