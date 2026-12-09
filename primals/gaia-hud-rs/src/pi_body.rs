//! pi_body.rs — eaten runtime/_body.pi seed map · thymic injection roster (<100L)
use std::path::Path;

const SEEDS: &[(&str, &str)] = &[
    ("prophage", "gaia-lysogeny-prophage.json"),
    ("self_knowledge", "gaia-self-knowledge.json"),
    ("loamspine", "loamspine-identity-chain.json"),
    ("vdj", "vdj-recombination-key.json"),
    ("corpus", "gaia-corpus.json"),
    ("amoeba", "amoeba-spec.json"),
    ("terra", "terra-ecology.json"),
];

pub fn json(repo: &Path) -> String {
    let seed_dir = repo.join("data/gaia-seed");
    let mut loaded = Vec::new();
    let mut present = 0usize;
    for (key, fname) in SEEDS {
        let p = seed_dir.join(fname);
        let ok = p.is_file();
        if ok {
            present += 1;
        }
        loaded.push(format!(
            "{{\"id\":\"{key}\",\"file\":\"{fname}\",\"present\":{}}}",
            if ok { "true" } else { "false" }
        ));
    }
    let primals_dir = repo.join("primals");
    let primal_n = std::fs::read_dir(&primals_dir).map(|rd| rd.count()).unwrap_or(0);
    format!(
        "{{\"ok\":true,\"organ\":\"pi-body\",\"legacy\":\"runtime/_body.pi\",\"redox\":\"gaia-hud-rs/pi_body.rs\",\"eaten\":true,\
\"law\":\"seed loading · thymic injection · amoeba eyes · 3rd body point\",\
\"seeds_present\":{present},\"seeds_total\":{},\"seeds\":[{}],\
\"primals_dir_entries\":{primal_n},\"inject\":\"membrane-nucleus@* · FULL NUCLEUS\",\
\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python body loader\"}}",
        SEEDS.len(),
        loaded.join(",")
    )
}
