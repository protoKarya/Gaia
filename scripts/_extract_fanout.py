from pathlib import Path
import re

src = Path("/tmp/write_fanout.py").read_text(encoding="utf-8")
m = re.search(r"content = r'''(.*?)'''", src, re.S)
if not m:
    raise SystemExit("no content block")
Path("/tmp/willis_fanout.sh").write_text(m.group(1), encoding="utf-8")
print(Path("/tmp/willis_fanout.sh").stat().st_size)
