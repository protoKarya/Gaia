//! seo_protocol.rs — Host-scoped lead-in. Each face's sitemap is THAT face. (<100L)

use crate::json_min::esc;
use std::path::Path;

pub fn canon(host: &str, path: &str) -> String {
    let h = if host.is_empty() || host.starts_with("127.") { "hud.primals.eco" } else { host.trim_start_matches("www.") };
    let p = { let x = if path.is_empty() || path == "/" { "/" } else { path }; if x.starts_with('/') { x.to_string() } else { format!("/{x}") } };
    format!("https://{h}{p}")
}

pub fn lead(host: &str, path: &str, title: &str, desc: &str) -> String {
    let url = canon(host, path);
    let d = if desc.is_empty() { title } else { desc };
    let nest = host.contains("nestgate");
    let one = !nest && (host == "primal.eco" || host.ends_with(".primal.eco"));
    let site = if nest { "nestgate.io" } else if one { "primal.eco" } else { "primals.eco" };
    let home = format!("https://{site}/");
    let (sib, _, _) = crate::mouth_pair::other(host);
    let llm = canon(host, "/llms.txt");
    format!(
        "<link rel='canonical' href='{url}'><link rel='me' href='{sib}'><link rel='describedby' type='text/plain' href='{llm}'>\
<meta name='robots' content='index,follow,max-image-preview:large'>\
<meta name='description' content='{}'>\
<meta property='og:type' content='website'><meta property='og:site_name' content='{site}'>\
<meta property='og:title' content='{}'><meta property='og:description' content='{}'>\
<meta property='og:url' content='{url}'>\
<meta name='twitter:card' content='summary'><meta name='twitter:title' content='{}'>\
{}",
        esc(d), esc(title), esc(d), esc(title), crate::mouth_pair::ld(host, &url, title, d, site, &home)
    )
}

pub fn robots(host: &str) -> String { crate::llms_door::robots(host) }

pub fn heart() -> String {
    for p in ["/opt/Gaia/data/zk-public/willis-live.json", "data/zk-public/willis-live.json"] { if let Ok(s) = std::fs::read_to_string(p) { if s.trim().starts_with('{') { return s.trim().to_string(); } } }
    "{\"ok\":true,\"origin\":\"golgiSydney\",\"port\":443,\"willis\":\"SYD+FSN+ATL+NRT\",\"faces_live\":4,\"faces_total\":5,\"live\":[\"golgiSydney\",\"golgiHetzner\",\"golgiVultrAtl\",\"golgiVultr\"],\"later\":[\"golgiBody\"],\"later_when\":\"OVH admit then extra A — never empty :443\",\"beat\":\"stale-if-error holds long-form while origin restarts\",\"gis\":\"no-store living instrument\"}".into()
}

pub fn indexnow_key(host: &str) -> &'static str {
    if host.contains("detroit") { "de552b8179f84854854cd2e02788a130" }
    else if host.contains("sporeprint") || host.contains("cogen") || host.contains("hypothesis") { "0CB4A351F4F113D99E0E1970B2AA29A6" }
    else if host.contains("signal") { "e90c296af5c34deeabf37676d310337b" }
    else if host.contains("tuebor") { "f30f6e41e4354a6db678aa4790c57288" }
    else if host.ends_with("nestgate.io") { "b8e41c0a7d2f4e9c8a1b6d5f3c2e0a79" }
    else { "dc933adf625c4dea96d5ed21dc6b399b" }
}

pub fn indexnow_file(host: &str, path: &str) -> Option<String> {
    let key = indexnow_key(host); let p = path.trim_start_matches('/');
    if p.eq_ignore_ascii_case("indexnow-key.txt") || p.eq_ignore_ascii_case(&format!("{key}.txt")) { Some(key.into()) } else { None }
}

fn loc(url: &str, pri: &str) -> String {
    format!("<url><loc>{}</loc><changefreq>hourly</changefreq><priority>{pri}</priority></url>\n", esc(url))
}

