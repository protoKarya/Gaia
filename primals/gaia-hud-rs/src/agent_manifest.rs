//! agent_manifest.rs — Wave L P0/P4: machine discovery without tribal knowledge.

use crate::hud_version;
use crate::session_auth;
use std::path::Path;

fn catalog_sha16(repo: &Path) -> String {
    let raw = hud_version::json(repo);
    raw.split("\"catalog_sha16\":\"")
        .nth(1)
        .and_then(|s| s.split('"').next())
        .unwrap_or("unknown")
        .to_string()
}

fn pin_tag(repo: &Path) -> String {
    let p = repo.join("data/local-ai/model-capability-catalog.json");
    let Ok(raw) = std::fs::read_to_string(p) else {
        return "qwen3:8b".into();
    };
    raw.split("\"production_pin\"")
        .nth(1)
        .and_then(|s| s.split("\"tag\":\"").nth(1))
        .and_then(|s| s.split('"').next())
        .unwrap_or("qwen3:8b")
        .to_string()
}

/// Uniform failure envelope (agents must not guess).
pub fn unavailable(organ: &str, reason: &str, blocked_by: &str, next: &str) -> String {
    format!(
        "{{\"ok\":false,\"status\":\"capability_unavailable\",\"code\":\"capability_unavailable\",\
\"organ\":\"{organ}\",\"reason\":\"{reason}\",\"blocked_by\":\"{blocked_by}\",\
\"next_action\":\"{next}\",\"docs_url\":\"/api/manifest\"}}"
    )
}

pub fn models(repo: &Path) -> String {
    let pin = pin_tag(repo);
    let sha = catalog_sha16(repo);
    format!(
        "{{\"ok\":true,\"organ\":\"models\",\"catalog_sha16\":\"{sha}\",\
\"production_pin\":\"{pin}\",\
\"demoted\":[\"hermes4:14b\",\"gaia-tissue-*\"],\
\"fallback\":[\"{pin}\",\"qwen3:8b\"],\
\"law\":\"no silent cloud · demoted tags fail closed to pin\",\
\"source\":\"/api/wave-i-models\",\"auth\":\"{}\"}}",
        session_auth::auth_rule()
    )
}

pub fn capabilities(repo: &Path) -> String {
    let sha = catalog_sha16(repo);
    let springs = repo.join("data/local-ai/capability-surface.json").is_file();
    let lithium = repo.join("protoKarya/LiTHIUM").is_dir();
    let mesh = true;
    format!(
        "{{\"ok\":true,\"organ\":\"capabilities\",\"catalog_sha16\":\"{sha}\",\
\"auth\":\"{}\",\
\"items\":[\
{{\"id\":\"hud.healthz\",\"state\":\"present\",\"invoke\":\"GET /api/healthz\"}},\
{{\"id\":\"hud.manifest\",\"state\":\"present\",\"invoke\":\"GET /api/manifest\"}},\
{{\"id\":\"hud.models\",\"state\":\"present\",\"invoke\":\"GET /api/models\"}},\
{{\"id\":\"mesh.capabilities\",\"state\":\"{}\",\"invoke\":\"GET /api/mesh-capabilities\"}},\
{{\"id\":\"mesh.place\",\"state\":\"present\",\"invoke\":\"POST /api/capability-place\"}},\
{{\"id\":\"springs.surface\",\"state\":\"{}\",\"invoke\":\"GET /api/spring-capabilities\",\
\"note\":\"names≠validated executables\"}},\
{{\"id\":\"lithium.suite\",\"state\":\"{}\",\"invoke\":\"GET /api/lithium\"}},\
{{\"id\":\"lithium.fastq_coverage\",\"state\":\"present\",\"invoke\":\"GET /api/fastq-coverage\",\
\"note\":\"local fixture pack · ≥20% use cases · wetSpring parsers\"}},\
{{\"id\":\"lithium.fastq_capped\",\"state\":\"present\",\"invoke\":\"GET /api/fastq-capped\",\
\"note\":\"synth fixture via wetSpring parsers · Shannon only\"}},\
{{\"id\":\"lithium.fastq_dada2\",\"state\":\"blocked\",\"blocked_by\":\"UC19/UC20 · UniBin not built\",\
\"reason\":\"fixture coverage ≠ DADA2/UniFrac\",\"next_action\":\"GET /api/fastq-coverage · Linux UniBin · GAIA_FETCH_FASTQ=1\",\
\"evidence\":\"/api/fastq-coverage\"}},\
{{\"id\":\"hud.command_palette\",\"state\":\"present\",\"invoke\":\"Ctrl/⌘+K · petal hud-command-palette\"}},\
{{\"id\":\"hud.tombstones\",\"state\":\"present\",\"invoke\":\"GET /api/tombstones\"}},\
{{\"id\":\"gaia.session\",\"state\":\"present\",\"invoke\":\"POST /api/gaia/chat\",\
\"auth_wan\":\"required\"}},\
{{\"id\":\"commercial.paid_work\",\"state\":\"blocked\",\"blocked_by\":\"human\",\
\"reason\":\"paid_work_established=false\"}}\
],\"law\":\"discovery≠authorization · execute_requires human/contract where marked\"}}",
        session_auth::auth_rule(),
        if mesh { "present" } else { "registry_only" },
        if springs { "present" } else { "capability_unavailable" },
        if lithium { "present" } else { "registry_only" }
    )
}

