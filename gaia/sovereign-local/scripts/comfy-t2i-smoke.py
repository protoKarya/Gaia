#!/usr/bin/env python3
"""API smoke: Realistic Vision 512² · seed 42 · not 'available' unless PNG lands."""
from __future__ import annotations

import json
import time
import urllib.request
from pathlib import Path

COMFY = "http://127.0.0.1:8188"
CKPT = "realisticVisionV51_v51VAE.safetensors"
OUT = Path(r"N:\Gaia\data\gut\wave-g-comfy-smoke.json")

PROMPT = {
    "3": {
        "class_type": "KSampler",
        "inputs": {
            "seed": 42,
            "steps": 8,
            "cfg": 6.5,
            "sampler_name": "euler",
            "scheduler": "normal",
            "denoise": 1,
            "model": ["4", 0],
            "positive": ["6", 0],
            "negative": ["7", 0],
            "latent_image": ["5", 0],
        },
    },
    "4": {
        "class_type": "CheckpointLoaderSimple",
        "inputs": {"ckpt_name": CKPT},
    },
    "5": {
        "class_type": "EmptyLatentImage",
        "inputs": {"width": 512, "height": 512, "batch_size": 1},
    },
    "6": {
        "class_type": "CLIPTextEncode",
        "inputs": {"text": "ecoPrimals mycelium circuit board, photoreal, studio light", "clip": ["4", 1]},
    },
    "7": {
        "class_type": "CLIPTextEncode",
        "inputs": {"text": "blurry, watermark, text", "clip": ["4", 1]},
    },
    "8": {
        "class_type": "VAEDecode",
        "inputs": {"samples": ["3", 0], "vae": ["4", 2]},
    },
    "9": {
        "class_type": "SaveImage",
        "inputs": {"filename_prefix": "wave_g_t2i", "images": ["8", 0]},
    },
}


def http_json(method, url, body=None, timeout=30):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(url, data=data, method=method, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode() or "null")


def main():
    t0 = time.time()
    stats = http_json("GET", f"{COMFY}/system_stats")
    queued = http_json("POST", f"{COMFY}/prompt", {"prompt": PROMPT, "client_id": "wave-g"})
    pid = queued.get("prompt_id")
    art = None
    for _ in range(90):
        hist = http_json("GET", f"{COMFY}/history/{pid}")
        if pid in hist:
            outs = ((hist[pid].get("outputs") or {}).get("9") or {}).get("images") or []
            if outs:
                art = outs[0]
                break
        time.sleep(1)
    elapsed = round(time.time() - t0, 2)
    rec = {
        "ok": bool(art),
        "organ": "wave-g-comfy-smoke",
        "comfyui_version": (stats.get("system") or {}).get("comfyui_version"),
        "ckpt": CKPT,
        "seed": 42,
        "steps": 8,
        "size": 512,
        "prompt_id": pid,
        "elapsed_s": elapsed,
        "artifact": art,
        "validated": bool(art),
        "license_note": "Realistic Vision — verify Civitai/SD license before commercial image sales",
    }
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": rec["ok"], "elapsed_s": elapsed, "file": art}))


if __name__ == "__main__":
    main()
