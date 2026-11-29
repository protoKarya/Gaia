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

pub fn dispatch(method: &str, path: &str, repo: &Path) -> Option<(&'static str, String)> {
    if method != "GET" && method != "HEAD" {
        return None;
    }
    const JSON: &str = "application/json; charset=utf-8";
    match path {
        "/healthz" | "/ready" | "/status" => Some((JSON, "{\"ok\":true,\"gate\":\"gaia-hud\",\"stack\":\"biomeOS\"}".into())),
        "/pulse" | "/api/pulse" | "/clock" | "/cron" | "/rings" | "/temporal" => Some((JSON, pulse())),
        "/robots.txt" => Some(("text/plain; charset=utf-8", ROBOTS.into())),
        "/heart" | "/home" | "/cascade" | "/barriers" | "/golgi" | "/thymus" => Some((JSON, organ(repo, path))),
        _ => None,
    }
}
