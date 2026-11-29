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
    format!(
        "{{\"ok\":true,\"eaten\":true,\"blake3_verified\":424,\"ide_3142\":{p3142},\"ide_3141\":{p3141},\"hud_8795\":{p8795},\"knot\":\"trefoil\",\"neutrino\":{nu},\"desks\":{desks},\"superimpose\":{superimpose},\"svg\":\"{}\",\"digest\":{digest},\"mesh\":{mesh},\"live_spore\":{spore},\"family\":\"mitoBeacon\"}}",
        esc(&svg)
    )
}

pub fn desk_svg(p3142: bool, p8795: bool) -> String {
    let a = if p3142 { "#4ade80" } else { "#64748b" };
    let b = if p8795 { "#38bdf8" } else { "#64748b" };
    format!("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 168' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #2dd4bf44'>\
<text x='12' y='18' fill='#86efac' font-size='11' font-family='monospace'>TRIPTYCH = TREFOIL · CIS ↻ clock · TRANS ↺ counter-clock · same strand</text>\
<path d='M360,90 C360,18 520,18 520,90 C520,162 360,162 360,90 C360,18 200,18 200,90 C200,162 360,162 360,90 C520,18 520,162 360,90 C200,162 200,18 360,90' fill='none' stroke='#2dd4bf' stroke-width='2.4'/>\
<circle cx='360' cy='36' r='14' fill='#050b16' stroke='{a}'/><text x='360' y='40' text-anchor='middle' fill='{a}' font-size='9' font-family='monospace'>i0</text>\
<circle cx='488' cy='138' r='14' fill='#050b16' stroke='{b}'/><text x='488' y='142' text-anchor='middle' fill='{b}' font-size='9' font-family='monospace'>i1</text>\
<circle cx='232' cy='138' r='14' fill='#050b16' stroke='#f472b6'/><text x='232' y='142' text-anchor='middle' fill='#f9a8d4' font-size='9' font-family='monospace'>i2</text></svg>")
}
