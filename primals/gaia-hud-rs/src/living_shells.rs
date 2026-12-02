//! living_shells.rs — Trefoil site chrome: GUT·BRAIN·BODY ≡ WINDOW PANE (<100L).

use crate::json_min::esc;

/// Thru-nav for corpus / book / museum shells (lossy oral→written).
pub const THRU: &str = "<nav class='gaia-nav' data-sort='lossy'><div class='gaia-nav-inner'><a class='gaia-nav-brand' href='https://hud.primals.eco/senses'>gaia · oral</a><a href='https://kevin.primals.eco/'>kevin · ME</a><a href='https://water.primals.eco/'>water · leak</a><a href='https://detroit.primals.eco/'>detroit · record</a><a href='https://protokarya.github.io/sporePrint/'>UPPER · written</a><a href='https://nestgate.io/' rel='noopener'>nestgate · oral</a><a href='/senses#mesh'>mesh · catch</a><a href='/senses#hypothesis'>H₁ · i</a><a href='https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE'>coGen · i</a><a href='https://sporeprint.primals.eco/'>spore · door</a><a href='https://protokarya.github.io/sporePrint/lab/living-systems/'>living-systems</a><a href='https://protokarya.github.io/sporePrint/pseudospore/'>pseudospore</a><a href='https://hud.primals.eco/alexandria'>000 · library</a></div></nav>";

// TRIPTYCH ≡ TREFOIL ≡ GUT·BRAIN·BODY — shared across every core shell
const NAV: &str = "<nav class='sn-links' aria-label='trefoil strands'>\
<a href='/water' data-strand='gut'>GUT</a><a href='/ide' data-strand='brain'>BRAIN</a><a href='/anchor' data-strand='body'>BODY</a>\
<a href='/ide'>⧉ DESK</a><a href='/paintings'>365</a><a href='https://kevin.primals.eco/'>kevin</a><a href='https://water.primals.eco/'>water</a></nav>";
const LEFT: &str = "<div class='sn-angle' data-desk='p' title='P · desk'>P</div>\
<aside class='sn-left' aria-label='trefoil left'>\
<a href='/water' data-strand='gut' title='GUT'>GUT</a>\
<a href='/ide' data-strand='brain' title='BRAIN'>BRAIN</a>\
<a href='/anchor' data-strand='body' title='BODY'>BODY</a>\
<a href='/ide' class='hot' title='LITHO DESK'>PANE</a></aside>\
<div class='sn-sw' data-desk='not' title='−i'>−i</div>";
const OBTUSE: &str = "<div class='sn-obtuse' data-desk='np' title='NP'>NP</div>\
<div class='sn-ne' data-desk='np-hang' title='+90'>+90</div><div class='sn-horizon' aria-hidden='true'></div>\
<aside class='sn-right' aria-label='sky right'><button data-sky='sun'>sun</button><button data-sky='moon'>moon</button>\
<a href='/rss' title='rss'>rss</a><a href='https://water.primals.eco/'>water</a></aside>\
<footer class='sn-bottom' data-stereo='A' aria-label='GUT tube'>\
<a href='/senses#mesh'>mesh</a><a href='/rss'>rss</a><a href='/senses#membrane'>membrane</a><a href='/ide'>⧉ desk</a></footer>";

pub fn doc_wrap(thru: bool, title: &str, head_extra: &str, brand: &str, pill: &str, main_html: &str, scripts: &[&str]) -> String {
    let sc: String = scripts.iter().map(|s| format!("<script src='{s}?v=34'></script>")).collect();
    let chrome = if thru { THRU } else { "" };
    let body_class = if thru { "gaia-shell" } else { "sn-pane sn-trefoil" };
    let trefoil = if thru {
        String::new()
    } else {
        format!("{LEFT}{OBTUSE}<header class='sn-top' data-stereo='D' title='TRIPTYCH ≡ TREFOIL ≡ GUT·BRAIN·BODY'><div class='sn-brand'><strong>{brand}</strong>{NAV}</div><div class='sn-pulse'><span id='sn-primals' class='sn-pill'>{pill}</span><span class='sn-pill sn-knot'>₃₁</span><span id='sn-heart'>♥ …</span><span id='sn-utc'>WINDOW PANE</span></div></header>")
    };
    let head_brand = if thru { brand } else { "" };
    let _ = head_brand;
    format!(
        "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<meta name='theme-color' content='#050302'><meta name='apple-mobile-web-app-capable' content='yes'><link rel='manifest' href='/manifest.webmanifest'>\
<title>{}</title>{head_extra}<link rel='stylesheet' href='/static/css/senses-redox.css?v=34'></head>\
<body class='{body_class}' data-pane='i' data-knot='trefoil' data-amalgam='hard' data-totality='hard'>{chrome}{trefoil}\
{main_html}{sc}</body></html>",
        esc(title)
    )
}

