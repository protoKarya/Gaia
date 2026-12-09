#!/usr/bin/env python3
"""Print portal-keys.json paths/lengths only — never values."""
import json
from pathlib import Path

p = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
d = json.loads(p.read_text(encoding="utf-8"))


def walk(obj, prefix=""):
    if isinstance(obj, dict):
        for k, v in obj.items():
            path = f"{prefix}.{k}" if prefix else k
            if isinstance(v, (dict, list)):
                walk(v, path)
            else:
                kind = type(v).__name__
                length = len(v) if isinstance(v, str) else ""
                print(f"{path}\tkind={kind}\tlen={length}")
    elif isinstance(obj, list):
        print(f"{prefix}\tlist[{len(obj)}]")


walk(d)
