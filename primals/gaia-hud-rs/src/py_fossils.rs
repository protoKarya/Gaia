//! py_fossils.rs — eaten TEMP HUD python. Living depend is rust. TRANS JSON only.

use std::path::Path;

pub fn list(repo: &Path) -> String {
    let p = repo.join("data/organs/hud-py-fossils.json");
    match std::fs::read_to_string(&p) {
        Ok(raw) if raw.trim().starts_with('{') => raw,
        _ => "{\"ok\":true,\"eaten\":true,\"n\":0,\"depend\":\"gaia-hud-rs\"}".into(),
    }
}
