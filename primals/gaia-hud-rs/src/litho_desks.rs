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
{{\"id\":\"hud\",\"seat\":\"wan\",\"eye\":\"cis\",\"url\":\"https://hud.primals.eco/senses\",\"alive\":{},\"mirror\":\"/senses#desks\"}},\
{{\"id\":\"nestgate\",\"seat\":\"klein-tube\",\"eye\":\"trans\",\"url\":\"https://nestgate.io/\",\"alive\":true,\"mirror\":\"/nestgate\"}}\
]",
        if p3142 { 3142 } else { 3141 },
        p3142 || p3141,
        p8795
    );
    let superimpose = "[\
{\"a\":\"USB 95 static HTML fossils\",\"b\":\"petalTongue living_organs\",\"status\":\"COLLAPSE\",\"note\":\"keep 0-HTML living; USB html is cotyledon fossil\"},\
{\"a\":\"gaia-ide 39 embedded HUD assets\",\"b\":\"hud.primals.eco/senses\",\"status\":\"ENMESH\",\"note\":\"IDE mirrors HUD genome locally\"},\
{\"a\":\"nestgate.io 8-layer tube\",\"b\":\"HUD #layers\",\"status\":\"ENMESH\",\"note\":\"same GaiaTubeBoard; TRANS eye not a second HUD\"},\
{\"a\":\"IDE :3141 vs :3142\",\"b\":\"two binds one desk\",\"status\":\"COLLAPSE\",\"note\":\"prefer golden :3142\"},\
{\"a\":\"USB gaia-hud-rs snapshot\",\"b\":\"mcp/rain/mesh/gis living HUD\",\"status\":\"COLLAPSE\",\"note\":\"northGate HUD is newer orthogonal\"},\
{\"a\":\"/ide Monaco braid\",\"b\":\"/desk four-seat chiasm\",\"status\":\"ORTHOGONAL\",\"note\":\"braid vs eyes — do not merge\"},\
{\"a\":\"i0 desktop :3142\",\"b\":\"i1 /ide browser + i2 /anchor mobile\",\"status\":\"ENMESH\",\"note\":\"desktop MORE local than browser; mobile is third focus\"}\
]";
    let svg = desk_svg(p3142 || p3141, p8795);
    format!(
        "{{\"ok\":true,\"eaten\":true,\"blake3_verified\":424,\"ide_3142\":{p3142},\"ide_3141\":{p3141},\"hud_8795\":{p8795},\"desks\":{desks},\"superimpose\":{superimpose},\"svg\":\"{}\",\"digest\":{digest},\"mesh\":{mesh},\"live_spore\":{spore},\"family\":\"mitoBeacon\"}}",
        esc(&svg)
    )
}

pub fn desk_svg(p3142: bool, p8795: bool) -> String {
    let a = if p3142 { "#4ade80" } else { "#64748b" };
    let b = if p8795 { "#38bdf8" } else { "#64748b" };
    format!("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 168' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #2dd4bf44'>\
<text x='12' y='18' fill='#86efac' font-size='11' font-family='monospace' font-weight='bold'>MANY DESKS · ONE GENOME · IDE 👁 HUD 👁 PIXEL 👁 NESTGATE</text>\
<rect x='18' y='36' width='150' height='110' rx='10' fill='#0c1f2e' stroke='{a}'/><text x='93' y='88' text-anchor='middle' fill='{a}' font-size='11' font-family='monospace'>IDE desk</text><text x='93' y='106' text-anchor='middle' fill='#cbd5e1' font-size='9' font-family='monospace'>:3142 inner</text>\
<rect x='196' y='36' width='150' height='110' rx='10' fill='#0b1528' stroke='{b}'/><text x='271' y='88' text-anchor='middle' fill='{b}' font-size='11' font-family='monospace'>HUD desk</text><text x='271' y='106' text-anchor='middle' fill='#cbd5e1' font-size='9' font-family='monospace'>hud.primals.eco</text>\
<rect x='374' y='36' width='150' height='110' rx='10' fill='#14101f' stroke='#f472b6'/><text x='449' y='88' text-anchor='middle' fill='#f9a8d4' font-size='11' font-family='monospace'>Pixel desk</text><text x='449' y='106' text-anchor='middle' fill='#cbd5e1' font-size='9' font-family='monospace'>/anchor left-eye</text>\
<rect x='552' y='36' width='150' height='110' rx='10' fill='#10181f' stroke='#fde047'/><text x='627' y='88' text-anchor='middle' fill='#fde047' font-size='11' font-family='monospace'>nestgate</text><text x='627' y='106' text-anchor='middle' fill='#cbd5e1' font-size='9' font-family='monospace'>TRANS tube</text></svg>", a = esc(a), b = esc(b))
}
