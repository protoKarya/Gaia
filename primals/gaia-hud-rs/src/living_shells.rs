//! living_shells.rs — fly organism chrome: BRAIN·EYE·BODY (Gaia·HUD·nestgate) ≡ WINDOW PANE.

use crate::json_min::esc;

/// Thru-nav for corpus / book / museum shells (lossy oral→written).
pub const THRU: &str = "<nav class='gaia-nav' data-sort='lossy' data-face='human'><div class='gaia-nav-inner'><a class='gaia-nav-brand' href='https://primals.eco/'>gaia · primals land</a><a href='https://kevin.primals.eco/'>kevin · ME</a><a href='https://water.primals.eco/'>water · below</a><a href='https://gaia.primals.eco/'>gaia · FOREHEAD</a><a href='https://hud.primals.eco/senses#university'>university</a><a href='https://detroit.primals.eco/'>detroit · wide body</a><a href='https://tuebor.primals.eco/'>tuebor · tail</a><a href='https://hud.primals.eco/senses#detroit'>surface walk</a><a href='https://github.com/defendDetroit/publicRecord'>publicRecord</a><a href='https://protokarya.github.io/sporePrint/'>sporePrint · birth</a><a href='https://nestgate.io/' rel='noopener'>nestgate · fly BODY</a><a href='https://nestgate.io/play' rel='noopener' title='Numinous rooms THROUGH nestgate'>PLAY · rooms</a><a href='https://hud.primals.eco/senses#mesh'>mesh · catch</a><a href='https://hud.primals.eco/' title='DISSOLVE page'>hud · dissolve</a><a href='https://library.primals.eco/'>000 · library</a></div></nav>";

// TRIPTYCH ≡ TREFOIL ≡ GUT·BRAIN·BODY — shared across every core shell
// OUTER public Trefoil (persistent) → click INNER nestgate.io → pull ↑ HUD sovereign browser
// WAN mesh ONLY · primals.eco · primal.eco · nestgate.io — fully hosted UP INTO WAN
const NAV: &str = "<nav class='sn-links' aria-label='fly organism · trefoil strands'>\
<a href='/flybrain' data-strand='brain' data-fly-part='brain' title='Gaia IS flyBrain'>BRAIN</a>\
<a href='/senses#eye' data-strand='eye' data-fly-part='eye' title='HUD compound eye'>EYE</a>\
<a href='https://nestgate.io/?from=hud-trefoil' data-strand='body' data-fly-part='body' data-tf-dive='nest' data-nest-path='/' title='nestgate.io fly BODY'>BODY</a>\
<a href='/bingo' data-strand='bingo' data-fly-part='bingo' title='bingoCube · GAIA atomic gaze'>bingoCube</a>\
<a href='https://nestgate.io/play?from=hud-trefoil' data-strand='play' data-tf-dive='nest' data-nest-path='/play' title='Numinous rooms THROUGH'>PLAY</a>\
<a href='https://nestgate.io/atlas?from=hud-trefoil' data-strand='atlas' data-tf-dive='nest' data-nest-path='/atlas'>atlas</a>\
<a href='https://primals.eco/' data-tf-dive='up' data-strand='desk' title='PULL ↑ primals land'>⧉ DESK</a>\
<a href='https://hud.primals.eco/paintings' data-strand='paintings'>365</a>\
<a href='https://kevin.primals.eco/' data-strand='kevin'>kevin</a>\
<a href='https://water.primals.eco/' data-strand='water'>water</a>\
<a href='https://detroit.primals.eco/' data-strand='detroit' title='wide body public record'>detroit</a>\
<a href='https://tuebor.primals.eco/' data-strand='tuebor'>tuebor</a>\
<a href='https://primals.eco/' data-strand='land'>land</a>\
<a href='https://primal.eco/' data-strand='up' title='telescope UP'>primal ↑</a></nav>";
const LEFT: &str = "<div class='sn-angle' data-desk='p' data-hud-edge='1' title='P · SHADOW EDGE'>P</div>\
<aside class='sn-left' data-hud-layer='shadow' data-hud-edge='edge-left' aria-label='SHADOW left · fly organism'>\
<a href='/flybrain' data-strand='brain' data-fly-part='brain' title='Gaia flyBrain'>BRAIN</a>\
<a href='/senses#eye' data-strand='eye' data-fly-part='eye' title='compound eye'>EYE</a>\
<a href='https://nestgate.io/?from=hud-trefoil' data-strand='body' data-fly-part='body' data-tf-dive='nest' data-nest-path='/' title='nestgate.io fly BODY'>BODY</a>\
<a href='https://nestgate.io/play?from=hud-trefoil' data-strand='play' data-tf-dive='nest' data-nest-path='/play' title='PLAY rooms'>PLAY</a>\
<a href='https://primals.eco/' class='hot' data-tf-dive='up' data-strand='desk' title='primals.eco land'>DESK</a></aside>\
<div class='sn-sw' data-desk='not' data-hud-layer='shadow' data-hud-edge='edge-left' title='−i · SHADOW EDGE'>−i</div>";
const OBTUSE: &str = "<div class='sn-obtuse' data-desk='np' data-hud-layer='shadow' data-hud-edge='edge-right' title='NP · SHADOW EDGE'>NP</div>\
<div class='sn-ne' data-desk='np-hang' data-hud-layer='shadow' data-hud-edge='edge-right' title='+90 · SHADOW EDGE'>+90</div><div class='sn-horizon' aria-hidden='true'></div>\
<aside class='sn-right' data-hud-layer='shadow' data-hud-edge='edge-right' aria-label='SHADOW right'><button data-sky='sun'>sun</button><button data-sky='moon'>moon</button>\
<a href='https://nestgate.io/rss' data-strand='rss' title='rss'>rss</a><a href='https://nestgate.io/?from=hud-trefoil' data-strand='nest' data-tf-dive='nest' title='INNER nestgate'>nest</a>\
<a href='https://nestgate.io/play' data-strand='play' data-tf-dive='nest' data-nest-path='/play' title='PLAY'>play</a>\
<a href='https://water.primals.eco/' data-strand='water'>water</a></aside>\
<footer class='sn-bottom' data-stereo='A' data-hud-layer='shadow' data-hud-edge='edge-bottom' aria-label='SHADOW bottom · WAN cross-nav'>\
<a href='/static/site/index.html' data-strand='site' title='Taxus Site Tree · browsable mesh'>Site</a>\
<a href='https://nestgate.io/?from=hud-trefoil' data-strand='nest' data-tf-dive='nest'>nest</a>\
<a href='https://nestgate.io/play?from=hud-trefoil' data-strand='play' data-tf-dive='nest' data-nest-path='/play'>play</a>\
<a href='https://hud.primals.eco/senses#mesh' data-strand='mesh'>mesh</a><a href='https://nestgate.io/rss' data-strand='rss'>rss</a><a href='https://hud.primals.eco/senses#membrane' data-strand='membrane'>membrane</a>\
<a href='https://primals.eco/' data-tf-dive='up' data-strand='desk' title='primals.eco'>⧉ desk ↑</a></footer>";

