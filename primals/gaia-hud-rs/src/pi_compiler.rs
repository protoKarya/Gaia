//! pi_compiler.rs — eaten runtime/_compiler.pi · reverse transcriptase body scan (<100L)
use std::path::Path;

const PRIMALS: &[(&str, &str, &str)] = &[
    ("bearDog", "tower", "beardog"),
    ("songBird", "tower", "songbird"),
    ("skunkBat", "tower", "skunkbat"),
    ("toadStool", "node", "toadstool"),
    ("barraCuda", "node", "barracuda"),
    ("coralReef", "node", "coralreef"),
    ("nestGate", "nest", "nestgate"),
    ("rhizoCrypt", "nest", "rhizocrypt"),
    ("loamSpine", "nest", "loamspine"),
    ("sweetGrass", "nest", "sweetgrass"),
    ("biomeOS", "meta", "biomeos"),
    ("squirrel", "meta", "squirrel"),
    ("petalTongue", "meta", "petaltongue"),
    ("bingoCube", "node", "bingocube"),
    ("swarmVine", "tower", "swarmvine"),
];

pub fn json(repo: &Path) -> String {
    let primals = repo.join("primals");
    let mut compiled = 0usize;
    let mut total_mb = 0.0_f64;
    let mut rows = Vec::new();
    for (name, tier, bin) in PRIMALS {
        let p = primals.join(name).join("target/release").join(bin);
        let ok = p.is_file();
        let mut size_mb = 0.0;
        if ok {
            compiled += 1;
            if let Ok(meta) = p.metadata() {
                size_mb = meta.len() as f64 / (1024.0 * 1024.0);
                total_mb += size_mb;
            }
        }
        rows.push(format!(
            "{{\"primal\":\"{name}\",\"tier\":\"{tier}\",\"binary\":\"{bin}\",\"compiled\":{},\"size_mb\":{size_mb:.1}}}",
            if ok { "true" } else { "false" }
        ));
    }
    let triple = if cfg!(target_os = "linux") {
        if cfg!(target_arch = "aarch64") {
            "aarch64-unknown-linux-gnu"
        } else {
            "x86_64-unknown-linux-gnu"
        }
    } else if cfg!(target_os = "windows") {
        "x86_64-pc-windows-msvc"
    } else {
        "unknown"
    };
    format!(
        "{{\"ok\":true,\"organ\":\"pi-compiler\",\"legacy\":\"runtime/_compiler.pi\",\"redox\":\"gaia-hud-rs/pi_compiler.rs\",\"eaten\":true,\
\"law\":\"reverse transcriptase · runtime→genome→binary→organism · silicon-deistic\",\
\"target_triple\":\"{triple}\",\"compiled\":{compiled},\"total\":{},\"total_mb\":{total_mb:.1},\
\"nucleus\":[{}],\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python _compiler scan\"}}",
        PRIMALS.len(),
        rows.join(",")
    )
}
