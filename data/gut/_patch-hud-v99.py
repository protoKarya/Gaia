from pathlib import Path
p = Path("/opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud")
b = p.read_bytes()
n = b.count(b"?v=52")
p.write_bytes(b.replace(b"?v=52", b"?v=99"))
print("patched", n, "occurrences of ?v=52 -> ?v=99")
