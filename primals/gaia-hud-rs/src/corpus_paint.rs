//! corpus_paint.rs — facepaint. INDEX left · corpus SELF · CLUTCH food. Thymus: self is not food.
//! REDOX UNIFY: emitted proteins only · membrane shares all (paper 61) · no _all.js.

use crate::living_shells::THRU;

/// Unified redox stack for corpus / science / paint faces (v97).
/// LEFT rail = INDEX + CLUTCH thymus · CORPUS paper is SELF · Zola colors stay inside #sn-corpus.
const HEAD: &str = "\
<meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<meta name='theme-color' content='#050302'>\
<link rel='stylesheet' href='/static/css/gaia-unify.css?v=98'>\
<link rel='stylesheet' href='/static/css/corpus-paint.css?v=98'>\
<style id='sn-paint-lock'>\
html[data-paint]{background:#0a0c0f!important;color-scheme:dark}\
html[data-paint],html[data-paint][data-theme],html[data-paint][data-theme=light],html[data-paint][data-theme=dark]{--bg:#0a0c0f!important;--bg-alt:#12151c!important;--text:#e4e4e7!important;--text-muted:#9ca3af!important;--border:#374151!important;--link:#60a5fa!important;--link-hover:#93c5fd!important;--accent:#e4e4e7!important;--accent-light:#93c5fd!important;--stat-bg:#1e293b!important;--stat-text:#e4e4e7!important;--highlight-bg:#422006!important;--highlight-border:#a16207!important}\
html[data-paint] body{display:grid!important;flex-direction:unset!important;grid-template-columns:22rem minmax(0,1fr)!important;grid-template-rows:auto minmax(0,1fr) 7.2rem!important;grid-auto-rows:0!important;background:#0a0c0f!important;color:#e4e4e7!important;min-height:100dvh!important;height:100dvh!important;overflow:hidden!important;margin:0!important;padding:0!important}\
html[data-paint] body>.gaia-nav{grid-column:1/-1;grid-row:1}\
html[data-paint] body>#sn-self-sort{grid-column:1/-1;grid-row:1}\
html[data-paint] body>#sn-left-rail{grid-column:1;grid-row:2;display:flex!important;flex-direction:column!important;gap:.45rem;width:22rem!important;min-width:22rem!important;max-width:22rem!important;min-height:0;overflow:auto;background:#070b10!important;border-right:1px solid #1e2228;padding:.45rem .55rem;align-self:stretch;z-index:30!important;position:relative!important}\
html[data-paint] body>#sn-left-rail>#sn-index,html[data-paint] body>#sn-left-rail>#sn-clutch-pane{position:static!important;top:auto!important;max-height:none!important;height:auto!important;flex:0 1 auto;overflow:visible;margin:0;border-radius:0;border:0;background:transparent!important}\
html[data-paint] body>#sn-left-rail>#sn-clutch-pane{flex:1 1 auto;min-height:12rem;border-top:1px solid #1e293b;padding-top:.55rem}\
html[data-paint] body>#sn-corpus{grid-column:2;grid-row:2;min-width:0;min-height:0;overflow:auto;isolation:isolate;contain:paint;position:relative;z-index:1;background:#181a20!important;color:#e4e4e7!important;--bg:#181a20;--bg-alt:#1e2028;--text:#e4e4e7;--text-muted:#9ca3af;--border:#374151;--link:#60a5fa;--link-hover:#93c5fd;--accent:#e4e4e7;--accent-light:#93c5fd;--stat-bg:#1e293b;--stat-text:#e4e4e7;--highlight-bg:#422006;--highlight-border:#a16207}\
html[data-paint] body>#sn-corpus .site-nav,html[data-paint] body>#sn-corpus .nav-inner,html[data-paint] body>#sn-corpus header,html[data-paint] body>#sn-corpus .site-header{position:sticky!important;left:auto!important;right:auto!important;width:100%!important;max-width:100%!important;inset:auto!important;transform:none!important}\
html[data-paint] body>#sn-corpus main,#sn-corpus .site-footer{background:transparent!important;color:inherit!important}\
html[data-paint] body>#sn-bottom{grid-column:1/-1;grid-row:3}\
html[data-paint] #sn-corpus .skip-link,html[data-paint] #sn-corpus .bottom-tabs,html[data-paint] #sn-corpus .nav-toggle,html[data-paint] #sn-corpus .site-header,html[data-paint] #sn-corpus header.site-header,html[data-paint] #sn-corpus button[aria-label='Toggle dark/light mode'],html[data-paint] #sn-corpus button[aria-label*='dark/light'],html[data-paint] #sn-corpus nav[aria-label='Main navigation'] .nav-toggle{display:none!important}\
html[data-paint] body>:not(#sn-self-sort):not(#sn-left-rail):not(#sn-index):not(#sn-corpus):not(#sn-clutch-pane):not(#sn-bottom):not(.gaia-nav){position:fixed!important;z-index:0}\
@media (max-width:900px){\
html[data-paint],html[data-paint] body{height:auto!important;max-height:none!important;overflow:auto!important;display:flex!important;flex-direction:column!important;grid-template-columns:none!important}\
html[data-paint] body>#sn-left-rail{order:1!important;width:100%!important;min-width:0!important;max-width:none!important;max-height:42vh;border-right:0;border-bottom:1px solid #1e2228}\
html[data-paint] body>#sn-corpus{order:2!important;overflow:visible!important;min-height:50vh}\
html[data-paint] body>#sn-bottom{order:3}\
}</style>\
<script src='/static/js/redox/emitted/amalgam-bus.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/hud-unify-one.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/footer-ring.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/epitope-sort.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/hiit-cadence.js?v=102' defer></script>\
<script src='/static/js/redox/emitted/investigation-game.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/selective-perm.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/cogen-facets.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/desk-knn.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/neutrino-mesh-pass.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/tube-feet.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/clutch-graph.js?v=104' defer></script>\
<script src='/static/js/redox/emitted/page-clutch.js?v=1' defer></script>\
<script src='/static/js/redox/emitted/campfire-stories.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/alexandria-book.js?v=98' defer></script>\
<script src='/static/js/redox/emitted/history-atlas.js?v=98' defer></script>";

