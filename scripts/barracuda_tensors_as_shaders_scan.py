#!/usr/bin/env python3
"""Dogfood remake map: model-D / AI tensor surfaces → nest barraCuda WGSL families."""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NEST = ROOT / "primals" / "barraCuda" / "crates" / "barracuda" / "src" / "shaders"
DOGFOOD = ROOT / "data" / "gut" / "barracuda-dogfood.json"
DIASPORA = ROOT / "data" / "local-ai" / "model-diaspora-2026-12.json"
OUT = ROOT / "data" / "gut" / "barracuda-tensors-as-shaders.json"

# model-class → shader families they eat
SURFACE_NEEDS = {
    "ollama_transformer": {
        "label": "Ollama / decoder transformers (coding · chat · MoE)",
        "families": [
            "attention",
            "tensor",
            "linalg",
            "math",
            "norm",
            "activation",
            "reduce",
            "optimizer",
            "loss",
            "dropout",
            "quantized",
        ],
    },
    "vision_vlm": {
        "label": "Vision / VLM (qwen3-vl · minicpm-v · ocr)",
        "families": [
            "conv",
            "attention",
            "tensor",
            "norm",
            "activation",
            "pooling",
            "linalg",
            "math",
        ],
    },
    "diffusion_unet_dit": {
        "label": "Diffusion / UNet / DiT (SDXL · Flux · Comfy on N:)",
        "families": [
            "conv",
            "attention",
            "tensor",
            "norm",
            "activation",
            "linalg",
            "math",
            "reduce",
            "pooling",
        ],
    },
    "embed_gguf": {
        "label": "Embedding + GGUF extras (nomic · mxbai · gemma-gguf)",
        "families": ["tensor", "linalg", "math", "norm", "reduce", "quantized"],
    },
}

# ops we still want remade / thickened even if a family folder exists
REMAKE_TARGETS = [
    {
        "id": "moe_router",
        "say": "MoE expert routing + gather/scatter for qwen MoE tags",
        "needs": ["tensor", "reduce", "linalg"],
        "status": "gap",
    },
    {
        "id": "kv_cache",
        "say": "KV-cache write/read + rotary apply for long-session decode",
        "needs": ["attention", "tensor"],
        "status": "partial",
    },
    {
        "id": "dit_blocks",
        "say": "DiT / Flux block stack as named WGSL (not only generic attention+conv)",
        "needs": ["attention", "conv", "norm", "activation"],
        "status": "gap",
    },
    {
        "id": "gguf_dequant",
        "say": "GGUF Q4/Q8 dequant → DF64/f32 compute path",
        "needs": ["quantized", "tensor"],
        "status": "thin",
    },
    {
        "id": "sdpa_parity",
        "say": "Dogfood flash/GQA/SDPA nest shaders against NagaExecutor CPU parity",
        "needs": ["attention"],
        "status": "dogfood",
    },
]


def list_family(name: str) -> list[str]:
    d = NEST / name
    if not d.is_dir():
        return []
    return sorted(p.stem for p in d.glob("*.wgsl"))


