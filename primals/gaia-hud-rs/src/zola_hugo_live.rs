//! zola_hugo_live.rs — Live Zola (sporePrint) + Hugo/WateringHole + Tuebor/Clutch/Lansing Re-Renderer (<100 lines).

use crate::json_min::esc; use crate::living_shells::THRU; use crate::md_living::compile_zola_hugo_md;
use crate::petaltongue_live::{meta_primal_stamp, render_live_petal_banner}; use std::path::{Path, PathBuf};

fn find_md(base: &Path, sub: &str) -> Option<PathBuf> {
    let c = sub.trim_matches('/');
    let v = vec![base.join(if c.is_empty() { "_index.md".into() } else { format!("{c}.md") }), base.join("README.md"), base.join(c).join("_index.md"), base.join(c).join("README.md"), base.join("index.md")];
    v.into_iter().find(|p| p.is_file())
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
    let parent = if url_prefix.is_empty() { "/" } else { url_prefix };
    let Ok(rd) = std::fs::read_dir(dir) else { return (1, format!("<div class='phi-cluster'><a class='grx-vbtn' href='{parent}'>⬆ parent</a></div>")) };
    let mut entries: Vec<(String, String)> = Vec::new();
    for e in rd.flatten() {
        let (p, name) = (e.path(), e.file_name().to_string_lossy().into_owned());
        if name.starts_with('.') || name == "_index.md" || name == "css" || name == "js" || name == "index.html" { continue; }
        if p.is_dir() {
            if matches!(name.as_str(), "specs" | "publications" | "heads" | "science" | "lab" | "philosophy" | "methodology" | "cogen" | "hypothesis" | "thesis" | "technical" | "story" | "glossary" | "architecture" | "filings" | "operations" | "analysis" | "network" | "evidence" | "timeline" | "sources" | "validate" | "legal" | "coverage" | "about" | "books" | "path" | "signal" | "open-letters" | "braid" | "desk" | "explore" | "investigate" | "map" | "membrane" | "people" | "synthesis") {
                entries.push((format!("📁 {name}/"), format!("{url_prefix}/{name}")));
            }
        } else if let Some(stem) = name.strip_suffix(".md") { entries.push((format!("📄 {stem}"), format!("{url_prefix}/{stem}"))); }
    }
    entries.sort_by(|a, b| a.0.cmp(&b.0));
    let cnt = entries.len();
    let html: Vec<String> = entries.into_iter().take(80).map(|(lbl, href)| format!("<a class='grx-vbtn' href='{}'>{}</a>", esc(&href), esc(&lbl))).collect();
    let body = if cnt >= 2 { html.join("") } else { format!("<a class='grx-vbtn' href='{parent}'>⬆ parent</a>{}", html.join("")) };
    (if cnt >= 2 { cnt } else { cnt + 1 }, format!("<div class='phi-cluster'>{body}</div>"))
}
fn sib_of(base: &Path, sub: &str, pref: &str) -> (usize, String) { let here = if sub.is_empty() { base.to_path_buf() } else { base.join(sub) }; let dir = if here.is_dir() { here } else { here.parent().map(|p| p.to_path_buf()).unwrap_or_else(|| base.to_path_buf()) }; let rel = dir.strip_prefix(base).ok().and_then(|p| p.to_str()).unwrap_or(""); list_section_links(&dir, &if rel.is_empty() { pref.into() } else { format!("{pref}/{rel}") }) }