/// PLAY / experiment faces — side rails → labs + sporePrint, NOT HUD flybrain/senses.
const PLAY_NAV: &str = "<nav class='sn-links' aria-label='experiment · sporePrint strands'>\
<a href='/lithium' data-strand='lithium' title='LiTHIUM living suite'>LiTHIUM</a>\
<a href='/experiments' data-strand='desk' title='all labs desk'>DESK</a>\
<a href='https://protokarya.github.io/sporePrint/science/' data-strand='eye' data-chrome-preserve='1' title='sporePrint science'>SCIENCE</a>\
<a href='https://nestgate.io/play' data-strand='play' title='Numinous rooms'>PLAY</a>\
<a href='https://protokarya.github.io/sporePrint/' data-strand='crown' data-chrome-preserve='1' title='sporePrint crown'>sporePrint</a>\
<a href='/lithium#thesis-01_introduction' data-strand='thesis' title='living thesis on HUD'>thesis</a>\
<a href='/gps' data-strand='water' title='tideGlass GPS face'>tideGlass</a></nav>";
const PLAY_LEFT: &str = "<div class='sn-angle' data-desk='p' data-hud-edge='1' title='P · experiment edge'>P</div>\
<aside class='sn-left' data-hud-layer='shadow' data-hud-edge='edge-left' data-rail='experiment' aria-label='experiment left · labs + sporePrint'>\
<a href='https://hud.primals.eco/gps' data-strand='brain' title='tideGlass · live experiments'>LABS</a>\
<a href='https://protokarya.github.io/sporePrint/science/' data-strand='eye' data-chrome-preserve='1' title='sporePrint science docs'>SCIENCE</a>\
<a href='https://nestgate.io/play' data-strand='play' title='Numinous PLAY rooms'>PLAY</a>\
<a href='https://protokarya.github.io/sporePrint/' data-strand='crown' data-chrome-preserve='1' title='sporePrint · birth docs'>spore</a>\
<a href='https://hud.primals.eco/experiments' class='hot' data-strand='desk' title='all labs desk'>DESK</a></aside>\
<div class='sn-sw' data-desk='not' data-hud-layer='shadow' data-hud-edge='edge-left' title='−i'>−i</div>";
const PLAY_OBTUSE: &str = "<div class='sn-obtuse' data-desk='np' data-hud-layer='shadow' data-hud-edge='edge-right' title='NP'>NP</div>\
<div class='sn-ne' data-desk='np-hang' data-hud-layer='shadow' data-hud-edge='edge-right' title='+90'>+90</div><div class='sn-horizon' aria-hidden='true'></div>\
<aside class='sn-right' data-hud-layer='shadow' data-hud-edge='edge-right' data-rail='experiment' aria-label='experiment right · docs'>\
<button data-sky='sun'>sun</button><button data-sky='moon'>moon</button>\
<a href='https://protokarya.github.io/sporePrint/' data-strand='crown' data-chrome-preserve='1' title='sporePrint crown'>spore</a>\
<a href='https://protokarya.github.io/sporePrint/science/' data-strand='science' data-chrome-preserve='1' title='science docs'>science</a>\
<a href='https://nestgate.io/play' data-strand='play' title='PLAY rooms'>play</a>\
<a href='https://hud.primals.eco/gps' data-strand='water' title='tideGlass'>tide</a></aside>\
<footer class='sn-bottom' data-stereo='A' data-hud-layer='shadow' data-hud-edge='edge-bottom' data-rail='experiment' aria-label='experiment bottom'>\
<a href='https://hud.primals.eco/gps' data-strand='brain'>tideGlass</a>\
<a href='https://hud.primals.eco/experiments' data-strand='desk'>labs desk</a>\
<a href='https://nestgate.io/play' data-strand='play'>play</a>\
<a href='https://protokarya.github.io/sporePrint/' data-strand='crown' data-chrome-preserve='1'>sporePrint</a>\
<a href='https://protokarya.github.io/sporePrint/science/' data-strand='science' data-chrome-preserve='1'>science</a>\
<a href='https://protokarya.github.io/sporePrint/thesis/' data-strand='thesis' data-chrome-preserve='1'>thesis</a></footer>";

/// Fixed fly chrome. A page that already names a protein does not receive it again.
/// Senses opens through the O(1) shell in static/rustscript/src/hud-o1.ts, not a second copy of this list.
const FLY_ONCE: &[&str] = &[
    "/static/js/redox/emitted/bingo-bag.js",
    "/static/js/redox/emitted/object-membrane.js",
    "/static/js/redox/emitted/hud-layered-view.js",
    "/static/js/redox/emitted/site-index.js",
    "/static/js/redox/emitted/hud-controls.js",
    "/static/js/redox/emitted/mendeleev-keyboard.js",
    "/static/js/redox/emitted/animat-bridge.js",
    "/static/js/redox/emitted/self-footprint.js",
    "/static/js/redox/emitted/petal-tongue-hud.js",
    "/static/js/redox/emitted/bingocube-live.js",
    "/static/js/redox/emitted/fly-aspect-eyes.js",
    "/static/js/redox/emitted/pi-budget.js",
    "/static/js/redox/emitted/organism-pi-body.js",
    "/static/js/redox/emitted/pi-senses.js",
    "/static/js/redox/emitted/fly-organism-chrome.js",
];

fn push_once(sc: &mut String, seen: &mut std::collections::HashSet<String>, src: &str) {
    let bare = src.split('?').next().unwrap_or(src);
    if !seen.insert(bare.to_string()) {
        return;
    }
    if src.contains('?') {
        sc.push_str(&format!("<script src='{src}'></script>"));
    } else {
        sc.push_str(&format!("<script src='{src}?v=112'></script>"));
    }
}

pub fn doc_wrap(thru: bool, title: &str, head_extra: &str, brand: &str, pill: &str, main_html: &str, scripts: &[&str]) -> String {
    doc_wrap_mode(thru, false, false, title, head_extra, brand, pill, main_html, scripts)
}

/// PLAY / Numinous face — experiment + sporePrint rails (not HUD flybrain/senses).
/// `embed=true` → chrome-free canvas for tideGlass iframes.
pub fn play_wrap(embed: bool, title: &str, head_extra: &str, brand: &str, pill: &str, main_html: &str, scripts: &[&str]) -> String {
    doc_wrap_mode(false, true, embed, title, head_extra, brand, pill, main_html, scripts)
}

