//! host_faces.rs — primals.eco looks IN. primal.eco looks UP. nestgate.io is TRANS. Gaia@home hosts all. (<100L)

use crate::json_min::esc;
use std::time::{SystemTime, UNIX_EPOCH};

fn v() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(80) }
fn one(h: &str) -> bool { h == "primal.eco" || h.ends_with(".primal.eco") }

fn wrap(host: &str, path: &str, trans: bool, title: &str, pill: &str, panels: &str, origin: &str, main: &str, scripts: &[&str]) -> String {
    let seo = crate::seo_protocol::lead(host, path, title, pill);
    let n = v();
    let mut sc = format!("<script>window.GAIA_MESH_V={n}</script><script src='/static/js/redox/phi-panels.js?v={n}'></script><script src='/static/js/redox/mouth-pair.js?v={n}'></script><script src='/static/sky.js?v={n}'></script><script src='/static/js/redox/zodiac-wan.js?v={n}'></script><script src='/static/js/redox/tidal-lock.js?v={n}'></script>");
    for s in scripts { sc.push_str(&format!("<script src='{s}?v={n}'></script>")); }
    let face = if trans { "trans" } else if host.starts_with("water.") { "water" } else if host.starts_with("gaia.") { "gaia" } else if one(host) { "zenith" } else { "gis" };
    let nav = if trans {
        format!("<header class='sn-top' data-stereo='A'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://hud.nestgate.io/'>hud · rss</a><a href='https://gaia.nestgate.io/'>gaia · self</a><a href='https://nestgate.io/'>tube</a><a href='https://primals.eco/'>primals ↗</a><a href='https://primal.eco/'>primal ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    } else if host.starts_with("water.") {
        format!("<header class='sn-top' data-stereo='A'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://water.primals.eco/'>pool</a><a href='https://nestgate.io/rss'>rss · spine</a><a href='https://hud.primals.eco/senses'>HUD IN ↗</a><a href='https://primal.eco/'>primal · up ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    } else if one(host) {
        format!("<header class='sn-top' data-stereo='D'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://primal.eco/'>zenith · up</a><a href='https://primal.eco/origin'>origin · novel</a><a href='https://hud.primals.eco/senses'>HUD IN ↗</a><a href='https://nestgate.io/'>nest ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    } else {
        format!("<header class='sn-top' data-stereo='D'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://hud.primals.eco/senses'>HUD · in</a><a href='https://primals.eco/'>primals · all</a><a href='https://primal.eco/'>primal · up ↗</a><a href='https://gaia.primals.eco/'>gaia · ☮</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    };
    format!("<!DOCTYPE html><html lang='en' data-face='{face}' data-phi='{panels}' data-origin='{}' data-home='gaia'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{}</title>{seo}<link rel='stylesheet' href='/static/css/senses-redox.css?v={n}'><link rel='stylesheet' href='/static/css/phi-panels.css?v={n}'></head><body class='sn-pane'>{nav}<main class='sn-wrap phi-face' data-phi='{panels}'>{main}</main>{sc}</body></html>", esc(origin), esc(title))
}

fn zenith(host: &str, origin: &str) -> String {
    let who = if origin.is_empty() { "one human" } else { origin };
    wrap(host, "/", false, "primal.eco · telescope · looking UP",
        "🔭 telescope · not a typo of primals.eco · that is the 🔬 microscope looking IN",
        "123", who,
        &format!("<aside class='phi-minor' data-phase='1' data-ch='P'><b>ORIGIN</b><p class='sn-kv'>this novel is <b>{}</b>. Stand where they stood. Look up.</p><a class='grx-vbtn' href='https://primal.eco/stonehenge'>Stonehenge</a><a class='grx-vbtn' href='https://primal.eco/rapanui'>Rapa Nui</a><a class='grx-vbtn' href='https://primal.eco/moon'>Moon</a><a class='grx-vbtn' href='https://primal.eco/hubble'>Hubble</a><a class='grx-vbtn' href='https://hud.primals.eco/senses'>look in · HUD</a></aside>\
<section class='phi-major' data-phase='2' data-ch='i'><canvas id='sn-zenith' width='720' height='720' class='sn-frame'></canvas></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP' id='sn-seti'><b>GAIA@HOME</b><p class='sn-kv'>SETI@home listens. Gaia@home hosts. Same sky. Past the Oort cloud: the Milky Way.</p></aside>", esc(who)),
        &["/static/js/redox/zenith-sky.js"])
}

fn hud_nest(host: &str) -> String {
    wrap(host, "/", true, "hud.nestgate.io · RSS spine · browser in a browser",
        "old web + tor pore THROUGH Gaia · allowlist · not an exit",
        "123", "",
        "<aside class='phi-minor' data-phase='1' data-ch='P' id='sn-spine'><b>RSS SPINE</b></aside>\
<section class='phi-major' data-phase='2' data-ch='i'><div id='sn-addr'></div><iframe id='sn-pore' class='sn-frame' sandbox='allow-scripts allow-popups allow-popups-to-escape-sandbox' title='Gaia pore'></iframe></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP' id='sn-doors'><b>DOORS</b><p class='sn-kv'>Gaia is not a Tor exit. .onion opens in Tor Browser.</p></aside>",
        &["/static/js/redox/nest-browser.js"])
}

fn water(host: &str) -> String {
    wrap(host, "/", false, "water · Old Faithful · RSS spine geyser",
        "stagnant pool bounds UP the spine · rains back · bounce settles to a likely hook",
        "123", "water",
        "<aside class='phi-minor' data-phase='1' data-ch='P'><b>POOL</b><p class='sn-kv'>catch &amp; release lands here. not a puddle. Old Faithful.</p><a class='grx-vbtn' href='https://nestgate.io/rss'>RSS spine ↗</a><a class='grx-vbtn' href='https://hud.primals.eco/senses'>HUD IN ↗</a></aside>\
<section class='phi-major' data-phase='2' data-ch='i'><canvas id='sn-faithful' width='720' height='720' class='sn-frame'></canvas></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP' id='sn-hooks'><b>HOOKS</b><p class='sn-kv'>settled bounces · likely redox later</p></aside>",
        &["/static/js/redox/old-faithful.js"])
}

fn gaia_self(host: &str) -> String {
    wrap(host, "/", host.contains("nestgate"), "gaia · vitruvian · ☮ · terra",
        "Gaia@home · body · peace ratio · Earth · Dual Totality is ☮",
        "123", "gaia",
        "<section class='phi-minor' data-phase='1' data-ch='P'><b>VITRUVIAN</b><canvas id='sn-vitruvius' width='640' height='640' class='sn-frame'></canvas></section>\
<section class='phi-major' data-phase='2' data-ch='i'><b>☮ RATIO</b><canvas id='sn-peace' width='640' height='640' class='sn-frame'></canvas></section>\
<section class='phi-minor' data-phase='3' data-ch='NP'><b>TERRA</b><canvas id='sn-terra' width='640' height='640' class='sn-frame'></canvas><div id='sn-hubble'></div></section>",
        &["/static/js/redox/gaia-vitruvius.js", "/static/js/redox/peace-ratio.js"])
}

pub fn render(host: &str, path: &str) -> Option<String> {
    let h = host.trim_start_matches("www.");
    let slug = path.trim_matches('/').trim_end_matches(".html");
    if h.starts_with("hud.") && h.ends_with("nestgate.io") { return Some(hud_nest(h)); }
    if h.starts_with("water.") { return Some(water(h)); }
    if h.starts_with("gaia.") { return Some(gaia_self(h)); }
    if one(h) {
        let origin = slug.trim_start_matches("origin/").trim_start_matches("origin");
        return Some(zenith(h, if origin.is_empty() { "one" } else { origin }));
    }
    None
}
