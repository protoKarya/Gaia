//! seo_protocol.rs — Stable lead-in for searchers. Canonical, OG, JSON-LD, robots, sitemap. Regenerates live. (<100L)

use crate::json_min::esc;
use std::path::Path;

pub fn canon(host: &str, path: &str) -> String {
    let h = if host.is_empty() || host.starts_with("127.") { "hud.primals.eco" } else { host };
    let p = if path.is_empty() || path == "/" { "/" } else { path };
    let p = if p.starts_with('/') { p.to_string() } else { format!("/{p}") };
    format!("https://{h}{p}")
}

pub fn lead(host: &str, path: &str, title: &str, desc: &str) -> String {
    let url = canon(host, path);
    let d = if desc.is_empty() { title } else { desc };
    format!(
        "<link rel='canonical' href='{url}'>\
<meta name='robots' content='index,follow,max-image-preview:large'>\
<meta name='description' content='{}'>\
<meta property='og:type' content='website'><meta property='og:site_name' content='primals.eco'>\
<meta property='og:title' content='{}'><meta property='og:description' content='{}'>\
<meta property='og:url' content='{url}'>\
<meta name='twitter:card' content='summary'><meta name='twitter:title' content='{}'>\
<script type='application/ld+json'>{{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"{}\",\"url\":\"{url}\",\"description\":\"{}\",\"isPartOf\":{{\"@type\":\"WebSite\",\"name\":\"Gaia / primals.eco\",\"url\":\"https://primals.eco/\"}}}}</script>",
        esc(d), esc(title), esc(d), esc(title), esc(title), esc(d)
    )
}

pub fn robots(host: &str) -> String {
    let sm = canon(host, "/sitemap.xml");
    format!("User-agent: *\nAllow: /\nSitemap: {sm}\nSitemap: https://hud.primals.eco/sitemap.xml\nSitemap: https://primals.eco/sitemap.xml\nSitemap: https://nestgate.io/sitemap.xml\n")
}

pub fn heart() -> String {
    "{\"ok\":true,\"origin\":\"golgiSydney\",\"port\":80,\"faces_live\":1,\"faces_total\":5,\"later\":[\"golgiBody\",\"golgiHetzner\",\"golgiVultrAtl\",\"golgiVultr\"],\"later_when\":\"same plasmid then extra A — never empty boxes\",\"beat\":\"stale-if-error holds long-form while origin restarts\",\"gis\":\"no-store living instrument\"}".into()
}

fn loc(url: &str, pri: &str) -> String {
    format!("<url><loc>{}</loc><changefreq>hourly</changefreq><priority>{pri}</priority></url>\n", esc(url))
}

pub fn sitemap(host: &str, repo: &Path) -> String {
    let mut out = String::from("<?xml version=\"1.0\" encoding=\"UTF-8\"?><urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n");
    for (u, p) in [
        ("https://hud.primals.eco/senses", "1.0"),
        ("https://hud.primals.eco/senses#hypothesis", "0.9"),
        ("https://hypothesis.primals.eco/", "0.9"),
        ("https://sporeprint.primals.eco/", "0.9"),
        ("https://detroit.primals.eco/", "1.0"),
        ("https://detroit.primals.eco/network/", "0.9"),
        ("https://detroit.primals.eco/analysis/", "0.9"),
        ("https://detroit.primals.eco/evidence/", "0.9"),
        ("https://detroit.primals.eco/timeline/", "0.8"),
        ("https://detroit.primals.eco/sources/", "0.8"),
        ("https://detroit.primals.eco/validate/", "0.8"),
        ("https://detroit.primals.eco/legal/", "0.7"),
        ("https://gorilla.primals.eco/", "0.7"),
        ("https://clutch.primals.eco/", "0.8"),
        ("https://cogen.primals.eco/", "0.8"),
        ("https://cogen.primals.eco/EPITOPE_SORT_COMPRESSION", "0.8"),
        ("https://kevin.primals.eco/", "0.8"),
        ("https://water.primals.eco/", "0.7"),
        ("https://wiki.primals.eco/", "0.7"),
        ("https://anderson.primals.eco/", "0.7"),
        ("https://nestgate.io/", "0.9"),
        ("https://nestgate.io/rss", "0.6"),
        ("https://primals.eco/", "1.0"),
    ] { out.push_str(&loc(u, p)); }
    out.push_str(&loc(&canon(host, "/"), "0.8"));
    if let Ok(rd) = std::fs::read_dir(repo.join("data/organs")) {
        let mut n = 0usize;
        for e in rd.flatten() {
            if n >= 24 { break; }
            let name = e.file_name().to_string_lossy().into_owned();
            if let Some(stem) = name.strip_suffix(".json") {
                if stem.starts_with('_') || stem == "webb-worn" { continue; }
                out.push_str(&loc(&format!("https://hud.primals.eco/{stem}"), "0.5"));
                n += 1;
            }
        }
    }
    out.push_str("</urlset>");
    out
}