fn doc_wrap_mode(
    thru: bool,
    play_face: bool,
    embed: bool,
    title: &str,
    head_extra: &str,
    brand: &str,
    pill: &str,
    main_html: &str,
    scripts: &[&str],
) -> String {
    let mut seen = std::collections::HashSet::<String>::new();
    let mut sc = String::new();
    for s in scripts {
        push_once(&mut sc, &mut seen, s);
    }
    push_once(&mut sc, &mut seen, "/static/js/redox/emitted/aspect-stabilize.js?v=1");
    if !embed {
        push_once(&mut sc, &mut seen, "/static/js/redox/emitted/chrome-wire.js?v=112");
        if !play_face {
            push_once(&mut sc, &mut seen, "/static/js/redox/emitted/hud-persistent-ide.js?v=102");
            for s in FLY_ONCE {
                push_once(&mut sc, &mut seen, s);
            }
        } else {
            // PLAY face: chrome-wire for crown aliases · no π BODY / flyBrain overlay
            push_once(&mut sc, &mut seen, "/static/js/redox/emitted/fly-organism-chrome.js?v=112");
        }
    }
    let chrome = if thru && !embed { THRU } else { "" };
    let body_class = if embed {
        "sn-pane sn-embed sn-play"
    } else if thru {
        "gaia-shell"
    } else if play_face {
        "sn-pane sn-trefoil sn-play"
    } else {
        "sn-pane sn-trefoil"
    };
    let face = if thru { "human" } else { "trans" };
    let trefoil = if thru || embed {
        String::new()
    } else if play_face {
        format!("{PLAY_LEFT}{PLAY_OBTUSE}<header class='sn-top' data-stereo='D' data-hud-layer='shadow' data-hud-edge='edge-top' data-rail='experiment' title='experiment + sporePrint rails · not HUD'><div class='sn-brand'><strong>{brand}</strong>{PLAY_NAV}</div><div class='sn-pulse'><span id='sn-primals' class='sn-pill'>{pill}</span><span class='sn-pill sn-knot'>₃₁</span><span id='sn-heart'>♥ …</span><span id='sn-utc'>PLAY</span></div></header>")
    } else {
        format!("{LEFT}{OBTUSE}<header class='sn-top' data-stereo='D' data-hud-layer='shadow' data-hud-edge='edge-top' title='HUD SHADOW edges · browser+IDE+desk · ALL *.primals.eco · middle=display'><div class='sn-brand'><strong>{brand}</strong>{NAV}</div><div class='sn-pulse'><span id='sn-primals' class='sn-pill'>{pill}</span><span class='sn-pill sn-knot'>₃₁</span><span id='sn-heart'>♥ …</span><span id='sn-utc'>WINDOW PANE</span></div></header>")
    };
    let display = if embed {
        format!("<div id='play-embed' data-hud-pane='embed' data-organ='play' data-embed='1' aria-label='Numinous room embed'>{main_html}</div>")
    } else {
        format!("<div id='hud-display' data-hud-pane='display' data-hud-layer='middle' data-fly='1' aria-label='HUD display · compound eye field'>{main_html}</div>")
    };
    let embed_attr = if embed { " data-embed='1'" } else { "" };
    let organ_attr = if play_face || embed { " data-organ='play' data-experiment-rail='1'" } else { "" };
    format!(
        "<!DOCTYPE html><html lang='en' data-face='{face}' data-fly='1'{embed_attr}{organ_attr} data-hud-ide='1' data-hud-layer='shadow' data-hud-role='browser-ide-desk' data-organism='o.69.0.96.O' data-gaia-home='GAIA@HOME' data-mesh='wan' data-mesh-law='primals.eco|primal.eco|nestgate.io' data-fly-law='Gaia=flyBrain|HUD=compound-eye|nestgate=BODY|bingoCube=gaze'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<meta name='theme-color' content='#050302'><meta name='apple-mobile-web-app-capable' content='yes'><meta name='gaia-fly' content='brain=Gaia;eye=HUD;body=nestgate.io;gaze=bingoCube;atomic=o.69.0.96.O'><link rel='manifest' href='/manifest.webmanifest'>\
<title>{}</title>{head_extra}<link rel='stylesheet' href='/static/css/senses-redox.css?v=53'>\
<style>html[data-embed='1'] .sn-left,html[data-embed='1'] .sn-right,html[data-embed='1'] .sn-top,html[data-embed='1'] .sn-bottom,html[data-embed='1'] #fly-organism-ribbon{{display:none!important}}body.sn-embed{{margin:0;padding:0;background:#05070a}}body.sn-embed #play-embed,body.sn-embed main.sn-wrap{{max-width:none;margin:0;padding:8px}}body.sn-play .sn-left a,body.sn-play .sn-right a{{font-size:11px}}</style></head>\
<body class='{body_class}' data-face='{face}' data-fly='1'{embed_attr}{organ_attr} data-pane='i' data-knot='trefoil' data-amalgam='hard' data-totality='hard' data-hud-ide='browser-ide-desk' data-hud-layer='shadow' data-organism='o.69.0.96.O' data-gaia-home='GAIA@HOME' data-mesh='wan' data-mesh-law='primals.eco|primal.eco|nestgate.io'>{chrome}{trefoil}\
{display}{sc}</body></html>",
        esc(title)
    )
}

/// Query-aware PLAY shell — embed=1 strips HUD chrome for tideGlass iframes.
pub fn render_play_shell(query: &str) -> String {
    let embed = query.split('&').any(|p| {
        let p = p.trim();
        p == "embed=1" || p.starts_with("embed=1") || p == "embed=true"
    });
    let (t, h, b, p, _) = crate::numinous_play::page_bits();
    let sc: &[&str] = if embed {
        &[
            "/static/js/redox/emitted/amalgam-bus.js",
            "/static/js/redox/emitted/numinous-play.js",
        ]
    } else {
        &[
            "/static/js/redox/emitted/amalgam-bus.js",
            "/static/js/redox/emitted/nestgate-hud-bridge.js",
            "/static/js/redox/emitted/stereo-chiasm.js",
            "/static/js/redox/emitted/numinous-play.js",
        ]
    };
    let main = if embed {
        "<main class='sn-wrap' data-organ='play' data-embed='1'><section id='numinous-play' data-organ='play'></section></main>"
    } else {
        "<main class='sn-wrap' data-organ='play'><p class='sn-kv'>THROUGH nestgate · Numinous rooms · side rails = labs + <a href='https://protokarya.github.io/sporePrint/'>sporePrint</a> (not HUD) · agents use <code>/api/rooms</code></p>\
<div class='sn-triptych' aria-label='play strands'>\
<a class='sn-tri gut' href='https://nestgate.io/play?room=times-tables' data-strand='play'><b>PLAY</b><span>times-tables flagship</span></a>\
<a class='sn-tri brain' href='https://hud.primals.eco/gps' data-strand='brain'><b>TIDEGLASS</b><span>live experiments</span></a>\
<a class='sn-tri body' href='https://protokarya.github.io/sporePrint/science/' data-strand='crown' data-chrome-preserve='1'><b>sporePrint</b><span>science docs</span></a></div>\
<section id='numinous-play' data-organ='play'></section></main>"
    };
    play_wrap(embed, t, h, b, p, main, sc)
}

