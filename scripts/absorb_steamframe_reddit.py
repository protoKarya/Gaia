#!/usr/bin/env python3
"""Absorb r/SteamFrame thread → gut stamp for wired USB Frame law."""
from __future__ import annotations

import json
import urllib.request
from pathlib import Path

URL = (
    "https://www.reddit.com/r/SteamFrame/comments/1yif0j1/"
    "the_quest_3_discourse_is_over_neither_i_nor_you/.json?limit=80"
)
OUT = Path(r"N:\Gaia\data\gut\steamframe-quest3-discourse.json")
STAMP = Path(r"N:\Gaia\data\gut\framegate-wired-usb-redox.json")


def walk(c, depth=0, bag=None):
    if bag is None:
        bag = []
    if depth > 3 or not isinstance(c, dict):
        return bag
    d = c.get("data") or {}
    body = d.get("body")
    if body:
        bag.append(
            {
                "score": d.get("score"),
                "author": d.get("author"),
                "body": body[:1200],
                "depth": depth,
            }
        )
    replies = d.get("replies")
    if isinstance(replies, dict):
        for ch in (replies.get("data") or {}).get("children") or []:
            walk(ch, depth + 1, bag)
    return bag


def main():
    local = Path(r"N:\Gaia\data\gut\steamframe-reddit-try.json")
    if local.is_file() and local.stat().st_size > 1000:
        raw = local.read_bytes()
        print("source: local", local)
    else:
        req = urllib.request.Request(
            URL.replace("www.reddit.com", "old.reddit.com"),
            headers={"User-Agent": "GaiaFrameAbsorb/1.0"},
        )
        with urllib.request.urlopen(req, timeout=30) as r:
            raw = r.read()
        print("source: old.reddit")
    OUT.write_bytes(raw)
    data = json.loads(raw)
    post = data[0]["data"]["children"][0]["data"]
    comments = []
    for ch in data[1]["data"]["children"]:
        walk(ch, 0, comments)
    comments.sort(key=lambda x: -(x.get("score") or 0))

    # Extract practical wired / USB / Quest lessons from body+comments
    hay = (post.get("selftext") or "") + "\n" + "\n".join(c["body"] for c in comments[:40])
    lessons = []
    needles = [
        ("usb wired", "USB wired streaming path"),
        ("multilink", "SteamVR multilink"),
        ("multi-link", "SteamVR multilink"),
        ("multi link", "SteamVR multilink"),
        ("wifi off", "Frame Wi‑Fi off for pure USB"),
        ("dongle", "dongle unplug / radio path"),
        ("usb 2", "Frame USB2 bandwidth ceiling"),
        ("pyrowave", "codec bandwidth caution"),
        ("quest 3", "Quest 3 comparison / parity"),
        ("developer mode", "Developer mode required"),
        ("virtualink", "VirtualLink / PD power path"),
        ("virtuallink", "VirtualLink / PD power path"),
        ("45w", "PD power floor ~45W"),
        ("27w", "Valve PD minimum claim"),
        ("packet loss", "wired kills packet loss vs RF"),
    ]
    low = hay.lower()
    for needle, label in needles:
        if needle in low:
            lessons.append(label)

    stamp = {
        "version": "0.9.23",
        "source": URL.replace(".json?limit=80", ""),
        "title": post.get("title"),
        "score": post.get("score"),
        "num_comments": post.get("num_comments"),
        "selftext": (post.get("selftext") or "")[:4000],
        "top_comments": comments[:15],
        "lessons_detected": sorted(set(lessons)),
        "frame_live": {
            "adb": "frame",
            "usb0": "expected Steam USB net when tethered",
            "law": "USB-C to case body = wired face; RF/dongle optional",
        },
        "apply": {
            "1": "Dev mode on (already if ADB frame works)",
            "2": "SteamVR multilink ON on Polaris host",
            "3": "Unplug milkGate/dongle radio for pure wire test",
            "4": "Optional: Frame Wi‑Fi off for USB-only",
            "5": "USB2 is enough (~250 Mbit encode); PD keep charged",
            "6": "Park Gaia songbird mouth during VR (gaming_park)",
        },
    }
    STAMP.write_text(json.dumps(stamp, indent=2), encoding="utf-8")
    print("TITLE:", stamp["title"])
    print("SCORE:", stamp["score"], "COMMENTS:", stamp["num_comments"])
    print("BODY:\n", stamp["selftext"][:1800])
    print("\nLESSONS:", stamp["lessons_detected"])
    print("TOP:")
    for c in comments[:8]:
        print(f"  [{c['score']}] {c['author']}: {c['body'][:280].replace(chr(10), ' ')}")
    print("wrote", STAMP)


if __name__ == "__main__":
    main()
