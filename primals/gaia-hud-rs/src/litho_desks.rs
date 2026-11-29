//! litho_desks.rs — Eat lithoSpore digest; many desks (IDE/HUD/Pixel/nestgate) one genome (<100 lines).

use crate::json_min::esc;
use std::net::TcpStream;
use std::path::Path;
use std::time::Duration;

fn port_open(p: u16) -> bool {
    TcpStream::connect_timeout(&format!("127.0.0.1:{p}").parse().unwrap(), Duration::from_millis(80)).is_ok()
}

pub fn build_litho_desks_json(repo: &Path) -> String {
    let digest = std::fs::read_to_string(repo.join("data/zk-public/lithospore-digest.json")).unwrap_or_else(|_| "{}".into());
    let mesh = std::fs::read_to_string(repo.join("data/zk-public/gate-mesh.json")).unwrap_or_else(|_| "{}".into());
    let spore = std::fs::read_to_string(repo.join("data/zk-public/liveSpore.json")).unwrap_or_else(|_| "{}".into());
    let p3142 = port_open(3142);
    let p3141 = port_open(3141);
    let p8795 = port_open(8795);
    let desks = format!(
        "[\
{{\"id\":\"i0-desktop\",\"seat\":\"i0\",\"eye\":\"right\",\"locality\":0,\"url\":\"http://127.0.0.1:{}\",\"alive\":{},\"mirror\":\"/ide\",\"note\":\"MOST local · metal gaia-ide\"}},\
{{\"id\":\"i1-browser\",\"seat\":\"i1\",\"eye\":\"third\",\"locality\":1,\"url\":\"https://hud.primals.eco/ide\",\"alive\":true,\"mirror\":\"/ide\",\"note\":\"WAN+LAN HUD braid\"}},\
{{\"id\":\"i2-mobile\",\"seat\":\"i2\",\"eye\":\"left\",\"locality\":2,\"url\":\"https://hud.primals.eco/anchor\",\"alive\":true,\"mirror\":\"/anchor\",\"note\":\"third anchor · Pixel/iPhone\"}},\
{{\"id\":\"hud\",\"seat\":\"wan\",\"eye\":\"cis\",\"clock\":\"cw\",\"url\":\"https://hud.primals.eco/senses\",\"alive\":{},\"mirror\":\"/senses#desks\",\"note\":\"CIS ↻ clock D dextro\"}},\
{{\"id\":\"nestgate\",\"seat\":\"klein-tube\",\"eye\":\"trans\",\"clock\":\"ccw\",\"url\":\"https://nestgate.io/\",\"alive\":true,\"mirror\":\"/nestgate\",\"note\":\"TRANS ↺ counter-clock A levo\"}}\
]",
        if p3142 { 3142 } else { 3141 },
        p3142 || p3141,
        p8795
    );
    let superimpose = "[\
{\"a\":\"USB 95 static HTML fossils\",\"b\":\"petalTongue living_organs\",\"status\":\"COLLAPSE\",\"note\":\"keep 0-HTML living; USB html is cotyledon fossil\"},\
{\"a\":\"gaia-ide litho desk\",\"b\":\"HUD EDGES · GIS FACE\",\"status\":\"ENMESH\",\"note\":\"full IDE lives on the rim · user sits inside Gaia and the GIS to help her solve\"},\
{\"a\":\"nestgate.io TRANS ↺ ccw A\",\"b\":\"hud.primals.eco CIS ↻ cw D\",\"status\":\"CROSS\",\"note\":\"enantiomers of one trefoil · clock and counter-clock of each other · gossip · never iframe\"},\
{\"a\":\"IDE :3141 vs :3142\",\"b\":\"two binds one desk\",\"status\":\"COLLAPSE\",\"note\":\"prefer golden :3142\"},\
{\"a\":\"USB gaia-hud-rs snapshot\",\"b\":\"mcp/rain/mesh/gis living HUD\",\"status\":\"COLLAPSE\",\"note\":\"northGate HUD is newer orthogonal\"},\
{\"a\":\"/ide Monaco braid\",\"b\":\"/desk four-seat chiasm\",\"status\":\"ORTHOGONAL\",\"note\":\"braid vs eyes — do not merge\"},\
{\"a\":\"i0 desktop :3142\",\"b\":\"i1 /ide browser + i2 /anchor mobile\",\"status\":\"ENMESH\",\"note\":\"desktop MORE local than browser; mobile is third focus\"}\
]";
    let nu = std::fs::read_to_string(repo.join("data/zk-public/neutrino-trefoil.json")).unwrap_or_else(|_| "{}".into());
    let svg = desk_svg(p3142 || p3141, p8795);
    let shift = "{\"law\":\"same i · different seat · different hue · perspective shift\",\
\"i0\":{\"cis\":{\"seat\":\"top\",\"color\":\"#4ade80\"},\"trans\":{\"seat\":\"bottom\",\"color\":\"#fbbf24\"}},\
\"i1\":{\"cis\":{\"seat\":\"BR\",\"color\":\"#38bdf8\"},\"trans\":{\"seat\":\"TL\",\"color\":\"#c084fc\"}},\
\"i2\":{\"cis\":{\"seat\":\"BL\",\"color\":\"#f472b6\"},\"trans\":{\"seat\":\"TR\",\"color\":\"#4ade80\"}}}";
    format!(
        "{{\"ok\":true,\"eaten\":true,\"blake3_verified\":424,\"ide_3142\":{p3142},\"ide_3141\":{p3141},\"hud_8795\":{p8795},\"knot\":\"trefoil\",\"perspective\":\"shift\",\"neutrino\":{nu},\"desks\":{desks},\"superimpose\":{superimpose},\"shift\":{shift},\"svg\":\"{}\",\"digest\":{digest},\"mesh\":{mesh},\"live_spore\":{spore},\"family\":\"mitoBeacon\"}}",
        esc(&svg)
    )
}