pub fn render_core_shell(slug: &str) -> Option<String> {
    match slug {
        "dissolve" | "hud-dissolve" => Some(doc_wrap(false, "hud.primals.eco · DISSOLVE · Klein fold",
            "<meta name='description' content='DISSOLVE · UPPER Klein face · HORIZON fold · LOWER FootPrint GIS + bingoCube nestgate.io π BODY. Landing = primals.eco ABOVE water. HUD chrome = persistent IDE.'><link rel='canonical' href='https://hud.primals.eco/'><meta name='gaia-klein' content='upper=face;horizon=fold;lower=footprint+bingoCube;body=nestgate.io'>",
            "✧ DISSOLVE · Klein fold",
            "UPPER face · HORIZON fold · LOWER π BODY",
            "<main class='sn-wrap sn-dissolve-fold-host' data-pane='dissolve' data-fly='1' data-klein-fold='1' data-pi-body='1' style='max-width:none;margin:0;padding:0'>\
<div class='sn-dissolve-fold' data-klein-fold='1' data-pi-body='1'>\
<section id='klein-fold-skin' class='sn-fold-skin' data-fold='above' data-hud-size='face' aria-label='Klein face · SKIN above horizon'>\
<div class='sn-fold-eyebrow' data-hud-size='atom'>DISSOLVE · KLEIN FACE · ABOVE HORIZON</div>\
<h1 class='sn-fold-title' data-hud-size='title'>hud.primals.eco dissolves · Klein face</h1>\
<p class='sn-fold-lede' data-hud-size='kv'>Singular HUD face is gone as the home. <b style='color:#86efac'>primals.eco</b> lands just <b>ABOVE</b> <a href='https://water.primals.eco/' style='color:#67e8f9'>water</a>. After the mid horizon, this face <b style='color:#d8b4fe'>folds over</b> the nestgate.io π BODY.</p>\
<div class='sn-fold-actions' data-hud-size='control'>\
<a class='grx-vbtn active' href='https://primals.eco/'>primals · land ↑</a>\
<a class='grx-vbtn' href='https://water.primals.eco/'>water · below</a>\
<a class='grx-vbtn' href='#fold'>fold Klein ↓</a>\
<a class='grx-vbtn' href='https://detroit.primals.eco/'>detroit in fold</a>\
</div>\
<div id='klein-fold-hud' data-klein-fold='1' data-hud-size='kv'></div>\
</section>\
<div id='klein-fold-horizon' class='sn-fold-horizon' role='separator' data-hud-size='atom' aria-label='Klein fold horizon · face folds over π BODY'></div>\
<section id='klein-fold-body' class='sn-fold-body' data-fold='below' data-pi-body='1' data-pi-role='content' data-pi-view='1' data-hud-size='gis' aria-label='π BODY · FootPrint GIS + bingoCube'>\
<div class='sn-fold-body-chrome' data-hud-size='label'><b>π BODY</b> · nestgate.io · SELF FootPrint GIS + bingoCube\
<a href='https://nestgate.io/' data-hud-size='chrome'>nestgate</a><a href='/bingo' data-hud-size='chrome'>bingoCube</a>\
<a href='/senses#self-fp' data-hud-size='chrome'>SELF FP</a>\
<a href='https://footprint.primals.eco/' rel='noopener' data-hud-size='chrome' title='OTHER organ · Earth globe'>World Earth ↗</a>\
<a id='right-foot-hud' href='/right-foot/' data-hud-size='chrome' title='left foot · inner root'>Left foot</a>\
<button type='button' class='grx-vbtn' id='kf-fold-btn' data-hud-size='control'>fold Klein ↓</button></div>\
<div class='sn-fold-split'>\
<aside class='sn-fold-bingo' id='klein-fold-bingo' data-hud-size='kv' aria-label='bingoCube π BODY'></aside>\
<div id='klein-fold-fp' class='sn-fold-fp sfp-host' data-hud-size='gis' data-pi-role='content' data-pi-view='1' data-gis='self' aria-label='SELF FootPrint · nestgate π BODY · NOT Earth'></div>\
</div></section></div></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/gaia-pt-host.js", "/static/js/redox/emitted/pi-budget.js", "/static/js/redox/emitted/hud-layered-view.js", "/static/js/redox/emitted/animat-bridge.js", "/static/js/redox/emitted/self-footprint.js", "/static/js/redox/emitted/petal-tongue-hud.js", "/static/js/redox/emitted/klein-fold-hud.js", "/static/js/redox/emitted/bingocube-live.js", "/static/js/redox/emitted/organism-pi-body.js"],
        )),
        // primals | land | apex → NOT here. Rich human landing lives in data/organs/primals.json
        // (Gaia — ecoPrimals · spotlight cards · organism grid). living_organs falls through.
        "senses" | "hud" | "chipmunk" | "outer-face" | "neural" => Some(doc_wrap(false, "gaia · flyBrain · compound eye · nestgate body",
            "<meta name='description' content='Gaia IS flyBrain · HUD is the compound eye · nestgate.io is the fly BODY · bingoCube saccade'><meta name='gaia-fly' content='brain=Gaia;eye=HUD;body=nestgate.io'>",
            "₃₁ COMPOUND EYE · flyBrain",
            "Gaia=brain · HUD=eye · nestgate=body",
            "<main id='hud-one' class='sn-wrap' data-sovereign='1' data-fly='1' data-fly-part='eye' data-fly-body='https://nestgate.io/' data-fly-brain='/flybrain'>\
<p class='sn-kv' id='fly-law' style='margin:6px 0 10px'>Gaia = <b>flyBrain</b> · this HUD = <b>compound eye</b> · <a href='https://nestgate.io/?from=fly-eye'>nestgate.io</a> = <b>fly BODY</b> · <a id='right-foot-hud' href='/right-foot/' title='left foot · inner root'>Left foot</a></p>\
<div class='sn-triptych' aria-label='fly organism · brain · eye · body' data-fly-tri='1'>\
<a class='sn-tri gut' href='/flybrain' data-strand='brain' data-fly-part='brain' data-spot='flybrain' data-layer='2'><b>BRAIN</b><span>Gaia flyBrain · NPU</span></a>\
<a class='sn-tri brain' href='/senses#eye' data-strand='eye' data-fly-part='eye' data-spot='vitruvian' data-layer='1'><b>EYE</b><span>compound HUD · ommatidia</span></a>\
<a class='sn-tri body' href='https://nestgate.io/?from=fly-eye' data-strand='body' data-fly-part='body' data-tf-dive='nest' data-nest-path='/' data-spot='body' data-layer='1'><b>BODY</b><span>nestgate.io · THROUGH</span></a>\
</div>\
<section id='fly-compound' class='sn-box' style='border-color:#f5c54255;margin:8px 0' data-petal='compound-eye'>\
<p class='sn-kv' style='margin:0 0 8px'>L · R · 3rd = compound eye · nestgate circles = <b>nerve cluster</b> · ↑ pull into HUD · ↓ push into BODY</p>\
<div style='display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start'>\
<div style='flex:0 0 auto'><div class='sn-kv'>ommatidia</div><div id='fly-ommatidia' class='bc-grid' style='display:grid;grid-template-columns:repeat(5,1fr);gap:4px;max-width:200px'></div><div id='fly-gaze' class='sn-kv' style='font-size:11px;margin-top:6px'>gaze: —</div></div>\
<div style='flex:1 1 280px;min-width:0'><div class='sn-kv'>BODY · nestgate nerve portals live here</div>\
<iframe id='fly-body-frame' title='nestgate · fly body · nerve cluster' loading='lazy' referrerpolicy='no-referrer-when-downgrade' src='https://nestgate.io/?from=fly-nerve&embed=1' style='width:100%;min-height:260px;border:1px solid #334155;border-radius:10px;background:#02060e'></iframe>\
<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:6px'><a class='grx-vbtn' href='https://nestgate.io/'>nerve BODY ↗</a><a class='grx-vbtn' href='https://nestgate.io/play'>PLAY ↗</a><a class='grx-vbtn' href='https://nestgate.io/atlas'>atlas ↗</a><a class='grx-vbtn' href='/bingo'>bingoCube ↗</a><a class='grx-vbtn' href='/flybrain'>flyBrain ↗</a></div></div>\
</div></section>\
<section id='fly-nerve-cluster' data-petal='fly-nerve-cluster' aria-label='fly nerve cluster · L R 3rd · nestgate portals'></section>\
<div id='hud-tabs' class='sn-tabs' data-hud-cam='1=1' data-fly-ommatidia='1' title='ommatidia · each tab is a facet of the compound eye'>\
<button class='sn-tab' data-spot='earth' data-tab='layers' data-layer='1' data-strand='body' data-tf-dive='nest' data-nest-path='/atlas' data-facet='0'>L1 earth</button>\
<button class='sn-tab' data-spot='membrane' data-tab='membrane' data-layer='1' data-facet='1'>membrane</button>\
<button class='sn-tab' data-spot='hire' data-tab='resume' data-layer='1' data-facet='2'>hire</button>\
<button class='sn-tab' data-spot='desk' data-tab='desks' data-layer='2' data-strand='brain' data-tf-dive='up' data-facet='3'>L2 desk ↑</button>\
<button class='sn-tab' data-spot='mirror' data-tab='mirror' data-layer='2' data-facet='4' title='as above so below'>mirror</button>\
<button class='sn-tab' data-spot='mesh' data-tab='mesh' data-layer='2' data-facet='5'>mesh</button>\
<button class='sn-tab' data-spot='litho' data-tab='litho' data-layer='2' data-href='/ide' data-facet='6'>litho</button>\
<button class='sn-tab' data-spot='skunky' data-tab='skunky' data-layer='3' data-strand='gut' data-tf-dive='nest' data-nest-path='/' data-facet='7'>L3 nest</button>\
<button class='sn-tab' data-spot='play' data-tab='play' data-layer='3' data-strand='play' data-tf-dive='nest' data-nest-path='/play' data-facet='8' title='Numinous rooms THROUGH nestgate'>PLAY</button>\
<button class='sn-tab' data-spot='skin' data-tab='ectoderm' data-layer='3' data-facet='9'>skin</button>\
<button class='sn-tab' data-spot='water' data-tab='water' data-layer='3' data-href='/water' data-facet='10'>water</button>\
<button class='sn-tab' data-spot='detroit' data-tab='detroit' data-layer='2' data-facet='11' title='wide body · publicRecord'>detroit</button>\
<button class='sn-tab' data-spot='tuebor' data-tab='tuebor' data-layer='2' data-href='https://tuebor.primals.eco/' data-facet='12' title='tail · I will defend'>tuebor</button>\
<button class='sn-tab' data-spot='primals' data-tab='primals' data-layer='2' data-vit='1' data-facet='13' title='Rust Primals · NUCLEUS'>primals</button>\
<button class='sn-tab' data-spot='university' data-tab='university' data-layer='1' data-vit='1' data-facet='14' title='FOREHEAD · Gaia University'>university</button>\
<button class='sn-tab active' data-spot='vitruvian' data-tab='vitruvian' data-layer='1' data-vit='1' data-facet='15' title='compound eye default · nestgate body live'>EYE LIVE</button>\
<button class='sn-tab' data-spot='body' data-tab='body' data-layer='1' data-vit='1' data-facet='16' title='nestgate BODY folded into eye'>BODY</button>\
<button class='sn-tab' data-spot='self-fp' data-tab='self-fp' data-layer='1' data-vit='1' data-facet='21' title='SELF FootPrint · Vitruvian GIS · nestgate paths · NOT World Earth'>SELF FP</button>\
<button class='sn-tab' data-spot='corona' data-tab='corona' data-layer='1' data-facet='17' title='nestgate corona orrery'>orrery</button>\
<button class='sn-tab' data-spot='klein' data-tab='klein' data-layer='1' data-facet='18' title='Klein fold BODY⇄SKIN'>Klein</button>\
<button class='sn-tab' data-spot='flybrain' data-tab='flybrain' data-layer='2' data-strand='brain' data-href='/flybrain' data-facet='19' title='Gaia IS flyBrain'>flyBrain</button>\
<button class='sn-tab' data-spot='art' data-tab='art' data-layer='3' data-href='/paintings' data-facet='20'>365</button></div>\
<section id='hud-ouroboros' class='sn-earth-under' aria-label='Earth under · compound eye field'></section>\
<div id='biome-heart' data-hud-ai='biomeGate'></div>\
<div id='coding-agent-hud' data-coding-agent='1'></div>\
<div id='klein-fold-hud' data-klein-fold='1'></div>\
<div id='hud-body-klein' data-petal='hud-body-klein' data-law='nestgate = fly BODY · Klein-folded into compound eye' aria-label='fly BODY in eye'></div>\
<section id='hud-stage' class='sn-hud-over-earth' data-cam='layers-1-2-3' data-sovereign='1' data-hud-mode='compound-eye' data-fly-eye='1' aria-label='COMPOUND EYE · flyBrain drives · nestgate body'></section></main>",
            &[
                "/static/js/redox/emitted/amalgam-bus.js",
                "/static/js/redox/emitted/biomegate-footprint-bridge.js",
                "/static/js/redox/emitted/null-point.js",
                "/static/js/redox/emitted/senses-larval-gate.js",
                "/static/js/redox/emitted/footprint-live.js",
                "/static/js/redox/emitted/hud-body-klein.js",
                "/static/js/redox/emitted/bingocube-live.js",
                "/static/js/redox/emitted/compound-eye.js",
                "/static/js/redox/emitted/fly-nerve-cluster.js",
                "/static/js/redox/emitted/fly-aspect-eyes.js",
                "/static/js/redox/emitted/self-footprint.js",
                "/static/js/redox/emitted/bingo-bag.js",
                "/static/js/redox/emitted/object-membrane.js",
                "/static/js/redox/emitted/gaia-eyes.js",
                "/static/js/redox/emitted/stereo-chiasm.js",
                "/static/js/redox/emitted/senses-boot.js",
            ],
        )),
        "university" | "forehead" | "gaiau" | "gaiau-campus" => Some(doc_wrap(true, "gaia · FOREHEAD · Gaia University over MSU",
            "<meta name='description' content='gaia.primals.eco FOREHEAD — Gaia University floats over MSU · FootPrint anchor · sporePrint birth · art science ethics'><link rel='canonical' href='https://gaia.primals.eco/'>",
            "FOREHEAD · Gaia University",
            "over MSU · sporePrint birth",
            "<main class='sn-wrap' data-fly='1' data-fly-part='eye' data-pane='university' data-atomic='o.69.0.96.O'><p class='sn-kv'>FOREHEAD facet of compound eye · university · art Gaia made · science ethics return · <a href='/flybrain'>flyBrain</a> · <a href='/bingo'>bingoCube</a></p><div id='sn-gaia-university'></div></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/hypothesis-lab.js", "/static/js/redox/emitted/gaia-university.js", "/static/js/redox/emitted/gaia-vitruvius.js", "/static/js/redox/emitted/peace-ratio.js", "/static/js/redox/emitted/tube-feet.js"],
        )),
        "detroit" | "record" | "publicrecord" | "tuebor" | "walk" => Some(doc_wrap(true, "gaia · SURFACE WALK · detroit · tuebor · publicRecord",
            "<meta name='description' content='Gaia wide body + tail — detroit publicRecord readable surface walk · tuebor I will defend · nestgate BODY · compound eye facet'><link rel='canonical' href='https://hud.primals.eco/senses#detroit'>",
            "SURFACE WALK · WIDE BODY + TAIL",
            "detroit · tuebor · publicRecord",
            "<main class='sn-wrap' data-fly='1' data-fly-part='eye' data-pane='detroit' data-atomic='o.69.0.96.O'><p class='sn-kv'>WIDE BODY facet · detroit + publicRecord · TAIL = tuebor · <a href='/senses#eye'>compound eye</a> · <a href='/bingo'>bingoCube</a></p><div id='sn-surface-walk'></div><div id='sn-detroit-triad'></div><div id='sn-detroit-lib'></div><div id='sn-detroit-faces'></div></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/surface-walk.js", "/static/js/redox/emitted/detroit-desk.js", "/static/js/redox/emitted/tube-feet.js"],
        )),
        "browse" | "mirror" => Some(doc_wrap(false, "gaia · AS ABOVE · SO BELOW · sovereign browse",
            "",
            "🪞 AS ABOVE · SO BELOW",
            "WAN hud.primals.eco ↓ LAN + FootPrint",
            "<main class='sn-wrap' data-fly='1' data-fly-part='eye' data-atomic='o.69.0.96.O'><div id='sn-as-above'></div><div id='sn-sovereign-browse'></div><p class='sn-kv'><a href='/flybrain'>flyBrain</a> · <a href='/bingo'>bingoCube</a> · <a href='/senses#eye'>EYE</a></p></main>",
            &["/static/js/redox/emitted/as-above-so-below.js", "/static/js/redox/emitted/sovereign-browse.js", "/static/js/redox/emitted/tube-feet.js"],
        )),
        "play" | "rooms" | "numinous" | "room" => Some(render_play_shell("")),
        "nestgate" => Some(doc_wrap(false, "nestgate.io — fly BODY · SHAPE=TOTALITY",
            "<link rel='canonical' href='https://nestgate.io/'><meta name='description' content='nestgate.io is the fly BODY · HUD compound eye sits ATOP · Gaia flyBrain drives. SHAPE=TOTALITY.'>",
            "⬆ NESTGATE · FLY BODY",
            "₃₁ · ? ?? ??? · self-sort",
            "<main class='sn-wrap' data-fly='1' data-fly-part='body' data-shape='totality' data-organ='nestgate-body' data-atomic='o.69.0.96.O'>\
<div id='sn-self-sort' data-petal='nestgate-shape-sort' aria-label='Vitruvian self-sort · SHAPE depth'></div>\
<div class='sn-triptych'><a class='sn-tri gut' href='/flybrain' data-fly-part='brain'><b>BRAIN</b><span>Gaia flyBrain</span></a>\
<a class='sn-tri brain' href='/senses#eye' data-fly-part='eye'><b>EYE</b><span>compound HUD</span></a>\
<a class='sn-tri body' href='/bingo' data-fly-part='bingo'><b>bingoCube</b><span>atomic gaze</span></a></div>\
<p class='sn-kv'><a class='grx-vbtn' href='https://nestgate.io/play' data-strand='play' data-tf-dive='nest' data-nest-path='/play'>PLAY rooms</a>\
<a class='grx-vbtn' href='https://hud.primals.eco/senses#vitruvian'>HUD Vitruvian LIVE</a>\
<a class='grx-vbtn' href='/flybrain'>flyBrain</a></p>\
<section id='ng-pi-globe'></section><section id='ng-corona-stage'></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-shape-sort.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/pi-senses.js", "/static/js/redox/emitted/nestgate-corona.js"],
        )),
        "signal" => Some(doc_wrap(false, "gaia · Signal · BRAIN strand atomic tensor", "", "🧪 SIGNAL · BRAIN STRAND", "⚛️ C·Fe·N·P·S",
            "<main class='sn-wrap' data-fly='1' data-fly-part='brain' data-atomic='o.69.0.96.O'><section id='sig-atomic-stage'></section><p class='sn-kv'><a href='/flybrain'>flyBrain</a> · <a href='/bingo'>bingoCube</a></p></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/vine-gossip.js", "/static/js/redox/emitted/signal-atomic.js"],
        )),
        "atlas" => Some(doc_wrap(false, "gaia · Atlas · BODY on Earth", "", "🌍 ATLAS · BODY STRAND", "📐 Girard Δ",
            "<main class='sn-wrap' data-fly='1' data-fly-part='body' data-atomic='o.69.0.96.O'><section id='ng-pi-globe'></section><section id='geo-atlas-stage'></section><p class='sn-kv'><a href='/senses#eye'>compound eye</a> · <a href='/bingo'>bingoCube</a></p></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/pi-senses.js", "/static/js/redox/emitted/atlas-geodesic.js"],
        )),
        "tube" => Some(doc_wrap(false, "gaia · Tube · GUT archive", "", "📺 TUBE · GUT STRAND", "🔗 Renvois",
            "<main class='sn-wrap' data-fly='1' data-fly-part='eye' data-atomic='o.69.0.96.O'><section id='tube-renvois-stage'></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/tube-renvois.js"],
        )),
        "paintings" | "gallery" => Some(doc_wrap(false, "Gaia Ectoderm — GUT skin · 365 eaten", "", "🎨 ECTODERM · GUT SKIN", "🖼️ 377 · every image matters",
            "<main class='sn-wrap' data-fly='1' data-fly-part='eye' data-atomic='o.69.0.96.O'><section id='ectoderm-full-gallery'></section><p class='sn-kv'><a href='/senses#eye'>EYE</a> · <a href='/bingo'>bingoCube</a></p></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/guidestone-spectrum.js", "/static/js/redox/emitted/ectoderm-lightbox.js", "/static/js/redox/emitted/ectoderm-skin.js"],
        )),
        "bingo" | "bingo-trust" | "bingocube" | "trust" => Some(doc_wrap(false, "bingoCube · mesh locator ⟂ FootPrint",
            "<meta name='description' content='bingoCube Attention×Curiosity×Interaction = location in the mesh · FootPrint GIS edge'><style>#bc-live{margin:8px 0}.bc-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:220px;margin:10px auto}.bc-cell{aspect-ratio:1;border-radius:4px;background:#1e1e23;border:1px solid #2a3040}.bc-mod{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.bc-mod .sn-box{padding:8px}.bc-fp{width:100%;min-height:320px;border:1px solid #2dd4bf66;border-radius:12px;background:#02060e}</style>",
            "🎲 bingoCube · LOCATOR", "A×C×I · FootPrint edge",
            "<main class='sn-wrap' data-fly='1' data-fly-part='bingo' data-atomic='o.69.0.96.O' data-bingo='1'><section id='bc-live' class='sn-box' style='border-color:#a78bfa'><h3><span>🎲 bingoCube LIVE · mesh locator · GAIA atomic gaze</span><span class='sn-pill' id='bc-pill'>loading…</span></h3><p class='sn-kv' id='bc-law'>Attention × Curiosity × Interaction = where / how far / what changed · FootPrint paints the seat · bag of holding rooms · compound eye saccade</p><div class='bc-mod' id='bc-mod'></div><div id='bc-cube-grid' class='bc-grid'></div><div id='bc-meta' class='sn-kv' style='text-align:center'></div><div style='display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;justify-content:center'><button class='grx-vbtn' data-bc-x='0.24'>wave</button><button class='grx-vbtn active' data-bc-x='0.50'>photon</button><button class='grx-vbtn' data-bc-x='0.85'>reaction</button><button class='grx-vbtn' data-bc-seed='msu'>MSU</button><button class='grx-vbtn' data-bc-seed='capitol'>Capitol</button><button class='grx-vbtn' data-bc-seed='alexandria'>Alexandria</button><a class='grx-vbtn' id='bc-fp-open' href='https://footprint.primals.eco/' rel='noopener'>FootPrint ↗</a><a class='grx-vbtn' href='https://protokarya.github.io/sporePrint/cogen/three-modalities/' rel='noopener'>3 modalities ↗</a><a class='grx-vbtn' href='/flybrain'>flyBrain ↗</a><a class='grx-vbtn' href='/senses#eye'>compound eye ↗</a><a class='grx-vbtn' href='/anchor'>anchor ↗</a><a class='grx-vbtn' href='/senses#mesh'>GIS ↗</a></div><iframe id='bc-fp' class='bc-fp' title='FootPrint · bingoCube seat' loading='lazy'></iframe></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/bingocube.js", "/static/js/redox/emitted/bingocube-live.js", "/static/js/redox/emitted/hud-body-origin.js", "/static/js/redox/emitted/compound-eye.js"],
        )),
        "flybrain" | "fly-brain" | "compound-eye" | "ommatidia" | "npu-eye" => Some(doc_wrap(false, "Gaia · flyBrain · drives compound eye",
            "<meta name='description' content='Gaia IS the flyBrain · HUD compound eye · nestgate.io fly BODY · bingoCube gaze · GAIA@HOME atomic'><style>#fb-live{margin:8px 0}#fb-facets{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:220px;margin:10px auto}.fb-cell{aspect-ratio:1;border-radius:4px;background:#12141a;border:1px solid #2a3040}#fb-gaze{font:12px ui-monospace,monospace;color:#94a3b8}#fb-npu .seat{display:inline-block;border:1px solid #3a342c;padding:4px 8px;border-radius:6px;margin:2px;font-size:11px}#fb-body{width:100%;min-height:240px;border:1px solid #334155;border-radius:10px;background:#02060e}</style>",
            "flyBrain · SOFTWARE NPU", "brain drives eye · body=nestgate · bingo=gaze",
            "<main class='sn-wrap' data-fly='1' data-fly-part='brain' data-atomic='o.69.0.96.O' data-bingo='1'><section id='fb-live' class='sn-box' style='border-color:#f5c542'><h3><span>flyBrain LIVE · GAIA atomic</span><span class='sn-pill' id='fb-pill'>loading…</span></h3><p class='sn-kv' id='fb-law'>Gaia IS the flyBrain · HUD is the compound eye · <b>nestgate.io</b> is the fly BODY · bingoCube steers gaze · NPU drives readout · <b>o.69.0.96.O</b></p><div id='fb-npu'></div><div id='fb-gaze'>gaze: —</div><div id='fb-facets' aria-label='ommatidia facets'></div><div id='fb-meta' class='sn-kv'></div><div class='sn-kv' style='margin-top:10px'>BODY · nestgate.io</div><iframe id='fb-body' title='nestgate · fly body' loading='lazy' src='https://nestgate.io/?from=flybrain&embed=1'></iframe><div style='display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;justify-content:center'><a class='grx-vbtn' href='/senses#eye'>compound eye ↗</a><a class='grx-vbtn' href='https://nestgate.io/'>nestgate BODY ↗</a><a class='grx-vbtn' href='/bingo'>bingoCube ↗</a><a class='grx-vbtn' href='/npu-threebody.html'>NPU · three-body ↗</a><a class='grx-vbtn' href='https://footprint.primals.eco/' rel='noopener'>FootPrint ↗</a><a class='grx-vbtn' href='/anchor'>left eye ↗</a></div></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/bingocube-live.js", "/static/js/redox/emitted/flybrain-live.js", "/static/js/redox/emitted/compound-eye.js", "/static/js/redox/emitted/fly-nerve-cluster.js"],
        )),
        "anchor" | "pair" | "left-eye" | "iphone" | "pixel" => Some(doc_wrap(false, "📱 Anchor · L eye · Outer→In · bingoCube", "", "📱 L EYE · BODY", "🌈 Outer→In · bingo",
            "<main class='grx-shell' style='max-width:560px' data-fly='1' data-fly-part='eye-l' data-atomic='o.69.0.96.O' data-bingo='1'><section class='grx-card'><h3>1 · Outer-Web-IN Proximity Walk &amp; bingoCube Reveal</h3><div id='anc-device' style='font-size:11px;color:#7dd3fc;margin-bottom:4px'></div><div id='anc-stage' style='font-size:12px;color:#86efac'></div><div id='anc-cube-grid' style='display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:210px;margin:10px auto'></div><div id='anc-meta' style='font-size:11px;color:#94a3b8;text-align:center'></div></section><section class='grx-card'><h3>2 · Touch / Gyroscope Spotlight &amp; Stereo Gaze Pad</h3><div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'><button class='grx-vbtn active' id='anc-gyro-btn'>🧭 Motion / iPhone Gyro</button><button class='grx-vbtn' data-veil='off'>Veil OFF</button><button class='grx-vbtn' data-veil='fog'>🌫️ Fog</button><button class='grx-vbtn' data-veil='spotlight'>🔦 Spotlight</button></div><div id='anc-pad' style='height:170px;border-radius:12px;border:1px solid #38bdf8;display:flex;align-items:center;justify-content:center;touch-action:none;color:#bae6fd;font-size:12px;text-align:center;padding:12px'>Drag finger or tilt Pixel / iPhone to steer Desktop HUD Stereo &amp; Spotlight</div><div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;justify-content:center'><button class='grx-vbtn' data-vg='in'>🔬 i⁰ IN</button><button class='grx-vbtn active' data-vg='local'>🏠 i¹ LOCAL</button><button class='grx-vbtn' data-vg='out'>🔭 i² OUT</button><button class='grx-vbtn' data-vg='eye'>🎨 i³ 365</button><a class='grx-vbtn' href='/flybrain'>flyBrain</a><a class='grx-vbtn' href='/senses#eye'>EYE</a><a class='grx-vbtn' href='/bingo'>bingoCube</a></div></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/chiasm-core.js", "/static/js/redox/emitted/io-bus.js", "/static/js/redox/emitted/mic-petaltongue.js", "/static/js/redox/emitted/mobile-anchor.js", "/static/js/redox/emitted/bingocube-live.js", "/static/js/redox/emitted/fly-aspect-eyes.js"],
        )),
        "encounter" | "encounters" | "404" => Some(render_catch_release_shell()),
        _ => None,
    }
}