pub fn seo_json(host: &str) -> String {
    let h = host.trim_start_matches("www.");
    let gsc = if h.ends_with("nestgate.io") { "https://nestgate.io/" } else if h == "primal.eco" || h.ends_with(".primal.eco") { "sc-domain:primal.eco" } else { "sc-domain:primals.eco" };
    format!("{{\"ok\":true,\"host\":\"{}\",\"gsc\":\"{gsc}\",\"sitemap\":\"{}\",\"llms\":\"{}\",\"robots\":\"{}\",\"indexnow\":\"{}\",\"doors\":\"host-scoped · open to humans and agents\"}}", esc(h), canon(h, "/sitemap.xml"), canon(h, "/llms.txt"), canon(h, "/robots.txt"), indexnow_key(h))
}

pub fn sitemap(host: &str, repo: &Path) -> String {
    let h = host.trim_start_matches("www.");
    let mut out = String::from("<?xml version=\"1.0\" encoding=\"UTF-8\"?><urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n");
    let urls: &[(&str, &str)] = if h == "hud.nestgate.io" {
        &[("https://hud.nestgate.io/", "1.0"), ("https://hud.nestgate.io/rss", "0.9")]
    } else if h == "gaia.nestgate.io" { &[("https://gaia.nestgate.io/", "1.0")]
    } else if h == "primal.eco" || h.ends_with(".primal.eco") { &[("https://primal.eco/", "1.0"), ("https://primal.eco/stonehenge", "0.9"), ("https://primal.eco/rapanui", "0.9"), ("https://primal.eco/moon", "0.8"), ("https://primal.eco/hubble", "0.8")]
    } else if h.ends_with("nestgate.io") {
        &[("https://nestgate.io/", "1.0"), ("https://nestgate.io/rss", "0.8")]
    } else if h.starts_with("detroit") || h.starts_with("publicrecord") || h.starts_with("clutch") {
        &[("https://detroit.primals.eco/", "1.0"), ("https://detroit.primals.eco/network/", "0.9"), ("https://detroit.primals.eco/analysis/", "0.9"), ("https://detroit.primals.eco/evidence/", "0.9"), ("https://detroit.primals.eco/timeline/", "0.8"), ("https://detroit.primals.eco/sources/", "0.8"), ("https://detroit.primals.eco/validate/", "0.8"), ("https://detroit.primals.eco/legal/", "0.7"), ("https://clutch.primals.eco/", "0.8")]
    } else if h.starts_with("tuebor") { &[("https://tuebor.primals.eco/", "1.0")]
    } else if h.starts_with("spore") || h.starts_with("cogen") || h.starts_with("hypothesis") || h.starts_with("thesis") || h.starts_with("kantheosis") || h.starts_with("philosophy") || h.starts_with("knome") {
        &[("https://sporeprint.primals.eco/", "1.0"), ("https://sporeprint.primals.eco/philosophy/", "0.9"), ("https://thesis.primals.eco/", "0.9"), ("https://kantheosis.primals.eco/", "0.9"), ("https://sporeprint.primals.eco/cogen/", "0.8"), ("https://hypothesis.primals.eco/", "0.8"), ("https://kevin.primals.eco/", "0.8")]
    } else {
        &[("https://kevin.primals.eco/", "1.0"), ("https://me.primals.eco/", "0.9"), ("https://hud.primals.eco/senses", "1.0"), ("https://primals.eco/", "1.0"), ("https://reedit.primals.eco/", "0.9"), ("https://sporeprint.primals.eco/", "0.9"), ("https://thesis.primals.eco/", "0.8"), ("https://kantheosis.primals.eco/", "0.8"), ("https://detroit.primals.eco/", "0.8"), ("https://hud.primals.eco/senses#watering", "0.8"), ("https://water.primals.eco/", "0.7"), ("https://kenshi.primals.eco/", "0.7"), ("https://gorilla.primals.eco/", "0.7")]
    };
    for (u, p) in urls { out.push_str(&loc(u, p)); }
    out.push_str(&loc(&canon(h, "/"), "0.8"));
    out.push_str(&loc(&canon(h, "/llms.txt"), "0.7"));
    if h.starts_with("detroit") {
        if let Ok(rd) = std::fs::read_dir(repo.join("publicRecord/site/content/analysis")) {
            let mut n = 0usize;
            for e in rd.flatten() {
                let name = e.file_name().to_string_lossy().into_owned();
                if n < 36 && name.ends_with(".md") && !name.starts_with('_') {
                    out.push_str(&loc(&format!("https://detroit.primals.eco/analysis/{}", name.trim_end_matches(".md")), "0.6")); n += 1;
                }
            }
        }
    }
    out.push_str("</urlset>");
    out
}
