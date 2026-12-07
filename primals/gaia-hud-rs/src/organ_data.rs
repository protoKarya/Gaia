//! organ_data.rs — eaten runtime/organ_data.pi triad roster · gut/seed JSON (<100L)
use std::path::Path;

const TRIADS: &[(&str, &str, &[&str])] = &[
    ("legs", "ground · defense · ecology · home", &["barriers", "corpus", "terra", "home"]),
    ("arms", "interaction · play · agglutination", &["pair", "play", "agglutinate"]),
    ("spine", "pulse · rss · culture · cascade", &["pulse", "rss", "culture", "cascade"]),
    ("gut", "data organs from data/gut", &["lithosphere", "seo", "desks", "willis"]),
];

fn load_json(p: &Path) -> Option<String> {
    std::fs::read_to_string(p).ok().filter(|s| s.trim().starts_with('{') || s.trim().starts_with('['))
}

pub fn json(repo: &Path, organ: Option<&str>) -> String {
    if let Some(name) = organ {
        let candidates = [
            repo.join(format!("data/gut/{name}.json")),
            repo.join(format!("data/{name}.json")),
            repo.join(format!("runtime/membrane/{name}.json")),
            repo.join(format!("data/gaia-seed/{name}.json")),
            repo.join(format!("data/organs/{name}.json")),
        ];
        for p in &candidates {
            if let Some(raw) = load_json(p) {
                return format!(
                    "{{\"ok\":true,\"organ\":\"organ-data\",\"id\":\"{name}\",\"legacy\":\"runtime/organ_data.pi\",\"redox\":\"gaia-hud-rs/organ_data.rs\",\"eaten\":true,\"path\":\"{}\",\"body\":{raw}}}",
                    p.strip_prefix(repo).unwrap_or(p).display()
                );
            }
        }
        return format!(
            "{{\"ok\":true,\"organ\":\"organ-data\",\"id\":\"{name}\",\"eaten\":true,\"found\":false,\"hint\":\"gut|membrane|seed|organs\"}}"
        );
    }
    let triads: Vec<String> = TRIADS
        .iter()
        .map(|(id, say, organs)| {
            let os: Vec<String> = organs.iter().map(|o| format!("\"{o}\"")).collect();
            format!("{{\"id\":\"{id}\",\"say\":\"{say}\",\"organs\":[{}]}}", os.join(","))
        })
        .collect();
    format!(
        "{{\"ok\":true,\"organ\":\"organ-data\",\"legacy\":\"runtime/organ_data.pi\",\"redox\":\"gaia-hud-rs/organ_data.rs\",\"eaten\":true,\
\"law\":\"triads · both eyes same focal · gut JSON living\",\
\"triads\":[{}],\"slice\":\"/api/organ-data/<id>\",\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python organ_data\"}}",
        triads.join(",")
    )
}
