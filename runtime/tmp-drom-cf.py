#!/usr/bin/env python3
from pathlib import Path
p = Path("/opt/Gaia/gardens/dromedary/crates/dromedary-core/src/server.rs")
t = p.read_text()
old1 = """    let content_type = req.headers()
        .get("content-type")
        .and_then(|v| v.to_str().ok())
        .map(|s| s.to_string());
"""
new1 = """    let content_type = req.headers()
        .get("content-type")
        .and_then(|v| v.to_str().ok())
        .map(|s| s.to_string());
    let cf_cc = req.headers()
        .get("cf-ipcountry")
        .and_then(|v| v.to_str().ok())
        .map(|s| s.to_string());
"""
if old1 not in t:
    raise SystemExit("anchor1 missing")
t = t.replace(old1, new1, 1)
t = t.replace(
    "return serve_backend(&route.backend, &path, client_ip, method, body_bytes, content_type, hostname).await;",
    "return serve_backend(&route.backend, &path, client_ip, method, body_bytes, content_type, hostname, cf_cc.as_deref()).await;",
    1,
)
t = t.replace(
    "serve_backend(&site.backend, &path, client_ip, method, body_bytes, content_type, hostname).await",
    "serve_backend(&site.backend, &path, client_ip, method, body_bytes, content_type, hostname, cf_cc.as_deref()).await",
    1,
)
old_sig = """    content_type: Option<String>,
    hostname: &str,
) -> Response {"""
new_sig = """    content_type: Option<String>,
    hostname: &str,
    cf_cc: Option<&str>,
) -> Response {"""
if old_sig not in t:
    raise SystemExit("sig missing")
t = t.replace(old_sig, new_sig, 1)
old_hdr = """            upstream_req = upstream_req.header("Host", hostname);
            upstream_req = upstream_req.header("X-Forwarded-Host", hostname);
"""
new_hdr = """            upstream_req = upstream_req.header("Host", hostname);
            upstream_req = upstream_req.header("X-Forwarded-Host", hostname);
            if let Some(cc) = cf_cc {
                upstream_req = upstream_req.header("CF-IPCountry", cc);
            }
"""
if old_hdr not in t:
    raise SystemExit("hdr missing")
t = t.replace(old_hdr, new_hdr, 1)
p.write_text(t)
print("patched ok")
