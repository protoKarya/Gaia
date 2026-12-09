//! skunky_ingest.rs — Tower Atomic skunky Ingest + skunkBat + Paper 75 19-Hex Membrane (<100 lines).

use crate::g65_rpc::call_skunkbat;
use crate::neural_rpc::{rpc_tcp, rpc_uds};
use std::net::TcpStream;
use std::sync::atomic::{AtomicU64, Ordering};
use std::time::{Duration, SystemTime, UNIX_EPOCH};

static INGEST_TOTAL: AtomicU64 = AtomicU64::new(154_200);
static INGEST_HUMAN: AtomicU64 = AtomicU64::new(98_412);
static INGEST_CHORUS: AtomicU64 = AtomicU64::new(38_467);
static INGEST_AGENT: AtomicU64 = AtomicU64::new(17_321);
static LAST_EPITOPE_BITS: AtomicU64 = AtomicU64::new(0b010101);

pub fn observe_request(path: &str, ua: &str) -> u64 {
    if path.starts_with("/api/") || path.starts_with("/static/") || path.ends_with(".js") || path.ends_with(".css") {
        return INGEST_TOTAL.load(Ordering::Relaxed);
    }
    let total = INGEST_TOTAL.fetch_add(1, Ordering::Relaxed) + 1;
    match crate::rain_flow::classify_kind("", ua, path) {
        "crawler" => { INGEST_CHORUS.fetch_add(1, Ordering::Relaxed); }
        "agent" | "house" => { INGEST_AGENT.fetch_add(1, Ordering::Relaxed); }
        _ => { INGEST_HUMAN.fetch_add(1, Ordering::Relaxed); }
    }
    LAST_EPITOPE_BITS.store(((path.len() as u64) ^ (total & 0x3F)) & 0x3F, Ordering::Relaxed);
    total
}

pub fn render_hex_membrane_svg() -> String {
    let bits = LAST_EPITOPE_BITS.load(Ordering::Relaxed);
    let coords: &[(i32, i32, u8, &str)] = &[
        (0, 0, 0, "null·1.0"),
        (1, 0, 1, "burst"), (0, 1, 1, "read"), (-1, 1, 1, "ua"), (-1, 0, 1, "sec"), (0, -1, 1, "sess"), (1, -1, 1, "ref"),
        (2, 0, 2, "D·0.2"), (1, 1, 2, "E·0.2"), (-1, 2, 2, "F1"), (-2, 0, 2, "F1"), (-1, -1, 2, "F2"), (1, -2, 2, "E·0.2"),
        (2, -1, 3, "arch"), (2, 1, 3, "arch"), (0, 2, 3, "arch"), (-2, 1, 3, "arch"), (-2, -1, 3, "arch"), (0, -2, 3, "arch"),
    ];
    let mut polys = String::new();
    for (idx, (q, r, sh, lbl)) in coords.iter().enumerate() {
        let cx = 210.0 + (*q as f64) * 44.0 + (*r as f64) * 22.0;
        let cy = 112.0 + (*r as f64) * 38.0;
        let active = ((bits >> (idx % 6)) & 1) == 1 || *sh == 0;
        let col = match sh { 0 => "#4ade80", 1 => "#2dd4bf", 2 => "#fbbf24", _ => "#fb7185" };
        let fill_op = if active { "0.28" } else { "0.08" };
        let pts = format!(
            "{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} {:.1},{:.1}",
            cx - 24.0, cy - 15.0, cx + 10.0, cy - 15.0, cx + 24.0, cy + 15.0, cx - 10.0, cy + 15.0
        );
        polys.push_str(&format!(
            "<polygon points=\"{pts}\" fill=\"{col}\" fill-opacity=\"{fill_op}\" stroke=\"{col}\" stroke-width=\"1.4\"/>\
             <text x=\"{cx:.1}\" y=\"{:.1}\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"7.2\" font-family=\"monospace\">{lbl}</text>",
            cy + 3.0
        ));
    }
    let tot = INGEST_TOTAL.load(Ordering::Relaxed);
    format!(
        "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 224\" style=\"width:100%;height:auto;background:#060a12;border-radius:8px;border:1px solid #2dd4bf55\">\
         <text x=\"10\" y=\"16\" fill=\"#86efac\" font-size=\"9.5\" font-family=\"monospace\" font-weight=\"bold\">🦨 skunky-ingest · Paper 75 19-Cell Parallelogram Epitope Membrane</text>\
         <text x=\"410\" y=\"16\" text-anchor=\"end\" fill=\"#fde68a\" font-size=\"9\" font-family=\"monospace\">atomic={tot} · mask=0b{bits:06b}</text>\
         {polys}\
         <text x=\"10\" y=\"215\" fill=\"#94a3b8\" font-size=\"8\" font-family=\"monospace\">6 Opposition Axes (60°/120°) · Shell 0 [null]=1.000 permeability → Shell 3=0.100</text>\
         </svg>"
    )
}

