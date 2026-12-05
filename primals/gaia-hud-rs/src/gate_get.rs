//! gate_get.rs — eaten runtime/_gate_get.pi host-fold map · living = host_faces (<90L)

const FOLDS: &[(&str, &str)] = &[
    ("hud.primals.eco", "DISSOLVE page"),
    ("primals.eco", "LANDING · ABOVE water · HUD IDE persistent"),
    ("hud.home.primals.eco", "Klein fold · GAIA@HOME"),
    ("nestgate.io", "Space Dock BODY"),
    ("sporeprint.primals.eco", "thesis / science"),
    ("gaia.primals.eco", "deck · FOREHEAD"),
    ("detroit.primals.eco", "public record"),
    ("library.primals.eco", "Alexandria ABOVE FootPrint"),
    ("kevin.primals.eco", "resume / hire"),
    ("water.primals.eco", "watering"),
    ("polaris.primals.eco", "northGate"),
];

pub fn json() -> String {
    let folds: Vec<String> = FOLDS
        .iter()
        .map(|(h, say)| format!("{{\"host\":\"{h}\",\"say\":\"{say}\"}}"))
        .collect();
    format!(
        "{{\"ok\":true,\"organ\":\"gate-get\",\"legacy\":\"runtime/_gate_get.pi\",\"redox\":\"gaia-hud-rs/gate_get.rs + host_faces + living_organs\",\"eaten\":true,\
\"law\":\"GET face · host prism · HTML folds · /api/* pass through · FART ion on collapse\",\
\"folds\":[{}],\"living\":\"host_faces::render · living_organs::render_any_living_page · gate_thymus APIs\",\
\"fart\":\"429 → Tor/LAN alternate pore · chaos→transport\",\
\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python do_GET\"}}",
        folds.join(",")
    )
}