fn xml_esc(s: &str) -> String {
    s.replace('&', "&amp;").replace('<', "&lt;").replace('>', "&gt;").replace('"', "&quot;")
}

/// Unmapped path. Names the miss and does not wear another organ's identity.
/// No script, so the page still says what is missing when JavaScript is off.
pub fn render_unmapped(path: &str) -> String {
    let shown = xml_esc(path);
    let hint = if path.contains("gonzales") || path.contains("gonzalez") {
        "<p>This path is not flyBrain. The Gonzales notes are separate publications.</p><ul><li><a href=\"https://protokarya.github.io/sporePrint/lab/notebooks/gonzales-jak-pharmacology/\">JAK pharmacology notebook</a></li><li><a href=\"https://protokarya.github.io/sporePrint/lab/notebooks/03-gonzales-deep-dive/\">Gonzales deep dive</a></li><li><a href=\"https://protokarya.github.io/sporePrint/collaborators/gonzales_nf/\">Collaborator note</a></li></ul>"
    } else if path.contains("ltee") || path.contains("lee") {
        "<p>No file is bound here. The LTEE page is <a href=\"/ltee\">/ltee</a>.</p>"
    } else if path.contains("anderson") {
        "<p>No file is bound here. The Anderson lab page is <a href=\"/anderson-lab\">/anderson-lab</a>.</p>"
    } else {
        "<p>Catch-and-release records the miss. It does not substitute another organ. The GUT pool is a separate page: <a href=\"/encounter\">/encounter</a>.</p>"
    };
    format!("<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Missing · {shown}</title><style>html{{background:#08090b;color:#e0dcd6}}body{{margin:0;font:16px/1.5 ui-sans-serif,system-ui,sans-serif}}main{{max-width:40rem;margin:8vh auto;padding:24px}}h1{{font-size:1.6rem;color:#f5f0e8;margin:0 0 12px}}code{{color:#fde68a}}a{{color:#7ea6dc}}nav{{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}}nav a{{border:1px solid #334155;border-radius:999px;padding:6px 10px;text-decoration:none}}</style></head><body><main><h1>Missing resource</h1><p>Requested <code>{shown}</code>.</p><p>This response is not flyBrain, not the LTEE instrument, and not the Anderson instrument.</p>{hint}<nav><a href=\"/\">land</a><a href=\"/ltee\">LTEE</a><a href=\"/anderson-lab\">Anderson</a><a href=\"/encounter\">catch</a></nav></main></body></html>")
}

