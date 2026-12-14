//! spring_capabilities.rs — HUD/Gaia projection of harvested Spring registries (cache).
use std::path::Path;

pub fn json(repo: &Path) -> String {
    let harvest = repo.join("data/gut/wave-j-spring-harvest.json");
    if let Ok(s) = std::fs::read_to_string(&harvest) {
        if s.contains("\"ok\"") {
            return s;
        }
    }
    let surface = repo.join("data/local-ai/capability-surface.json");
    if let Ok(raw) = std::fs::read_to_string(&surface) {
        if let Some(i) = raw.find("\"springs\"") {
            // return surface springs block wrapped
            return format!(
                "{{\"ok\":true,\"organ\":\"spring-capabilities\",\"source\":\"capability-surface.springs\",\"note\":\"run harvest-spring-capabilities.py\",\"slice_start\":{i}}}"
            );
        }
    }
    "{\"ok\":false,\"organ\":\"spring-capabilities\",\"status\":\"capability_unavailable\",\"hint\":\"python gaia/sovereign-local/scripts/harvest-spring-capabilities.py\"}".into()
}

pub fn deliverable(repo: &Path) -> String {
    std::fs::read_to_string(repo.join("data/gut/wave-j-cross-spring-deliverable.json")).unwrap_or_else(|_| {
        "{\"ok\":false,\"organ\":\"wave-j-cross-spring-deliverable\",\"status\":\"capability_unavailable\"}".into()
    })
}
