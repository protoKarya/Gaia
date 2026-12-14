//! lithium.rs — HUD expression of protoKarya/LiTHIUM full suite (packages + experiments).
use std::fs;
use std::path::Path;

pub fn json(repo: &Path) -> String {
    let root = repo.join("protoKarya/LiTHIUM/packages");
    if !root.is_dir() {
        return "{\"ok\":false,\"organ\":\"lithium\",\"status\":\"capability_unavailable\",\"hint\":\"protoKarya/LiTHIUM missing\"}".into();
    }
    let mut pkgs = Vec::new();
    if let Ok(rd) = fs::read_dir(&root) {
        for e in rd.flatten() {
            let p = e.path().join("package.toml");
            if let Ok(raw) = fs::read_to_string(&p) {
                let id = toml_str(&raw, "id").unwrap_or_else(|| e.file_name().to_string_lossy().into());
                let status = toml_str(&raw, "status").unwrap_or_else(|| "unknown".into());
                let obj = toml_str(&raw, "scientific_objective").unwrap_or_default();
                pkgs.push(format!(
                    "{{\"id\":\"{}\",\"status\":\"{}\",\"objective\":\"{}\"}}",
                    esc(&id),
                    esc(&status),
                    esc(&obj)
                ));
            }
        }
    }
    let bio = repo
        .join("protoKarya/LiTHIUM/validation/out/bioinformatics_results.json")
        .is_file()
        || repo.join("data/gut/wave-j-cross-spring-deliverable.json").is_file();
    let probe = repo
        .join("protoKarya/LiTHIUM/validation/out/spring_surface_probe.json")
        .is_file()
        || repo.join("data/gut/spring-surface-probe.json").is_file();
    let primal = repo.join("primalSpring").is_dir();
    format!(
        "{{\"ok\":true,\"organ\":\"lithium\",\"suite\":\"full\",\"law\":\"applied protoKarya · not a Spring · HUD experiments consume same surface\",\
\"repo\":\"https://github.com/protoKarya/LiTHIUM\",\"packages\":[{}],\
\"working\":{{\"bioinformatics\":{bio},\"spring_probe\":{probe}}},\
\"primalSpring_present\":{primal},\
\"experiments\":{{\"catalog\":\"/api/experiments\",\"lab_prefix\":\"lithium-\",\"post_run\":\"/api/experiments/runs\"}},\
\"pages\":{{\"thesis\":\"/api/lithium/thesis\",\"science_methodology\":\"/api/lithium/pages\"}},\
\"cli\":{{\"bin\":\"lithium\",\"contract\":\"lithium.cli.v1\",\"discover\":\"lithium discover --json\",\"ask\":\"lithium ask --json\",\"run\":\"lithium run bioinformatics\",\"artifacts\":\"lithium artifacts --json\",\"pin\":\"qwen3:8b\"}},\
\"run\":\"lithium run bioinformatics\",\
\"probe\":\"python protoKarya/LiTHIUM/scripts/spring_surface_probe.py\",\
\"place\":\"POST /api/capability-place {{\\\"workload\\\":\\\"bioinformatics\\\"}}\",\
\"springs\":\"GET /api/spring-capabilities\",\"mesh\":\"GET /api/mesh-capabilities\"}}",
        pkgs.join(",")
    )
}

fn toml_str(raw: &str, key: &str) -> Option<String> {
    let needle = format!("{key} = \"");
    let i = raw.find(&needle)?;
    let rest = &raw[i + needle.len()..];
    let end = rest.find('"')?;
    Some(rest[..end].to_string())
}

fn esc(s: &str) -> String {
    s.replace('\\', "\\\\").replace('"', "\\\"")
}