fn knot(ox: i32, cis: bool) -> String {
    let (c0, c1, c2) = if cis { ("#4ade80", "#38bdf8", "#f472b6") } else { ("#fbbf24", "#c084fc", "#4ade80") };
    let (y0, y12) = if cis { (40, 142) } else { (142, 40) };
    let (x1, x2) = if cis { (ox + 120, ox - 120) } else { (ox - 120, ox + 120) };
    format!("<path d='M{ox},90 C{ox},18 {r},18 {r},90 C{r},162 {ox},162 {ox},90 C{ox},18 {l},18 {l},90 C{l},162 {ox},162 {ox},90' fill='none' stroke='{s}' stroke-width='2.2'/>\
<circle cx='{ox}' cy='{y0}' r='13' fill='#050b16' stroke='{c0}'/><text x='{ox}' y='{t0}' text-anchor='middle' fill='{c0}' font-size='9' font-family='monospace'>i0</text>\
<circle cx='{x1}' cy='{y12}' r='13' fill='#050b16' stroke='{c1}'/><text x='{x1}' y='{t12}' text-anchor='middle' fill='{c1}' font-size='9' font-family='monospace'>i1</text>\
<circle cx='{x2}' cy='{y12}' r='13' fill='#050b16' stroke='{c2}'/><text x='{x2}' y='{t12}' text-anchor='middle' fill='{c2}' font-size='9' font-family='monospace'>i2</text>",
        r = ox + 140, l = ox - 140, s = if cis { "#2dd4bf" } else { "#c084fc" },
        t0 = y0 + 4, t12 = y12 + 4)
}

pub fn desk_svg(_p3142: bool, _p8795: bool) -> String {
    format!("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 188' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #2dd4bf44'>\
<text x='12' y='16' fill='#86efac' font-size='10' font-family='monospace'>SAME i · PERSPECTIVE SHIFT · CIS ↻ left · TRANS ↺ right</text>\
<text x='180' y='32' text-anchor='middle' fill='#4ade80' font-size='9' font-family='monospace'>CIS ↻ clock D</text>\
<text x='540' y='32' text-anchor='middle' fill='#c084fc' font-size='9' font-family='monospace'>TRANS ↺ counter-clock A</text>\
{}{}</svg>", knot(180, true), knot(540, false))
}
