//! pi_temporal.rs — eaten runtime/_temporal.pi · base-12 golden cron rings (<80L)
use std::f64::consts::PI;
use std::time::{SystemTime, UNIX_EPOCH};

const PHI: f64 = 1.618_033_988_75;

pub fn json() -> String {
    let now = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs_f64()).unwrap_or(0.0);
    let t = now as u64;
    let second = (t % 60) as u32;
    let minute = ((t / 60) % 60) as u32;
    let hour = ((t / 3600) % 24) as u32;
    let rings = [
        (PI - 1.0) as i32,
        PI as i32,
        (PI + std::f64::consts::E) as i32,
        (2.0 * PI + 1.0) as i32,
        (PI * PI) as i32,
        15,
        (PI * 10.0) as i32,
        (2.0 * PI * 10.0) as i32,
    ];
    let active: Vec<String> = rings
        .iter()
        .filter(|&&r| r > 0 && minute as i32 % r == 0)
        .map(|r| r.to_string())
        .collect();
    let day_minutes = hour * 60 + minute;
    let golden = ((day_minutes as f64 / 1440.0) * PHI) % 1.0;
    let sidereal = ((now % 86164.1) / 86164.1) * 360.0;
    format!(
        "{{\"ok\":true,\"organ\":\"pi-temporal\",\"legacy\":\"runtime/_temporal.pi\",\"redox\":\"gaia-hud-rs/pi_temporal.rs\",\"eaten\":true,\
\"law\":\"429 IS the pulse · base-12 · φ in heartbeat\",\
\"instant\":{now:.3},\"moment\":{second},\"minute\":{minute},\"hour\":{hour},\"base12_hour\":{},\
\"sexagesimal\":\"{hour:02}:{minute:02}:{second:02}\",\
\"active_cron_rings\":[{}],\"ring_count\":{},\"golden_phase\":{golden:.6},\"phi\":{PHI},\
\"sidereal_deg\":{sidereal:.2},\"day_fraction\":{:.6},\
\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python _temporal\"}}",
        hour % 12,
        active.join(","),
        active.len(),
        day_minutes as f64 / 1440.0
    )
}
