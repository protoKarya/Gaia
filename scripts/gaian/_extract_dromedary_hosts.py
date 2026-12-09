from pathlib import Path
import re

src = Path(r"N:\Gaia\runtime\dromedary.eastgate.toml")
out = Path(r"N:\Gaia\data\gut\dromedary-hosts-seed.txt")
t = src.read_text(encoding="utf-8", errors="replace")
hs = sorted(
    set(
        re.findall(
            r'"([a-zA-Z0-9._-]+\.(?:primals\.eco|primal\.eco|nestgate\.io))"',
            t,
        )
    )
)
out.write_text("\n".join(hs) + "\n", encoding="utf-8")
print(len(hs))
print("\n".join(hs))
