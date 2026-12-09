#!/usr/bin/env python3
"""Gallery remake smoke: upload one paintings/ still → Comfy I2I → save evidence."""
from __future__ import annotations

import json
import time
import urllib.request
from pathlib import Path

COMFY = "http://127.0.0.1:8188"
ROOT = Path(__file__).resolve().parents[3]
PAINTINGS = ROOT / "paintings"
RESULTS = Path(__file__).resolve().parents[1] / "results"
WORKFLOW = Path(__file__).resolve().parents[1] / "workflows" / "i2i-realisticvision-512.json"

# Prefer a named gallery guidance still
CANDIDATES = [
    "124-gallery-engagement-engine.jpg",
    "125-gallery-pisort-reality.jpg",
    "126-gallery-background-painter.jpg",
]


def http_json(method: str, url: str, data=None, headers=None, timeout=120):
    body = None
    hdrs = dict(headers or {})
    if data is not None and not isinstance(data, (bytes, bytearray)):
        body = json.dumps(data).encode()
        hdrs.setdefault("Content-Type", "application/json")
    else:
        body = data
    req = urllib.request.Request(url, data=body, method=method, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        raw = r.read()
        if not raw:
            return None
        return json.loads(raw.decode())


def upload_image(path: Path) -> str:
    # Comfy /upload/image multipart
    boundary = "----GaiaGallery007"
    name = path.name
    data = path.read_bytes()
    parts = []
    parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"{name}\"\r\nContent-Type: image/jpeg\r\n\r\n".encode())
    parts.append(data)
    parts.append(f"\r\n--{boundary}\r\nContent-Disposition: form-data; name=\"overwrite\"\r\n\r\ntrue\r\n".encode())
    parts.append(f"--{boundary}--\r\n".encode())
    body = b"".join(parts)
    req = urllib.request.Request(
        f"{COMFY}/upload/image",
        data=body,
        method="POST",
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        out = json.loads(r.read().decode())
    return out.get("name") or name


def main():
    stats = http_json("GET", f"{COMFY}/system_stats")
    src = None
    for c in CANDIDATES:
        p = PAINTINGS / c
        if p.is_file():
            src = p
            break
    if src is None:
        jpgs = sorted(PAINTINGS.glob("*.jpg"))
        if not jpgs:
            raise SystemExit("no paintings found")
        src = jpgs[0]

    uploaded = upload_image(src)
    wf = json.loads(WORKFLOW.read_text(encoding="utf-8"))
    # point LoadImage at uploaded name; retarget save prefix
    for node in wf.values():
        if node.get("class_type") == "LoadImage":
            node["inputs"]["image"] = uploaded
        if node.get("class_type") == "SaveImage":
            node["inputs"]["filename_prefix"] = "gaia_gallery_remake_007"
        if node.get("class_type") == "CLIPTextEncode" and "mycelium" in str(node.get("inputs", {}).get("text", "")):
            node["inputs"]["text"] = (
                "gaia gallery remake, organism HUD guidance painting, "
                "rich mycelium light, mesh membrane, sovereign digital life, detailed"
            )

    t0 = time.time()
    submitted = http_json(
        "POST",
        f"{COMFY}/prompt",
        {"prompt": wf, "client_id": "gaia-gallery-007"},
    )
    pid = submitted["prompt_id"]
    outputs = None
    for _ in range(120):
        hist = http_json("GET", f"{COMFY}/history/{pid}")
        if hist and pid in hist and hist[pid].get("outputs"):
            outputs = hist[pid]["outputs"]
            break
        time.sleep(1)
    elapsed = round(time.time() - t0, 2)
    report = {
        "stamp": "gallery-remake-007",
        "ok": bool(outputs),
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "source": str(src.relative_to(ROOT)).replace("\\", "/"),
        "uploaded": uploaded,
        "prompt_id": pid,
        "elapsed_s": elapsed,
        "comfy_devices": [
            {"name": d.get("name"), "vram_total": d.get("vram_total")}
            for d in (stats or {}).get("devices", [])
        ],
        "outputs": outputs,
        "note": "I2I remake smoke from paintings/ — not yet HUD/WAN absorbed",
    }
    out = RESULTS / "gallery-remake-007.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2)[:2000])
    print(f"wrote {out}")
    return 0 if outputs else 1


if __name__ == "__main__":
    raise SystemExit(main())
