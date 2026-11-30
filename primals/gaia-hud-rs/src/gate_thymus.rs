//! gate_thymus.rs — eaten gaia_gate.pi organs. Health, pulse, robots, heart. biomeOS is home.

use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

fn now() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0)
}

fn pulse() -> String {
    let t = now();
    format!(
        "{{\"ok\":true,\"gate\":\"gaia-hud\",\"stack\":\"biomeOS\",\"petaltongue\":\"live\",\"beats\":{},\"bpm\":72,\"engine\":\"gaia-hud-rs+petalTongue\",\"home\":\"gaia@home\"}}",
        t % 100_000
    )
}

fn organ(repo: &Path, slug: &str) -> String {
    let name = slug.trim_start_matches('/');
    let p = repo.join("data/organs").join(format!("{name}.json"));
    if let Ok(raw) = std::fs::read_to_string(&p) {
        if raw.trim().starts_with('{') {
            return raw;
        }
    }
    format!("{{\"ok\":true,\"organ\":\"{name}\",\"stack\":\"biomeOS\",\"render\":\"petalTongue\",\"html\":0}}")
}

const ROBOTS: &str = "User-agent: *\nAllow: /\nSitemap: https://hud.primals.eco/sitemap.xml\nSitemap: https://primals.eco/sitemap.xml\n";

fn campfire() -> String { crate::campfire_travel::json() }

pub fn dispatch(method: &str, path: &str, repo: &Path, body: &str) -> Option<(&'static str, String)> {
    const JSON: &str = "application/json; charset=utf-8";
    if matches!(path, "/api/neutron" | "/neutron" | "/api/neutrino") {
        let payload = if method == "POST" { crate::neutrino::post(repo, body) } else { crate::neutrino::get(repo) };
        return Some((JSON, payload));
    }
    if matches!(path, "/api/pony" | "/pony") {
        let payload = if method == "POST" { crate::pony::post(repo, body) } else { crate::pony::get(repo) };
        return Some((JSON, payload));
    }
    if matches!(path, "/api/mail" | "/mail") {
        let payload = if method == "POST" { crate::mail_prism::post(repo, body) } else { crate::mail_prism::get(repo) };
        return Some((JSON, payload));
    }
    if method != "GET" && method != "HEAD" {
        return None;
    }
    if path.starts_with("/api/talos") || path.starts_with("/api/maze") || path.starts_with("/api/minotaur") {
        return Some((JSON, crate::talos_maze::json(path)));
    }
    match path {
        "/healthz" | "/ready" | "/status" => Some((JSON, "{\"ok\":true,\"gate\":\"gaia-hud\",\"stack\":\"biomeOS\"}".into())),
        "/pulse" | "/api/pulse" | "/clock" | "/cron" | "/rings" | "/temporal" => Some((JSON, pulse())),
        "/api/gpu" | "/api/thermal" | "/gpu.json" => Some((JSON, crate::gpu_thermal::envelope())),
        "/api/fossils/py" | "/api/py-fossils" => Some((JSON, crate::py_fossils::list(repo))),
        "/api/webb" | "/api/walk" => Some((JSON, crate::webb_walk::json(repo, path.trim_start_matches('/')))),
        "/api/wateringhole" | "/api/watering-hole" => Some((JSON, crate::watering_hole::build_watering_hole_json(repo))),
        "/api/graph.json" | "/graph.json" | "/api/graph" | "/api/clutch" => Some((JSON, crate::clutch_graph::json(repo))),
        "/api/gis/reality" | "/api/noaa" | "/api/nesdis" => Some((JSON, crate::noaa_reality::json())),
        "/api/gis/mesh" | "/api/footprint" | "/api/tideglass" | "/api/gis/local" | "/api/gates" => Some((JSON, crate::protist_mesh::json(repo))),
        "/api/kenshi/towns" | "/api/kenshi" => Some((JSON, crate::protist_mesh::kenshi())),
        "/api/hypothesis" | "/api/h1" | "/hypothesis.json" => Some((JSON, crate::hypothesis_lab::json(repo))),
        "/api/cogen" | "/cogen.json" => Some((JSON, crate::hypothesis_lab::cogen_self())),
        "/api/dewey" | "/api/glossary" | "/api/index" | "/api/alexandria" | "/dewey.json" | "/api/catalogue" => Some((JSON, crate::book_dewey::json(repo))),
        "/api/museum" | "/api/bestiary" | "/api/cards" | "/api/campus" | "/api/inner" | "/api/outer" => Some((JSON, crate::museum_hall::json(repo))),
        "/api/history" | "/api/ptolemy" | "/api/anchors" | "/api/skellig" | "/api/rapanui" => Some((JSON, crate::history_atlas::json())),
        "/api/thymus/self" | "/api/thymus" => Some((JSON, "{\"ok\":true,\"organ\":\"thymus\",\"law\":\"self is not food\",\"self\":[\"sn-corpus\",\"site-nav\",\"site-main\",\"hero\"],\"unject\":[\"investigate\",\"investigation-game\",\"investigation-canvas\",\"game-journal\"],\"food\":[\"sn-clutch-graph\"],\"opsonin\":\"data-mhc=I\",\"negative_selection\":\"do not clone a living game\"}".into())),
        "/api/campfire" | "/api/visitors" | "/campfire.json" => Some((JSON, campfire())),
        "/robots.txt" => Some(("text/plain; charset=utf-8", ROBOTS.into())),
        "/heart" | "/home" | "/cascade" | "/barriers" | "/golgi" | "/thymus" => Some((JSON, organ(repo, path))),
        "/api/resume" | "/resume.json" => Some((JSON, "{\"ok\":true,\"trace\":\"ME\",\"first_human\":true,\"hire\":true,\"funding\":true,\"who\":\"Kevin Mok\",\"orcid\":\"0009-0004-2141-0321\",\"email\":\"eco.primal@pm.me\",\"mail\":\"mailto:eco.primal@pm.me?subject=Hire%20Kevin%20Mok\",\"site\":\"https://kevin.primals.eco/\",\"cv\":\"/resume\",\"hud\":\"/senses#resume\",\"roles\":[\"MS Data Science · MSU\",\"BS Microbiology · MSU\",\"Sandia research fellow\",\"PFAS research specialist\",\"MSUBI biotechnician\",\"U.S. Army infantryman\"],\"doors\":[{\"id\":\"hire\",\"href\":\"mailto:eco.primal@pm.me?subject=Hire%20Kevin%20Mok\",\"label\":\"Hire / fund me\"},{\"id\":\"yellowstone\",\"href\":\"/senses#yellowstone\",\"label\":\"Yellowstone · when will they return\"},{\"id\":\"anderson\",\"href\":\"/senses#anderson\",\"label\":\"Anderson-QS experiments\"},{\"id\":\"spore\",\"href\":\"/sporeprint\",\"label\":\"sporePrint\"},{\"id\":\"p01\",\"href\":\"/sporeprint/science/01_anderson_qs\",\"label\":\"Paper 01 Anderson-QS\"},{\"id\":\"p43\",\"href\":\"/sporeprint/science/43_selective_permeability_anderson\",\"label\":\"Paper 43 permeability\"},{\"id\":\"p46\",\"href\":\"/sporeprint/science/46_inverse_anderson\",\"label\":\"Paper 46 inverse\"},{\"id\":\"p12\",\"href\":\"/sporeprint/science/12_immunological_anderson\",\"label\":\"Paper 12 immunological\"}]}".into())),
        _ => None,
    }
}
