//! willis_circle.rs — tag Willis plasmids · back-triangulate chorus / visitors. (<100L)
use crate::json_min::esc;
use crate::rain_flow::snapshot;
use std::path::Path;

const FACES: &[(&str, &str, &str, f64, f64, &str)] = &[
    ("syd", "golgiSydney", "AU", -33.87, 151.21, "Sydney"),
    ("fsn", "golgiHetzner", "DE", 50.476, 12.37, "Falkenstein"),
    ("atl", "golgiVultrAtl", "US", 33.749, -84.388, "Atlanta"),
    ("va", "golgiBody", "US", 39.0438, -77.4874, "Ashburn"),
    ("nrt", "golgiVultr", "JP", 35.676, 139.65, "Tokyo"),
];

fn haversine(lat1: f64, lon1: f64, lat2: f64, lon2: f64) -> f64 {
    let r = 6371.0_f64;
    let p = std::f64::consts::PI / 180.0;
    let a = ((lat2 - lat1) * p / 2.0).sin().powi(2)
        + (lat1 * p).cos() * (lat2 * p).cos() * ((lon2 - lon1) * p / 2.0).sin().powi(2);
    2.0 * r * a.sqrt().asin()
}

fn cc_centroid(cc: &str) -> Option<(f64, f64)> {
    crate::shadow_cast::centroid_pub(cc)
}

fn nearest(lat: f64, lon: f64, k: usize) -> Vec<String> {
    let mut v: Vec<_> = FACES
        .iter()
        .map(|(id, name, _cc, flat, flon, city)| {
            let d = haversine(lat, lon, *flat, *flon);
            (d, id, name, city)
        })
        .collect();
    v.sort_by(|a, b| a.0.partial_cmp(&b.0).unwrap_or(std::cmp::Ordering::Equal));
    v.into_iter()
        .take(k)
        .map(|(d, id, name, city)| {
            format!(
                "{{\"id\":\"{id}\",\"name\":\"{name}\",\"city\":\"{city}\",\"km\":{d:.0}}}"
            )
        })
        .collect()
}

pub fn json(repo: &Path, you_cc: &str) -> String {
    let file = std::fs::read_to_string(repo.join("data/zk-public/willis-circle.json")).ok();
    let faces: String = FACES
        .iter()
        .map(|(id, name, cc, lat, lon, city)| {
            format!(
                "{{\"id\":\"{id}\",\"name\":\"{name}\",\"cc\":\"{cc}\",\"lat\":{lat},\"lon\":{lon},\"city\":\"{city}\",\"kind\":\"willis\",\"tag\":\"plasmid\"}}"
            )
        })
        .collect::<Vec<_>>()
        .join(",");

    let you = you_cc.trim().to_ascii_uppercase();
    let you = if matches!(you.as_str(), "" | "LAN" | "WAN" | "T1" | "XX") {
        String::new()
    } else {
        you
    };

    let mut visitors = Vec::new();
    let mut tally: std::collections::HashMap<String, usize> = std::collections::HashMap::new();
    for d in snapshot() {
        let cc = d.loc.to_ascii_uppercase();
        if matches!(cc.as_str(), "" | "LAN" | "WAN" | "T1" | "XX") {
            continue;
        }
        *tally.entry(cc).or_insert(0) += 1;
    }
    if !you.is_empty() {
        *tally.entry(you.clone()).or_insert(0) += 0;
    }
    for (cc, n) in tally {
        if let Some((lat, lon)) = cc_centroid(&cc) {
            let near = nearest(lat, lon, 3).join(",");
            let you_flag = cc == you;
            visitors.push(format!(
                "{{\"cc\":\"{}\",\"lat\":{lat},\"lon\":{lon},\"n\":{n},\"you\":{you_flag},\"kind\":\"{}\",\"nearest_willis\":[{near}]}}",
                esc(&cc),
                if you_flag { "welcome" } else { "visitor" }
            ));
        }
    }

    let embed = file.unwrap_or_else(|| "null".into());
    let fp_cloud = std::fs::read_to_string(repo.join("data/zk-public/footprint-upper-triad-cloud.json"))
        .unwrap_or_else(|_| "null".into());
    let fp_brain = std::fs::read_to_string(repo.join("data/zk-public/footprint-brain-triad-lan.json"))
        .unwrap_or_else(|_| "null".into());
    let fp_dog = std::fs::read_to_string(repo.join("data/zk-public/footprint-nucleus-dogfood.json"))
        .unwrap_or_else(|_| "null".into());
    format!(
        "{{\"ok\":true,\"organ\":\"willis-circle\",\"law\":\"tag Willis plasmids · back-triangulate cloud fleet chorus · meta storm · human+agent visitors · country only · never homestead LAN\",\
\"magnet\":{{\"i0\":\"SHE · TERA\",\"i1\":\"ME\",\"i2\":\"OTHERS\",\"poles\":3,\"not\":\"dipole\"}},\
\"msu\":{{\"lat\":42.7010,\"lon\":-84.4822,\"label\":\"FOREHEAD · GaiaU over MSU\",\"fp\":\"https://footprint.primal.eco/?lat=42.7010&lon=-84.4822&goggles=1\"}},\
\"footprint\":{{\"mouth\":\"https://footprint.primal.eco/\",\"role\":\"ground truth · weave into HUD+mesh\",\"upper_triad\":{fp_cloud},\"brain_triad\":{fp_brain},\"nucleus_dogfood\":{fp_dog}}},\
\"faces\":[{faces}],\"visitors\":[{}],\"n_visitors\":{},\"catalog\":{embed}}}",
        visitors.join(","),
        visitors.len()
    )
}
