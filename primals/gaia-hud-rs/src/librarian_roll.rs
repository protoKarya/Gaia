//! librarian_roll.rs — Inner-only admit. HUD sees handles+fp. Never echo material. (<100L)
use crate::json_min::{esc, str_field};
use std::path::Path;

fn vault(repo: &Path) -> std::path::PathBuf {
    if let Ok(p) = std::env::var("GAIA_LIBRARIAN_DIR") { return Path::new(&p).to_path_buf(); }
    let membrane = Path::new("/opt/membrane/credentials");
    if membrane.is_dir() { return membrane.to_path_buf(); }
    repo.join("runtime/librarian")
}

fn fp(s: &str) -> String {
    let mut h: u64 = 0xcbf29ce484222325;
    for b in s.bytes() { h ^= b as u64; h = h.wrapping_mul(0x100000001b3); }
    format!("{:012x}", h)
}

fn env_name(kind: &str, handle: &str) -> &'static str {
    let k = kind.to_ascii_lowercase();
    let h = handle.to_ascii_lowercase();
    if k.contains("cloud") || h.contains("cf") { "CF_API_TOKEN" }
    else if k.contains("ocean") || h.contains("do") || h.contains("vps") { "DIGITALOCEAN_TOKEN" }
    else { "GAIA_ROLL_SECRET" }
}

pub fn list_roll(repo: &Path) -> String {
    let dir = vault(repo);
    let mut items = Vec::new();
    if let Ok(rd) = std::fs::read_dir(&dir) {
        for e in rd.flatten() {
            let n = e.file_name().to_string_lossy().into_owned();
            if !n.ends_with(".meta.json") { continue; }
            if let Ok(raw) = std::fs::read_to_string(e.path()) { items.push(raw); }
        }
    }
    let catalog = std::fs::read_to_string(repo.join("data/zk-public/roll-handles.json")).unwrap_or_else(|_| "{}".into());
    format!("{{\"ok\":true,\"face\":\"librarian\",\"wan\":\"handles only\",\"admit\":\"loopback POST /api/roll\",\"vault\":\"{}\",\"admitted\":[{}],\"catalog\":{}}}",
        esc(&dir.to_string_lossy()), items.join(","), catalog)
}

fn write_one(repo: &Path, handle: &str, kind: &str, material: &str) -> String {
    let mat = material.trim();
    if handle.is_empty() || mat.len() < 12 { return "{\"ok\":false,\"error\":\"short\"}".into(); }
    let dir = vault(repo);
    let _ = std::fs::create_dir_all(&dir);
    let id = handle.replace(['/', '\\', ' '], "_");
    let secret_path = dir.join(&id);
    if std::fs::write(&secret_path, mat).is_err() { return "{\"ok\":false,\"error\":\"vault write\"}".into(); }
    #[cfg(unix)]
    { use std::os::unix::fs::PermissionsExt; let _ = std::fs::set_permissions(&secret_path, std::fs::Permissions::from_mode(0o600)); }
    let envn = env_name(kind, handle);
    let _ = std::fs::write(dir.join(format!("{id}.env")), format!("{envn}={mat}\n"));
    let digest = fp(mat);
    let meta = format!("{{\"handle\":\"{}\",\"kind\":\"{}\",\"admitted\":true,\"fp\":\"{}\",\"env\":\"{envn}\"}}", esc(handle), esc(kind), digest);
    let _ = std::fs::write(dir.join(format!("{id}.meta.json")), &meta);
    meta
}

fn guess(line: &str) -> Option<(String, String)> {
    let t = line.trim();
    if t.len() < 12 || t.starts_with('#') { return None; }
    if let Some((h, m)) = t.split_once('=') {
        if !h.contains(' ') && m.trim().len() >= 12 { return Some((h.trim().into(), m.trim().into())); }
    }
    if t.starts_with("dop_v1_") { return Some(("vps.do".into(), t.into())); }
    if t.starts_with("AGE-SECRET") { return Some(("age.master".into(), t.into())); }
    if t.chars().all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-') && t.len() >= 40 {
        return Some(("cf.dns".into(), t.into()));
    }
    None
}

fn ingest_blob(repo: &Path, blob: &str) -> String {
    let mut out = Vec::new();
    if blob.contains("BEGIN ") && blob.contains("PRIVATE KEY") {
        out.push(write_one(repo, "vps.ssh", "ssh", blob));
    }
    for line in blob.lines() {
        if let Some((h, m)) = guess(line) { out.push(write_one(repo, &h, "roll", &m)); }
    }
    format!("{{\"ok\":true,\"ingested\":[{}]}}", out.join(","))
}

pub fn admit_roll(repo: &Path, body: &str, authed: bool) -> String {
    if !authed { return "{\"ok\":false,\"error\":\"agentic TRANS · MCP authed or loopback\"}".into(); }
    if let Some(blob) = str_field(body, "roll").or_else(|| str_field(body, "text")).or_else(|| str_field(body, "blob")) {
        return ingest_blob(repo, &blob);
    }
    let handle = str_field(body, "handle").unwrap_or_default();
    let kind = str_field(body, "kind").unwrap_or_else(|| "secret".into());
    let material = str_field(body, "material").unwrap_or_default();
    if handle.is_empty() { return ingest_blob(repo, &material); }
    format!("{{\"ok\":true,\"admitted\":{}}}", write_one(repo, &handle, &kind, &material))
}
