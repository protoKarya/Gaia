//! gpu_thermal.rs — 80% die envelope. 3090 MHz / 600 W is the cliff. Use-max = 2475 MHz / 480 W.

use std::process::Command;
use std::thread;
use std::time::Duration;

const TDP_W: i32 = 600;
const CEILING_W: i32 = 480;
const FLOOR_W: i32 = 400;
const SILICON_MHZ: i32 = 3090;
const LOCK_MAX_MHZ: i32 = 2475;
const LOCK_MIN_MHZ: i32 = 180;
const USE_MAX_PCT: i32 = 80;

fn smi(args: &[&str]) -> String {
    Command::new("nvidia-smi").args(args).output().ok().and_then(|o| String::from_utf8(o.stdout).ok()).unwrap_or_default()
}

fn parse() -> Option<(i32, i32, f32, i32, i32, i32, i32)> {
    let s = smi(&["--query-gpu=temperature.gpu,temperature.gpu.tlimit,power.draw,power.limit,fan.speed,utilization.gpu,clocks.gr", "--format=csv,noheader,nounits"]);
    let p: Vec<&str> = s.trim().split(',').map(str::trim).collect();
    if p.len() < 7 {
        return None;
    }
    Some((p[0].parse().ok()?, p[1].parse().ok()?, p[2].parse().ok()?, p[3].parse::<f32>().ok()? as i32, p[4].parse().ok()?, p[5].parse().ok()?, p[6].parse().ok()?))
}

fn want_w(tlimit: i32) -> i32 {
    if tlimit < 8 { FLOOR_W } else { CEILING_W }
}

fn enforce(w: i32) {
    let _ = smi(&["-i", "0", "-pl", &w.to_string()]);
    let _ = smi(&["-i", "0", "-lgc", &format!("{LOCK_MIN_MHZ},{LOCK_MAX_MHZ}")]);
}

pub fn envelope() -> String {
    match parse() {
        None => "{\"ok\":false,\"gpu\":\"absent\"}".into(),
        Some((temp, tlimit, watts, pl, fan, util, mhz)) => {
            let w = want_w(tlimit);
            let mut now = pl;
            let mut pushed = 0;
            if w != pl || pl > CEILING_W {
                enforce(w);
                now = w;
                pushed = w;
            } else {
                let _ = smi(&["-i", "0", "-lgc", &format!("{LOCK_MIN_MHZ},{LOCK_MAX_MHZ}")]);
            }
            let die = if SILICON_MHZ > 0 { (LOCK_MAX_MHZ * 100) / SILICON_MHZ } else { 0 };
            format!(
                "{{\"ok\":true,\"name\":\"RTX 5090\",\"temp_c\":{temp},\"tlimit_remain_c\":{tlimit},\"watts\":{watts},\"power_limit_w\":{now},\"fan_pct\":{fan},\"util_pct\":{util},\"clock_mhz\":{mhz},\"clock_lock_mhz\":{LOCK_MAX_MHZ},\"silicon_mhz\":{SILICON_MHZ},\"pushed_w\":{pushed},\"cliff\":{},\"ceiling_w\":{CEILING_W},\"tdp_w\":{TDP_W},\"use_max_pct\":{USE_MAX_PCT},\"die_lock_pct\":{die},\"shutdown_c\":95}}",
                tlimit <= 5
            )
        }
    }
}

pub fn spawn_watch() {
    thread::spawn(|| loop {
        let _ = envelope();
        thread::sleep(Duration::from_secs(4));
    });
}
