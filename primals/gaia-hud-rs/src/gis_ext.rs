//! gis_ext.rs — WAN /ext GIS overlay door. Loopback sidecar. Mesh push from LAN. Never dump WLAN.
use crate::json_min::{esc, str_field};
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::Duration;

fn lan_leak(s: &str) -> bool {
    s.contains("192.168.") || s.contains("10.0.") || s.contains("10.1.") || s.contains("10.13.") || s.contains(":3142")
}

fn sidecar(method: &str, path: &str, query: &str, body: &str) -> Option<(String, String)> {
    let mut s = TcpStream::connect_timeout(&"127.0.0.1:3002".parse().ok()?, Duration::from_secs(45)).ok()?;
    let _ = s.set_read_timeout(Some(Duration::from_secs(45)));
    let tgt = if query.is_empty() { path.to_string() } else { format!("{path}?{query}") };
    let req = format!(
        "{method} {tgt} HTTP/1.0\r\nHost: 127.0.0.1:3002\r\nUser-Agent: GaiaGisExt/1\r\nContent-Type: text/plain\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
        body.len()
    );
    s.write_all(req.as_bytes()).ok()?;
    let mut raw = Vec::new();
    s.read_to_end(&mut raw).ok()?;
    let txt = String::from_utf8_lossy(&raw);
    let (hdr, rest) = txt.split_once("\r\n\r\n").unwrap_or(("", &txt));
    if lan_leak(rest) { return Some(("application/json; charset=utf-8".into(), "{\"ok\":false,\"err\":\"lan-scrub\"}".into())); }
    let ct = hdr.lines().find_map(|l| l.to_ascii_lowercase().strip_prefix("content-type:").map(|v| v.trim().to_string()))
        .unwrap_or_else(|| "application/json; charset=utf-8".into());
    Some((ct, rest.to_string()))
}

fn overlays_dir(repo: &Path) -> std::path::PathBuf { repo.join("data/gis/overlays") }

pub fn list(repo: &Path) -> String {
    let mut feats = Vec::new();
    if let Ok(rd) = std::fs::read_dir(overlays_dir(repo)) {
        for e in rd.flatten() {
            let p = e.path();
            if p.extension().and_then(|x| x.to_str()) != Some("json") { continue; }
            if let Ok(raw) = std::fs::read_to_string(&p) {
                if lan_leak(&raw) { continue; }
                feats.push(raw);
            }
        }
    }
    format!("{{\"ok\":true,\"organ\":\"gis-ext\",\"src\":\"eastGate-mesh\",\"lan\":\"private\",\"features\":[{}]}}", feats.join(","))
}

pub fn push(repo: &Path, body: &str) -> String {
    if lan_leak(body) { return "{\"ok\":false,\"err\":\"lan-scrub\"}".into(); }
    let id = str_field(body, "id").unwrap_or_else(|| "print".into());
    let safe: String = id.chars().filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_').take(48).collect();
    if safe.is_empty() { return "{\"ok\":false,\"err\":\"id\"}".into(); }
    let feat = str_field(body, "geojson").unwrap_or_else(|| body.to_string());
    if !feat.contains("Feature") && !feat.contains("coordinates") { return "{\"ok\":false,\"err\":\"geojson\"}".into(); }
    let dir = overlays_dir(repo);
    let _ = std::fs::create_dir_all(&dir);
    let rec = format!("{{\"id\":\"{}\",\"kind\":\"mesh\",\"src\":\"eastGate\",\"type\":\"FeatureCollection\",\"features\":{}}}", esc(&safe), if feat.trim_start().starts_with('[') { feat } else { format!("[{feat}]") });
    match std::fs::write(dir.join(format!("{safe}.json")), rec.as_bytes()) {
        Ok(()) => format!("{{\"ok\":true,\"id\":\"{}\",\"meshed\":true}}", esc(&safe)),
        Err(_) => "{\"ok\":false,\"err\":\"write\"}".into(),
    }
}

pub fn dispatch(method: &str, path: &str, query: &str, body: &str, repo: &Path) -> Option<(&'static str, String)> {
    const JSON: &str = "application/json; charset=utf-8";
    if path == "/ext" {
        return match sidecar(method, path, query, body) {
            Some((_ct, b)) => Some((JSON, b)),
            None => Some((JSON, "{\"ok\":false,\"err\":\"gis-sidecar-down\",\"hint\":\"eastGate mesh / loopback :3002\"}".into())),
        };
    }
    if path == "/api/gis/overlays" || path == "/api/gis/overlay" {
        if method == "POST" { return Some((JSON, push(repo, body))); }
        return Some((JSON, list(repo)));
    }
    None
}
