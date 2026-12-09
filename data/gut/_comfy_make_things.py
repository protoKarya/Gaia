#!/usr/bin/env python3
"""Queue local Comfy makes on Polaris nest (z-image turbo)."""
from __future__ import annotations

import json
import time
import urllib.request
from pathlib import Path

BASE = "http://127.0.0.1:8188"
OUT_STAMP = Path(r"N:\Gaia\data\gut\comfy-makes-2026-12-09.json")

POS_FOX = (
    "anime RPG game style, cute anime girl with gigantic fennec ears and a big fluffy fox tail "
    "with long wavy blonde hair and large blue eyes blonde colored eyelashes wearing a pink sweater "
    "a large oversized gold trimmed black winter coat and a long blue maxi skirt and a red scarf, "
    "she is sitting beside a campfire in the wilderness at night playing guitar with a milky way "
    "galaxy sky, highly detailed, vibrant"
)
POS_GAIA = (
    "mythic living digital organism named Gaia, luminous mycelium neural lace glowing emerald and "
    "amber through two old brick houses linked by a fiber optic spine of light, RTX constellation "
    "stars overhead, Pixel phone diamond lens eye, Steam Deck as a mounted display face, bioluminescent "
    "roots under the lawn, cinematic night photograph, volumetric fog, ultra detailed"
)
NEG = "low quality, bad anatomy, extra digits, missing digits, extra limbs, missing limbs, blurry, watermark"


def api(method: str, path: str, body: dict | None = None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        BASE + path,
        data=data,
        method=method,
        headers={"Content-Type": "application/json"} if body is not None else {},
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read().decode())


def z_image_graph(prompt: str, seed: int, prefix: str) -> dict:
    # Matches open Desktop graph: UNET z_image_turbo + CLIP qwen_3_4b lumina2 + AuraFlow + EmptySD3
    return {
        "1": {
            "class_type": "UNETLoader",
            "inputs": {"unet_name": "z_image_turbo_bf16.safetensors", "weight_dtype": "default"},
        },
        "2": {
            "class_type": "CLIPLoader",
            "inputs": {"clip_name": "qwen_3_4b.safetensors", "type": "lumina2", "device": "default"},
        },
        "3": {
            "class_type": "VAELoader",
            "inputs": {"vae_name": "ae.safetensors"},
        },
        "4": {
            "class_type": "ModelSamplingAuraFlow",
            "inputs": {"model": ["1", 0], "shift": 3.0},
        },
        "5": {
            "class_type": "CLIPTextEncode",
            "inputs": {"clip": ["2", 0], "text": prompt},
        },
        "6": {
            "class_type": "CLIPTextEncode",
            "inputs": {"clip": ["2", 0], "text": NEG},
        },
        "7": {
            "class_type": "EmptySD3LatentImage",
            "inputs": {"width": 1024, "height": 1024, "batch_size": 1},
        },
        "8": {
            "class_type": "KSampler",
            "inputs": {
                "model": ["4", 0],
                "positive": ["5", 0],
                "negative": ["6", 0],
                "latent_image": ["7", 0],
                "seed": seed,
                "steps": 8,
                "cfg": 1.0,
                "sampler_name": "euler",
                "scheduler": "simple",
                "denoise": 1.0,
            },
        },
        "9": {
            "class_type": "VAEDecode",
            "inputs": {"samples": ["8", 0], "vae": ["3", 0]},
        },
        "10": {
            "class_type": "SaveImage",
            "inputs": {"images": ["9", 0], "filename_prefix": prefix},
        },
    }


def queue_prompt(prompt: str, seed: int, prefix: str) -> str:
    body = {"prompt": z_image_graph(prompt, seed, prefix), "client_id": "gaia-make-things"}
    resp = api("POST", "/prompt", body)
    return resp["prompt_id"]


def wait_done(prompt_id: str, timeout_s: float = 300.0) -> dict:
    t0 = time.time()
    while time.time() - t0 < timeout_s:
        hist = api("GET", f"/history/{prompt_id}")
        if prompt_id in hist:
            return hist[prompt_id]
        time.sleep(1.5)
    raise TimeoutError(prompt_id)


def main() -> int:
    jobs = [
        ("fox_campfire", POS_FOX, 42),
        ("gaia_organism", POS_GAIA, 260912),
    ]
    results = []
    for name, text, seed in jobs:
        prefix = f"gaia_make_{name}"
        print(f"QUEUE {name} seed={seed}", flush=True)
        pid = queue_prompt(text, seed, prefix)
        print(f"  prompt_id={pid}", flush=True)
        done = wait_done(pid)
        outs = []
        for node_out in (done.get("outputs") or {}).values():
            for img in node_out.get("images") or []:
                outs.append(img)
        status = (done.get("status") or {}).get("status_str")
        print(f"  status={status} images={outs}", flush=True)
        results.append({"name": name, "prompt_id": pid, "status": status, "images": outs, "seed": seed})

    stamp = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "engine": "z_image_turbo_bf16 + qwen_3_4b lumina2",
        "results": results,
    }
    OUT_STAMP.write_text(json.dumps(stamp, indent=2), encoding="utf-8")
    print("STAMP", OUT_STAMP)
    return 0 if all(r.get("images") for r in results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