pub fn try_render_zola_or_hugo(repo: &Path, host: &str, path: &str) -> Option<String> {
    let clean = path.trim_matches('/');
    for site in ["tuebor", "clutch", "lansing", "detroit", "publicrecord", "gorilla"] {
        if host.starts_with(&format!("{site}.")) || clean == site || clean.starts_with(&format!("{site}/")) {
            let sub = clean.strip_prefix(site).unwrap_or(clean).trim_matches('/');
            let det = matches!(site, "detroit" | "publicrecord");
            let flat = repo.join("wateringHole").join(format!("{site}-flat"));
            let md_root = if det { repo.join("publicRecord/site/content") } else if site == "tuebor" { repo.join("tuebor/site/content") } else if site == "gorilla" { repo.join("whitePaper/guerillaGorilla") } else { flat.clone() };
            let host_pref = if host.starts_with(&format!("{site}.")) { String::new() } else { format!("/{site}") };
            let (_sib_cnt, sibs) = sib_of(&md_root, sub, &host_pref);
            let (mut title, mut body) = find_md(&md_root, sub).and_then(|p| std::fs::read_to_string(p).ok()).map(|md| { let d = compile_zola_hugo_md(&md, site); (d.title, d.body_html) }).filter(|(_, b)| !b.trim().is_empty()).or_else(|| digest_flat_zola(&flat, sub)).unwrap_or_else(|| (format!("{site} · live long-form"), format!("<h1>{site}</h1><p>Wildcard focus · long-form · not the HUD GIS.</p>")));
            if det && sub.is_empty() { title = "Cash for Kids 2: A Public Record".into(); }
            let focus = if det { "detroit public triad · SEO landing · Cash for Kids 2" } else if site == "tuebor" { "petalTongue Zola · TUEBOR · the buckler · WIDE defense" } else if site == "gorilla" { "guerillaGorilla · methodology · not the Detroit record" } else { "wildcard long-form · not the HUD GIS" };
            if body.trim().is_empty() { body = format!("<p class='text-muted'>{focus}</p><p>9 convictions. 9 judges. $4.9M public funding. Walk the sections.</p>"); }
            if det {
                // Prefer painted public HTML article body when present; always triad chrome.
                if let Some(h) = crate::corpus_paint::read_public(&repo.join("publicRecord/site/public"), sub) {
                    if let Some(art) = h.split("<article").nth(1).and_then(|s| s.find('>').map(|i| &s[i+1..])).and_then(|s| s.split("</article>").next()) {
                        body = art.to_string();
                    } else if let Some(main) = h.split("<main").nth(1).and_then(|s| s.find('>').map(|i| &s[i+1..])).and_then(|s| s.split("</main>").next()) {
                        body = main.to_string();
                    }
                }
                let s = crate::seo_protocol::lead(host, path, &title, focus);
                return Some(format!("<!DOCTYPE html><html lang='en' data-face='detroit' data-triad='public' data-phi='1'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{t}</title>{s}<link rel='stylesheet' href='/static/css/senses-redox.css?v=30'><link rel='stylesheet' href='/static/css/corpus-paint.css?v=84'><style>#sn-triad{{position:sticky;top:0;z-index:40;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 12px;margin:0 0 10px;border:1px solid #f8717166;border-radius:10px;background:#071018ee;font:11px/1.3 ui-monospace,monospace}}#sn-triad a{{color:#86efac;text-decoration:none;padding:3px 8px;border:1px solid #f8717155;border-radius:999px}}#sn-triad a.hot,#sn-triad a:hover{{border-color:#f87171;color:#fca5a5}}#sn-triad b{{color:#f87171;margin-right:4px}}</style></head><body class='sn-pane'><div class='sn-angle'>P</div><aside class='sn-left'><a class='hot' href='https://detroit.primals.eco/'>detroit</a><a href='https://github.com/defendDetroit/publicRecord'>publicRecord</a><a href='https://github.com/defendDetroit'>defendDetroit</a><a href='https://tuebor.primals.eco/'>tuebor</a></aside><div class='sn-obtuse'>NP</div><header class='sn-top'><div class='sn-brand'><strong>Detroit · Public Record</strong><nav class='sn-links'><a href='#record'>RECORD</a><a href='#defend'>DEFEND</a><a href='https://detroit.primals.eco/analysis/under-threat/'>THREAT</a><a href='https://github.com/defendDetroit/publicRecord'>CLONE</a><a href='https://tuebor.primals.eco/'>TUEBOR</a></nav></div><span class='sn-pill'>detroit public triad · SEO landing</span></header><div id='sn-triad'><b>PUBLIC TRIAD</b><a class='hot' href='https://detroit.primals.eco/'>detroit · SEO</a><a href='https://github.com/defendDetroit/publicRecord'>publicRecord</a><a href='https://github.com/defendDetroit'>defendDetroit</a><a href='https://kevin.primals.eco/'>kevin sibling</a></div><main class='sn-wrap phi-face'><article class='zh-body phi-major' id='record'><h1>{t}</h1><p class='text-muted'>{f}</p>{body}</article><aside class='phi-minor' id='defend'>{sib}</aside></main><script src='/static/js/redox/detroit-desk.js?v=1'></script><script src='/static/js/redox/tube-feet.js?v=2'></script></body></html>", t = esc(&title), f = focus, sib = sibs));
            }
            let (js, map) = ("", "<script src='/static/js/redox/emitted/history-atlas.js?v=83'></script>");
            return Some(format!("<!DOCTYPE html><html lang='en' data-paint data-phi='1'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{t} · {site}</title>{s}<link rel='stylesheet' href='/static/css/gaia-unify.css?v=84'><link rel='stylesheet' href='/static/css/corpus-paint.css?v=84'></head><body>{THRU}<div id='sn-self-sort'></div><main class='gaia-shell phi-face' data-tri='1'>{start}<div class='phi-major' data-phase='2' data-ch='i'><h1>{t}</h1><p class='text-muted'>{f}</p><article class='zh-body'>{body}</article></div>{right}</main>{bot}{js}{map}<script src='/static/js/redox/emitted/tube-feet.js?v=84'></script></body></html>", start = crate::corpus_paint::index_pane(&sibs), right = crate::corpus_paint::clutch_pane(), bot = crate::corpus_paint::bottom_pane(), t = esc(&title), f = focus, s = crate::seo_protocol::lead(host, path, &title, focus)));
        }
    }
    let (corpus, root_dir, rel, url_pref, domain) = if host.starts_with("sporeprint.") || clean == "sporeprint" || clean.starts_with("sporeprint/") || clean.starts_with("science/") || clean.starts_with("thesis") || clean.starts_with("technical/") || clean.starts_with("story/") {
        let sub = clean.strip_prefix("sporeprint").unwrap_or(clean).trim_matches('/');
        ("SporePrint Zola (Live Rust + petalTongue)", repo.join("sporePrint/content"), sub.to_string(), "/sporeprint", "physics")
    } else if clean == "zola" || clean.starts_with("zola/") || clean == "hugo" || clean.starts_with("hugo/") || clean == "wateringhole" || clean.starts_with("wateringhole/") || clean.starts_with("specs/") || clean.starts_with("publications/") || clean.starts_with("heads/") {
        let sub = clean.strip_prefix("wateringhole").or_else(|| clean.strip_prefix("hugo")).or_else(|| clean.strip_prefix("zola")).unwrap_or(clean).trim_matches('/');
        ("WateringHole Zola/Hugo (Live Rust + petalTongue)", repo.join("wateringHole"), sub.to_string(), "/wateringhole", "ecology")
    } else if host.starts_with("cellmembrane.") || host.starts_with("membrane.") && !host.starts_with("hud.") || clean == "cellmembrane" || clean.starts_with("cellmembrane/") || clean == "periplasm" || clean.starts_with("periplasm/") {
        let sub = clean.strip_prefix("cellmembrane").or_else(|| clean.strip_prefix("periplasm")).unwrap_or(clean).trim_matches('/');
        ("cellMembrane · amoeba skin", repo.join("cellMembrane/specs"), sub.to_string(), "/cellmembrane", "ecology")
    } else if host.starts_with("cogen.") || host.starts_with("hypothesis.") || clean == "cogen" || clean.starts_with("cogen/") || clean == "hypothesis" || clean.starts_with("hypothesis/") {
        let hypo = host.starts_with("hypothesis.") || clean == "hypothesis" || clean.starts_with("hypothesis/");
        let sub = clean.strip_prefix(if hypo { "hypothesis" } else { "cogen" }).unwrap_or(clean).trim_matches('/');
        (if hypo { "sporePrint · hypothesis" } else { "sporePrint · coGen" }, repo.join(if hypo { "sporePrint/content/hypothesis" } else { "sporePrint/content/cogen" }), sub.to_string(), if hypo { "/hypothesis" } else { "/cogen" }, "physics")
    } else if matches!(clean, "resume" | "cv" | "hire" | "portfolio" | "one-page" | "resume-short" | "resume-pdf" | "me" | "artisan" | "who") || (host.starts_with("kevin.") && clean.is_empty()) {
        let art = matches!(clean, "me" | "artisan" | "who" | "");
        ("ME · artisan", repo.join("whitePaper/attsi/non-anon"), if art { "who_what_where_why" } else { "resume" }.into(), if art { "/me" } else { "/resume" }, "health")
    } else { return None; };
    if domain == "physics" { let pub_rel = if host.starts_with("cogen.") { format!("cogen/{rel}") } else if host.starts_with("hypothesis.") { format!("hypothesis/{rel}") } else { rel.clone() }; if let Some(h) = crate::corpus_paint::read_public(&repo.join("sporePrint/public"), pub_rel.trim_matches('/')) { let (_n, sibs) = sib_of(&root_dir, &rel, url_pref); return Some(crate::corpus_paint::paint(&h, &sibs, &crate::corpus_paint::wan_for(host))); } }
    let md_file = find_md(&root_dir, &rel);
    let dir_target = if rel.is_empty() { root_dir.clone() } else { root_dir.join(&rel) };
    if md_file.is_none() && !dir_target.is_dir() && !host.ends_with(".primals.eco") { return None; }
    let raw_md = md_file.as_ref().and_then(|p| std::fs::read_to_string(p).ok()).unwrap_or_else(|| format!("+++\ntitle = \"{corpus} · /{rel}\"\ndescription = \"Live-compiled index of sovereign Markdown & TOML sources — 0 static HTML files.\"\n+++\n\nSelect any living document below to compile it on demand via **petalTongue v1.7.0**."));
    let doc = compile_zola_hugo_md(&raw_md, &format!("{corpus} · /{rel}"));
    let (sib_cnt, mut sib_links) = sib_of(&root_dir, &rel, url_pref);
    if domain == "health" {
        sib_links = "<div class='phi-hire'><a class='grx-vbtn active' href='https://kevin.primals.eco/'>✦ Kevin ME</a><a class='grx-vbtn' href='https://hud.primals.eco/senses'>HUD</a><a class='grx-vbtn' href='https://water.primals.eco/'>water</a><a class='grx-vbtn' href='/hire'>CV</a><a class='grx-vbtn' href='mailto:gaia@primals.eco?subject=Hire%20Kevin%20Mok'>Hire</a><a class='grx-vbtn' href='/senses#yellowstone'>♨ Yellowstone</a><a class='grx-vbtn' href='/paintings'>365</a></div>".into();
    }
    if domain == "health" {
        let pill = if rel == "resume" { "Hire CV · outer triad · φ" } else { "outer triad · SEO landing · φ" };
        let kevin_hot = if rel == "resume" { "" } else { " class='hot'" };
        let hire_hot = if rel == "resume" { " class='hot'" } else { "" };
        return Some(format!("<!DOCTYPE html><html lang='en' data-face='human' data-phi='1' data-triad='outer'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{t}</title>{s}<link rel='stylesheet' href='/static/css/senses-redox.css?v=25'><style>#sn-triad{{position:sticky;top:0;z-index:40;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 12px;margin:0 0 10px;border:1px solid #fde04766;border-radius:10px;background:#071018ee;font:11px/1.3 ui-monospace,monospace}}#sn-triad a{{color:#86efac;text-decoration:none;padding:3px 8px;border:1px solid #2dd4bf55;border-radius:999px}}#sn-triad a.hot,#sn-triad a:hover{{border-color:#fde047;color:#fde047}}#sn-triad b{{color:#fde047;margin-right:4px}}</style></head><body class='sn-pane'><div class='sn-angle'>P</div><aside class='sn-left'><a href='https://kevin.primals.eco/'{kh}>kevin</a><a href='https://hud.primals.eco/senses'>HUD</a><a href='https://water.primals.eco/'>water</a><a href='/hire'{hh}>hire</a></aside><div class='sn-obtuse'>NP</div><header class='sn-top'><div class='sn-brand'><strong>Kevin Mok · ME</strong><nav class='sn-links'><a href='#who'>WHO</a><a href='#what'>WHAT</a><a href='#why'>WHY</a><a href='#where'>WHERE</a><a href='https://hud.primals.eco/senses'>HUD</a><a href='https://water.primals.eco/'>WATER</a><a href='/hire'>CV</a></nav></div><span class='sn-pill'>{p}</span></header><div id='sn-triad'><b>OUTER TRIAD</b><a class='hot' href='https://kevin.primals.eco/'>kevin · ME</a><a href='https://hud.primals.eco/senses'>hud · Earth</a><a href='https://water.primals.eco/'>water · Faithful</a><a href='#who'>who</a><a href='#what'>what</a><a href='#why'>why</a><a href='#where'>where</a><a href='/hire'>CV</a></div><main class='sn-wrap phi-face'><article class='zh-body phi-major'>{b}</article><div id='sn-self-sort'></div><div id='sn-cogen-facets'></div><aside class='phi-minor'><canvas id='sn-psi' width='618' height='382' title='click: Anderson collapse'></canvas>{sib}</aside></main><script src='/static/js/redox/emitted/hibiscus.js?v=1'></script><script src='/static/js/redox/emitted/kevin-desk.js?v=6'></script><script src='/static/js/redox/emitted/tube-feet.js?v=2'></script><script src='/static/js/stereo-chiasm.js?v=13'></script></body></html>", t = esc(&doc.title), b = doc.body_html, sib = sib_links, s = crate::seo_protocol::lead(host, path, &doc.title, &doc.description), p = pill, kh = kevin_hot, hh = hire_hot));
    }
    if domain == "physics" { return Some(crate::corpus_paint::article(&esc(&doc.title), &doc.body_html, &sib_links, &crate::corpus_paint::wan_for(host))); }
    let (pt_ok, _, _) = meta_primal_stamp();
    let (_, svg) = render_live_petal_banner(&format!("zh-{}", rel.replace('/', "-")), &doc.title, domain, 3.88, "Living Document Structure", &[("Words", doc.word_count as f64), ("Headings", doc.heading_count as f64), ("Siblings", sib_cnt as f64)]);
    Some(format!("<!DOCTYPE html><html lang='en' data-paint data-phi='1'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{t} · {c}</title>{s}<link rel='stylesheet' href='/static/css/gaia-unify.css?v=89'><link rel='stylesheet' href='/static/css/corpus-paint.css?v=89'></head><body>{THRU}<div id='sn-self-sort'></div><main class='gaia-shell phi-face' data-tri='1'>{}<div class='phi-major' data-phase='2' data-ch='i'><p class='text-muted'>{c} · {eng} · petalTongue:{pt_ok}</p><h1>{t}</h1><p class='text-muted'>{d} · {dt}</p><div class='phi-banner'>{svg}</div><article class='zh-body'>{b}</article></div>{}</main>{}<script src='/static/js/redox/emitted/epitope-sort.js?v=89'></script><script src='/static/js/redox/emitted/campfire.js?v=89'></script><script src='/static/js/redox/emitted/history-atlas.js?v=89'></script><script src='/static/js/redox/emitted/tube-feet.js?v=89'></script></body></html>", crate::corpus_paint::index_pane(&sib_links), crate::corpus_paint::clutch_pane(), crate::corpus_paint::bottom_pane(), t = esc(&doc.title), c = esc(corpus), eng = doc.engine, dt = esc(&doc.date), d = esc(&doc.description), b = doc.body_html, s = crate::seo_protocol::lead(host, path, &doc.title, &doc.description)))
}