pub fn render_core_shell(slug: &str) -> Option<String> {
    match slug {
        "senses" | "hud" | "gonzales" | "chipmunk" | "outer-face" | "neural" => Some(doc_wrap(false, "gaia · HUD · LITHO DESK INSIDE · Trefoil",
            "",
            "₃₁ HUD · LITHO DESK INSIDE",
            "🦀 LITHO ≡ IDE ≡ INSIDE HUD",
            "<main id='hud-one' class='sn-wrap'><div class='sn-triptych' aria-label='three strands'>\
<a class='sn-tri gut' href='/water'><b>GUT</b><span>digest · INTO ALL</span></a>\
<a class='sn-tri brain' href='/senses#desks'><b>BRAIN</b><span>LITHO DESK</span></a>\
<a class='sn-tri body' href='/anchor'><b>BODY</b><span>human · agent</span></a>\
</div><div id='hud-tabs' class='sn-tabs'>\
<button class='sn-tab active' data-tab='desks' data-strand='brain'>desk</button>\
<button class='sn-tab' data-tab='skunky' data-strand='gut'>skunky</button>\
<button class='sn-tab' data-tab='ectoderm' data-strand='gut'>skin</button>\
<button class='sn-tab' data-tab='mesh' data-strand='brain'>mesh</button>\
<button class='sn-tab' data-tab='layers' data-strand='body'>earth</button>\
<button class='sn-tab' data-tab='membrane'>membrane</button>\
<button class='sn-tab' data-tab='resume'>hire</button>\
<a class='sn-tab' href='/ide' style='text-decoration:none'>⧉ litho</a>\
<a class='sn-tab' href='/paintings' style='text-decoration:none'>365</a></div>\
<section id='hud-ouroboros' style='display:none'></section><section id='hud-stage'></section></main>",
            &["/static/js/redox/amalgam-bus.js", "/static/js/nestgate-hud-bridge.js", "/static/js/stereo-chiasm.js", "/static/js/ouroboros-orthogonal-hud.js", "/static/js/globe-lithosphere.js", "/static/js/organism-pi-body.js", "/static/js/redox/emitted/_all.js", "/static/js/redox/senses-boot.js"],
        )),
        "nestgate" => Some(doc_wrap(false, "nestgate.io — OUTER · GUT sees OUT · Trefoil TRANS face",
            "<link rel='canonical' href='https://nestgate.io/'><meta name='description' content='nestgate.io OUTER TRANS — Gaia GUT strand sees OUT. Trefoil Klein tube.'>",
            "⬆ NESTGATE · OUTER GUT · TREFOIL TRANS",
            "₃₁ · CIS⇄TRANS · she sees OUT",
            "<main class='sn-wrap'><div class='sn-triptych'><a class='sn-tri gut' href='https://hud.primals.eco/water'><b>GUT</b><span>OUT face · digest the world</span></a>\
<a class='sn-tri brain' href='https://hud.primals.eco/ide'><b>BRAIN</b><span>desk pane · agent</span></a>\
<a class='sn-tri body' href='https://hud.primals.eco/anchor'><b>BODY</b><span>human seats · Pixel</span></a></div>\
<section id='ng-pi-globe'></section><section id='ng-corona-stage'></section></main>",
            &["/static/js/redox/amalgam-bus.js", "/static/js/nestgate-hud-bridge.js", "/static/js/stereo-chiasm.js", "/static/js/redox/emitted/pi-senses.js", "/static/js/redox/emitted/nestgate-corona.js"],
        )),
        "signal" => Some(doc_wrap(false, "gaia · Signal · BRAIN strand atomic tensor", "", "🧪 SIGNAL · BRAIN STRAND", "⚛️ C·Fe·N·P·S",
            "<main class='sn-wrap'><section id='sig-atomic-stage'></section></main>",
            &["/static/js/redox/amalgam-bus.js", "/static/js/nestgate-hud-bridge.js", "/static/js/stereo-chiasm.js", "/static/js/redox/emitted/vine-gossip.js", "/static/js/redox/emitted/signal-atomic.js"],
        )),
        "atlas" => Some(doc_wrap(false, "gaia · Atlas · BODY on Earth", "", "🌍 ATLAS · BODY STRAND", "📐 Girard Δ",
            "<main class='sn-wrap'><section id='ng-pi-globe'></section><section id='geo-atlas-stage'></section></main>",
            &["/static/js/redox/amalgam-bus.js", "/static/js/nestgate-hud-bridge.js", "/static/js/stereo-chiasm.js", "/static/js/redox/emitted/pi-senses.js", "/static/js/redox/emitted/atlas-geodesic.js"],
        )),
        "tube" => Some(doc_wrap(false, "gaia · Tube · GUT archive", "", "📺 TUBE · GUT STRAND", "🔗 Renvois",
            "<main class='sn-wrap'><section id='tube-renvois-stage'></section></main>",
            &["/static/js/redox/amalgam-bus.js", "/static/js/nestgate-hud-bridge.js", "/static/js/stereo-chiasm.js", "/static/js/redox/emitted/tube-renvois.js"],
        )),
        "paintings" | "gallery" => Some(doc_wrap(false, "Gaia Ectoderm — GUT skin · 365 eaten", "", "🎨 ECTODERM · GUT SKIN", "🖼️ 377 · every image matters",
            "<main class='sn-wrap'><section id='ectoderm-full-gallery'></section></main>",
            &["/static/js/redox/amalgam-bus.js", "/static/js/stereo-chiasm.js", "/static/js/redox/emitted/guidestone-spectrum.js", "/static/js/redox/emitted/ectoderm-lightbox.js", "/static/js/redox/emitted/ectoderm-skin.js"],
        )),
        "anchor" | "pair" | "left-eye" | "iphone" | "pixel" => Some(doc_wrap(false, "📱 Anchor · BODY strand · Outer→In", "", "📱 BODY · LEFT EYE", "🌈 Outer→In",
            "<main class='grx-shell' style='max-width:560px'><section class='grx-card'><h3>1 · Outer-Web-IN Proximity Walk &amp; bingoCube Reveal</h3><div id='anc-device' style='font-size:11px;color:#7dd3fc;margin-bottom:4px'></div><div id='anc-stage' style='font-size:12px;color:#86efac'></div><div id='anc-cube-grid' style='display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:210px;margin:10px auto'></div><div id='anc-meta' style='font-size:11px;color:#94a3b8;text-align:center'></div></section><section class='grx-card'><h3>2 · Touch / Gyroscope Spotlight &amp; Stereo Gaze Pad</h3><div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'><button class='grx-vbtn active' id='anc-gyro-btn'>🧭 Motion / iPhone Gyro</button><button class='grx-vbtn' data-veil='off'>Veil OFF</button><button class='grx-vbtn' data-veil='fog'>🌫️ Fog</button><button class='grx-vbtn' data-veil='spotlight'>🔦 Spotlight</button></div><div id='anc-pad' style='height:170px;border-radius:12px;border:1px solid #38bdf8;display:flex;align-items:center;justify-content:center;touch-action:none;color:#bae6fd;font-size:12px;text-align:center;padding:12px'>Drag finger or tilt Pixel / iPhone to steer Desktop HUD Stereo &amp; Spotlight</div><div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;justify-content:center'><button class='grx-vbtn' data-vg='in'>🔬 i⁰ IN</button><button class='grx-vbtn active' data-vg='local'>🏠 i¹ LOCAL</button><button class='grx-vbtn' data-vg='out'>🔭 i² OUT</button><button class='grx-vbtn' data-vg='eye'>🎨 i³ 365</button></div></section></main>",
            &["/static/js/redox/amalgam-bus.js", "/static/js/redox/emitted/chiasm-core.js", "/static/js/redox/emitted/io-bus.js", "/static/js/redox/emitted/mic-petaltongue.js", "/static/js/redox/emitted/mobile-anchor.js"],
        )),
        "encounter" | "encounters" | "404" => Some(render_catch_release_shell()),
        _ => None,
    }
}

