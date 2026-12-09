from pathlib import Path
import re

root = Path(r"N:\Gaia\sporePrint\public")
pat = re.compile(
    r"""href=["'](/(?:springs|science|thesis|primals|guidestone|certification)[^"']*)["']"""
)
pat2 = re.compile(
    r"""href=["'](https://protokarya\.github\.io/(?!sporePrint/)[^"']+)["']"""
)
n = 0
for p in root.rglob("*.html"):
    t = p.read_text(encoding="utf-8", errors="ignore")
    for m in pat.findall(t) + pat2.findall(t):
        print(f"{p.relative_to(root)} :: {m}")
        n += 1
        if n > 50:
            print("truncated")
            raise SystemExit(0)
print(f"total={n}")
