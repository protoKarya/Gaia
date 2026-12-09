//! webb_walk.rs — esotericWebb walks remaining worn HUD paths. Living doors, never restore HTML.

use crate::json_min::esc;
use std::path::Path;

pub fn json(repo: &Path, _slug: &str) -> String {
    std::fs::read_to_string(repo.join("data/organs/webb-worn.json")).unwrap_or_else(|_| "{\"ok\":false,\"engine\":\"esotericWebb\"}".into())
}

fn field<'a>(blob: &'a str, slug: &str, k: &str) -> &'a str {
    let needle = format!("\"{slug}\":");
    let Some(i) = blob.find(&needle) else { return "" };
    let rest = &blob[i..];
    let pat = format!("\"{k}\":");
    let Some(j) = rest.find(&pat) else { return "" };
    rest[j + pat.len()..].trim_start().trim_start_matches('"').split('"').next().unwrap_or("")
}

fn hub(atlas: &str) -> String {
    let mut doors = String::new();
    for line in atlas.lines() {
        let t = line.trim();
        if !t.contains("\"live\":") { continue; }
        let slug = t.trim_start_matches('"').split('"').next().unwrap_or("");
        if slug.is_empty() { continue; }
        let label = field(atlas, slug, "label");
        doors.push_str(&format!("<a class='grx-vbtn' href='/{s}'>{l}</a>", s = esc(slug), l = esc(if label.is_empty() { slug } else { label })));
    }
    format!(
        "<!DOCTYPE html><html lang='en' data-face='human'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>esotericWebb · walk worn mesh</title><link rel='stylesheet' href='/static/css/senses-redox.css?v=26'></head>\
<body class='sn-pane'><aside class='sn-left'><a href='/senses'>HUD</a><a href='/me'>me</a><a href='/hire'>hire</a></aside>\
<header class='sn-top'><div class='sn-brand'><strong>🕸 esotericWebb</strong></div><span class='sn-pill'>gaia_homestead · worn paths</span></header>\
<main class='sn-wrap'><section class='phi-card'><h1>Walk the remaining mesh</h1><p>Crushed HTML trails become webb rooms. Living rust doors, never restored fossils.</p>\
<div class='phi-hire'>{doors}</div></section></main><script src='/static/js/redox/emitted/tube-feet.js?v=1'></script></body></html>"
    )
}

pub fn render(repo: &Path, path: &str) -> Option<String> {
    let slug = path.trim_matches('/').trim_end_matches(".html");
    if slug.is_empty() || slug.starts_with("api/") || slug.starts_with("static/") {
        return None;
    }
    let atlas = std::fs::read_to_string(repo.join("data/organs/webb-worn.json")).ok()?;
    // Full-site prove-trio self walker (AI + human) — supersedes worn-only hub for these faces.
    if crate::self_walk::is_face(slug) {
        return Some(crate::self_walk::page());
    }
    if matches!(slug, "walk-worn" | "webb-worn" | "worn") {
        return Some(hub(&atlas));
    }
    if matches!(slug, "browse" | "sovereign-browse" | "sovereignbrowse" | "membrane-browser") {
        return Some(
            "<!DOCTYPE html><html lang='en' data-face='browse'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>sovereign browse · LAN ⟂ WAN ⟂ local</title><link rel='stylesheet' href='/static/css/senses-redox.css?v=27'></head>\
<body class='sn-pane'><header class='sn-top'><div class='sn-brand'><strong>SOVEREIGN BROWSE</strong>\
<nav class='sn-links'><a href='/senses'>HUD</a><a href='/api/browse'>mirrors</a><a href='/browse/compare'>compare pods</a><a href='/as/footprint.primal.eco/'>footPrint</a>\
<a href='https://hud.primals.eco/browse'>WAN ↗</a></nav></div><span class='sn-pill'>membrane browser · not Blink day-one</span></header>\
<main class='sn-wrap'><div id='sn-sovereign-browse'></div></main>\
<script src='/static/js/redox/emitted/sovereign-browse.js?v=2'></script></body></html>".into(),
        );
    }
    if matches!(slug, "browse/compare" | "compare" | "pods" | "render-pods") {
        return Some(
            "<!DOCTYPE html><html lang='en' data-face='browse'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>render pods · Chromium ⟂ Mozilla</title><link rel='stylesheet' href='/static/css/senses-redox.css?v=27'></head>\
<body class='sn-pane'><header class='sn-top'><div class='sn-brand'><strong>COMPARE PODS</strong>\
<nav class='sn-links'><a href='/browse'>browse</a><a href='/senses'>HUD</a></nav></div>\
<span class='sn-pill'>scaffolds · ungoogled Chromium · Firefox</span></header>\
<main class='sn-wrap'><article class='zh-body'><h1>Chromium scaffold ⟂ Mozilla scaffold</h1>\
<p>Gaia membrane owns the walk. Engines are ribs. Same URL through both — compare layout, GIS, CSP.</p>\
<p><b>Law:</b> open Chromium / WebView2 / Firefox embeds only — no DRM jailbreaks.</p>\
<ol><li>Membrane pore: <a class='grx-vbtn' href='/browse'>/browse</a></li>\
<li>Chromium pod: open same <code>/as/…</code> URL in Edge/WebView2 or ungoogled-chromium</li>\
<li>Mozilla pod: open same URL in Firefox</li></ol>\
<p>Handoff: <code>wateringHole/handoffs/SOVEREIGN_RENDER_PODS_CHROMIUM_MOZILLA_2026-12-03.md</code></p>\
<div id='sn-sovereign-browse'></div></article></main>\
<script src='/static/js/redox/emitted/sovereign-browse.js?v=2'></script></body></html>".into(),
        );
    }
    let live = field(&atlas, slug, "live");
    let room = field(&atlas, slug, "room");
    let label = field(&atlas, slug, "label");
    if live.is_empty() {
        return None;
    }
    Some(format!(
        "<!DOCTYPE html><html lang='en' data-face='human'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>esotericWebb · {l}</title><link rel='stylesheet' href='/static/css/senses-redox.css?v=26'></head>\
<body class='sn-pane'><aside class='sn-left'><a href='/senses'>HUD</a><a href='/me'>me</a><a href='/hire'>hire</a></aside>\
<header class='sn-top'><div class='sn-brand'><strong>🕸 esotericWebb · worn path</strong></div><span class='sn-pill'>gaia_homestead · {r}</span></header>\
<main class='sn-wrap'><section class='phi-card'><h1>/{s}</h1><p>This was a crushed HTML trail. esotericWebb walks it as a room, not a fossil.</p>\
<p>Room <b>{r}</b> · {l}</p>\
<div class='phi-hire'><a class='grx-vbtn active' href='{h}'>Walk living door</a>\
<a class='grx-vbtn' href='/me'>artisan ME</a><a class='grx-vbtn' href='/senses#yellowstone'>Yellowstone</a>\
<a class='grx-vbtn' href='/encounter?from=/{s}'>catch &amp; release</a></div></section></main><script src='/static/js/redox/emitted/tube-feet.js?v=1'></script></body></html>",
        s = esc(slug), l = esc(if label.is_empty() { slug } else { label }), r = esc(if room.is_empty() { "worn_mesh" } else { room }), h = esc(live)
    ))
}