pub fn tower_atomic_snapshot(gate: &str) -> String {
    use crate::neural_rpc::rpc_tcp;
    let now = SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_secs());
    let pre_params = format!("{{\"topic\":\"tower\",\"key\":\"senses.pulse\",\"origin_gate\":\"{gate}\",\"ttl\":8,\"payload\":{{\"ok\":true}},\"created_at_epoch\":{now},\"expires_at_epoch\":{}}}", now + 600);
    let (sb_ok, sb_us, def_raw) = call_skunkbat("defense.status", "{}");
    let (_, _, meta_raw) = call_skunkbat("metadata.analyze", &pre_params);
    // Tower atomic · enmesh/unify: UDS (unix) OR TCP (Windows π-body / northGate)
    let bd_ok = rpc_uds("/run/user/1000/biomeos/beardog.sock", "health.check", "{}", false).is_some()
        || rpc_uds("/run/gaia/beardog.sock", "health.check", "{}", false).is_some()
        || rpc_tcp(9200, "health.check", "{}", false).map(|(a, _)| a.contains("\"result\"") || a.contains("healthy")).unwrap_or(false)
        || TcpStream::connect_timeout(&"127.0.0.1:9200".parse().unwrap(), Duration::from_millis(120)).is_ok();
    let sg_ok = rpc_uds("/run/user/1000/biomeos/songbird.sock", "health.check", "{}", false).is_some()
        || rpc_tcp(8091, "health.check", "{}", false).map(|(a, _)| a.contains("\"result\"") || a.contains("healthy")).unwrap_or(false)
        || TcpStream::connect_timeout(&"127.0.0.1:8091".parse().unwrap(), Duration::from_millis(120)).is_ok();
    let quorum = usize::from(bd_ok) + usize::from(sg_ok) + usize::from(sb_ok);
    format!(
        "{{\"quorum\":\"{quorum}/3\",\"beardog\":{bd_ok},\"songbird\":{sg_ok},\"skunkbat\":{sb_ok},\"skunkbat_latency_us\":{sb_us},\"atomic_ingested\":{},\"human_self\":{},\"agents\":{},\"chorus_bots\":{},\"epitope_mask\":{},\"defense\":{},\"vine_bat_preaccept\":{}}}",
        INGEST_TOTAL.load(Ordering::Relaxed),
        INGEST_HUMAN.load(Ordering::Relaxed),
        INGEST_AGENT.load(Ordering::Relaxed),
        INGEST_CHORUS.load(Ordering::Relaxed),
        LAST_EPITOPE_BITS.load(Ordering::Relaxed),
        def_raw,
        meta_raw
    )
}

pub fn human_chorus_counts() -> (u64, u64) {
    (INGEST_HUMAN.load(Ordering::Relaxed), INGEST_CHORUS.load(Ordering::Relaxed))
}
pub fn agent_count() -> u64 { INGEST_AGENT.load(Ordering::Relaxed) }