def main() -> None:
    dog = {}
    if DOGFOOD.is_file():
        dog = json.loads(DOGFOOD.read_text(encoding="utf-8"))
    dia = {}
    if DIASPORA.is_file():
        dia = json.loads(DIASPORA.read_text(encoding="utf-8"))

    family_counts = {f["id"]: f["n"] for f in (dog.get("families") or [])}
    tensor_ai = dog.get("tensor_ai_families") or []

    inventory = {}
    for fam in sorted(
        {
            *SURFACE_NEEDS["ollama_transformer"]["families"],
            *SURFACE_NEEDS["vision_vlm"]["families"],
            *SURFACE_NEEDS["diffusion_unet_dit"]["families"],
            *SURFACE_NEEDS["embed_gguf"]["families"],
            *(f["id"] for f in tensor_ai),
        }
    ):
        ops = list_family(fam)
        inventory[fam] = {
            "n": family_counts.get(fam, len(ops)),
            "ops": ops,
            "lab": f"barracuda-{fam.replace('_', '-')}",
            "present": len(ops) > 0,
        }

    surfaces = []
    for sid, spec in SURFACE_NEEDS.items():
        covered = []
        missing = []
        thin = []
        for fam in spec["families"]:
            inv = inventory.get(fam) or {"n": 0, "present": False}
            n = int(inv.get("n") or 0)
            if not inv.get("present") and n == 0:
                missing.append(fam)
            elif n < 5:
                thin.append({"id": fam, "n": n})
                covered.append({"id": fam, "n": n})
            else:
                covered.append({"id": fam, "n": n})
        surfaces.append(
            {
                "id": sid,
                "label": spec["label"],
                "covered": covered,
                "thin": thin,
                "missing": missing,
                "coverage_pct": round(
                    100.0 * (len(spec["families"]) - len(missing)) / max(1, len(spec["families"])),
                    1,
                ),
            }
        )

    waves = (dia.get("waves") or {}) if isinstance(dia, dict) else {}
    model_tags = []
    for wave_id, items in waves.items():
        if not isinstance(items, list):
            continue
        for it in items:
            if not isinstance(it, dict):
                continue
            tag = it.get("tag") or it.get("file") or it.get("name")
            if not tag:
                continue
            if "vision" in wave_id or "vl" in str(tag):
                surface = "vision_vlm"
            elif "diffusion" in wave_id or str(tag).endswith(".safetensors"):
                surface = "diffusion_unet_dit"
            elif "gguf" in str(tag).lower() or "embed" in str(it.get("role") or ""):
                surface = "embed_gguf"
            else:
                surface = "ollama_transformer"
            model_tags.append(
                {
                    "tag": tag,
                    "role": it.get("role") or wave_id,
                    "approx_gb": it.get("approx_gb") or it.get("gb"),
                    "surface": surface,
                    "wave": wave_id,
                }
            )

    for t in REMAKE_TARGETS:
        if t["status"] == "gap":
            # promote to partial if all need families exist with ops
            if all((inventory.get(f) or {}).get("present") for f in t["needs"]):
                t["status"] = "partial-ready"

    out = {
        "ok": True,
        "organ": "barracuda-tensors-as-shaders",
        "law": "ingest model Ds + AI tensors · remake as barraCuda WGSL · dogfood nest first",
        "scanned_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "nest_path": "primals/barraCuda/crates/barracuda/src/shaders",
        "dogfood": {
            "wgsl": (dog.get("counts") or {}).get("wgsl"),
            "tensor_ai_families": len(tensor_ai),
            "stamp": "/api/barracuda/dogfood",
        },
        "diaspora": {
            "source": "data/local-ai/model-diaspora-2026-12.json",
            "model_tags": len(model_tags),
            "budget_gb": ((dia.get("budget") or {}).get("N_weight_GB") if isinstance(dia, dict) else None),
        },
        "inventory": inventory,
        "surfaces": surfaces,
        "models": model_tags[:48],
        "remake_targets": REMAKE_TARGETS,
        "mesh": {
            "live": "https://hud.primals.eco/barracuda#tensors-as-shaders",
            "api": "/api/barracuda/tensors",
            "stamp": "/data/gut/barracuda-tensors-as-shaders.json",
            "crown": "https://protokarya.github.io/sporePrint/primals/barracuda/",
            "dogfood": "https://hud.primals.eco/api/barracuda/dogfood",
        },
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(
        f"wrote {OUT} surfaces={len(surfaces)} models={len(model_tags)} "
        f"families={len(inventory)} remake={len(REMAKE_TARGETS)}"
    )
    for s in surfaces:
        print(f"  {s['id']}: {s['coverage_pct']}% covered missing={s['missing']} thin={[t['id'] for t in s['thin']]}")


if __name__ == "__main__":
    main()
