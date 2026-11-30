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

pub fn resolve_static(repo: &Path, path: &str, host: &str) -> Option<PathBuf> {
    let clean = path.trim_start_matches('/');
    if clean.is_empty() || clean.contains("..") || clean.ends_with(".html") { return None; }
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
    let mut roots: Vec<PathBuf> = vec![repo.join("static"), repo.join("hud/site/public")];
    if host.starts_with("detroit") || host.starts_with("publicrecord") {
        roots.splice(0..0, [repo.join("publicRecord/site/public"), repo.join("publicRecord/site/static")]);
    } else if host.starts_with("sporeprint") || host.starts_with("cogen") || host.starts_with("hypothesis") {
        roots.splice(0..0, [repo.join("sporePrint/public"), repo.join("sporePrint/static")]);
    } else if host.starts_with("tuebor") {
        roots.splice(0..0, [repo.join("tuebor/site/public"), repo.join("tuebor/site/static")]);
    } else {
        roots.extend([repo.join("publicRecord/site/public"), repo.join("publicRecord/site/static")]);
    }
    for root in roots {
        for cand in [root.join(sub), root.join(clean)] {
            if cand.is_file() { return Some(cand); }
        }
    }
    None
}
