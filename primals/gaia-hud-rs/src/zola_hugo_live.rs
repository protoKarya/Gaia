//! zola_hugo_live.rs — Live Zola (sporePrint) + Hugo/WateringHole + Tuebor/Clutch/Lansing Re-Renderer (<100 lines).

use crate::json_min::esc;
use crate::md_living::compile_zola_hugo_md;
use crate::petaltongue_live::{meta_primal_stamp, render_live_petal_banner};
use std::path::{Path, PathBuf};

fn find_md(base: &Path, sub: &str) -> Option<PathBuf> {
    let clean = sub.trim_matches('/');
    let cands = if clean.is_empty() {
        vec![base.join("_index.md"), base.join("README.md"), base.join("index.md")]
    } else {
        vec![base.join(format!("{clean}.md")), base.join(clean).join("_index.md"), base.join(clean).join("index.md"), base.join(clean).join("README.md")]
    };
    cands.into_iter().find(|p| p.is_file())
}

fn digest_flat_zola(dir: &Path, sub: &str) -> Option<(String, String)> {
    let p = if sub.is_empty() { dir.join("index.html") } else { dir.join(sub).join("index.html") };
    let raw = std::fs::read_to_string(p).ok()?;
    let title = raw.split("<title>").nth(1).and_then(|s| s.split("</title>").next()).unwrap_or("Sovereign Corpus").to_string();
    let body = raw.split("<main").nth(1).and_then(|s| s.find('>').map(|i| &s[i + 1..])).and_then(|s| s.split("</main>").next())
        .or_else(|| raw.split("<body").nth(1).and_then(|s| s.find('>').map(|i| &s[i + 1..])).and_then(|s| s.split("</body>").next()))
        .unwrap_or(&raw).to_string();
    Some((title, body))
}

fn list_section_links(dir: &Path, url_prefix: &str) -> (usize, String) {
    if url_prefix == "/wateringhole" || url_prefix == "/hugo" || url_prefix == "/zola" {
        let live = [
            ("HUD", "/senses"), ("ME", "/resume"), ("Anderson-QS", "/senses#anderson"),
            ("sporePrint", "https://sporeprint.primals.eco/"), ("nestgate", "https://nestgate.io/"), ("detroit", "https://detroit.primals.eco/"),
            ("specs", "/wateringhole/specs"), ("publications", "/wateringhole/publications"),
        ];
        let html: String = live.iter().map(|(l, h)| format!("<a class='grx-vbtn' href='{h}'>{l}</a>")).collect();
        return (live.len(), format!("<div class='phi-cluster' style='display:flex;flex-wrap:wrap;gap:6px;margin-top:12px'>{html}</div>"));
    }
    let Ok(rd) = std::fs::read_dir(dir) else { return (0, String::new()) };
    let mut entries: Vec<(String, String)> = Vec::new();
    for e in rd.flatten() {
        let (p, name) = (e.path(), e.file_name().to_string_lossy().into_owned());
        if name.starts_with('.') || name == "_index.md" || name == "css" || name == "js" || name == "index.html" { continue; }
        if p.is_dir() {
            if matches!(name.as_str(), "specs" | "publications" | "heads" | "science" | "lab" | "philosophy" | "methodology") {
                entries.push((format!("📁 {name}/"), format!("{url_prefix}/{name}")));
            }
        } else if let Some(stem) = name.strip_suffix(".md") { entries.push((format!("📄 {stem}"), format!("{url_prefix}/{stem}"))); }
    }
    entries.sort_by(|a, b| a.0.cmp(&b.0));
    let cnt = entries.len();
    let html: Vec<String> = entries.into_iter().take(12).map(|(lbl, href)| format!("<a class='grx-vbtn' href='{}'>{}</a>", esc(&href), esc(&lbl))).collect();
    (cnt, format!("<div class='phi-cluster' style='display:flex;flex-wrap:wrap;gap:6px;margin-top:12px'>{}</div>", html.join("")))
}

