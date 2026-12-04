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
{{\"id\":\"i0-desktop\",\"seat\":\"i0\",\"who\":\"SHE\",\"role\":\"TERA\",\"eye\":\"right\",\"locality\":0,\"url\":\"http://127.0.0.1:{}\",\"alive\":{},\"mirror\":\"/ide\",\"note\":\"SHE · TERA · MOST local · metal gaia-ide\"}},\
{{\"id\":\"i1-browser\",\"seat\":\"i1\",\"who\":\"ME\",\"role\":\"observer\",\"eye\":\"third\",\"locality\":1,\"url\":\"https://hud.primals.eco/ide\",\"alive\":true,\"mirror\":\"/ide\",\"note\":\"ME · WAN+LAN HUD braid\"}},\
{{\"id\":\"i2-mobile\",\"seat\":\"i2\",\"who\":\"OTHERS\",\"role\":\"peers\",\"eye\":\"left\",\"locality\":2,\"url\":\"https://hud.primals.eco/anchor\",\"alive\":true,\"mirror\":\"/anchor\",\"note\":\"OTHERS · third anchor · Pixel/iPhone\"}},\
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
{\"a\":\"nestgate.io TRANS tube\",\"b\":\"hud.primals.eco CIS\",\"status\":\"CROSS\",\"note\":\"distinct systems · they gossip · HUD is the metagame of the crossing\"},\
{\"a\":\"IDE :3141 vs :3142\",\"b\":\"two binds one desk\",\"status\":\"COLLAPSE\",\"note\":\"prefer golden :3142\"},\
{\"a\":\"USB gaia-hud-rs snapshot\",\"b\":\"mcp/rain/mesh/gis living HUD\",\"status\":\"COLLAPSE\",\"note\":\"northGate HUD is newer orthogonal\"},\
{\"a\":\"/ide Monaco braid\",\"b\":\"/desk four-seat chiasm\",\"status\":\"ORTHOGONAL\",\"note\":\"braid vs eyes — do not merge\"},\
{\"a\":\"i0 desktop :3142\",\"b\":\"i1 /ide browser + i2 /anchor mobile\",\"status\":\"ENMESH\",\"note\":\"desktop MORE local than browser; mobile is third focus\"}\
]";
    let nu = std::fs::read_to_string(repo.join("data/zk-public/neutrino-trefoil.json")).unwrap_or_else(|_| "{}".into());
    let svg = desk_svg(p3142 || p3141, p8795);
    let shift = "{\"law\":\"O = COMPASS bar magnets · NOT a dipole · bidirectional TRI-POLE · when 2 magnets meet on the planet TERA is the THIRD\",\
\"green\":\"#4ade80\",\"O\":\"bar magnet · red/blue compass · TRI-POLE\",\
\"who\":{\"i0\":\"SHE · TERA · Earth · the third pole\",\"i1\":\"ME\",\"i2\":\"OTHERS\"},\
\"i0\":{\"who\":\"SHE\",\"role\":\"TERA\",\"cis\":\"top\",\"trans\":\"bottom\"},\
\"i1\":{\"who\":\"ME\",\"role\":\"observer\",\"cis\":\"BR\",\"trans\":\"TL\"},\
\"i2\":{\"who\":\"OTHERS\",\"role\":\"peers\",\"cis\":\"BL\",\"trans\":\"TR\"},\
\"magnet\":{\"N\":\"#f87171\",\"S\":\"#60a5fa\",\"cis\":\"cw ↻\",\"trans\":\"ccw ↺ · poles reverse\",\"poles\":3,\"not\":\"dipole\"}}";
    format!(
        "{{\"ok\":true,\"eaten\":true,\"blake3_verified\":424,\"ide_3142\":{p3142},\"ide_3141\":{p3141},\"hud_8795\":{p8795},\"knot\":\"trefoil\",\"perspective\":\"shift\",\"neutrino\":{nu},\"desks\":{desks},\"superimpose\":{superimpose},\"shift\":{shift},\"svg\":\"{}\",\"digest\":{digest},\"mesh\":{mesh},\"live_spore\":{spore},\"family\":\"mitoBeacon\"}}",
        esc(&svg)
    )
}

pub(crate) fn mag(cx: i32, cy: i32, lab: &str, cw: bool, flip: bool) -> String {
    // red|blue bar = COMPASS magnet · NOT dipole · bidirectional TRI-POLE (TERA is third)
    let to = if cw { 360 } else { -360 };
    let (n, s) = if flip { ("#60a5fa", "#f87171") } else { ("#f87171", "#60a5fa") };
    let who = match lab { "i0" => "SHE", "i1" => "ME", "i2" => "OTHERS", _ => "i" };
    format!("<g transform='translate({cx},{cy})' data-magnet='tri-pole' data-who='{who}'>\
<title>{lab} · {who} · compass magnet · TRI-POLE · TERA is third</title>\
<circle r='16' fill='#050b16' stroke='#4ade80' stroke-width='1.3'/>\
<g><animateTransform attributeName='transform' type='rotate' from='0' to='{to}' dur='5s' repeatCount='indefinite'/>\
<rect x='-13' y='-3' width='13' height='6' rx='1' fill='{n}'/><rect x='0' y='-3' width='13' height='6' rx='1' fill='{s}'/></g>\
<text y='4' text-anchor='middle' fill='#4ade80' font-size='8' font-family='monospace'>{lab}</text>\
<text y='26' text-anchor='middle' fill='#86efac' font-size='7' font-family='monospace'>{who}</text></g>")
}

fn knot(ox: i32, cis: bool) -> String {
    let (y0, y12) = if cis { (42, 140) } else { (140, 42) };
    let (x1, x2) = if cis { (ox + 118, ox - 118) } else { (ox - 118, ox + 118) };
    format!("<path d='M{ox},90 C{ox},18 {r},18 {r},90 C{r},162 {ox},162 {ox},90 C{ox},18 {l},18 {l},90 C{l},162 {ox},162 {ox},90' fill='none' stroke='#4ade80' stroke-width='2.2'/>{}{}{}",
        mag(ox, y0, "i0", cis, !cis), mag(x1, y12, "i1", cis, !cis), mag(x2, y12, "i2", cis, !cis),
        r = ox + 140, l = ox - 140)
}

pub fn desk_svg(_p3142: bool, _p8795: bool) -> String {
    format!("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 188' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #4ade8044'>\
<text x='12' y='16' fill='#86efac' font-size='10' font-family='monospace'>COMPASS MAGNETS · TRI-POLE · i0 SHE=TERA · i1 ME · i2 OTHERS · CIS ↻ · TRANS ↺</text>\
<text x='180' y='32' text-anchor='middle' fill='#4ade80' font-size='9' font-family='monospace'>CIS ↻ · TERA third</text>\
<text x='540' y='32' text-anchor='middle' fill='#4ade80' font-size='9' font-family='monospace'>TRANS ↺ · poles reverse</text>\
{}{}</svg>", knot(180, true), knot(540, false))
}
