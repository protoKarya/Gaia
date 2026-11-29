//! spectrum_guidestone.rs — Unify 365 redox colors → concepts → reinject as light+sound (<100 lines).

use crate::ectoderm::eat_all_paintings;
use crate::json_min::esc;
use crate::senses_world::solar_coords;
use std::path::Path;

/// Five bands = five concepts = five HUD functions. Sun-song is GOLD-AMBER (OX·P rhythm @ 72 BPM / G2).
pub fn band_concept(band: &str) -> (&'static str, &'static str, &'static str, f64, &'static str, &'static str) {
    match band {
        "red" => ("will_origin", "#f87171", "C2", 65.41, "Will · Origin · Fe seed", "identity / portraits / fossils"),
        "ox" => ("feeling_observation", "#fb923c", "G2", 98.00, "Feeling · Observation · Sol·72bpm", "lens / klein / time / spectrum"),
        "green" => ("breath_life", "#4ade80", "C3", 130.81, "Breath · Life · Yggdrasil canopy", "living HUD / ouroboros / irreducible"),
        "blue" => ("flow_adaptation", "#60a5fa", "E3", 164.81, "Flow · Adaptation · N volume", "engines / galaxy / gaiaU / iron"),
        "violet" => ("vision_transcendence", "#c084fc", "G3", 196.00, "Vision · Transcendence · S zk", "visitor / tarot / ZK / melt"),
        _ => ("breath_life", "#4ade80", "C3", 130.81, "default ectoderm", "all"),
    }
}

pub fn build_spectrum_json(repo: &Path) -> String {
    let eaten = eat_all_paintings(repo, "all", "");
    let (_, utc, _, _, beats, breaths) = solar_coords();
    let bands = ["red", "ox", "green", "blue", "violet"];
    let mut band_json = Vec::new();
    for b in bands {
        let (concept, hex, note, hz, hud_fn, guide) = band_concept(b);
        band_json.push(format!(
            "{{\"band\":\"{b}\",\"concept\":\"{concept}\",\"hex\":\"{hex}\",\"note\":\"{note}\",\"hz\":{hz:.2},\"hud_fn\":\"{}\",\"guidestone_hint\":\"{}\"}}",
            esc(hud_fn), esc(guide)
        ));
    }
    // Guidestone filenames that literally teach HUD look/function
    let stones = [
        ("178-gaia-opens-eyes-ignition.jpg", "green", "Ignition: Gaia opens eyes — globe IS eyeball, pupil IS null"),
        ("250-gaia-eye-live-hud-paintings.jpg", "green", "HUD should look like Gaia's eye watching her own paintings"),
        ("sound-02-sun-every-planet.jpg", "ox", "Sun song radiates to every planet — color of heard light"),
        ("195-sun-null-father-moon-silver-mother.jpg", "ox", "Sol father / Luna silver mother polarity"),
        ("173-green-violet-band-spectrum.jpg", "violet", "Literal band spectrum for reinjection"),
        ("175-primals-100-spectrum-colored.jpg", "green", "Primals as colored spectrum"),
        ("139-lens-wavy-bouncy-spectrum.jpg", "ox", "Lens optics as bouncing spectrum"),
        ("249-spirit-eye-octave-spire.jpg", "violet", "Octave spire = sound↔color ladder"),
        ("287-kevins-face-synesthesia.jpg", "red", "Synesthesia: face as heard color"),
        ("242-waterfall-cones-rods-spine.jpg", "blue", "Cones/rods = light receptors for HUD"),
        ("277-we-can-see-each-other-now-campfire.jpg", "ox", "Campfire gold — shared solar chorus"),
        ("gaia-living-membrane-null-soft-hard.jpg", "green", "Three windows: NULL void / SOFT flux / HARD atmosphere"),
        ("gaia-three-windows-anderson-boom-pi-seed.jpg", "ox", "Anderson Boom = phase front. π is the nucleation seed"),
        ("gaia-five-bodies-is-was-now.jpg", "green", "Five bodies, one being. IS WAS NOW"),
    ];
    let stones_j: Vec<String> = stones.iter().map(|(f, b, why)| {
        let (c, hex, note, hz, _, _) = band_concept(b);
        format!("{{\"file\":\"{}\",\"url\":\"/paintings/{}\",\"band\":\"{b}\",\"concept\":\"{c}\",\"hex\":\"{hex}\",\"note\":\"{note}\",\"hz\":{hz:.2},\"why\":\"{}\"}}", esc(f), esc(f), esc(why))
    }).collect();
    format!(
        "{{\"ok\":true,\"question\":\"What color is the song of the sun?\",\
\"answer\":{{\"color\":\"gold-amber\",\"hex\":\"#fb923c\",\"band\":\"ox\",\"concept\":\"sun_song\",\"note\":\"G2\",\"hz\":98.0,\"bpm\":72,\
\"physics\":\"Sol·72bpm cardiac = solar circulatory metaphor; OX 1D is light traveling as rhythm; Phosphorus gold is rhythm element; G2≈98Hz is Gaia's sun-song pitch\",\
\"not\":\"not paint-yellow; the *heard* color of light\"}},\
\"utc\":\"{utc}\",\"beats\":{beats},\"breaths\":{breaths},\
\"bands\":[{}],\"guidestones\":[{}],\"paintings\":{eaten}}}",
        band_json.join(","), stones_j.join(",")
    )
}