pub fn try_render_zola_or_hugo(repo: &Path, host: &str, path: &str) -> Option<String> {
    let clean = path.trim_matches('/');
    for site in ["tuebor", "clutch", "lansing", "detroit", "publicrecord"] {
        if host.starts_with(&format!("{site}.")) || clean == site || clean.starts_with(&format!("{site}/")) {
            let sub = clean.strip_prefix(site).unwrap_or(clean).trim_matches('/');
            let flat = repo.join("wateringHole").join(format!("{site}-flat"));
            let md_root = if site == "detroit" { repo.join("whitePaper/guerillaGorilla") } else { flat.clone() };
            let (title, mut body) = digest_flat_zola(&flat, sub).or_else(|| {
                find_md(&md_root, sub).and_then(|p| std::fs::read_to_string(p).ok()).map(|md| { let d = compile_zola_hugo_md(&md, site); (d.title, d.body_html) })
            }).unwrap_or_else(|| (format!("{site} · live long-form"), format!("<h1>{site}</h1><p>Wildcard focus · long-form · not the HUD GIS.</p>")));
            if matches!(site, "clutch" | "detroit") && !body.contains("investigation-graph") {
                body.push_str("<div id='investigation-graph' class='sn-box' style='min-height:72vh;margin-top:16px;border-color:#f87171'></div>");
            }
            let (sib_cnt, sibs) = list_section_links(&if sub.is_empty() { md_root.clone() } else { md_root.join(sub) }, &format!("/{site}{}", if sub.is_empty() { String::new() } else { format!("/{sub}") }));
            let (pt_ok, ls_ok, cr_ok) = meta_primal_stamp();
            let (_, svg) = render_live_petal_banner(&format!("flat-{site}"), &title, "ecology", 3.88, "Live Investigation Corpus", &[("Words", body.split_whitespace().count() as f64), ("Sections", sib_cnt as f64), ("Static HTML", 0.0)]);
            return Some(format!("<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{t} · Live petalTongue</title><link rel='stylesheet' href='/static/css/senses-redox.css?v=13'></head><body><div class='sn-angle'>∠</div><aside class='sn-left'><a href='https://hud.primals.eco/senses'>HUD</a><a href='https://sporeprint.primals.eco/'>spore</a><a href='https://detroit.primals.eco/'>detroit</a><a href='https://clutch.primals.eco/'>clutch</a><a href='https://nestgate.io/' rel='noopener'>nest</a></aside><header class='sn-top'><div class='sn-brand'><strong>🌸 {u} · LIVE LONG-FORM</strong><nav class='sn-links'><a href='https://hud.primals.eco/senses'>HUD</a><a href='https://clutch.primals.eco/'>Clutch</a><a href='https://detroit.primals.eco/'>Detroit</a><a href='https://tuebor.primals.eco/'>Tuebor</a><a href='https://sporeprint.primals.eco/'>SporePrint</a></nav></div><span class='sn-pill'>petalTongue:{pt_ok} · loamSpine:{ls_ok} · coralReef:{cr_ok}</span></header><main class='sn-wrap'><section class='sn-box'><div style='max-width:700px;margin-bottom:12px'>{svg}</div><div class='zh-body'>{body}</div>{sibs}</section></main><script src='/static/js/stereo-chiasm.js?v=13'></script><script src='/static/js/redox/clutch-graph.js?v=59'></script></body></html>", t = esc(&title), u = site.to_ascii_uppercase()));
        }
    }
    let (corpus, root_dir, rel, url_pref, domain) = if host.starts_with("sporeprint.") || clean == "sporeprint" || clean.starts_with("sporeprint/") || clean.starts_with("science/") || clean.starts_with("thesis") || clean.starts_with("technical/") || clean.starts_with("story/") {
        let sub = clean.strip_prefix("sporeprint").unwrap_or(clean).trim_matches('/');
        ("SporePrint Zola (Live Rust + petalTongue)", repo.join("sporePrint/content"), sub.to_string(), "/sporeprint", "physics")
    } else if clean == "zola" || clean.starts_with("zola/") || clean == "hugo" || clean.starts_with("hugo/") || clean == "wateringhole" || clean.starts_with("wateringhole/") || clean.starts_with("specs/") || clean.starts_with("publications/") || clean.starts_with("heads/") {
        let sub = clean.strip_prefix("wateringhole").or_else(|| clean.strip_prefix("hugo")).or_else(|| clean.strip_prefix("zola")).unwrap_or(clean).trim_matches('/');
        ("WateringHole Zola/Hugo (Live Rust + petalTongue)", repo.join("wateringHole"), sub.to_string(), "/wateringhole", "ecology")
    } else if host.starts_with("kevin.") || matches!(clean, "resume" | "cv" | "hire" | "portfolio" | "one-page" | "resume-short" | "resume-pdf" | "me" | "artisan" | "who") {
        let art = matches!(clean, "me" | "artisan" | "who" | "") || (host.starts_with("kevin.") && !matches!(clean, "resume" | "cv" | "hire" | "portfolio" | "one-page" | "resume-short" | "resume-pdf"));
        ("ME · artisan", repo.join("whitePaper/attsi/non-anon"), if art { "who_what_where_why" } else { "resume" }.into(), if art { "/me" } else { "/resume" }, "health")
    } else { return None; };
    let md_file = find_md(&root_dir, &rel);
    let dir_target = if rel.is_empty() { root_dir.clone() } else { root_dir.join(&rel) };
    if md_file.is_none() && !dir_target.is_dir() && !host.ends_with(".primals.eco") { return None; }
    let raw_md = md_file.as_ref().and_then(|p| std::fs::read_to_string(p).ok()).unwrap_or_else(|| format!("+++\ntitle = \"{corpus} · /{rel}\"\ndescription = \"Live-compiled index of sovereign Markdown & TOML sources — 0 static HTML files.\"\n+++\n\nSelect any living document below to compile it on demand via **petalTongue v1.7.0**."));
    let doc = compile_zola_hugo_md(&raw_md, &format!("{corpus} · /{rel}"));
    let (sib_cnt, mut sib_links) = list_section_links(&dir_target, &if rel.is_empty() { url_pref.to_string() } else { format!("{url_pref}/{rel}") });
    if domain == "health" {
        sib_links = "<div class='phi-hire'><a class='grx-vbtn active' href='/me'>✦ artisan ME</a><a class='grx-vbtn' href='/hire'>Hire CV</a><a class='grx-vbtn' href='mailto:eco.primal@pm.me?subject=Hire%20Kevin%20Mok'>✉ fund</a><a class='grx-vbtn' href='/senses#yellowstone'>♨ Yellowstone</a><a class='grx-vbtn' href='/paintings'>365</a><a class='grx-vbtn' href='/senses#anderson'>QS</a></div>".into();
    }
    if domain == "health" {
        return Some(format!("<!DOCTYPE html><html lang='en' data-face='human' data-phi='1'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{t}</title><link rel='stylesheet' href='/static/css/senses-redox.css?v=25'></head><body class='sn-pane'><div class='sn-angle'>P</div><aside class='sn-left'><a href='/senses' class='hot'>HUD</a><a href='/me'>me</a><a href='/hire'>hire</a><a href='/paintings'>365</a><a href='/senses#yellowstone'>YNP</a></aside><div class='sn-obtuse'>NP</div><header class='sn-top'><div class='sn-brand'><strong>✦ ME · attsi artisan</strong><nav class='sn-links'><a href='/me'>artisan</a><a href='/hire'>hire CV</a><a href='/paintings'>365</a><a href='/senses#yellowstone'>Yellowstone</a></nav></div><span class='sn-pill'>artisan longform · not the builder · φ</span></header><main class='sn-wrap phi-face'><article class='zh-body phi-major'>{b}</article><aside class='phi-minor'><canvas id='sn-psi' width='618' height='382' title='click: Anderson collapse'></canvas>{sib}</aside></main><script src='/static/js/redox/resume-phi.js?v=4'></script><script src='/static/js/redox/nest-trail.js?v=26'></script><script src='/static/js/stereo-chiasm.js?v=13'></script></body></html>", t = esc(&doc.title), b = doc.body_html, sib = sib_links));
    }
    let (pt_ok, ls_ok, cr_ok) = meta_primal_stamp();
    let (_, svg) = render_live_petal_banner(&format!("zh-{}", rel.replace('/', "-")), &doc.title, domain, 3.88, "Living Document Structure", &[("Words", doc.word_count as f64), ("Headings", doc.heading_count as f64), ("Siblings", sib_cnt as f64)]);
    Some(format!("<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{t} · {c}</title><link rel='stylesheet' href='/static/css/senses-redox.css?v=13'><style>.zh-body{{line-height:1.68;color:#dbe7f3;font-size:14px}}.zh-body h1,.zh-body h2,.zh-body h3{{color:#86efac;margin:18px 0 8px}}.zh-pre{{background:#050912;padding:12px;border-radius:8px;overflow-x:auto;border:1px solid #1e293b}}.zh-tbl{{width:100%;border-collapse:collapse;margin:10px 0}}.zh-tbl td{{border:1px solid #1e293b;padding:6px 8px;font-size:12.5px}}</style></head><body><div class='sn-angle'>∠</div><aside class='sn-left'><a href='https://hud.primals.eco/senses'>HUD</a><a href='https://sporeprint.primals.eco/' class='hot'>spore</a><a href='https://detroit.primals.eco/'>detroit</a><a href='https://nestgate.io/' rel='noopener'>nest</a></aside><header class='sn-top'><div class='sn-brand'><strong>🌸 {c}</strong><nav class='sn-links'><a href='https://hud.primals.eco/senses'>HUD GIS</a><a href='https://sporeprint.primals.eco/' class='hot'>SporePrint</a><a href='/wateringhole'>WateringHole (2189 .md)</a><a href='/tuebor'>Tuebor</a><a href='/clutch'>Clutch</a><a href='/lansing'>Lansing</a><a href='/paintings'>365 Art</a></nav></div><span class='sn-pill'>Engine:{eng} · petalTongue:{pt_ok} · loamSpine:{ls_ok} · coralReef:{cr_ok}</span></header><main class='sn-wrap'><section class='sn-box'><h3>{t} <span>{dt}</span></h3><p style='color:#94a3b8;font-size:12px'>{d}</p><div style='margin:10px 0;max-width:720px;background:#060c18;padding:6px;border-radius:10px'>{svg}</div><article class='zh-body'>{b}</article>{sib_links}</section></main><script src='/static/js/stereo-chiasm.js?v=13'></script></body></html>", t = esc(&doc.title), c = esc(corpus), eng = doc.engine, dt = esc(&doc.date), d = esc(&doc.description), b = doc.body_html))
}
