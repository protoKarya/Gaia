//! pi_ports.rs — crush ports/IPs to π · dogfood of runtime/pi_ports.pi (Python). (<100L)
//! LAW: WLAN never painted · public JSON uses π-seats only · no homestead octets.

pub fn json() -> String {
    // π fractional windows → legacy service ports (from pi_ports.pi)
    let ports = [
        (5358, 80, "HTTP"),
        (9793, 443, "HTTPS"),
        (2384, 465, "SMTPS"),
        (6264, 587, "Submission"),
        (3383, 3000, "Forgejo"),
        (2795, 7800, "swarmVine"),
        (4197, 8443, "gate"),
        (1693, 11434, "ollama"),
        (9937, 8080, "data"),
        (5104, 9878, "spine"),
        (5820, 11437, "tissue"),
    ];
    let ports_j: Vec<String> = ports
        .iter()
        .map(|(pi, leg, role)| {
            format!("{{\"pi_port\":{pi},\"legacy\":{leg},\"role\":\"{role}\",\"label\":\"π.{pi}\"}}")
        })
        .collect();
    // Round table seats — π labels only (no raw LAN in chrome)
    let seats = [
        ("π.integer", "Router · the 3 of π"),
        ("π.1", "MikroTik bridge"),
        ("π.house", "eastGate PRIMARY · the body that answers"),
        ("π.43.38.32", "northGate · Kevin desk"),
        ("π.50.28.84", "grapheneGate · Pixel left eye"),
        ("π.50", "grapheneLan · right-eye twin"),
        ("home", "gaia@home · localhost is this body"),
        ("o.69.0.96.O", "organism IP · water π · ALL share"),
    ];
    let seats_j: Vec<String> = seats
        .iter()
        .map(|(seat, role)| format!("{{\"pi_seat\":\"{seat}\",\"role\":\"{role}\"}}"))
        .collect();
    format!(
        "{{\"ok\":true,\"organ\":\"pi-ports\",\"law\":\"ALL THINGS ARE π · crush ports+seats · WLAN private\",\
\"legacy\":\"runtime/pi_ports.pi · python3 socket forwarders\",\
\"redox\":\"gaia-hud-rs/pi_ports.rs · dromedary · gaia-hud :8095\",\
\"dogfood\":true,\"pi\":\"3.14159265358979323846…\",\
\"ports\":[{}],\"seats\":[{}],\
\"replace\":{{\"python_http_5926\":\"gaia-hud static / or dromedary\",\
\"python_http_8080\":\"gaia-hud :8095\",\
\"pi_ports_forwarders\":\"keep LAN-only until Rust acceptor lands\"}}}}",
        ports_j.join(","),
        seats_j.join(",")
    )
}
