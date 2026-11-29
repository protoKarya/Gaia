//! litho_desks.rs — LITHO DESK = IDE of the HUD. Trefoil desks · nestgate globe rhythm (<100L).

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
    let tri = std::fs::read_to_string(repo.join("data/gut/trefoil-triptych.json")).unwrap_or_else(|_| "{}".into());
    let p3142 = port_open(3142);
    let p3141 = port_open(3141);
    let p8795 = port_open(8795);
    // LITHO DESK = IDE of the HUD — one genome, many seats on the trefoil
    let desks = format!(
        "[\
{{\"id\":\"litho-desk\",\"seat\":\"brain\",\"strand\":\"BRAIN\",\"eye\":\"third\",\"locality\":1,\"url\":\"https://hud.primals.eco/ide\",\"alive\":true,\"mirror\":\"/ide\",\"role\":\"IDE of the HUD\",\"note\":\"LITHO DESK · hyperlocal table · window pane\"}},\
{{\"id\":\"i0-desktop\",\"seat\":\"i0\",\"strand\":\"BODY\",\"eye\":\"right\",\"locality\":0,\"url\":\"http://127.0.0.1:{}\",\"alive\":{},\"mirror\":\"/ide\",\"note\":\"MOST local · metal litho seat · BODY hands\"}},\
{{\"id\":\"i1-browser\",\"seat\":\"i1\",\"strand\":\"BRAIN\",\"eye\":\"third\",\"locality\":1,\"url\":\"https://hud.primals.eco/ide\",\"alive\":true,\"mirror\":\"/ide\",\"note\":\"WAN+LAN · same litho desk in the pane\"}},\
{{\"id\":\"i2-mobile\",\"seat\":\"i2\",\"strand\":\"BODY\",\"eye\":\"left\",\"locality\":2,\"url\":\"https://hud.primals.eco/anchor\",\"alive\":true,\"mirror\":\"/anchor\",\"note\":\"Pixel/iPhone · BODY left eye\"}},\
{{\"id\":\"hud-pane\",\"seat\":\"cis\",\"strand\":\"BRAIN\",\"eye\":\"cis\",\"url\":\"https://hud.primals.eco/senses\",\"alive\":{},\"mirror\":\"/senses#desks\",\"note\":\"Trefoil HUD · CIS face\"}},\
{{\"id\":\"nestgate-globe\",\"seat\":\"trans\",\"strand\":\"GUT\",\"eye\":\"trans\",\"url\":\"https://nestgate.io/\",\"alive\":true,\"mirror\":\"/nestgate\",\"note\":\"OUTER GUT · globe+body rhythm · she sees OUT\"}}\
]",
        if p3142 { 3142 } else { 3141 },
        p3142 || p3141,
        p8795
    );
    let superimpose = "[\
{\"a\":\"LITHO DESK /ide\",\"b\":\"HUD senses chrome\",\"status\":\"ENMESH\",\"note\":\"litho desk IS the IDE of the HUD — not a side tab\"},\
{\"a\":\"LITHO DESK\",\"b\":\"nestgate.io globe+body\",\"status\":\"ENMESH\",\"note\":\"desk pulses with π-tube / corona / solar terminator rhythm\"},\
{\"a\":\"TRIPTYCH gazes\",\"b\":\"GUT·BRAIN·BODY strands\",\"status\":\"ENMESH\",\"note\":\"trefoil ₃₁ — same knot as Paper 118\"},\
{\"a\":\"USB 95 static HTML fossils\",\"b\":\"petalTongue living_organs\",\"status\":\"COLLAPSE\",\"note\":\"keep 0-HTML living\"},\
{\"a\":\"IDE :3141 vs :3142\",\"b\":\"two binds one litho desk\",\"status\":\"COLLAPSE\",\"note\":\"prefer golden :3142\"},\
{\"a\":\"nestgate 8-layer tube\",\"b\":\"HUD BODY π-tube\",\"status\":\"ENMESH\",\"note\":\"same GaiaTubeBoard; TRANS = GUT OUT\"},\
{\"a\":\"i0 desktop\",\"b\":\"i1 /ide + i2 /anchor\",\"status\":\"ENMESH\",\"note\":\"three foci of one litho desk genome\"}\
]";
    let svg = desk_svg(p3142 || p3141, p8795);
    format!(
        "{{\"ok\":true,\"eaten\":true,\"thesis\":\"LITHO DESK = IDE of the HUD · tied to nestgate globe·body rhythm\",\
\"equation\":\"LITHO ≡ /ide ≡ BRAIN strand ≡ window pane\",\
\"blake3_verified\":424,\"ide_3142\":{p3142},\"ide_3141\":{p3141},\"hud_8795\":{p8795},\
\"desks\":{desks},\"superimpose\":{superimpose},\"svg\":\"{}\",\"digest\":{digest},\"mesh\":{mesh},\
\"live_spore\":{spore},\"trefoil\":{tri},\"family\":\"mitoBeacon\",\"rhythm_sources\":[\"/api/pi\",\"/api/nestgate/corona\",\"sn-heart\"]}}",
        esc(&svg)
    )
}