pub fn manifest(repo: &Path) -> String {
    let sha = catalog_sha16(repo);
    let pin = pin_tag(repo);
    let base = "http://127.0.0.1:8095";
    format!(
        "{{\"ok\":true,\"organ\":\"manifest\",\"wave\":\"L\",\"catalog_sha16\":\"{sha}\",\
\"production_pin\":\"{pin}\",\"auth\":\"{}\",\
\"discovery\":{{\"manifest\":\"/api/manifest\",\"capabilities\":\"/api/capabilities\",\
\"models\":\"/api/models\",\"healthz\":\"/api/healthz\",\"version\":\"/api/version\",\
\"lithium_cli\":\"lithium discover --json\",\"lithium_contract\":\"lithium.cli.v1\"}},\
\"endpoints\":[\
{{\"path\":\"/api/healthz\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/healthz\"}},\
{{\"path\":\"/api/manifest\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/manifest\"}},\
{{\"path\":\"/api/capabilities\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/capabilities\"}},\
{{\"path\":\"/api/models\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/models\"}},\
{{\"path\":\"/api/lithium\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/lithium\"}},\
{{\"path\":\"/api/spring-capabilities\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/spring-capabilities\"}},\
{{\"path\":\"/api/mesh-capabilities\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/mesh-capabilities\"}},\
{{\"path\":\"/api/capability-place\",\"method\":\"POST\",\"auth\":\"open_lan\",\"curl\":\"curl -s -X POST {base}/api/capability-place -H 'Content-Type: application/json' -d '{{\\\"workload\\\":\\\"bioinformatics\\\"}}'\"}},\
{{\"path\":\"/api/gaia/chat\",\"method\":\"POST\",\"auth\":\"wan_token\",\"curl\":\"curl -s -X POST {base}/api/gaia/chat -H 'Content-Type: application/json' -d '{{\\\"message\\\":\\\"ping\\\",\\\"model\\\":\\\"{pin}\\\"}}'\"}},\
{{\"path\":\"/api/tombstones\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/tombstones\"}},\
{{\"path\":\"/api/fastq-harvest\",\"method\":\"GET\",\"auth\":\"open\",\"curl\":\"curl -s {base}/api/fastq-harvest\"}}\
],\"failure\":{{\"status\":\"capability_unavailable\",\"fields\":[\"code\",\"reason\",\"blocked_by\",\"next_action\",\"docs_url\"]}},\
\"lan_bind\":\"127.0.0.1:8095 or seat LAN · do not memorize gate IPs — use place+manifest\",\
\"law\":\"build less · exercise more · no tribal gate map\"}}",
        session_auth::auth_rule()
    )
}
