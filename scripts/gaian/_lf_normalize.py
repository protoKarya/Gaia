"""Normalize a text file to Unix LF endings."""
from pathlib import Path
import sys

p = Path(sys.argv[1])
raw = p.read_bytes().replace(b"\r\n", b"\n").replace(b"\r", b"\n")
p.write_bytes(raw)
print(p, "lf", len(raw))
