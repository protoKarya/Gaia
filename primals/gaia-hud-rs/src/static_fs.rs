//! static_fs.rs — Sovereign Non-HTML Asset Resolver (JS, CSS, PWA Manifest, 365 Paintings, Fonts/WASM) (<100 lines).

use std::path::{Path, PathBuf};

/// Content type for a path that did not resolve to a file.
/// Script, style, and data extensions stay their own types so a miss cannot
/// be returned as an HTML document. Ordinary pages return None and use the
/// unmapped-page response instead.
pub fn missing_asset_mime(path: &str) -> Option<&'static str> {
    let path = path.split('?').next().unwrap_or(path);
    let name = path.rsplit('/').next().unwrap_or(path);
    let ext = name.rsplit_once('.')?.1;
    if ext.is_empty() || ext.len() > 12 { return None; }
    let ext = ext.to_ascii_lowercase();
    Some(match ext.as_str() {
        "js" | "mjs" => "application/javascript; charset=utf-8",
        "css" => "text/css; charset=utf-8",
        "json" | "geojson" | "webmanifest" | "map" => "application/json; charset=utf-8",
        "wasm" => "application/wasm",
        "svg" => "image/svg+xml",
        "png" => "image/png",
        "jpg" | "jpeg" => "image/jpeg",
        "webp" => "image/webp",
        "gif" => "image/gif",
        "ico" => "image/x-icon",
        "woff" => "font/woff",
        "woff2" => "font/woff2",
        "ttf" => "font/ttf",
        "html" | "htm" if path.starts_with("/static/") => "text/html; charset=utf-8",
        _ => return None,
    })
}

pub fn mime(p: &Path) -> &'static str {
    match p.extension().and_then(|e| e.to_str()).unwrap_or("").to_ascii_lowercase().as_str() {
        "js" | "mjs" => "application/javascript; charset=utf-8",
        "css" => "text/css; charset=utf-8",
        "webmanifest" => "application/manifest+json; charset=utf-8",
        "json" | "geojson" => "application/json; charset=utf-8",
        "svg" => "image/svg+xml",
        "png" => "image/png",
        "jpg" | "jpeg" => "image/jpeg",
        "webp" => "image/webp",
        "gif" => "image/gif",
        "ico" => "image/x-icon",
        "wasm" => "application/wasm",
        "xml" => "application/xml; charset=utf-8",
        "txt" => "text/plain; charset=utf-8",
        "htm" | "html" => "text/html; charset=utf-8",
        _ => "application/octet-stream",
    }
}

fn allow_static_html(clean: &str) -> bool {
    // Living shells own most HTML; Taxus Site Tree + nestgate face are static exceptions.
    clean == "static/nestgate.html"
        || clean == "nestgate.html"
        || clean.starts_with("static/site/")
}

pub fn resolve_static(repo: &Path, path: &str, host: &str) -> Option<PathBuf> {
    let clean = path.trim_start_matches('/').trim_end_matches('/');
    if clean.is_empty() || clean.contains("..") { return None; }
    // Allow Klein face HTML as a static asset; other HTML stays living-rendered.
    // Taxus Site Tree lives under /static/site/ (browsable mesh index).
    if clean.ends_with(".html") && !allow_static_html(clean) {
        return None;
    }
    if path == "/manifest.webmanifest" || path == "/manifest.json" {
        let p = repo.join("static/manifest.webmanifest");
        if p.is_file() { return Some(p); }
    }
    // GAIA@HOME + lithosphere plates live under /data — serve from repo/data (and static/data mirror)
    if let Some(rest) = clean.strip_prefix("data/") {
        if !rest.is_empty() {
            for cand in [repo.join("data").join(rest), repo.join("static/data").join(rest)] {
                if cand.is_file() { return Some(cand); }
            }
        }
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
    } else if host.starts_with("footprint") {
        roots.splice(0..0, [repo.join("gardens/proto/footPrint/dist/client"), repo.join("gardens/proto/footPrint/public")]);
    } else {
        roots.extend([repo.join("publicRecord/site/public"), repo.join("publicRecord/site/static")]);
    }
    for root in roots {
        for cand in [root.join(sub), root.join(clean)] {
            if cand.is_file() {
                return Some(cand);
            }
            // Taxus / Hugo-style directory indexes under /static/site/
            // Note: clip_path strips index.html → /static/site (no trailing slash).
            let under_site = sub == "site"
                || sub.starts_with("site/")
                || clean == "static/site"
                || clean.starts_with("static/site/");
            if under_site {
                let idx = if cand.extension().is_none() {
                    cand.join("index.html")
                } else {
                    continue;
                };
                if idx.is_file() {
                    return Some(idx);
                }
            }
        }
    }
    None
}

#[cfg(test)]
mod tests {
    use super::missing_asset_mime;

    #[test]
    fn a_missing_script_stays_javascript() {
        assert_eq!(
            missing_asset_mime("/static/does-not-exist-s42.js"),
            Some("application/javascript; charset=utf-8")
        );
    }

    #[test]
    fn a_missing_static_page_stays_html() {
        assert_eq!(missing_asset_mime("/static/ltee.html"), Some("text/html; charset=utf-8"));
    }

    #[test]
    fn an_organ_path_is_not_an_asset_miss() {
        assert_eq!(missing_asset_mime("/gonzales"), None);
        assert_eq!(missing_asset_mime("/ltee"), None);
    }
}
