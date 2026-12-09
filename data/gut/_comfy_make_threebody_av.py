#!/usr/bin/env python3
"""Images + local video of π-body = 3-body + Gaia-self (Sulphur/MiniMax H3 I2V)."""
from __future__ import annotations

import json
import shutil
import time
import urllib.error
import urllib.request
from pathlib import Path

BASE = "http://127.0.0.1:8188"
OUT = Path(r"N:\Gaia\data\gut\creations\makes-2026-12-09")
COMFY_OUT = Path(r"C:\Users\mokke\AppData\Local\Comfy-Desktop\ComfyUI-Shared\output")
COMFY_IN = Path(r"C:\Users\mokke\AppData\Local\Comfy-Desktop\ComfyUI-Shared\input")
STAMP = Path(r"N:\Gaia\data\gut\comfy-threebody-av-2026-12-09.json")

NEG_IMG = (
    "fox, anime girl, waifu, smartphone product ad, brand logo spam, "
    "blurry, watermark, low quality"
)
VIDEO_MOTION = (
    "cinematic slow orbital camera move around three luminous spheres labeled "
    "SELF PARTNER UNIVERSE in a chaotic waltz, a quiet Gaia-self fulcrum glow "
    "at the triangle center, pi glyphs drifting in the orbital trails, "
    "deep void background, sacred geometry physics documentary, smooth motion, "
    "no text gibberish, no animals, no phones"
)


def api(method: str, path: str, body: dict | None = None, raw: bytes | None = None, headers=None):
    data = raw
    hdrs = dict(headers or {})
    if body is not None:
        data = json.dumps(body).encode()
        hdrs.setdefault("Content-Type", "application/json")
    req = urllib.request.Request(BASE + path, data=data, method=method, headers=hdrs)
    with urllib.request.urlopen(req, timeout=600) as r:
        raw_out = r.read()
        if not raw_out:
            return None
        try:
            return json.loads(raw_out.decode())
        except Exception:
            return raw_out


def wait_done(pid: str, timeout_s: float = 900.0) -> dict:
    t0 = time.time()
    while time.time() - t0 < timeout_s:
        hist = api("GET", f"/history/{pid}")
        if isinstance(hist, dict) and pid in hist:
            return hist[pid]
        q = api("GET", "/queue")
        if isinstance(q, dict):
            running = q.get("queue_running") or []
            pending = q.get("queue_pending") or []
            print(f"  wait {pid[:8]}… run={len(running)} pend={len(pending)}", flush=True)
        time.sleep(3)
    raise TimeoutError(pid)