pub fn clutch_pane() -> String {
    "<div class='phi-minor' id='sn-clutch-pane' data-phase='3' data-ch='NP' data-food='graph' data-living-game='1' data-explorer='clutch'>\
<b>CLUTCH · graph explorer</b>\
<div id='sn-hiit'></div>\
<div id='sn-clutch-graph'></div>\
<section class='investigation-game' id='investigate' data-mhc='food' style='margin-top:6px'>\
<p style='font:10px ui-monospace,monospace;color:#94a3b8'>HIIT cadence + epitope sort · detroit graph · tuebor shield · journal stays local</p>\
<div id='investigation-canvas' style='width:100%;min-height:140px;border:1px solid #30363d;border-radius:8px;background:#0b1220;overflow:hidden'>\
<canvas id='game-canvas' width='480' height='160' style='width:100%;height:160px'></canvas></div>\
</section>\
<p style='font:10px ui-monospace,monospace;margin-top:6px'>\
<a class='grx-vbtn' href='https://detroit.primals.eco/#investigation-graph'>clutch explorer ↗</a>\
<a class='grx-vbtn' href='https://detroit.primals.eco/'>detroit ↗</a>\
<a class='grx-vbtn' href='https://tuebor.primals.eco/'>tuebor shield ↗</a>\
<a class='grx-vbtn' href='https://publicrecord.primals.eco/'>publicRecord ↗</a></p></div>".into()
}
fn clutch_unject() -> String {
    "<div class='phi-minor' id='sn-clutch-pane' data-phase='3' data-ch='NP' data-self='unject' data-living-game='1'><b>CLUTCH · thymus</b><p>SELF is not food. The living game injects here — not a second copy.</p><div id='sn-hiit'></div></div>".into()
}
pub fn bottom_pane() -> String {
    "<footer id='sn-bottom' data-phase='2' data-ch='i'><b>MINIMAP</b><canvas id='sn-bring' width='960' height='160'></canvas><p>\
<a class='grx-vbtn' href='https://hud.primals.eco/senses#mesh'>HUD GIS ↗</a> \
<a class='grx-vbtn' href='https://hud.primals.eco/senses#skunky'>campfire ↗</a> \
<a class='grx-vbtn' href='/sporeprint/science/61_membrane_shares_all_zk_gaia/'>61 membrane ↗</a> \
<a class='grx-vbtn' href='https://outer.primals.eco/api/outer/layers' rel='noopener'>WAN layers ↗</a></p></footer>".into()
}
pub fn index_pane(sibs: &str) -> String {
    format!("<aside class='phi-minor' id='sn-index' data-phase='1' data-ch='P' data-meta='rail'><b>INDEX</b>\
<div id='ν-pass' data-mode='compact'></div><div id='sn-bard'></div><div id='sn-catalog'></div>\
<div id='sn-nest'>{sibs}</div>\
<div id='sn-epitope' data-living-game='sort'></div><div id='sn-cogen-facets' hidden></div><div id='sn-family' hidden></div>\
<p class='text-muted' style='font:10px ui-monospace,monospace;margin:8px 4px'>\
<a class='grx-vbtn' href='/sporeprint/science/61_membrane_shares_all_zk_gaia/'>61 · membrane shares all</a>\
<a class='grx-vbtn' href='/sporeprint/cogen/EPITOPE_SORT_COMPRESSION'>epitope sort</a>\
<a class='grx-vbtn' href='/senses#mesh'>mesh ↑</a></p></aside>")
}
pub fn article(title: &str, body: &str, sibs: &str, wan: &str) -> String {
    paint(
        &format!("<!DOCTYPE html><html><head><title>{title}</title></head><body><article class='zh-body'><h1>{title}</h1>{body}</article></body></html>"),
        sibs,
        wan,
    )
}
fn self_game(html: &str) -> bool {
    // Detroit pages already carry the investigation canvas. Keep the clutch explorer slot.
    let detroit = html.contains("detroit.primals.eco") || html.contains("Public Record");
    if detroit {
        return false;
    }
    html.contains("investigation-game")
        || html.contains("id=investigate")
        || html.contains("id='investigate'")
        || html.contains("id=\"investigate\"")
}

