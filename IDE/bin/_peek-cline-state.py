import json, os, sqlite3
from pathlib import Path
APPDATA = Path(os.environ["APPDATA"])
for name in ("Cursor", "Code"):
    db = APPDATA / name / "User" / "globalStorage" / "state.vscdb"
    print("===", db, "exists", db.exists())
    if not db.exists():
        continue
    con = sqlite3.connect(str(db))
    keys = [r[0] for r in con.execute("SELECT key FROM ItemTable").fetchall()]
    hit = [k for k in keys if any(s in k.lower() for s in ("saoud", "cline", "claude-dev", "openai", "kilocode", "roo"))]
    print("hits", hit[:50])
    for k in hit[:10]:
        val = con.execute("SELECT value FROM ItemTable WHERE key=?", (k,)).fetchone()[0]
        if isinstance(val, bytes):
            val = val.decode("utf-8", "replace")
        print("KEY", k, "LEN", len(val))
        print(val[:1200])
        print("---")
    con.close()