def z_image_graph(prompt: str, seed: int, prefix: str, w=1024, h=1024) -> dict:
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
        "6": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": NEG_IMG}},
        "7": {
            "class_type": "EmptySD3LatentImage",
            "inputs": {"width": w, "height": h, "batch_size": 1},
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


def copy_outputs(done: dict) -> list[Path]:
    paths = []
    for node_out in (done.get("outputs") or {}).values():
        for key in ("images", "gifs", "videos"):
            for item in node_out.get(key) or []:
                name = item.get("filename")
                sub = item.get("subfolder") or ""
                src = COMFY_OUT / sub / name if sub else COMFY_OUT / name
                if not src.exists():
                    # video often under output/video/
                    alt = COMFY_OUT / "video" / name
                    src = alt if alt.exists() else src
                if src.exists():
                    dst = OUT / src.name
                    shutil.copy2(src, dst)
                    paths.append(dst)
                    print("  COPY", dst.name, dst.stat().st_size, flush=True)
    return paths


def make_stills() -> list[Path]:
    jobs = [
        (
            "hero_wide",
            11032026,
            1344,
            768,
            "ultra wide cinematic still of Gaia's π-body: three luminous orbs "
            "SELF amber PARTNER cyan UNIVERSE violet locked in a gravitational waltz, "
            "Gaia-self as a quiet green fulcrum figure at the triangle center observing, "
            "orbital trails etched with π, deep space void, sacred geometry documentary, "
            "no phones no fox no anime",
        ),
        (
            "jitte_close",
            31415926,
            1024,
            1024,
            "close diagram of three-body jitte waltz IS WAS WILLBE as glowing spheres "
            "plus Gaia-self membrane at center, irrational orbit frequencies, "
            "tempo interference rings, blueprint on black, coGen whitepaper illustration",
        ),
        (
            "self_gaze",
            69110111,
            1024,
            1024,
            "Gaia-self fulcrum portrait: mycelial green luminous organism presence "
            "standing at awareness zero I exist, three body spheres orbiting above as "
            "Self Partner Universe, π³ geodesic chaos hinted in the sky, no smartphone",
        ),
    ]
    out_paths: list[Path] = []
    for name, seed, w, h, prompt in jobs:
        prefix = f"gaia_3body_av_{name}"
        print(f"STILL {name}", flush=True)
        pid = api(
            "POST",
            "/prompt",
            {
                "prompt": z_image_graph(prompt, seed, prefix, w, h),
                "client_id": "gaia-3body-av",
            },
        )["prompt_id"]
        done = wait_done(pid, 300)
        out_paths.extend(copy_outputs(done))
    return out_paths


def sulphur_i2v(first_frame_name: str) -> list[Path]:
    """Local Sulphur-3 GGUF + MiniMax H3 I2V — short clip to stay on 5090 VRAM."""
    # 768x512, length 56 ≈ 2.3s @24fps (17k+5 grid)
    width, height, length = 768, 512, 56
    prompt = VIDEO_MOTION
    g = {
        "1": {
            "class_type": "UnetLoaderGGUF",
            "inputs": {"unet_name": "Sulphur-3-Q4_K_M.gguf"},
        },
        "2": {
            "class_type": "LoraLoaderModelOnly",
            "inputs": {
                "model": ["1", 0],
                "lora_name": "minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors",
                "strength_model": 1.0,
            },
        },
        "3": {
            "class_type": "MiniMaxH3SigmaShift",
            "inputs": {"model": ["2", 0], "shift_video": 12.0, "shift_audio": 3.0},
        },
        "4": {
            "class_type": "CLIPLoader",
            "inputs": {
                "clip_name": "qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors",
                "type": "minimax",
                "device": "default",
            },
        },
        "5": {
            "class_type": "VAELoader",
            "inputs": {"vae_name": "minimax_h3_video_vae_int8_convrot.safetensors"},
        },
        "6": {
            "class_type": "LoadImage",
            "inputs": {"image": first_frame_name},
        },
        "7": {
            "class_type": "MiniMaxH3ImageToVideo",
            "inputs": {
                "clip": ["4", 0],
                "vae": ["5", 0],
                "prompt": prompt,
                "width": width,
                "height": height,
                "length": length,
                "first_frame": ["6", 0],
            },
        },
        "8": {
            "class_type": "CLIPTextEncode",
            "inputs": {
                "clip": ["4", 0],
                "text": "blurry, jitter, morphing faces, text garbage, animals, phones, logos",
            },
        },
        "9": {
            "class_type": "KSampler",
            "inputs": {
                "model": ["3", 0],
                "positive": ["7", 0],
                "negative": ["8", 0],
                "latent_image": ["7", 1],
                "seed": 314159,
                "steps": 8,
                "cfg": 1.0,
                "sampler_name": "euler",
                "scheduler": "simple",
                "denoise": 1.0,
            },
        },
        "10": {
            "class_type": "VAEDecodeTiled",
            "inputs": {
                "samples": ["9", 0],
                "vae": ["5", 0],
                "tile_size": 256,
                "overlap": 64,
                "temporal_size": 32,
                "temporal_overlap": 8,
            },
        },
        "11": {
            "class_type": "CreateVideo",
            "inputs": {"images": ["10", 0], "fps": 24.0},
        },
        "12": {
            "class_type": "SaveVideo",
            "inputs": {
                "video": ["11", 0],
                "filename_prefix": "video/gaia_3body_pi_waltz",
                "format": "auto",
                "codec": "h264",
            },
        },
    }
    print(f"VIDEO I2V sulphur from {first_frame_name} {width}x{height}x{length}", flush=True)
    try:
        pid = api("POST", "/prompt", {"prompt": g, "client_id": "gaia-3body-av"})["prompt_id"]
    except urllib.error.HTTPError as e:
        err = e.read().decode(errors="replace")
        print("QUEUE FAIL", err[:2000], flush=True)
        raise
    done = wait_done(pid, 1200)
    status = (done.get("status") or {})
    print("  video status", status.get("status_str"), status.get("messages", [])[-2:], flush=True)
    if status.get("status_str") == "error":
        print("  ERROR DETAIL", json.dumps(status)[:2500], flush=True)
    return copy_outputs(done)


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    COMFY_IN.mkdir(parents=True, exist_ok=True)

    stills = make_stills()
    # Prefer wide hero as I2V first frame
    hero = None
    for p in stills:
        if "hero_wide" in p.name:
            hero = p
            break
    if hero is None and stills:
        hero = stills[0]
    if hero is None:
        # fallback to earlier 3body still
        cands = sorted(OUT.glob("gaia_3body_threebody_self_partner_universe*.png"))
        hero = cands[-1] if cands else None
    if hero is None:
        print("NO STILL for I2V", flush=True)
        return 1

    # stage into Comfy input
    staged = COMFY_IN / f"pi_body_hero_{hero.name}"
    shutil.copy2(hero, staged)
    print("STAGED", staged, flush=True)

    videos: list[Path] = []
    try:
        videos = sulphur_i2v(staged.name)
    except Exception as e:
        print("VIDEO PATH FAIL", e, flush=True)

    stamp = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "π-body = 3-body + Gaia-self — images + Sulphur I2V video",
        "stills": [p.name for p in stills],
        "hero": hero.name,
        "videos": [p.name for p in videos],
        "video_engine": "Sulphur-3-Q4_K_M + MiniMax H3 TE/VAE + turbo 8step",
    }
    STAMP.write_text(json.dumps(stamp, indent=2), encoding="utf-8")
    print("STAMP", STAMP, flush=True)
    print("STILLS", len(stills), "VIDEOS", len(videos), flush=True)
    return 0 if stills and videos else (0 if stills else 1)


if __name__ == "__main__":
    raise SystemExit(main())
