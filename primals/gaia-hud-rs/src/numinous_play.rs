//! numinous_play.rs — Rooms catalog → nestgate THROUGH · HUD playable. (<100L)
use std::path::Path;

const CREDIT: &str = "https://github.com/blisspixel/numinous";
const ISLAND: &str = "ingested/blisspixel/numinous";

pub fn json(repo: &Path) -> String {
    let p = repo.join("data/gut/numinous-rooms.json");
    match std::fs::read_to_string(&p) {
        Ok(s) if s.contains("\"ok\"") => s,
        _ => format!(
            "{{\"ok\":false,\"organ\":\"play\",\"law\":\"HUD→nestgate play · Numinous rooms\",\"source\":\"{ISLAND}\",\"credit\":\"{CREDIT}\",\"n\":0,\"rooms\":[]}}"
        ),
    }
}

pub fn page_bits() -> (&'static str, &'static str, &'static str, &'static str, &'static [&'static str]) {
    (
        "nestgate.io · PLAY · Numinous rooms THROUGH BODY",
        "<link rel='canonical' href='https://nestgate.io/play'><meta name='description' content='Playable mathematical rooms on nestgate THROUGH — Numinous instrument · petalTongue render path · HUD buttons dive here.'>",
        "PLAY · ROOMS · THROUGH",
        "Numinous · Apache island · credit live",
        &[
            "/static/js/redox/emitted/amalgam-bus.js",
            "/static/js/redox/emitted/nestgate-hud-bridge.js",
            "/static/js/redox/emitted/stereo-chiasm.js",
            "/static/js/redox/emitted/tideglass-redox.js",
            "/static/js/redox/emitted/numinous-play.js",
            "/static/js/redox/emitted/chrome-wire.js",
        ],
    )
}
