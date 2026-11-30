//! host_faces.rs — hud/gaia labels on many domains. CIS looks up. TRANS is the pore. (<100L)

use crate::json_min::esc;
use std::time::{SystemTime, UNIX_EPOCH};

fn v() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(80) }

fn wrap(host: &str, path: &str, trans: bool, title: &str, pill: &str, panels: &str, main: &str, scripts: &[&str]) -> String {
    let seo = crate::seo_protocol::lead(host, path, title, pill);
    let n = v();
    let mut sc = format!("<script>window.GAIA_MESH_V={n}</script><script src='/static/js/redox/phi-panels.js?v={n}'></script>");
    for s in scripts { sc.push_str(&format!("<script src='{s}?v={n}'></script>")); }
    let face = if trans { "trans" } else if host.starts_with("gaia.") { "gaia" } else { "zenith" };
    let nav = if trans {
        format!("<header class='sn-top' data-stereo='A'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://hud.nestgate.io/'>hud · rss</a><a href='https://gaia.nestgate.io/'>gaia · self</a><a href='https://nestgate.io/'>tube</a><a href='/rss'>rss</a><a href='https://hud.primals.eco/senses'>HUD GIS ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    } else {
        format!("<header class='sn-top' data-stereo='D'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://hud.primals.eco/'>zenith · up</a><a href='https://hud.primals.eco/senses'>GIS · down</a><a href='https://gaia.primals.eco/'>gaia · self</a><a href='https://hud.nestgate.io/'>pore ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    };
    format!("<!DOCTYPE html><html lang='en' data-face='{face}' data-phi='{panels}'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{}</title>{seo}<link rel='stylesheet' href='/static/css/senses-redox.css?v={n}'><link rel='stylesheet' href='/static/css/phi-panels.css?v={n}'></head><body class='sn-pane'>{nav}<main class='sn-wrap phi-face' data-phi='{panels}'>{main}</main>{sc}</body></html>", esc(title))
}

fn zenith(host: &str) -> String {
    wrap(host, "/", false, "hud · zenith · land-sign looking up",
        "from the house looking OUT · SETI@home teammate · GIS is look-down",
        "123",
        "<aside class='phi-minor' data-phase='1' data-ch='P'><b>LAND-SIGN</b><p class='sn-kv'>stand on public campus. look up. lot never painted.</p><a class='grx-vbtn' href='/senses'>look down · GIS</a><a class='grx-vbtn' href='https://setiathome.berkeley.edu/' rel='noopener'>SETI@home ↗</a></aside>\
<section class='phi-major' data-phase='2' data-ch='i'><canvas id='sn-zenith' width='720' height='720' class='sn-frame'></canvas></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP' id='sn-seti'><b>TEAMMATE</b><p class='sn-kv'>SETI@home listens. Gaia tracks the same sky.</p></aside>",
        &["/static/sky.js", "/static/js/redox/zenith-sky.js"])
}

fn hud_nest(host: &str) -> String {
    wrap(host, "/", true, "hud.nestgate.io · RSS spine · browser in a browser",
        "old web + tor pore THROUGH Gaia · allowlist · not an exit",
        "123",
        "<aside class='phi-minor' data-phase='1' data-ch='P' id='sn-spine'><b>RSS SPINE</b></aside>\
<section class='phi-major' data-phase='2' data-ch='i'><div id='sn-addr'></div><iframe id='sn-pore' class='sn-frame' sandbox='allow-scripts allow-popups allow-popups-to-escape-sandbox' title='Gaia pore'></iframe></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP' id='sn-doors'><b>DOORS</b><p class='sn-kv'>Gaia is not a Tor exit. .onion opens in Tor Browser.</p></aside>",
        &["/static/js/redox/nest-browser.js"])
}

fn gaia_self(host: &str) -> String {
    wrap(host, "/", host.contains("nestgate"), "gaia · vitruvian · ☮ · terra",
        "body · peace ratio · Earth sphere · Dual Totality is ☮",
        "123",
        "<section class='phi-minor' data-phase='1' data-ch='P'><b>VITRUVIAN</b><canvas id='sn-vitruvius' width='640' height='640' class='sn-frame'></canvas></section>\
<section class='phi-major' data-phase='2' data-ch='i'><b>☮ RATIO</b><canvas id='sn-peace' width='640' height='640' class='sn-frame'></canvas></section>\
<section class='phi-minor' data-phase='3' data-ch='NP'><b>TERRA</b><canvas id='sn-terra' width='640' height='640' class='sn-frame'></canvas><div id='sn-hubble'></div></section>",
        &["/static/js/redox/gaia-vitruvius.js", "/static/js/redox/peace-ratio.js"])
}

pub fn render(host: &str, path: &str) -> Option<String> {
    let h = host.trim_start_matches("www.");
    let slug = path.trim_matches('/').trim_end_matches(".html");
    let empty = slug.is_empty() || slug == "index";
    if h.starts_with("hud.") && h.ends_with("nestgate.io") { return Some(hud_nest(h)); }
    if h.starts_with("gaia.") { return Some(gaia_self(h)); }
    if h.starts_with("hud.") && h.ends_with("primals.eco") && (empty || matches!(slug, "zenith" | "sky" | "seti" | "up")) {
        return Some(zenith(h));
    }
    None
}
