//! living_organs.rs — Dynamic petalTongue + Rust Synthesis for All 95 Extracted Organ Genomes (<100 lines).

use crate::json_min::{esc, str_field};
use crate::living_shells::{render_core_shell, THRU};
use crate::zola_hugo_live::try_render_zola_or_hugo;
use std::path::Path;

fn map_alias(host: &str, raw_slug: &str) -> String {
    // hud.primals.eco ROOT only → dissolve. Paths pull science/GIS into SKIN (nest_unify).
    if raw_slug.is_empty() || raw_slug == "index" {
        if host == "hud.primals.eco" { return "dissolve".into(); }
        if host.starts_with("hud.home.") || host.contains(".hud.home.") { return "senses".into(); }
        if host.starts_with("hud.") || host.starts_with("in.") || host.starts_with("gis.") || host.starts_with("metaverse.") { return "senses".into(); }
        if host == "primals.eco" { return "primals".into(); }
        if host.ends_with("nestgate.io") && !host.starts_with("hud.") { return "nestgate".into(); }
        return match host.split('.').next().unwrap_or("senses") {
            "www" => "primals".into(), "questions" => "hypothesis".into(), "kevin" => "me".into(), "metaverse" | "verse" | "meta" => "senses".into(),
            "gallery" | "art" => "paintings".into(), "library" | "lexicon" => "alexandria".into(),
            "book" | "catalog" => "catalog".into(),
            "spore" | "print" | "footprint" => "sporeprint".into(),
            "evidence" | "cashforkids" => "detroit".into(),
            "tideglass" | "gps" => "gps".into(),
            "barracuda" | "shaders" | "wgsl" => "barracuda".into(),
            lab => lab.to_string(),
        };
    }
    if host.ends_with("nestgate.io") && !host.starts_with("hud.") && !host.starts_with("in.") && !host.starts_with("gaia.") {
        match raw_slug {
            "play" | "rooms" | "numinous" | "room" => return "play".into(),
            "senses" | "hud" | "ide" | "code" | "gaia-ide" | "desk" | "desks" | "globe" | "sphere" | "earth" | "outer-face" | "neural" | "chipmunk" | "hire" | "me" | "cv" | "resume" | "watering" | "maze" | "membrane" | "paintings" | "anchor" | "signal" | "atlas" | "pi" | "body" | "gate" | "tube" | "nestgate" | "nest" => return "nestgate".into(),
            _ => {}
        }
    }
    match raw_slug {
        "senses" | "hud" | "gis" | "globe" | "sphere" | "earth" | "senses-globe" | "ide" | "code" | "gaia-ide" | "desk" | "desks" | "outer" | "klein-face" | "orrery" | "neural" | "maze" | "talos" | "minotaur" | "labyrinth" | "bingo-maze" | "chromatic" | "lan-map" | "wifi" | "wifi-radar" | "radar" | "nestgate" | "nest" | "pi" | "gate" | "pi-body" | "pibody" | "metaverse" | "verse" | "meta" => "senses".into(),
        "watering-hole" | "entrance" => "water".into(),
        "library" | "lexicon" | "book" => "alexandria".into(),
        "catalog" | "dewey-index" => "catalog".into(),
        "digestion" | "tract" => "digestive-tract".into(),
        "dykema" | "pac-archive" => "dykema-pac-archive".into(),
        "self" => "gaia".into(),
        "investigate" | "investigation" => "clutch".into(),
        "ghost" | "overlay" => "ghost-overlay".into(),
        "games" | "gut-game" => "gut-games".into(),
        "hypotheses" | "research" | "research-engine" => "hypothesis".into(),
        "kenshi-mirror" => "senses".into(),
        "lisp" | "repl" => "lisp-desk".into(),
        "periodic" | "elements" => "mendeleev".into(),
        "observatory" | "dock" => "spacedock".into(),
        "tv" | "room" => "tv-face".into(),
        "bingo" | "trust" => "bingo-trust".into(),
        "flybrain" | "fly-brain" | "compound-eye" | "ommatidia" | "npu-eye" => "flybrain".into(),
        "michigan-map" => "tuebor-map".into(),
        "term" | "console" => "terminal".into(),
        "anderson-lab" => "anderson".into(),
        "lenski" | "lee" => "ltee".into(),
        "gonzalez" => "gonzales".into(),
        "experiments" | "live-labs" | "labs" | "experiment-runs" => "experiments".into(),
        "gps" | "gps4drug" | "gps-zenodo" | "tideglass" | "zenodo-gps" | "molsearch" | "gps-rcl" => "gps".into(),
        "barracuda" | "barra-cuda" | "shaders" | "wgsl" | "webgpu" | "zenodo-barracuda" | "tensors-as-shaders" => "barracuda".into(),
        "enzyme" | "pnp" | "p-np" | "p-np-enzyme" | "enzyme-thesis" | "pnp-enzyme" | "generation-verification" => "enzyme".into(),
        "lithium" | "litho" | "lithium-suite" | "protokarya-lithium" => "lithium".into(),
        "footprint" | "sign" | "wlan" => "senses".into(),
        "history" | "ptolemy" | "skellig" | "skellige" | "rapanui" | "stonehenge" | "anchors" => "history".into(),
        "land" | "apex" | "home" | "ecoprimal" | "ecoprimals" => "primals".into(),
        other => other.to_string(),
    }
}