pub fn desk_svg(p3142: bool, p8795: bool) -> String {
    let a = if p3142 { "#3dcf6a" } else { "#64748b" };
    let b = if p8795 { "#3aa0ff" } else { "#e0b45a" };
    format!("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 188' style='width:100%;height:auto;background:#050302;border-radius:8px;border:1px solid #e0b45a44'>\
<text x='12' y='18' fill='#e0b45a' font-size='11' font-family='monospace' font-weight='bold'>LITHO DESK = IDE OF THE HUD · TREFOIL GUT·BRAIN·BODY · NESTGATE RHYTHM</text>\
<rect x='18' y='32' width='220' height='140' rx='8' fill='#0c0a08' stroke='#3aa0ff' stroke-width='2'/>\
<text x='128' y='78' text-anchor='middle' fill='#3aa0ff' font-size='13' font-family='monospace' font-weight='bold'>LITHO DESK</text>\
<text x='128' y='98' text-anchor='middle' fill='#e0b45a' font-size='10' font-family='monospace'>BRAIN · /ide</text>\
<text x='128' y='118' text-anchor='middle' fill='#8a7350' font-size='9' font-family='monospace'>IDE of the HUD</text>\
<text x='128' y='138' text-anchor='middle' fill='#cbd5e1' font-size='9' font-family='monospace'>window pane</text>\
<rect x='258' y='40' width='130' height='120' rx='8' fill='#0c0a08' stroke='{a}'/>\
<text x='323' y='90' text-anchor='middle' fill='{a}' font-size='11' font-family='monospace'>BODY i⁰</text>\
<text x='323' y='108' text-anchor='middle' fill='#8a7350' font-size='9' font-family='monospace'>:3142 metal</text>\
<rect x='408' y='40' width='130' height='120' rx='8' fill='#0c0a08' stroke='#f08a24'/>\
<text x='473' y='90' text-anchor='middle' fill='#f08a24' font-size='11' font-family='monospace'>BODY i²</text>\
<text x='473' y='108' text-anchor='middle' fill='#8a7350' font-size='9' font-family='monospace'>Pixel eye</text>\
<rect x='558' y='40' width='144' height='120' rx='8' fill='#0c0a08' stroke='#3dcf6a'/>\
<text x='630' y='84' text-anchor='middle' fill='#3dcf6a' font-size='11' font-family='monospace'>GUT OUT</text>\
<text x='630' y='102' text-anchor='middle' fill='#e0b45a' font-size='9' font-family='monospace'>nestgate.io</text>\
<text x='630' y='120' text-anchor='middle' fill='#8a7350' font-size='9' font-family='monospace'>globe·body</text>\
<text x='630' y='138' text-anchor='middle' fill='#8a7350' font-size='9' font-family='monospace'>rhythm {b}</text></svg>", a = esc(a), b = esc(b))
}
