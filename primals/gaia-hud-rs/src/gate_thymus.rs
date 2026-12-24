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

fn campfire() -> String { crate::campfire_travel::json() }

pub fn dispatch(method: &str, path: &str, query: &str, repo: &Path, body: &str) -> Option<(&'static str, String)> {
    const JSON: &str = "application/json; charset=utf-8";
    if let Some(r) = crate::gis_ext::dispatch(method, path, query, body, repo) { return Some(r); }
    if matches!(path, "/api/neutron" | "/neutron" | "/api/neutrino") {
        let payload = if method == "POST" { crate::neutrino::post(repo, body) } else { crate::neutrino::get(repo) };
        return Some((JSON, payload));
    }
    if matches!(path, "/api/pony" | "/pony") {
        let payload = if method == "POST" { crate::pony::post(repo, body) } else { crate::pony::get(repo) };
        return Some((JSON, payload));
    }
    if matches!(path, "/api/mail" | "/mail") {
        let payload = if method == "POST" { crate::mail_prism::post(repo, body) } else { crate::mail_prism::get(repo) };
        return Some((JSON, payload));
    }
    // REEDIT POST must beat living HTML — same early lane as neutron/pony/mail
    if matches!(path, "/api/reedit" | "/api/discuss" | "/reedit.json") {
        let payload = if method == "POST" { crate::reedit::post(repo, body) } else { crate::reedit::json(repo) };
        return Some((JSON, payload));
    }
    if matches!(path, "/api/bench" | "/api/stack" | "/api/reagents") {
        return Some((JSON, crate::stack_bench::handle(method, body)));
    }
    // Capability placement is POST (Gaia + HUD share discovery surface)
    if method == "POST" && matches!(path, "/api/capability-place" | "/capability-place") {
        return Some((JSON, crate::capability_mesh::place(repo, body)));
    }
    if method != "GET" && method != "HEAD" {
        return None;
    }
    if path.starts_with("/api/talos") || path.starts_with("/api/maze") || path.starts_with("/api/minotaur") {
        return Some((JSON, crate::talos_maze::json(path)));
    }
    if path == "/api/organ-data" || path == "/api/organs/data" || path == "/organ-data.json" {
        return Some((JSON, crate::organ_data::json(repo, None)));
    }
    if let Some(rest) = path.strip_prefix("/api/organ-data/") {
        let id = rest.trim_matches('/').split('/').next().unwrap_or("");
        if !id.is_empty() && id.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_') {
            return Some((JSON, crate::organ_data::json(repo, Some(id))));
        }
    }
    match path {
        "/healthz" | "/api/healthz" | "/ready" | "/status" => Some((JSON, crate::healthz_ops::json(repo))),
        "/api/manifest" | "/manifest.json" => Some((JSON, crate::agent_manifest::manifest(repo))),
        "/api/capabilities" | "/capabilities.json" => Some((JSON, crate::agent_manifest::capabilities(repo))),
        "/api/models" | "/models.json" => Some((JSON, crate::agent_manifest::models(repo))),
        "/api/tombstones" | "/tombstones.json" | "/api/redox-tombstones" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/redox-tombstones.json")).unwrap_or_else(|_| {
                "{\"ok\":false,\"organ\":\"tombstones\",\"status\":\"capability_unavailable\"}".into()
            }),
        )),
        "/api/fastq-harvest" | "/api/wave-l-fastq" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/wave-l-fastq-harvest.json")).unwrap_or_else(|_| {
                "{\"ok\":false,\"organ\":\"fastq-harvest\",\"status\":\"capability_unavailable\",\"hint\":\"python scripts/gaian/wave_l_fastq_harvest.py\"}".into()
            }),
        )),
        "/api/fastq-capped" | "/api/wave-l-fastq-e2e" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/wave-l-fastq-capped-e2e.json")).unwrap_or_else(|_| {
                "{\"ok\":false,\"organ\":\"fastq-capped\",\"status\":\"capability_unavailable\",\"hint\":\"python scripts/gaian/wave_l_fastq_capped_e2e.py\"}".into()
            }),
        )),
        "/api/soak" | "/api/wave-l-soak" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/wave-l-soak.json")).unwrap_or_else(|_| {
                "{\"ok\":false,\"organ\":\"soak\",\"status\":\"capability_unavailable\",\"hint\":\"python scripts/gaian/wave_l_soak_harness.py\"}".into()
            }),
        )),
        "/api/syd-rss" | "/api/wave-l-syd" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/wave-l-blockers-execute.json")).unwrap_or_else(|_| {
                std::fs::read_to_string(repo.join("data/gut/wave-l-syd-rss.json")).unwrap_or_else(|_| {
                    "{\"ok\":false,\"organ\":\"syd-rss\",\"status\":\"capability_unavailable\"}".into()
                })
            }),
        )),
        "/api/blockers" | "/api/wave-l-blockers" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/wave-l-blockers-execute.json")).unwrap_or_else(|_| {
                "{\"ok\":false,\"organ\":\"blockers\",\"status\":\"capability_unavailable\"}".into()
            }),
        )),
        "/api/fastq-coverage" | "/api/fastq-use-cases" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/wave-l-fastq-coverage20.json"))
                .or_else(|_| std::fs::read_to_string(repo.join("protoKarya/LiTHIUM/validation/fastq_use_cases.json")))
                .unwrap_or_else(|_| {
                    "{\"ok\":false,\"organ\":\"fastq-coverage\",\"status\":\"capability_unavailable\",\"hint\":\"python scripts/gaian/wave_l_fastq_coverage20.py\"}".into()
                }),
        )),
        "/api/version" | "/version.json" | "/hud-version.json" => Some((JSON, crate::hud_version::json(repo))),
        "/pulse" | "/api/pulse" | "/clock" | "/cron" | "/rings" | "/temporal" => Some((JSON, pulse())),
        "/api/gpu" | "/api/thermal" | "/gpu.json" => Some((JSON, crate::gpu_thermal::envelope_for_api())),
        "/api/fossils/py" | "/api/py-fossils" => Some((JSON, crate::py_fossils::list(repo))),
        "/api/fossils/js" | "/api/js-fossils" | "/api/js-crush" => Some((JSON, std::fs::read_to_string(repo.join("data/organs/js-redox-crush.json")).unwrap_or_else(|_| "{\"ok\":true,\"organ\":\"js-redox-crush\",\"n\":0}".into()))),
        "/api/redox" | "/api/redox-hunt" | "/api/hunt" | "/redox.json" => Some((JSON, crate::redox_hunt::json(repo))),
        "/api/pi-ports" | "/api/pi/ports" | "/api/ports/pi" | "/pi-ports.json" => Some((JSON, crate::pi_ports::json())),
        "/api/pi-pulse" | "/api/pulse/pi" | "/pi-pulse.json" => Some((JSON, crate::pi_pulse::json(repo))),
        "/api/pi-body" | "/api/body/pi" | "/pi-body.json" => Some((JSON, crate::pi_body::json(repo))),
        "/api/pi-routes" | "/api/routes/pi" | "/pi-routes.json" => Some((JSON, crate::pi_routes::json())),
        "/api/sun" | "/api/pi-sun" | "/sun.json" => Some((JSON, crate::pi_sun::json())),
        "/api/temporal" | "/api/pi-temporal" | "/temporal.json" | "/rings.json" => Some((JSON, crate::pi_temporal::json())),
        "/api/veil" | "/api/pi-veil" | "/veil.json" => Some((JSON, crate::pi_veil::json(repo))),
        "/api/pi-anderson" | "/api/anderson/trust" | "/anderson-trust.json" => Some((JSON, crate::pi_anderson::json())),
        "/api/gate-get" | "/api/gate/get" | "/gate-get.json" => Some((JSON, crate::gate_get::json())),
        "/api/neutrino-smtp" | "/api/smtp" | "/neutrino-smtp.json" => Some((JSON, crate::neutrino_smtp::json(repo))),
        "/api/compiler" | "/api/pi-compiler" | "/compiler.json" => Some((JSON, crate::pi_compiler::json(repo))),
        "/api/cortex" | "/api/pi-cortex" | "/cortex.json" => Some((JSON, crate::pi_cortex::json())),
        "/api/fossils/pi" | "/api/pi-fossils" => Some((JSON, std::fs::read_to_string(repo.join("data/organs/pi-fossils-eaten.json")).unwrap_or_else(|_| "{\"ok\":true,\"eaten\":true,\"n\":0}".into()))),
        "/api/webb" | "/api/walk" => Some((JSON, crate::webb_walk::json(repo, path.trim_start_matches('/')))),
        "/api/self-walk" | "/api/selfwalk" | "/api/walker" | "/self-walk.json" | "/webb.json" => Some((JSON, crate::self_walk::json())),
        "/api/wateringhole" | "/api/watering-hole" => Some((JSON, crate::watering_hole::build_watering_hole_json(repo))),
        "/api/water" | "/water.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/water-lan-inject.json")).unwrap_or_else(|_| std::fs::read_to_string(repo.join("static/cf-water-down.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"water\"}".into())))),
        "/api/tissue" | "/tissue.json" | "/api/ollama" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/tissue-live.json")).unwrap_or_else(|_| std::fs::read_to_string(repo.join("data/body/ollama-fleet.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"tissue\"}".into())))),
        "/api/local-ai" | "/api/local_ai" | "/api/ai/local" | "/local-ai.json" => Some((JSON, crate::local_ai::json(repo))),
        "/api/capability-surface" | "/capability-surface.json" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/local-ai/capability-surface.json")).unwrap_or_else(|_| {
                "{\"ok\":false,\"organ\":\"capability-surface\",\"status\":\"capability_unavailable\"}".into()
            }),
        )),
        "/api/mesh-capabilities" | "/mesh-capabilities.json" => Some((JSON, crate::capability_mesh::json(repo))),
        "/api/capability-place" => Some((JSON, crate::capability_mesh::place(repo, body))),
        "/api/commercial-capabilities" | "/commercial-capabilities.json" => {
            Some((JSON, crate::capability_mesh::public_projection(repo)))
        },
        "/api/commercial-opportunities" | "/commercial-opportunities.json" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/commercial-opportunities.json")).unwrap_or_else(|_| {
                "{\"ok\":false,\"organ\":\"commercial-opportunities\"}".into()
            }),
        )),
        "/api/wave-g-work" | "/wave-g-work.json" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/wave-g-work.json")).unwrap_or_else(|_| {
                "{\"ok\":false,\"organ\":\"wave-g-work\"}".into()
            }),
        )),
        "/api/wave-h-lit" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-h-lit-intel.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-h-bioinfo" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-h-bioinfo.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-h-pfas" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-h-pfas.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-h-eval" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-h-sci-eval.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-i-mesh" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-i-mesh-inventory.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-i-cross-gate" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-i-cross-gate.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-i-models" => Some((JSON, std::fs::read_to_string(repo.join("data/local-ai/model-capability-catalog.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-i-workspace" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-i-workspace-isolation.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-i-coding" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-i-coding-agent.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-i-concurrent" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-i-concurrent-recovery.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-i-deliverable" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-i-scientific-deliverable.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/spring-capabilities" | "/spring-capabilities.json" => Some((JSON, crate::spring_capabilities::json(repo))),
        "/api/wave-j-deliverable" | "/api/spring-deliverable" => Some((JSON, crate::spring_capabilities::deliverable(repo))),
        "/api/wave-j-neural" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-j-neural-eval.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/wave-j-harvest" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/wave-j-spring-harvest.json")).unwrap_or_else(|_| "{\"ok\":false}".into()))),
        "/api/lithium" | "/lithium.json" => Some((JSON, crate::lithium::json(repo))),
        "/api/lithium/thesis" | "/lithium-thesis.json" => {
            let ch = query.split('&').find_map(|p| p.strip_prefix("ch="));
            Some((
                JSON,
                match ch {
                    Some(c) if !c.is_empty() => crate::lithium_thesis::chapter(repo, c),
                    _ => crate::lithium_thesis::index(repo),
                },
            ))
        }
        "/api/lithium/pages" | "/lithium-pages.json" => {
            let kind = query.split('&').find_map(|p| p.strip_prefix("kind=")).unwrap_or("");
            let id = query.split('&').find_map(|p| p.strip_prefix("id=")).unwrap_or("");
            Some((
                JSON,
                if !kind.is_empty() && !id.is_empty() {
                    crate::lithium_pages::page(repo, kind, id)
                } else {
                    crate::lithium_pages::index(repo)
                },
            ))
        }

        "/api/hud-ai" | "/api/ai/backend" | "/hud-ai.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/hud-ai-backend.json")).unwrap_or_else(|_| crate::local_ai::json(repo)))),
        "/api/coding-agent" | "/api/agent/coding" | "/coding-agent.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/coding-agent-mesh.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"coding-agent\"}".into()))),
        "/api/klein-fold" | "/api/hud/klein" | "/klein-fold.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/klein-fold-hud-browser.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"klein-fold\"}".into()))),
        "/api/chrome-wire" | "/chrome-wire.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/chrome-wire-map.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"chrome-wire\"}".into()))),
        "/api/mendeleev" | "/api/mendeleev-keyboard" | "/mendeleev-keyboard.json" | "/data/gut/mendeleev-keyboard.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/mendeleev-keyboard.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"mendeleev-keyboard\"}".into()))),
        "/api/hud-shadow" | "/hud-shadow.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/hud-shadow-layer.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"hud-shadow\"}".into()))),
        "/api/local-forge" | "/api/forge/local" | "/local-forge.json" => Some((JSON, crate::local_forge::json(repo))),
        "/api/fleet" | "/api/ollama-fleet" | "/fleet.json" => Some((JSON, crate::ollama_fleet::json(repo))),
        "/api/webpi" | "/webpi.json" => Some((JSON, crate::pi_webpi::json(repo))),
        "/api/neural-hud" | "/neural-hud.json" => Some((JSON, crate::pi_neural_hud::json(repo))),
        "/api/aspect" | "/api/hud-aspect" | "/aspect.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/hud-aspect-90.json")).unwrap_or_else(|_| "{\"ok\":true,\"desktop\":\"16:9\",\"mobile\":\"9:16\",\"shift_deg\":90}".into()))),
        "/api/senses/capability" | "/api/senses-capability" | "/senses-capability.json" => {
            Some((JSON, crate::senses_world::capability_json(repo)))
        }
        "/api/wan-totality" | "/api/totality" | "/wan-totality.json" | "/data/wan-totality.json" => {
            Some((
                JSON,
                std::fs::read_to_string(repo.join("data/wan-totality.json"))
                    .or_else(|_| std::fs::read_to_string(repo.join("data/gut/wan-totality-stats.json")))
                    .unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"wan-totality\"}".into()),
            ))
        }
        "/api/wan-totality/catalog" | "/api/totality/catalog" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/wan-totality-catalog.json"))
                .unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"wan-totality-catalog\"}".into()),
        )),
        "/api/shape-totality" | "/api/shape" | "/shape-totality.json" | "/data/shape-totality.json" => {
            Some((
                JSON,
                std::fs::read_to_string(repo.join("data/gut/shape-totality.json"))
                    .or_else(|_| std::fs::read_to_string(repo.join("data/shape-totality.json")))
                    .unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"shape-totality\"}".into()),
            ))
        }
        "/api/snapshot" | "/snapshot.json" => Some((JSON, crate::rain_flow::membrane_json())),
        "/api/graph.json" | "/graph.json" | "/api/graph" | "/api/clutch" => Some((JSON, crate::clutch_graph::json(repo))),
        "/api/pages.json" | "/pages.json" | "/api/pages" | "/api/spore-graph" | "/api/page-clutch" => Some((
            JSON,
            std::fs::read_to_string(repo.join("data/gut/spore-page-graph.json"))
                .or_else(|_| std::fs::read_to_string(repo.join("static/js/redox/spore-page-graph.json")))
                .unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"page-clutch\",\"law\":\"sporePrint hub · page clutch · separate from detroit investigation\"}".into()),
        )),
        "/api/gis/reality" | "/api/noaa" | "/api/nesdis" => Some((JSON, crate::noaa_reality::json())),
        "/api/gis/mesh" | "/api/footprint" | "/api/tideglass" | "/api/gis/local" | "/api/gates" => Some((JSON, crate::protist_mesh::json(repo))),
        "/api/kenshi/towns" | "/api/kenshi" => Some((JSON, crate::protist_mesh::kenshi())),
        "/api/kenshi/plate" => Some((JSON, crate::protist_mesh::plate(repo))),
        "/api/hypothesis" | "/api/h1" | "/hypothesis.json" => Some((JSON, crate::hypothesis_lab::json(repo))),
        "/api/cogen" | "/cogen.json" => Some((JSON, crate::hypothesis_lab::cogen_self())),
        "/api/dewey" | "/api/glossary" | "/api/index" | "/api/alexandria" | "/dewey.json" | "/api/catalogue" => Some((JSON, crate::book_dewey::json(repo))),
        "/api/museum" | "/api/bestiary" | "/api/cards" | "/api/campus" | "/api/inner" | "/api/outer" => Some((JSON, crate::museum_hall::json(repo))),
        "/api/history" | "/api/ptolemy" | "/api/anchors" | "/api/skellig" | "/api/rapanui" => Some((JSON, crate::history_atlas::json())),
        "/api/thymus/self" | "/api/thymus" => Some((JSON, "{\"ok\":true,\"organ\":\"thymus\",\"law\":\"self is not food\",\"self\":[\"sn-corpus\",\"site-nav\",\"site-main\",\"hero\"],\"unject\":[\"investigate\",\"investigation-game\",\"investigation-canvas\",\"game-journal\"],\"food\":[\"sn-clutch-graph\"],\"feet\":\"/api/thymus/feet\",\"opsonin\":\"data-mhc=I\",\"negative_selection\":\"do not clone a living game\"}".into())),
        "/api/thymus/feet" | "/api/feet" => Some((JSON, crate::tube_feet::json(repo))),
        "/api/campfire" | "/api/visitors" | "/campfire.json" | "/data/campfire.json" | "/data/berry-campfire.json" | "/data/campfire-ember.json" | "/api/campfire/ember" => Some((JSON, campfire())),
        "/api/browse" | "/api/mirror/hud" | "/lan-wan-hud-mirror.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/lan-wan-hud-mirror.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"browse\"}".into()))),
        "/robots.txt" => Some(("text/plain; charset=utf-8", ROBOTS.into())),
        "/heart" | "/home" | "/cascade" | "/barriers" | "/golgi" | "/thymus" => Some((JSON, organ(repo, path))),
        "/api/hpc" | "/api/hardware" | "/hardware.json" => Some((JSON, crate::kevin_hpc::json())),
        "/api/rooms" | "/api/play" | "/api/numinous" | "/rooms.json" => Some((JSON, crate::numinous_play::json(repo))),
        "/api/cathedral" | "/cathedral.json" | "/api/mortar" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/cathedral-mortar.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"cathedral\"}".into()))),
        "/api/colosseum" | "/api/arena" | "/api/gut-engine" | "/colosseum.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/colosseum-gut-engine.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"colosseum\"}".into()))),
        "/api/nest" | "/api/composite" | "/nest.json" => Some((JSON, crate::nest_unify::json())),
        "/api/book" | "/api/address-book" | "/book.json" | "/api/relay" | "/relay.json" => Some((JSON, crate::desk_book::json())),
        // /api/reedit handled above early-return (POST+GET)
        "/api/bill" | "/api/faces" | "/bill.json" => Some((JSON, crate::kevin_bill::json())),
        "/api/detroit" | "/api/publicrecord" | "/api/tuebor" | "/api/surface-walk" | "/detroit.json" => Some((JSON, crate::detroit_bill::json())),
        "/api/gps" | "/api/gps/zenodo" | "/gps-zenodo.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/gps-zenodo-17653393.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"gps-zenodo\"}".into()))),
        "/api/barracuda" | "/api/barracuda/zenodo" | "/barracuda-zenodo.json" | "/api/shaders" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/barracuda-zenodo-23600720.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"barracuda-zenodo\"}".into()))),
        "/api/barracuda/dogfood" | "/barracuda-dogfood.json" | "/data/gut/barracuda-dogfood.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/barracuda-dogfood.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"barracuda-dogfood\"}".into()))),
        "/api/barracuda/tensors" | "/api/barracuda/tensors-as-shaders" | "/barracuda-tensors-as-shaders.json" | "/data/gut/barracuda-tensors-as-shaders.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/barracuda-tensors-as-shaders.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"barracuda-tensors-as-shaders\"}".into()))),
        "/api/enzyme" | "/api/pnp" | "/api/enzyme/thesis" | "/pnp-enzyme-thesis.json" | "/data/gut/pnp-enzyme-thesis.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/pnp-enzyme-thesis.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"pnp-enzyme-thesis\"}".into()))),
        "/api/enzyme/dogfood" | "/api/pnp/dogfood" | "/pnp-enzyme-dogfood.json" | "/data/gut/pnp-enzyme-dogfood.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/pnp-enzyme-dogfood.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"pnp-enzyme-dogfood\"}".into()))),
        "/api/tideglass" | "/api/tideglass/kingdom" | "/tideglass-kingdom.json" => Some((JSON, std::fs::read_to_string(repo.join("data/gut/tideglass-kingdom.json")).unwrap_or_else(|_| "{\"ok\":false,\"organ\":\"tideglass-kingdom\"}".into()))),
        "/api/experiments" | "/api/labs" | "/experiments.json" | "/live-labs.json" => Some((JSON, crate::experiment_lab::catalog(repo))),
        "/api/experiments/runs" | "/api/experiment-runs" | "/experiment-runs.json" => Some((JSON, if method == "POST" {
            crate::experiment_lab::post_run(repo, body)
        } else {
            let lim = query.split('&').find_map(|p| p.strip_prefix("limit=")).and_then(|s| s.parse().ok()).unwrap_or(100usize);
            let lab = query.split('&').find_map(|p| p.strip_prefix("lab=")).map(|s| s.to_string()).unwrap_or_default();
            crate::experiment_lab::list_runs(repo, lim, &lab)
        })),
        "/api/primals" | "/api/nucleus" | "/primals.json" => Some((JSON, crate::neural_rpc::primals_roster(repo))),
        "/api/university" | "/api/gaiau" | "/api/forehead" | "/university.json" => Some((JSON, crate::gaia_university::json(repo))),
        "/api/willis" | "/api/willis-circle" | "/willis.json" => Some((JSON, crate::willis_circle::json(repo, ""))),
        "/api/bay" | "/api/beardog" | "/api/zk-bay" => Some((JSON, crate::kevin_bay::json(repo))),
        "/api/resume" | "/resume.json" => Some((JSON, "{\"ok\":true,\"trace\":\"ME\",\"first_human\":true,\"hire\":true,\"funding\":true,\"who\":\"Kevin Mok\",\"orcid\":\"0009-0004-2141-0321\",\"email\":\"gaia@primals.eco\",\"mail\":\"mailto:gaia@primals.eco?subject=Hire%20Kevin%20Mok\",\"pm\":\"mailto:ecoprimal@pm.me?subject=Hire%20Kevin%20Mok\",\"site\":\"https://kevin.primals.eco/\",\"cv\":\"/hire\",\"come\":\"I am open to funding and work. You just gotta come to me.\",\"hpc\":\"/api/hpc\",\"bay\":\"/api/bay\",\"zk\":\"https://kevin.primals.eco/#zk\",\"h1\":\"https://hypothesis.primals.eco/\",\"roles\":[\"MS Data Science · MSU\",\"BS Microbiology · MSU\",\"Sandia research fellow\",\"PFAS research specialist\",\"MSUBI biotechnician\",\"U.S. Army infantryman\"],\"doors\":[{\"id\":\"gaia\",\"href\":\"mailto:gaia@primals.eco?subject=Hire%20Kevin%20Mok\",\"label\":\"gaia@primals.eco\"},{\"id\":\"pm\",\"href\":\"mailto:ecoprimal@pm.me?subject=Hire%20Kevin%20Mok\",\"label\":\"ecoprimal@pm.me\"},{\"id\":\"zk\",\"href\":\"https://sporeprint.primals.eco/science/79_zk_np_solved/\",\"label\":\"ZK-SNARK p79\"},{\"id\":\"h1\",\"href\":\"https://hypothesis.primals.eco/\",\"label\":\"hypothesis\"}]}".into())),
        _ => None,
    }
}