pub fn render_any_living_page(repo: &Path, host: &str, path: &str) -> Option<String> {
    render_any_living_page_q(repo, host, path, "")
}

pub fn render_any_living_page_q(repo: &Path, host: &str, path: &str, query: &str) -> Option<String> {
    let path = crate::nest_unify::clip_path(path);
    // HUD SKIN: root DISSOLVEs; sporePrint badges + self-walker PULL UP INTO SELF.
    if host == "hud.primals.eco" {
        let clean = path.trim_matches('/');
        if clean.is_empty() || clean == "dissolve" {
            return crate::living_shells::render_core_shell("dissolve");
        }
        let head = clean.split('/').next().unwrap_or(clean);
        if crate::self_walk::is_face(head) {
            return Some(crate::self_walk::page());
        }
        if let Some(webb) = crate::webb_walk::render(repo, &path) {
            return Some(webb);
        }
        if let Some((as_host, as_path)) = crate::nest_unify::pull_into_skin(host, &path) {
            if as_host != "hud.primals.eco" {
                if let Some(zh) = try_render_zola_or_hugo(repo, &as_host, &as_path) {
                    return Some(zh);
                }
            }
        }
        // GIS / organ shells on HUD (senses, paintings, …)
        let slug = map_alias(host, head);
        // living experiments + GPS preprint must win before dissolve
        if slug == "experiments" {
            return Some(crate::experiment_lab::page(repo));
        }
        if slug == "gps" {
            return Some(crate::experiment_lab::gps_page(repo));
        }
        if slug == "barracuda" {
            return Some(crate::experiment_lab::barracuda_page(repo));
        }
        if slug == "enzyme" {
            return Some(crate::experiment_lab::enzyme_page(repo));
        }
        if slug == "lithium" {
            return Some(crate::experiment_lab::lithium_page(repo));
        }
        if matches!(slug.as_str(), "play" | "rooms" | "numinous" | "room") {
            return Some(crate::living_shells::render_play_shell(query));
        }
        if let Some(shell) = render_core_shell(&slug) {
            return Some(shell);
        }
        if let Some(zh) = try_render_zola_or_hugo(repo, host, &path) {
            return Some(zh);
        }
        // last resort: dissolve with note — never silent empty
        return crate::living_shells::render_core_shell("dissolve");
    }
    // tideGlass mouth · kingdom experiment surface (not garden zola fossil)
    if host.starts_with("tideglass.") || host == "tideglass.primals.eco" || host == "gps.primals.eco" {
        let clean = path.trim_matches('/');
        if clean == "experiments" || clean.starts_with("experiments/") {
            return Some(crate::experiment_lab::page(repo));
        }
        if clean.is_empty() || matches!(clean, "index" | "gps" | "kingdom" | "lab") {
            return Some(crate::experiment_lab::gps_page(repo));
        }
    }
    // barraCuda mouth · Zenodo WGSL engine (tensors→shaders next)
    if host.starts_with("barracuda.") || host == "barracuda.primals.eco" || host == "shaders.primals.eco" || host == "wgsl.primals.eco" {
        let clean = path.trim_matches('/');
        if clean == "experiments" || clean.starts_with("experiments/") {
            return Some(crate::experiment_lab::page(repo));
        }
        if clean.is_empty() || matches!(clean, "index" | "barracuda" | "shaders" | "wgsl" | "lab" | "tensors-as-shaders") {
            return Some(crate::experiment_lab::barracuda_page(repo));
        }
    }
    // enzyme / P≠NP mouth · generation≠verification thesis
    if host.starts_with("enzyme.") || host == "enzyme.primals.eco" || host == "pnp.primals.eco" || host == "p-np.primals.eco" {
        let clean = path.trim_matches('/');
        if clean == "experiments" || clean.starts_with("experiments/") {
            return Some(crate::experiment_lab::page(repo));
        }
        if clean.is_empty() || matches!(clean, "index" | "enzyme" | "pnp" | "p-np" | "lab" | "dogfood") {
            return Some(crate::experiment_lab::enzyme_page(repo));
        }
    }
    // LiTHIUM mouth · full applied suite + living thesis
    if host.starts_with("lithium.") || host == "lithium.primals.eco" {
        let clean = path.trim_matches('/');
        if clean == "experiments" || clean.starts_with("experiments/") {
            return Some(crate::experiment_lab::page(repo));
        }
        if clean.is_empty() || matches!(clean, "index" | "lithium" | "suite" | "lab" | "thesis") {
            return Some(crate::experiment_lab::lithium_page(repo));
        }
    }
    if let Some(face) = crate::host_faces::render(host, &path) { return Some(face); }
    if host.starts_with("reedit.") { return Some(crate::reedit::page(host, &path)); }
    if matches!(path.trim_matches('/'), "nest" | "composite" | "unify") { return Some(crate::nest_unify::page(host, &path)); }
    if host.starts_with("relay.") || host.starts_with("beacon.") { return Some(crate::desk_book::page(host, &path)); }
    if matches!(path.trim_matches('/'), "book" | "address-book" | "amoeba" | "desk-book" | "relay" | "beacon") { return Some(crate::desk_book::page(host, &path)); }
    if host.starts_with("footprint.") {
        let p = repo.join("gardens/proto/footPrint/dist/client/index.html");
        if let Ok(mut html) = std::fs::read_to_string(&p) {
            // FootPrint = IDE mouth · inject HUD chrome + rustscript bridge · keep full globe pack
            if !html.contains("hud-body-origin.js") {
                let inject = concat!(
                    "<script src='https://hud.primals.eco/static/js/redox/emitted/hud-body-origin.js?v=fp-ide'></script>",
                    "<script src='https://hud.primals.eco/static/js/redox/emitted/aspect-stabilize.js?v=1'></script>",
                    "<script src='https://hud.primals.eco/static/js/redox/emitted/chrome-wire.js?v=fp-ide6'></script>",
                    "<script src='https://hud.primals.eco/static/js/redox/emitted/hud-persistent-ide.js?v=fp-ide'></script>",
                    "<script src='https://hud.primals.eco/static/js/redox/emitted/footprint-ide-bridge.js?v=fp-ide'></script>",
                    "</body>"
                );
                if html.contains("</body>") {
                    html = html.replacen("</body>", inject, 1);
                } else {
                    html.push_str(inject);
                }
            }
            return Some(html);
        }
    }
    if host.ends_with("nestgate.io") && !host.starts_with("hud.") && !host.starts_with("in.") && !host.starts_with("gaia.") {
        let clean0 = path.trim_matches('/').trim_end_matches(".html");
        let clean = clean0.split('?').next().unwrap_or(clean0).split('#').next().unwrap_or(clean0);
        // Missing organ static pages must NOT fall back to nest shell — that duped BODY inside layers.
        if path.starts_with("/static/") && clean != "static/nestgate" {
            return None;
        }
        // Brand home = Klein / Vitruvian corona (static/nestgate.html). Not the empty Trefoil stub.
        // SHAPE=TOTALITY self-sort (? ?? ??? → surfaces) rides here via nestgate-shape-sort.
        if clean.is_empty() || matches!(clean, "index" | "klein" | "corona" | "face" | "tube") {
            let p = repo.join("static/nestgate.html");
            if let Ok(html) = std::fs::read_to_string(&p) {
                let mut html = html;
                // inject chrome-wire so ↑ HUD IDE / LAN /as/ rewrite works on BODY
                if !html.contains("aspect-stabilize.js") {
                    html = html.replacen(
                        "</body>",
                        "<script src='/static/js/redox/emitted/aspect-stabilize.js?v=1'></script></body>",
                        1,
                    );
                }
                if !html.contains("chrome-wire.js") {
                    html = html.replacen(
                        "</body>",
                        "<script src='/static/js/redox/emitted/chrome-wire.js?v=102'></script></body>",
                        1,
                    );
                }
                if !html.contains("nestgate-shape-sort.js") {
                    let inject = concat!(
                        "<div id='sn-self-sort' data-petal='nestgate-shape-sort'></div>",
                        "<script src='/static/js/redox/emitted/nestgate-shape-sort.js?v=1'></script>",
                        "</body>",
                    );
                    html = html.replacen("</body>", inject, 1);
                }
                return Some(html);
            }
        }
        // BRAIN / BODY strands — live organs, not empty Trefoil TRANS stub
        if matches!(clean, "reedit" | "brain") {
            return Some(crate::reedit::page(host, &path));
        }
        if matches!(clean, "atlas" | "body" | "geodesic") {
            return render_core_shell("atlas");
        }
        // PLAY · Numinous rooms — query embed=1 strips HUD chrome for tideGlass
        if matches!(clean, "play" | "rooms" | "numinous" | "room") {
            return Some(crate::living_shells::render_play_shell(query));
        }
        // ↑ DESK / HUD pull-up must paint senses SKIN, not another empty nest shell.
        if matches!(clean, "senses" | "hud" | "ide" | "desk" | "desks" | "globe" | "sphere" | "earth" | "outer-face") {
            return render_core_shell("senses");
        }
        return render_core_shell("nestgate");
    }
    // WIDE BODY + TAIL surface walk wins over zola long-form mirror on HUD
    {
        let clean0 = path.trim_matches('/').trim_end_matches(".html");
        if matches!(clean0, "detroit" | "record" | "publicrecord" | "tuebor" | "walk" | "surface") {
            if let Some(shell) = render_core_shell(clean0) {
                return Some(shell);
            }
        }
    }
    if let Some(zh) = try_render_zola_or_hugo(repo, host, &path) {
        return Some(zh);
    }
    let clean = path.trim_matches('/').trim_end_matches(".html");
    let slug = map_alias(host, clean);
    if matches!(slug.as_str(), "alexandria" | "glossary" | "catalog" | "dewey" | "library" | "lexicon" | "catalogue" | "card-catalog" | "drawers") {
        return Some(crate::book_dewey::page(&slug));
    }
    if matches!(slug.as_str(), "museum" | "cards" | "bestiary" | "campus" | "inner" | "outer" | "family" | "siblings" | "orgs") {
        return Some(crate::museum_hall::page(&slug));
    }
    if matches!(slug.as_str(), "history" | "ptolemy" | "skellig" | "skellige" | "rapanui" | "stonehenge" | "anchors") {
        return Some(crate::history_atlas::page(&slug));
    }
    if slug == "experiments" {
        return Some(crate::experiment_lab::page(repo));
    }
    if slug == "gps" {
        return Some(crate::experiment_lab::gps_page(repo));
    }
    if slug == "barracuda" {
        return Some(crate::experiment_lab::barracuda_page(repo));
    }
    if slug == "enzyme" {
        return Some(crate::experiment_lab::enzyme_page(repo));
    }
    if slug == "lithium" {
        return Some(crate::experiment_lab::lithium_page(repo));
    }
    if matches!(slug.as_str(), "play" | "rooms" | "numinous" | "room") {
        return Some(crate::living_shells::render_play_shell(query));
    }
    if let Some(shell) = render_core_shell(&slug) {
        return Some(shell);
    }
    let raw = std::fs::read_to_string(repo.join("data/organs").join(format!("{slug}.json"))).ok()?;
    let title = str_field(&raw, "title").unwrap_or_else(|| format!("{slug} · Gaia Living Organ"));
    let desc = str_field(&raw, "description").unwrap_or_default();
    let json_ld = str_field(&raw, "json_ld").unwrap_or_default();
    let styles = str_field(&raw, "styles").unwrap_or_default();
    let body_inner = str_field(&raw, "body_inner").unwrap_or_default();
    let seo = crate::seo_protocol::lead(host, &path, &title, &desc);
    Some(format!(
        "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>{}</title>{seo}{json_ld}<link rel='stylesheet' href='/static/css/gaia-unify.css?v=73'><style>{styles}</style></head>\
<body data-hud-ide='browser' data-experiment-lab='{slug}'>{THRU}<div id='sn-self-sort'></div>{body_inner}<script src='/static/js/redox/emitted/aspect-stabilize.js?v=1'></script><script src='/static/js/redox/emitted/epitope-sort.js?v=73'></script><script src='/static/js/redox/emitted/cogen-facets.js?v=73'></script><script src='/static/js/redox/shadow-cast.js?v=73'></script><script src='/static/js/redox/emitted/tube-feet.js?v=73'></script><script src='/static/js/redox/emitted/chrome-wire.js?v=102'></script><script src='/static/js/redox/emitted/hud-persistent-ide.js?v=50'></script><script src='/static/js/redox/emitted/experiment-run-bridge.js?v=9'></script></body></html>",
        esc(&title)
    ))
}
