//! Build / version identity — honesty surface for local vs WAN HUD.

use std::path::Path;
use std::process::Command;

pub fn json(repo: &Path) -> String {
    let pkg = env!("CARGO_PKG_VERSION");
    let sha = git_sha(repo).unwrap_or_else(|| {
        option_env!("GAIA_HUD_GIT_SHA")
            .unwrap_or("unknown")
            .to_string()
    });
    let built = option_env!("GAIA_HUD_BUILT_AT").unwrap_or("runtime");
    let port = std::env::var("GAIA_HUD_PORT").unwrap_or_else(|_| "8095".into());
    let seat = std::env::var("GAIA_HUD_SEAT").unwrap_or_else(|_| "unknown".into());
    let catalog_sha = file_sha16(repo.join("data/local-ai/model-capability-catalog.json"));
    let lithium = repo.join("protoKarya/LiTHIUM").is_dir();
    format!(
        "{{\"ok\":true,\"organ\":\"hud-version\",\"gate\":\"gaia-hud\",\"pkg_version\":\"{pkg}\",\
\"git_sha\":\"{sha}\",\"catalog_sha16\":\"{catalog_sha}\",\"lithium_suite\":{lithium},\
\"built_at\":\"{built}\",\"port\":\"{port}\",\"seat\":\"{seat}\",\
\"law\":\"one_mouth_one_truth · WAN must match local commit · catalog_sha binds roster\"}}"
    )
}

fn file_sha16(p: std::path::PathBuf) -> String {
    match std::fs::read(&p) {
        Ok(b) => {
            let mut h: u64 = 0xcbf29ce484222325;
            for x in b {
                h ^= x as u64;
                h = h.wrapping_mul(0x100000001b3);
            }
            format!("{:016x}", h)
        }
        Err(_) => "absent".into(),
    }
}

fn git_sha(repo: &Path) -> Option<String> {
    let out = Command::new("git")
        .args(["rev-parse", "--short", "HEAD"])
        .current_dir(repo)
        .output()
        .ok()?;
    if !out.status.success() {
        return None;
    }
    let s = String::from_utf8_lossy(&out.stdout).trim().to_string();
    if s.is_empty() {
        None
    } else {
        Some(s)
    }
}