fn scrub(s: &str, wan: &str) -> String {
    // DET-01: Forgejo WAN deep links 404 as gate JSON — remap integrity paths to working GitHub.
    let mut t = s
        .replace(
            "https://git.primals.eco/publicRecord/detroit/src/branch/main/",
            "https://github.com/defendDetroit/publicRecord/blob/main/",
        )
        .replace(
            "https://git.primals.eco/publicRecord/detroit.git",
            "https://github.com/defendDetroit/publicRecord.git",
        )
        .replace(
            "https://git.primals.eco/publicRecord/detroit",
            "https://github.com/defendDetroit/publicRecord",
        );
    for marker in ["192.168.", "10.0.", "10.1."] {
        while let Some(i) = t.find(marker) {
            let mut start = i;
            for p in ["http:&#x2F;&#x2F;", "https:&#x2F;&#x2F;", "http://", "https://"] {
                if start >= p.len() && t[start - p.len()..start] == *p {
                    start -= p.len();
                    break;
                }
            }
            let mut end = i + marker.len();
            while end < t.len() {
                let c = t.as_bytes()[end];
                if c.is_ascii_digit() || c == b'.' || c == b':' {
                    end += 1;
                } else {
                    break;
                }
            }
            t = format!("{}{}{}", &t[..start], wan, &t[end..]);
        }
    }
    t
}

