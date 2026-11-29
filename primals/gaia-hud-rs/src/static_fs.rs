//! static_fs.rs — Sovereign Non-HTML Asset Resolver (JS, CSS, PWA Manifest, 365 Paintings, Fonts/WASM) (<100 lines).

use std::path::{Path, PathBuf};

pub fn mime(p: &Path) -> &'static str {
    match p.extension().and_then(|e| e.to_str()).unwrap_or("").to_ascii_lowercase().as_str() {
        "js" | "mjs" => "application/javascript; charset=utf-8",
        "css" => "text/css; charset=utf-8",
        "webmanifest" => "application/manifest+json; charset=utf-8",
        "json" => "application/json; charset=utf-8",
        "svg" => "image/svg+xml",
        "png" => "image/png",
        "jpg" | "jpeg" => "image/jpeg",
        "webp" => "image/webp",
        "gif" => "image/gif",
        "ico" => "image/x-icon",
        "wasm" => "application/wasm",
        "xml" => "application/xml; charset=utf-8",
        "txt" => "text/plain; charset=utf-8",
        _ => "application/octet-stream",
    }
}

pub fn resolve_static(repo: &Path, path: &str) -> Option<PathBuf> {
    let clean = path.trim_start_matches('/');
    if clean.is_empty() || clean.contains("..") || clean.ends_with(".html") {
        return None;
    }
    if path == "/manifest.webmanifest" || path == "/manifest.json" {
        let p = repo.join("static/manifest.webmanifest");
        if p.is_file() { return Some(p); }
    }
    if let Some(fname) = clean.strip_prefix("paintings/") {
        if !fname.is_empty() && fname != "index.html" {
            for cand in [repo.join("paintings").join(fname), repo.join("data/paintings").join(fname), repo.join("static/paintings").join(fname)] {
                if cand.is_file() { return Some(cand); }
            }
        }
    }
    let sub = clean.strip_prefix("static/").unwrap_or(clean);
    for cand in [repo.join("static").join(sub), repo.join("hud/site/public").join(clean)] {
        if cand.is_file() {
            return Some(cand);
        }
    }
    None
}
