from pathlib import Path

p = Path.home() / ".config/biomeos/family-mitobeacon/tower_join.py"
t = p.read_text(encoding="utf-8")
if t.startswith('"""') and not t.startswith('r"""'):
    p.write_text("r" + t, encoding="utf-8")
    print("fixed: raw docstring")
elif t.startswith('r"""'):
    print("already raw")
else:
    # replace first docstring occurrence of plasmidBin\primals with forward slashes
    t2 = t.replace("plasmidBin\\primals", "plasmidBin/primals")
    if t2 != t:
        p.write_text(t2, encoding="utf-8")
        print("fixed: slash path in docstring")
    else:
        print("no change needed")