fn strip_foreign_css(html: &str) -> String {
    let mut out = String::with_capacity(html.len());
    let mut rest = html;
    while let Some(i) = rest.find("<link") {
        out.push_str(&rest[..i]);
        let after = &rest[i..];
        let Some(end_rel) = after.find('>') else {
            out.push_str(after);
            return out;
        };
        let tag = &after[..=end_rel];
        let low = tag.to_ascii_lowercase();
        // Keep Gaia chrome + Zola paper CSS. Paint-lock owns body/html; paper vars live in #sn-corpus.
        let keep = low.contains("stylesheet")
            && (low.contains("/static/css/")
                || low.contains("gaia-unify")
                || low.contains("corpus-paint")
                || low.contains("senses-redox")
                || low.contains("phi-panels")
                || low.contains("/css/main.css")
                || low.contains("/css/phi.css")
                || low.contains("phi.css"));
        if keep {
            out.push_str(tag);
        }
        rest = &after[end_rel + 1..];
    }
    out.push_str(rest);
    out
}

pub fn paint(html: &str, sibs: &str, wan: &str) -> String {
    let html = strip_foreign_css(&scrub(html, wan));
    let clutch = if self_game(&html) {
        clutch_unject()
    } else {
        clutch_pane()
    };
    let mut h = html.replacen(
        "<html",
        "<html data-paint data-theme='dark' data-thymus='1' data-unify='1' data-stack='github>hud-skin>nest-body~primals'",
        1,
    );
    // Force dark even if Zola stamped light/theme attrs earlier.
    if h.contains("data-theme='light'") {
        h = h.replacen("data-theme='light'", "data-theme='dark'", 1);
    }
    if h.contains("data-theme=\"light\"") {
        h = h.replacen("data-theme=\"light\"", "data-theme=\"dark\"", 1);
    }
    if h.contains("</head>") {
        h = h.replacen("</head>", &format!("{HEAD}</head>"), 1);
    } else {
        h = h.replacen("<body", &format!("{HEAD}<body"), 1);
    }
    let Some(b) = h.find("<body") else {
        return h;
    };
    let Some(rel) = h[b..].find('>') else {
        return h;
    };
    let gt = b + rel;
    let end = h.rfind("</body>").unwrap_or(h.len());
    // LEFT rail: INDEX + CLUTCH thymus · CORPUS paper stays SELF (not food).
    format!(
        "{}{THRU}<nav id='sn-self-sort' class='sn-self-wide' data-membrane='share-all'></nav><aside id='sn-left-rail' data-left='clutch-thymus'>{}{}</aside><div id='sn-corpus' data-self='mhc' data-food='0' data-paper='61'>{}</div>{}{}",
        &h[..=gt],
        index_pane(sibs),
        clutch,
        &h[gt + 1..end],
        bottom_pane(),
        &h[end..]
    )
}

pub fn wan_for(host: &str) -> String {
    if host.starts_with("detroit") || host.starts_with("publicrecord") {
        "https://detroit.primals.eco".into()
    } else if host.starts_with("tuebor") {
        "https://tuebor.primals.eco".into()
    } else if host.starts_with("thesis") {
        "https://thesis.primals.eco".into()
    } else if host.starts_with("kantheosis") || host.starts_with("knome") || host.starts_with("philosophy") {
        "https://kantheosis.primals.eco".into()
    } else if host.starts_with("cogen") {
        "https://sporeprint.primals.eco/cogen".into()
    } else if host.starts_with("hypothesis") {
        "https://sporeprint.primals.eco/hypothesis".into()
    } else {
        "https://sporeprint.primals.eco".into()
    }
}

pub fn read_public(root: &std::path::Path, sub: &str) -> Option<String> {
    let hp = root.join(if sub.is_empty() {
        "index.html".into()
    } else {
        format!("{sub}/index.html")
    });
    let h = std::fs::read_to_string(hp).ok()?;
    if h.contains("<html") {
        Some(h)
    } else {
        None
    }
}