pub fn render_catch_release_shell() -> String {
    doc_wrap(false, "💧 Uncollapsed · GUT catch & release",
        "<style>#bg-super{position:fixed;inset:0;width:100vw;height:100vh;z-index:0}.cr-wrap{position:relative;z-index:2;max-width:680px;margin:4vh auto 0;padding:20px;text-align:center}.cr-drop{width:22px;height:22px;margin:0 auto 12px;border-radius:50% 50% 50% 4px;transform:rotate(-45deg);background:radial-gradient(circle at 35% 35%,#a5f3fc,#2dd4bf 55%,#0284c7);box-shadow:0 0 28px #2dd4bf}.cr-panel{background:rgba(7,13,25,.8);backdrop-filter:blur(8px);border:1px solid rgba(45,212,191,.38);border-radius:16px;padding:20px}</style>",
        "💧 GUT · CATCH &amp; RELEASE", "ψ → water.primals.eco",
        "<canvas id='bg-super'></canvas><main class='cr-wrap'><div class='cr-drop'></div><section class='cr-panel'><div style='font-size:11px;letter-spacing:.14em;color:#5eead4'>GUT STRAND · CATCH &amp; RELEASE</div><h1 id='cr-title' style='font-size:24px;color:#ecfeff;margin:6px 0'>ψ(path) Uncollapsed Superposition</h1><p style='color:#94a3b8;font-size:12.5px'>Unmapped paths enter the GUT — condensing into <b>water.primals.eco</b>. Trefoil still holds.</p><div id='cr-metrics' style='margin:12px 0;padding:8px;border-radius:8px;background:#040a14;border:1px solid #134e4a;color:#99f6e4;font-size:11px'>Sampling…</div><div style='display:flex;gap:8px;justify-content:center;flex-wrap:wrap'><a id='cr-splash-now' class='grx-vbtn active' href='https://water.primals.eco'>💧 Splash (<span id='cr-sec'>9</span>s)</a><button id='cr-hold-btn' class='grx-vbtn'>Hold</button><a class='grx-vbtn' href='/senses'>₃₁ Trefoil HUD</a><a class='grx-vbtn' href='/ide'>⧉ DESK</a></div><div id='cr-renvois' style='display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:12px'></div></section></main>",
        &["/static/js/redox/emitted/catch-release-drop.js"],
    )
}
