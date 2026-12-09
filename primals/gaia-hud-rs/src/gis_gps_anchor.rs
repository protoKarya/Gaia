//! gis_gps_anchor.rs — PUBLIC VPS GIS. LAN private. Coverage + next + Earth KML. (<100L)
use crate::json_min::esc;
use std::path::Path;

fn hav(lat1: f64, lon1: f64, lat2: f64, lon2: f64) -> (f64, f64) {
    let r = 6371.0088_f64;
    let (p1, p2) = (lat1.to_radians(), lat2.to_radians());
    let (dp, dl) = ((lat2 - lat1).to_radians(), (lon2 - lon1).to_radians());
    let a = (dp * 0.5).sin().powi(2) + p1.cos() * p2.cos() * (dl * 0.5).sin().powi(2);
    let km = 2.0 * r * a.sqrt().asin();
    let y = dl.sin() * p2.cos();
    let x = p1.cos() * p2.sin() - p1.sin() * p2.cos() * dl.cos();
    ((km * 10.0).round() / 10.0, (y.atan2(x).to_degrees() + 360.0) % 360.0)
}

pub fn build_gis_anchor_json(repo: &Path) -> String {
    let cloud = std::fs::read_to_string(repo.join("data/zk-public/cloud-nodes.json")).unwrap_or_else(|_| "{\"ok\":false}".into());
    let live: &[(&str, f64, f64, &str)] = &[
        ("VA", 38.748, -77.675, "#4ade80"),
        ("FSN", 50.476, 12.370, "#c084fc"),
        ("NRT", 35.676, 139.650, "#fb7185"),
        ("ATL", 33.749, -84.388, "#86efac"),
        ("SYD", -33.8688, 151.2093, "#fde047"),
    ];
    let next: &[(&str, f64, f64, &str)] = &[
        ("GRU", -23.55, -46.63, "#64748b"),
        ("JNB", -26.20, 28.05, "#64748b"),
    ];
    let mut legs = Vec::new();
    for i in 0..3 {
        let (na, la, loa, _) = live[i];
        let (nb, lb, lob, _) = live[(i + 1) % 3];
        let (km, brg) = hav(la, loa, lb, lob);
        legs.push(format!("{{\"from\":\"{na}\",\"to\":\"{nb}\",\"km\":{km:.0},\"bearing_deg\":{brg:.1}}}"));
    }
    let proj = |lat: f64, lon: f64| (20.0 + (lon + 180.0) / 360.0 * 640.0, 28.0 + (90.0 - lat) / 180.0 * 140.0);
    let mut svg = String::from("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 680 176' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #2dd4bf44'>");
    svg.push_str("<text x='14' y='18' fill='#86efac' font-size='11' font-family='monospace' font-weight='bold'>LAT/LON · 5 live · SYD south vertex · GRU/JNB as needed</text>");
    svg.push_str("<rect x='20' y='28' width='640' height='140' fill='#081120' stroke='#1e293b'/>");
    let ey = 28.0 + 90.0 / 180.0 * 140.0;
    svg.push_str(&format!("<rect x='20' y='{ey:.1}' width='640' height='{:.1}' fill='#fb718514' stroke='none'/>", 168.0 - ey));
    svg.push_str(&format!("<text x='28' y='{:.1}' fill='#fde047' font-size='9' font-family='monospace'>SOUTH OPEN · SYD live · GRU/JNB as needed</text>", ey + 14.0));
    let (x0, y0) = proj(live[0].1, live[0].2);
    let (x1, y1) = proj(live[1].1, live[1].2);
    let (x2, y2) = proj(live[2].1, live[2].2);
    svg.push_str(&format!("<polygon points='{x0:.1},{y0:.1} {x1:.1},{y1:.1} {x2:.1},{y2:.1}' fill='#4ade8018' stroke='#4ade80' stroke-width='1.4'/>"));
    svg.push_str(&format!("<text x='{:.1}' y='{:.1}' fill='#4ade80' font-size='10' font-family='monospace' font-weight='bold'>8.2%</text>", (x0 + x1 + x2) / 3.0, (y0 + y1 + y2) / 3.0));
    for (lbl, lat, lon, col) in live.iter().chain(next.iter()) {
        let (px, py) = proj(*lat, *lon);
        let gold = *lbl == "SYD";
        let fill = if gold { "#fde047" } else { *col };
        svg.push_str(&format!("<circle cx='{px:.1}' cy='{py:.1}' r='{}' fill='{fill}'/><text x='{px:.1}' y='{:.1}' text-anchor='middle' fill='{fill}' font-size='8' font-family='monospace'>{lbl} {lat:.1},{lon:.1}</text>", if gold { 7 } else { 5 }, py - 8.0));
    }
    let (sx, sy) = proj(42.7226, -84.4748);
    svg.push_str(&format!("<rect x='{:.1}' y='{:.1}' width='8' height='8' fill='#000' stroke='#fde047' transform='rotate(45 {sx:.1} {sy:.1})'/><text x='{sx:.1}' y='{:.1}' text-anchor='middle' fill='#fde047' font-size='8' font-family='monospace'>PUBLIC CRUST · MSU ADDRC</text>", sx - 4.0, sy - 4.0, sy - 12.0));
    svg.push_str("<text x='14' y='170' fill='#94a3b8' font-size='8' font-family='monospace'>crust null ≠ core null · moon+sun shadow overlay the same lat/lon · SYD is the Australia option</text></svg>");
    let mut kml = String::from("<?xml version='1.0'?><kml xmlns='http://www.opengis.net/kml/2.2'><Document><name>Gaia public VPS GIS</name>");
    for (lbl, lat, lon, _) in live {
        kml.push_str(&format!("<Placemark><name>{lbl}</name><Point><coordinates>{lon},{lat},0</coordinates></Point></Placemark>"));
    }
    kml.push_str("</Document></kml>");
    format!(
        "{{\"ok\":true,\"visibility\":\"public\",\"lan\":\"ips-private\",\"live\":5,\"ssh_22\":\"all-open\",\"surface_null\":{{\"lat\":42.6890292,\"lon\":-84.5431238,\"label\":\"SURFACE NULL · 4422 Southgate\",\"law\":\"ALL HUD views share this ONE null\"}},\"gaia_null\":\"molten core of Terra\",\"coverage\":{{\"sphere_pct\":8.2,\"lon_span_deg\":228.0,\"hemisphere\":\"north+syd\",\"south\":\"SYD live\",\"place_next\":\"GRU\",\"why\":\"Sydney is on. Open GRU/JNB as needed.\"}},\"next\":[\"GRU\",\"JNB\"],\"evening\":{{\"cloudflare\":\"backend · admit real cf.dns then tunnel\",\"google_earth\":\"external · public KML only\"}},\"legs\":[{}],\"kml\":\"{}\",\"svg\":\"{}\",\"earth\":\"https://earth.google.com/web/@42.6890292,-84.5431238,4000000a,0d,35y,0h,0t,0r\",\"cloud\":{cloud}}}",
        legs.join(","),
        esc(&kml),
        esc(&svg)
    )
}
