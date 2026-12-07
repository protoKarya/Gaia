//! pi_veil.rs — eaten runtime/_veil.pi · keyed visitor veil · no bare IPs on WAN (<80L)
use std::collections::hash_map::DefaultHasher;
use std::hash::{Hash, Hasher};
use std::path::Path;

fn key_bytes() -> Vec<u8> {
    let home = std::env::var("HOME").unwrap_or_else(|_| "/home/eastgate".into());
    let p = std::env::var("GAIA_VEIL_KEY_FILE").unwrap_or_else(|_| format!("{home}/.config/gaia/veil.key"));
    std::fs::read(&p).unwrap_or_else(|_| b"run-only-veil-key-not-persistent".to_vec())
}

fn is_global(ip: &str) -> bool {
    let s = ip.trim().trim_matches(|c| c == '[' || c == ']').split('%').next().unwrap_or("");
    // house / loopback pass through — never veil LAN in chrome either (π seats elsewhere)
    if s.starts_with("192.168.") || s.starts_with("10.") || s.starts_with("127.") || s == "::1" || s.starts_with("fc") || s.starts_with("fd") {
        return false;
    }
    s.contains('.') || s.contains(':')
}

fn veil_hex(key: &[u8], s: &str) -> String {
    let mut h = DefaultHasher::new();
    key.hash(&mut h);
    s.hash(&mut h);
    format!("{:08x}", (h.finish() as u32))
}

pub fn veil_ip(ip: &str) -> String {
    if !is_global(ip) {
        return ip.to_string();
    }
    let h = veil_hex(&key_bytes(), ip.trim());
    format!("π.{}.{}.{}.{}", &h[0..2], &h[2..4], &h[4..6], &h[6..8])
}

pub fn json(repo: &Path) -> String {
    let home = std::env::var("HOME").unwrap_or_else(|_| "/home/eastgate".into());
    let key_path = std::env::var("GAIA_VEIL_KEY_FILE").unwrap_or_else(|_| format!("{home}/.config/gaia/veil.key"));
    let key_ok = Path::new(&key_path).is_file();
    let demo_out = veil_ip("203.0.113.9");
    let demo_house = veil_ip("192.168.4.248");
    let _ = repo; // keyed veil is env/home — repo not required
    format!(
        "{{\"ok\":true,\"organ\":\"pi-veil\",\"legacy\":\"runtime/_veil.pi\",\"redox\":\"gaia-hud-rs/pi_veil.rs\",\"eaten\":true,\
\"law\":\"outside address → keyed veil · house address unchanged · never bare WAN IP in logs\",\
\"key_present\":{key_ok},\"demo\":{{\"outside\":\"{demo_out}\",\"house\":\"{demo_house}\"}},\
\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python _veil\"}}"
    )
}
