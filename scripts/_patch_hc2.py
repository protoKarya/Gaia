from pathlib import Path
p = Path("/home/gaia/nucleus-src/gardens/cellMembrane/crates/cellmembrane-types/src/ecosystem.rs")
t = p.read_text(encoding="utf-8")
if "impl Default for HealthCheck" in t:
    print("already")
else:
    start = t.find("pub struct HealthCheck {")
    end = t.find("\n}\n", start) + 3
    impl = (
        "\nimpl Default for HealthCheck {\n"
        "fn default() -> Self {\n"
        "    Self {\n"
        "        name: String::new(),\n"
        "        passed: false,\n"
        "        message: None,\n"
        "        latency_ms: None,\n"
        "    }\n"
        "    }\n"
        "}\n\n"
    )
    p.write_text(t[:end] + impl + t[end:], encoding="utf-8")
    print("patched")
