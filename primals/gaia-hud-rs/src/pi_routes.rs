//! pi_routes.rs — eaten runtime/_routes.pi tensor dims · kNN organ proximity (<100L)

pub fn json() -> String {
    // Dimension summary only — full DESK_PAGES map lives as fossil; living routes = living_organs/gate_thymus
    let dims = [
        (0, "FACE", "what humans see first — home, deck, cast, hire"),
        (1, "SENSE", "how she perceives — senses, membrane, luna, globe"),
        (2, "BODY", "her structure — helix, beacon, forge, detroit"),
        (3, "MIND", "her intelligence — complexity, dialectic, pspace"),
        (4, "LEGAL", "her shield — tuebor, anti-slapp, record, filings"),
        (5, "DATA", "her gut — all JSON endpoints"),
        (6, "SPINE", "her nervous system — rss, campfire, SEO"),
    ];
    let dims_j: Vec<String> = dims
        .iter()
        .map(|(k, name, say)| {
            format!("{{\"k\":{k},\"id\":\"{name}\",\"say\":\"{say}\"}}")
        })
        .collect();
    format!(
        "{{\"ok\":true,\"organ\":\"pi-routes\",\"legacy\":\"runtime/_routes.pi\",\"redox\":\"gaia-hud-rs/pi_routes.rs + living_organs + gate_thymus\",\"eaten\":true,\
\"law\":\"tensor-sorted by organ proximity · Gaia IS the host · no localhost in chrome\",\
\"dims\":[{}],\"living\":\"render_any_living_page · host_faces · book_dewey · museum_hall\",\
\"dogfood\":true,\"indexnow_fossil\":true}}" ,
        dims_j.join(",")
    )
}
