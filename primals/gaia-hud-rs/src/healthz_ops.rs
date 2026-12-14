//! healthz_ops.rs — Wave L P0 measurable operability (not bare ok:true).

use crate::hud_version;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

fn rss_kb() -> Option<u64> {
    #[cfg(target_os = "linux")]
    {
        let s = std::fs::read_to_string("/proc/self/status").ok()?;
        for line in s.lines() {
            if let Some(rest) = line.strip_prefix("VmRSS:") {
                let n: u64 = rest.split_whitespace().next()?.parse().ok()?;
                return Some(n);
            }
        }
        None
    }
    #[cfg(not(target_os = "linux"))]
    {
        None
    }
}

fn uptime_hint() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}

pub fn json(repo: &Path) -> String {
    let ver = hud_version::json(repo);
    let sha = ver
        .split("\"catalog_sha16\":\"")
        .nth(1)
        .and_then(|s| s.split('"').next())
        .unwrap_or("unknown");
    let git = ver
        .split("\"git_sha\":\"")
        .nth(1)
        .and_then(|s| s.split('"').next())
        .unwrap_or("unknown");
    let pin = std::fs::read_to_string(repo.join("data/local-ai/model-capability-catalog.json"))
        .ok()
        .and_then(|raw| {
            raw.split("\"production_pin\"")
                .nth(1)?
                .split("\"tag\":\"")
                .nth(1)?
                .split('"')
                .next()
                .map(|s| s.to_string())
        })
        .unwrap_or_else(|| "qwen3:8b".into());
    let rss = rss_kb()
        .map(|k| k.to_string())
        .unwrap_or_else(|| "null".into());
    let seat = std::env::var("GAIA_HUD_SEAT").unwrap_or_else(|_| "unknown".into());
    let port = std::env::var("GAIA_HUD_PORT").unwrap_or_else(|_| "8095".into());
    format!(
        "{{\"ok\":true,\"organ\":\"healthz\",\"gate\":\"gaia-hud\",\"stack\":\"biomeOS\",\
\"git_sha\":\"{git}\",\"catalog_sha16\":\"{sha}\",\"production_pin\":\"{pin}\",\
\"rss_kb\":{rss},\"seat\":\"{seat}\",\"port\":\"{port}\",\"ts\":{},\
\"latency\":{{\"note\":\"p50_p95_require_soak_harness\",\"status\":\"unmeasured\"}},\
\"token_spend\":{{\"status\":\"unmeasured\"}},\
\"law\":\"claims need measurement · Wave L P0\"}}",
        uptime_hint()
    )
}
