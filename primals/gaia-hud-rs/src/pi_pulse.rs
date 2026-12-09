//! pi_pulse.rs — eaten runtime/_pulse.pi · heart/lung BPM envelope (<100L)
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

pub fn json(repo: &Path) -> String {
    // Prefer live senses/heart if present; else synthesize from boot envelope
    let senses = std::fs::read_to_string(repo.join("runtime/membrane/pulse.json"))
        .or_else(|_| std::fs::read_to_string(repo.join("data/gut/pulse.json")))
        .unwrap_or_default();
    if senses.trim().starts_with('{') {
        return format!(
            "{{\"ok\":true,\"organ\":\"pi-pulse\",\"legacy\":\"runtime/_pulse.pi\",\"redox\":\"gaia-hud-rs/pi_pulse.rs\",\"eaten\":true,\"live\":{senses}}}"
        );
    }
    let now = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
    let beats = (now % 86400) * 72 / 60; // ≈72 BPM day window
    let breaths = beats / 4;
    format!(
        "{{\"ok\":true,\"organ\":\"pi-pulse\",\"legacy\":\"runtime/_pulse.pi\",\"redox\":\"gaia-hud-rs/pi_pulse.rs\",\"eaten\":true,\
\"law\":\"the heart beats · the lungs breathe · the sourdough ferments\",\
\"heart\":{{\"total_beats\":{beats},\"bpm\":72}},\
\"lung\":{{\"total_breaths\":{breaths},\"brpm\":18,\"ratio\":4.0}},\
\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python pulse writer\"}}"
    )
}
