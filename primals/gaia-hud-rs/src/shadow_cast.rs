//! shadow_cast.rs — Back-shadow WAN visitors onto Dual Totality. Country only. Never IPs. Never LAN. (<100L)

use crate::json_min::esc;
use crate::rain_flow::{snapshot, RainDrop};

pub fn centroid_pub(cc: &str) -> Option<(f64, f64)> { centroid(cc) }

fn centroid(cc: &str) -> Option<(f64, f64)> {
    Some(match cc {
        "US" => (39.8, -98.6), "CA" => (56.1, -106.3), "MX" => (23.6, -102.5),
        "BR" => (-14.2, -51.9), "AR" => (-38.4, -63.6), "CL" => (-35.7, -71.5), "CO" => (4.6, -74.1),
        "GB" => (54.0, -2.0), "IE" => (53.1, -8.2), "FR" => (46.2, 2.2), "DE" => (51.2, 10.4),
        "NL" => (52.1, 5.3), "BE" => (50.5, 4.5), "ES" => (40.5, -3.7), "PT" => (39.4, -8.2),
        "IT" => (41.9, 12.6), "CH" => (46.8, 8.2), "AT" => (47.5, 14.6), "PL" => (51.9, 19.1),
        "SE" => (60.1, 18.6), "NO" => (60.5, 8.5), "FI" => (61.9, 25.7), "DK" => (56.3, 9.5), "CZ" => (49.8, 15.5),
        "AU" => (-25.3, 133.8), "NZ" => (-41.0, 174.0), "JP" => (36.2, 138.3), "KR" => (35.9, 127.8),
        "CN" => (35.9, 104.2), "TW" => (23.7, 121.0), "HK" => (22.3, 114.2), "SG" => (1.35, 103.8),
        "IN" => (20.6, 79.0), "ID" => (-0.8, 113.9), "MY" => (4.2, 102.0), "TH" => (15.9, 101.0),
        "PH" => (12.9, 121.8), "VN" => (14.1, 108.3), "ZA" => (-30.6, 22.9), "NG" => (9.1, 8.7),
        "EG" => (26.8, 30.8), "KE" => (0.0, 37.9), "TR" => (39.0, 35.2), "AE" => (23.4, 53.8), "IL" => (31.0, 34.8),
        "RU" => (61.5, 105.3), _ => return None,
    })
}

fn face() -> String {
    std::env::var("GAIA_FACE").unwrap_or_else(|_| "golgiSydney".into())
}

pub fn json(you_cc: &str) -> String {
    let you = you_cc.trim().to_ascii_uppercase();
    let you = if you == "LAN" || you == "WAN" || you == "T1" || you == "XX" { String::new() } else { you };
    let drops: Vec<RainDrop> = snapshot();
    let mut pins = Vec::new();
    let mut seen = std::collections::HashSet::new();
    if let Some((lat, lon)) = centroid(&you) {
        pins.push(format!("{{\"id\":\"you-{you}\",\"cc\":\"{you}\",\"lat\":{lat},\"lon\":{lon},\"n\":1,\"you\":true,\"kind\":\"welcome\"}}"));
        seen.insert(you.clone());
    }
    let mut tally: std::collections::HashMap<String, usize> = std::collections::HashMap::new();
    for d in &drops {
        let cc = d.loc.to_ascii_uppercase();
        if cc.is_empty() || cc == "LAN" || cc == "WAN" || cc == "T1" || cc == "XX" { continue; }
        *tally.entry(cc).or_insert(0) += 1;
    }
    for (cc, n) in tally {
        if !seen.insert(cc.clone()) { continue; }
        if let Some((lat, lon)) = centroid(&cc) {
            pins.push(format!("{{\"id\":\"vis-{cc}\",\"cc\":\"{}\",\"lat\":{lat},\"lon\":{lon},\"n\":{n},\"you\":false,\"kind\":\"visitor\"}}", esc(&cc)));
        }
    }
    let n = pins.len();
    format!(
        "{{\"ok\":true,\"sense\":\"shadow\",\"law\":\"WAN country only · never IP · never LAN\",\"face\":\"{}\",\"you\":\"{}\",\"welcome\":\"you arrived · nearest CF PoP · shadow on Dual Totality\",\"pins\":[{}],\"n\":{n}}}",
        esc(&face()), esc(&you), pins.join(",")
    )
}
