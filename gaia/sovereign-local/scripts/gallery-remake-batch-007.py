#!/usr/bin/env python3
"""Batch gallery remakes: paintings/124-127 → paintings/remakes/ via Comfy I2I."""
from __future__ import annotations

import json
import time
import urllib.request
from pathlib import Path

COMFY = "http://127.0.0.1:8188"
ROOT = Path(__file__).resolve().parents[3]
PAINTINGS = ROOT / "paintings"
REMAKES = PAINTINGS / "remakes"
RESULTS = Path(__file__).resolve().parents[1] / "results"
WORKFLOW = Path(__file__).resolve().parents[1] / "workflows" / "i2i-realisticvision-512.json"

BATCH = [
    "124-gallery-engagement-engine.jpg",
    "125-gallery-pisort-reality.jpg",
    "126-gallery-background-painter.jpg",
    "127-gallery-touch-splatter.jpg",
]

PROMPT = (
    "gaia gallery remake, organism HUD guidance painting, "
    "rich mycelium light, mesh membrane, sovereign digital life, detailed"
)


def http_json(method: str, url: str, data=None, timeout=120):
    body = None
    headers = {}
    if data is not None and not isinstance(data, (bytes, bytearray)):
        body = json.dumps(data).encode()
        headers["Content-Type"] = "application/json"
    else:
        body = data
    req = urllib.request.Request(url, data=body, method=method, headers=headers)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        raw = r.read()
        return json.loads(raw.decode()) if raw else None


def upload_image(path: Path) -> str:
    boundary = "----GaiaGalleryBatch007"
    data = path.read_bytes()
    parts = [
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"{path.name}\"\r\nContent-Type: image/jpeg\r\n\r\n".encode(),
        data,
        f"\r\n--{boundary}\r\nContent-Disposition: form-data; name=\"overwrite\"\r\n\r\ntrue\r\n".encode(),
        f"--{boundary}--\r\n".encode(),
    ]
    body = b"".join(parts)
    req = urllib.request.Request(
        f"{COMFY}/upload/image",
        data=body,
        method="POST",
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        out = json.loads(r.read().decode())
    return out.get("name") or path.name


def download_output(filename: str, dest: Path) -> None:
    url = f"{COMFY}/view?filename={urllib.request.quote(filename)}&subfolder=&type=output"
    with urllib.request.urlopen(url, timeout=60) as r:
        dest.write_bytes(r.read())


def remake_one(src: Path) -> dict:
    uploaded = upload_image(src)
    stem = src.stem
    prefix = f"gaia_gallery_{stem}_007"
    wf = json.loads(WORKFLOW.read_text(encoding="utf-8"))
    for node in wf.values():
        ct = node.get("class_type")
        if ct == "LoadImage":
            node["inputs"]["image"] = uploaded
        elif ct == "SaveImage":
            node["inputs"]["filename_prefix"] = prefix
        elif ct == "CLIPTextEncode":
            text = str(node.get("inputs", {}).get("text", ""))
            if "blurry" not in text.lower():
                node["inputs"]["text"] = PROMPT

    t0 = time.time()
    submitted = http_json(
        "POST",
        f"{COMFY}/prompt",
        {"prompt": wf, "client_id": "gaia-gallery-batch-007"},
    )
    pid = submitted["prompt_id"]
    outputs = None
    for _ in range(180):
        hist = http_json("GET", f"{COMFY}/history/{pid}")
        if hist and pid in hist and hist[pid].get("outputs"):
            outputs = hist[pid]["outputs"]
            break
        time.sleep(1)
    elapsed = round(time.time() - t0, 2)

    out_name = None
    dest = None
    if outputs:
        for node_out in outputs.values():
            for img in node_out.get("images") or []:
                out_name = img["filename"]
                dest = REMAKES / f"{stem}.remake-007.png"
                download_output(out_name, dest)
                break
            if dest:
                break

    return {
        "source": str(src.relative_to(ROOT)).replace("\\", "/"),
        "uploaded": uploaded,
        "prompt_id": pid,
        "elapsed_s": elapsed,
        "ok": bool(dest and dest.is_file()),
        "comfy_output": out_name,
        "deposit": str(dest.relative_to(ROOT)).replace("\\", "/") if dest else None,
        "bytes": dest.stat().st_size if dest and dest.is_file() else 0,
    }


def main():
    REMAKES.mkdir(parents=True, exist_ok=True)
    stats = http_json("GET", f"{COMFY}/system_stats")
    items = []
    for name in BATCH:
        path = PAINTINGS / name
        if not path.is_file():
            items.append({"source": name, "ok": False, "error": "missing"})
            continue
        # skip 124 if already deposited unless force — still re-run for consistent batch stamp
        print(f"==> remake {name}")
        item = remake_one(path)
        print(json.dumps(item))
        items.append(item)

    report = {
        "stamp": "gallery-remake-batch-007",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "ok": all(i.get("ok") for i in items),
        "count": len(items),
        "ok_count": sum(1 for i in items if i.get("ok")),
        "comfy_devices": [
            {"name": d.get("name"), "vram_total": d.get("vram_total")}
            for d in (stats or {}).get("devices", [])
        ],
        "items": items,
        "note": "Batch I2I remakes 124-127 deposited under paintings/remakes/",
    }
    out = RESULTS / "gallery-remake-batch-007.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: report[k] for k in ("stamp", "ok", "ok_count", "count")}, indent=2))
    print(f"wrote {out}")
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