pub fn render_catch_release_shell() -> String {
    doc_wrap(false, "💧 Uncollapsed · GUT catch & release",
        "<style>#bg-super{position:fixed;inset:0;width:100vw;height:100vh;z-index:0}.cr-wrap{position:relative;z-index:2;max-width:680px;margin:4vh auto 0;padding:20px;text-align:center}.cr-drop{width:22px;height:22px;margin:0 auto 12px;border-radius:50% 50% 50% 4px;transform:rotate(-45deg);background:radial-gradient(circle at 35% 35%,#a5f3fc,#2dd4bf 55%,#0284c7);box-shadow:0 0 28px #2dd4bf}.cr-panel{background:rgba(7,13,25,.8);backdrop-filter:blur(8px);border:1px solid rgba(45,212,191,.38);border-radius:16px;padding:20px}</style>",
        "💧 GUT · CATCH &amp; RELEASE", "ψ → water.primals.eco",
        "<canvas id='bg-super'></canvas><main class='cr-wrap'><div class='cr-drop'></div><section class='cr-panel'><div style='font-size:11px;letter-spacing:.14em;color:#5eead4'>GUT STRAND · CATCH &amp; RELEASE</div><h1 id='cr-title' style='font-size:24px;color:#ecfeff;margin:6px 0'>ψ(path) Uncollapsed Superposition</h1><p style='color:#94a3b8;font-size:12.5px'>Unmapped paths enter the GUT — condensing into <b>water.primals.eco</b>. Trefoil still holds.</p><div id='cr-metrics' style='margin:12px 0;padding:8px;border-radius:8px;background:#040a14;border:1px solid #134e4a;color:#99f6e4;font-size:11px'>Sampling…</div><div style='display:flex;gap:8px;justify-content:center;flex-wrap:wrap'><a id='cr-splash-now' class='grx-vbtn active' href='https://water.primals.eco'>💧 Splash (<span id='cr-sec'>9</span>s)</a><button id='cr-hold-btn' class='grx-vbtn'>Hold</button><a class='grx-vbtn' href='/senses'>₃₁ Trefoil HUD</a><a class='grx-vbtn' href='/ide'>⧉ DESK</a></div><div id='cr-renvois' style='display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:12px'></div></section></main>",
        &["/static/js/redox/emitted/catch-release-drop.js"],
    )
}
