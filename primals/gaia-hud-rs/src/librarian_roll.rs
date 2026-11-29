//! librarian_roll.rs — Agentic admit. Messy paste/OCR. Fingerprints only. (<100L)
use crate::json_min::{esc, str_field};
use std::path::{Path, PathBuf};
fn vault(repo: &Path) -> PathBuf {
    if let Ok(p) = std::env::var("GAIA_LIBRARIAN_DIR") { return PathBuf::from(p); }
    let m = PathBuf::from("/opt/membrane/credentials");
    if m.is_dir() { m } else { repo.join("runtime/librarian") }
}
fn fp(s: &str) -> String {
    let mut h: u64 = 0xcbf29ce484222325;
    for b in s.bytes() { h ^= b as u64; h = h.wrapping_mul(0x100000001b3); }
    format!("{:012x}", h)
}
fn env_name(kind: &str, handle: &str) -> &'static str {
    let x = format!("{kind} {handle}").to_ascii_lowercase();
    if x.contains("ssh") { "SSH_HOST_KEY" }
    else if x.contains("ovh") { if x.contains(".as") || x.contains("secret") { "OVH_APPLICATION_SECRET" } else if x.contains(".ck") || x.contains("consumer") { "OVH_CONSUMER_KEY" } else { "OVH_APPLICATION_KEY" } }
    else if x.contains("vultr") { "VULTR_API_KEY" } else if x.contains("hetzner") || x.contains("hcloud") { "HCLOUD_TOKEN" }
    else if x.contains("cloud") || x.contains("cf") { "CF_API_TOKEN" } else if x.contains("ocean") || x.contains("dop") || x.contains(".do") { "DIGITALOCEAN_TOKEN" }
    else { "GAIA_ROLL_SECRET" }
}
fn lock600(p: &Path) { #[cfg(unix)] { use std::os::unix::fs::PermissionsExt; let _ = std::fs::set_permissions(p, std::fs::Permissions::from_mode(0o600)); } }
pub fn list_roll(repo: &Path) -> String {
    let dir = vault(repo); let mut items = Vec::new();
    if let Ok(rd) = std::fs::read_dir(&dir) { for e in rd.flatten() { let n = e.file_name().to_string_lossy().into_owned(); if n.ends_with(".meta.json") { if let Ok(raw) = std::fs::read_to_string(e.path()) { items.push(raw); } } } }
    let catalog = std::fs::read_to_string(repo.join("data/zk-public/roll-handles.json")).unwrap_or_else(|_| "{}".into());
    format!("{{\"ok\":true,\"face\":\"librarian\",\"wan\":\"handles only\",\"admit\":\"MCP gaia_admit_roll\",\"vault\":\"{}\",\"admitted\":[{}],\"catalog\":{}}}", esc(&dir.to_string_lossy()), items.join(","), catalog)
}
fn write_one(repo: &Path, handle: &str, kind: &str, material: &str) -> String {
    let mat = material.trim();
    if handle.is_empty() || mat.len() < 12 { return "{\"ok\":false,\"error\":\"short\"}".into(); }
    let dir = vault(repo); let _ = std::fs::create_dir_all(&dir);
    let id = handle.replace(['/', '\\', ' '], "_");
    let secret = dir.join(&id);
    if std::fs::write(&secret, mat).is_err() { return "{\"ok\":false,\"error\":\"vault write\"}".into(); }
    lock600(&secret);
    let envn = env_name(kind, handle);
    let envp = dir.join(format!("{id}.env")); let _ = std::fs::write(&envp, format!("{envn}={mat}\n")); lock600(&envp);
    let digest = fp(mat);
    let meta = format!("{{\"handle\":\"{}\",\"kind\":\"{}\",\"admitted\":true,\"fp\":\"{}\",\"env\":\"{envn}\"}}", esc(handle), esc(kind), digest);
    let mp = dir.join(format!("{id}.meta.json")); let _ = std::fs::write(&mp, &meta); lock600(&mp); meta
}
fn guess(line: &str) -> Option<(String, String)> {
    let t = line.trim().trim_matches('"');
    if t.len() < 12 || t.starts_with('#') { return None; }
    if let Some((h, m)) = t.split_once('=').or_else(|| t.split_once(':')) {
        let h = h.trim().trim_matches('"'); let m = m.trim().trim_matches('"');
        if m.len() >= 12 {
            let hl = h.to_ascii_lowercase();
            if hl.contains("cloudflare") || hl.contains("api token") || hl == "cf.dns" { return Some(("cf.dns".into(), m.into())); }
            if hl.contains("application key") || hl == "ovh.ak" { return Some(("ovh.ak".into(), m.into())); }
            if hl.contains("application secret") || hl == "ovh.as" { return Some(("ovh.as".into(), m.into())); }
            if hl.contains("consumer key") || hl == "ovh.ck" { return Some(("ovh.ck".into(), m.into())); }
            if hl.contains("hetzner") || hl.contains("hcloud") { return Some(("hetzner.token".into(), m.into())); }
            if hl.contains("vultr") { return Some(("vultr.api".into(), m.into())); }
            if hl.contains("digital") || hl.contains("droplet") || hl == "vps.do" || hl.ends_with(".do") { return Some(("vps.do".into(), m.into())); }
            if !h.contains(' ') { return Some((h.into(), m.into())); }
        }
    }
    if let Some(i) = t.find("dop_v1_") {
        let tok: String = t[i..].chars().take_while(|c| c.is_ascii_alphanumeric() || *c == '_').collect();
        if tok.len() >= 20 { return Some(("vps.do".into(), tok)); }
    }
    if t.chars().all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-') {
        if t.len() == 64 { return Some(("hetzner.token".into(), t.into())); }
        if t.len() >= 40 { return Some(("cf.dns".into(), t.into())); }
    }
    None
}
fn ingest_blob(repo: &Path, blob: &str) -> String {
    let mut out = Vec::new();
    if let Some(a) = blob.find("-----BEGIN ") {
        if let Some(e) = blob[a..].find("-----END ") {
            let n = blob[a + e..].find('\n').unwrap_or(blob.len() - a - e);
            out.push(write_one(repo, "vps.ssh", "ssh", blob[a..a + e + n].trim()));
        }
    }
    let mut pem = false; let mut pending: Option<&'static str> = None;
    for line in blob.lines() {
        if line.contains("BEGIN ") { pem = true; continue; }
        if line.contains("END ") { pem = false; continue; }
        if pem { continue; }
        let hl = line.trim().to_ascii_lowercase();
        pending = match hl.as_str() {
            "application key" => Some("ovh.ak"), "application secret" => Some("ovh.as"), "consumer key" => Some("ovh.ck"),
            "hetzner" | "hetzner token" | "hcloud token" => Some("hetzner.token"),
            "vultr" | "vultr api" | "vultr api key" => Some("vultr.api"),
            _ => { if let Some(h) = pending { out.push(write_one(repo, h, "roll", line.trim())); None } else { if let Some((h, m)) = guess(line) { out.push(write_one(repo, &h, "roll", &m)); } pending } }
        };
    }
    format!("{{\"ok\":true,\"ingested\":[{}]}}", out.join(","))
}
pub fn admit_roll(repo: &Path, body: &str, authed: bool) -> String {
    if !authed { return "{\"ok\":false,\"error\":\"agentic TRANS · MCP authed or loopback\"}".into(); }
    if let Some(blob) = str_field(body, "roll").or_else(|| str_field(body, "text")).or_else(|| str_field(body, "blob")) { return ingest_blob(repo, &blob); }
    let handle = str_field(body, "handle").unwrap_or_default();
    let material = str_field(body, "material").unwrap_or_default();
    if handle.is_empty() { ingest_blob(repo, &material) } else { format!("{{\"ok\":true,\"admitted\":{}}}", write_one(repo, &handle, &str_field(body, "kind").unwrap_or_else(|| "secret".into()), &material)) }
}
