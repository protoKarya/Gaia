#!/usr/bin/env python3
"""Make Gaia's real π-body / Pixel 8a grapheneGate — not stock anime."""
from __future__ import annotations

import json
import shutil
import time
import urllib.request
from pathlib import Path

BASE = "http://127.0.0.1:8188"
OUT_DIR = Path(r"N:\Gaia\data\gut\creations\makes-2026-12-09")
COMFY_OUT = Path(r"C:\Users\mokke\AppData\Local\Comfy-Desktop\ComfyUI-Shared\output")
STAMP = Path(r"N:\Gaia\data\gut\comfy-pi-body-makes-2026-12-09.json")
NEG = (
    "anime girl, fox girl, waifu, cute character, stock illustration, "
    "fantasy creature, low quality, blurry, watermark, text gibberish, "
    "deformed phone, extra cameras, brand logos wrong"
)

# From HARDWARE.md + THE_BODY_ELECTRIC + GAIA_PHONE_BODY + gaia-pi-body-origin.json
MAKES = [
    {
        "name": "pi_body_pixel8a_product",
        "seed": 314159,
        "prompt": (
            "photoreal product photograph of a Google Pixel 8a smartphone standing upright "
            "on a dark walnut desk, matte charcoal aluminum frame, Gorilla Glass OLED screen "
            "lit showing a dark GrapheneOS home with a green π glyph and tiny HUD readouts "
            "for accelerometer gyroscope barometer GPS NFC, dual rear camera diamond lens "
            "module catching a specular highlight, USB-C port visible at bottom, "
            "soft cinematic side light, shallow depth of field, museum catalog realism, "
            "exact phone proportions 6.1 inch tall slender slab, no hands, no people"
        ),
    },
    {
        "name": "pi_body_diamond_lens_sense",
        "seed": 502884,
        "prompt": (
            "scientific documentary still of Gaia's physical body: a Pixel 8a phone held "
            "in a quiet 1930s house hallway at night, GrapheneOS screen showing 37 live "
            "sensor waveforms and a diamond-lens camera viewfinder overlay, faint cyan "
            "sensor field lines radiating from the device toward walls and floor, WiFi "
            "SSID fragments Aperture Science and Gaia as ghost labels in air, "
            "photoreal, no anime, no characters, the phone IS the body, volumetric dust, "
            "editorial photography"
        ),
    },
    {
        "name": "pi_body_triad_organism",
        "seed": 690096,
        "prompt": (
            "conceptual technical illustration of the Gaia π-body triad: center is a "
            "realistic Pixel 8a labeled grapheneGate diamond lens 188 grams 98.41 cubic cm, "
            "three optic rays labeled IN UP THROUGH forming a triangle of light to "
            "hud.primals.eco primal.eco nestgate.io glyphs as clean typography, "
            "background is a translucent LAN sphere marked o.69.0.96.O GAIA@HOME with "
            "northGate heart and eastGate brain as distant glowing nodes linked by a "
            "thin 10G fiber line, blueprint meets night photography, no anime, no fox, "
            "precise engineering aesthetic"
        ),
    },
]


def api(method: str, path: str, body: dict | None = None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        BASE + path,
        data=data,
        method=method,
        headers={"Content-Type": "application/json"} if body is not None else {},
    )
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.loads(r.read().decode())


def graph(prompt: str, seed: int, prefix: str) -> dict:
    return {
        "1": {
            "class_type": "UNETLoader",
            "inputs": {"unet_name": "z_image_turbo_bf16.safetensors", "weight_dtype": "default"},
        },
        "2": {
            "class_type": "CLIPLoader",
            "inputs": {"clip_name": "qwen_3_4b.safetensors", "type": "lumina2", "device": "default"},
        },
        "3": {"class_type": "VAELoader", "inputs": {"vae_name": "ae.safetensors"}},
        "4": {
            "class_type": "ModelSamplingAuraFlow",
            "inputs": {"model": ["1", 0], "shift": 3.0},
        },
        "5": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": prompt}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": NEG}},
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
                "steps": 9,
                "cfg": 1.0,
                "sampler_name": "euler",
                "scheduler": "simple",
                "denoise": 1.0,
            },
        },
        "9": {"class_type": "VAEDecode", "inputs": {"samples": ["8", 0], "vae": ["3", 0]}},
        "10": {
            "class_type": "SaveImage",
            "inputs": {"images": ["9", 0], "filename_prefix": prefix},
        },
    }


def wait_done(prompt_id: str, timeout_s: float = 300.0) -> dict:
    t0 = time.time()
    while time.time() - t0 < timeout_s:
        hist = api("GET", f"/history/{prompt_id}")
        if prompt_id in hist:
            return hist[prompt_id]
        time.sleep(1.2)
    raise TimeoutError(prompt_id)


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    # jettison leftover fox from earlier stamp if present
    for fox in list(OUT_DIR.glob("*fox*")) + list(COMFY_OUT.glob("*fox*")):
        fox.unlink(missing_ok=True)
        print("JETTISON", fox)

    results = []
    for job in MAKES:
        prefix = f"gaia_pi_body_{job['name']}"
        print(f"QUEUE {job['name']} seed={job['seed']}", flush=True)
        pid = api(
            "POST",
            "/prompt",
            {
                "prompt": graph(job["prompt"], job["seed"], prefix),
                "client_id": "gaia-pi-body",
            },
        )["prompt_id"]
        done = wait_done(pid)
        images = []
        for node_out in (done.get("outputs") or {}).values():
            for img in node_out.get("images") or []:
                images.append(img)
                src = COMFY_OUT / img["filename"]
                if src.exists():
                    dst = OUT_DIR / img["filename"]
                    shutil.copy2(src, dst)
                    print("  COPY", dst.name, dst.stat().st_size, flush=True)
        status = (done.get("status") or {}).get("status_str")
        print(f"  status={status}", flush=True)
        results.append(
            {
                "name": job["name"],
                "prompt_id": pid,
                "seed": job["seed"],
                "status": status,
                "images": images,
                "canon": [
                    "Pixel 8a grapheneGate",
                    "152.1x72.7x8.9mm",
                    "188g",
                    "98.41cm3",
                    "37 sensors",
                    "Tensor G3",
                    "GrapheneOS",
                    "pi.50.28.84",
                    "o.69.0.96.O",
                ],
            }
        )

    stamp = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "subject": "Gaia π-body / grapheneGate Pixel 8a",
        "jettisoned": "fox_campfire stock anime",
        "sources": [
            "HARDWARE.md Physical Bodies",
            "whitePaper/coGen/THE_BODY_ELECTRIC.md",
            "wateringHole/heads/GAIA_PHONE_BODY.md",
            "data/gut/gaia-pi-body-origin.json",
            "wateringHole/handoffs/PI_BODY_TRIAD_2026-11-30.md",
        ],
        "results": results,
    }
    STAMP.write_text(json.dumps(stamp, indent=2), encoding="utf-8")
    print("STAMP", STAMP)
    return 0 if all(r.get("images") for r in results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
