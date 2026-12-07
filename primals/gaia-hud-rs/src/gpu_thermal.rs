//! gpu_thermal.rs — PCIe slot ACT plane (redox).
//!
//! Not a 5090 special case. Gaia/biomeOS govern the **slot**: discover whatever
//! is enumerated (GPU / NPU mouth via smi when NVIDIA; envelope stays honest
//! when empty). Soft cap = 80% of card max PL. Die lock = 80% of max SM clock.
//! True undervolt/fan still Afterburner/NvAPI on GeForce.
//!
//! Console law: every child process is CREATE_NO_WINDOW — no blinking terms.

use std::fs::{self, OpenOptions};
use std::io::Write;
use std::process::Command;
use std::thread;
use std::time::{Duration, SystemTime, UNIX_EPOCH};

#[cfg(windows)]
use std::os::windows::process::CommandExt;

#[cfg(windows)]
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

const USE_MAX_PCT: i32 = 80;
const QUIET_TEMP_C: i32 = 62;
const HOT_TEMP_C: i32 = 78;
const SHUTDOWN_C: i32 = 95;
const LOCK_MIN_MHZ: i32 = 180;
/// Idle floor when no game + cool die — learn may push lower (never below IDLE_FLOOR_ABS).
const IDLE_FAN_DEFAULT: i32 = 30; // this 5090 MACM reports fanMin=30
const IDLE_FLOOR_ABS: i32 = 30;
const IDLE_LEARN_PATH: &str = r"C:\ProgramData\Gaia\gpu-fan-learn.json";
const CHASSIS_PLANE: &str = r"C:\ProgramData\Gaia\chassis-fan-plane.json";
const CHASSIS_STATUS: &str = r"C:\ProgramData\Gaia\chassis-fan-status.json";
const CHASSIS_PS1: &str = r"C:\Users\mokke\Desktop\Gaia\runtime\gaia-chassis-fan-attenuate.ps1";

const ENVELOPE_PATH: &str = r"C:\ProgramData\Gaia\gpu-envelope.json";
const FAN_PATH: &str = r"C:\ProgramData\Gaia\fan-target.json";
const PROFILE_PATH: &str = r"C:\ProgramData\Gaia\gpu-game-profile.jsonl";
const STATE_PATH: &str = r"C:\ProgramData\Gaia\gpu-watch-state.json";
const MACM_STATUS: &str = r"C:\ProgramData\Gaia\macm-fan-status.json";
const MACM_BRIDGE_PS1: &str = r"C:\Users\mokke\Desktop\Gaia\runtime\gaia-macm-fan-bridge.ps1";

#[derive(Clone, Debug)]
struct Caps {
    name: String,
    pci: String,
    tdp_w: i32,
    soft_cap_w: i32,
    hw_floor_w: i32,
    silicon_mhz: i32,
    lock_max_mhz: i32,
}

#[derive(Clone, Debug)]
struct Snap {
    name: String,
    pci: String,
    temp: i32,
    tlimit: i32,
    watts: f32,
    pl: i32,
    fan: i32,
    util: i32,
    util_mem: i32,
    util_enc: i32,
    util_dec: i32,
    mhz: i32,
    mem_mhz: i32,
    pl_min: i32,
    pl_max: i32,
    sm_max: i32,
}

#[derive(Clone, Debug, Default)]
struct ActState {
    pushed_w: i32,
    fan_target: i32,
    mode: String,
    game: String,
    samples_game: u64,
}

fn silent(cmd: &str) -> Command {
    let mut c = Command::new(cmd);
    #[cfg(windows)]
    c.creation_flags(CREATE_NO_WINDOW);
    c
}

fn smi(args: &[&str]) -> String {
    silent("nvidia-smi")
        .args(args)
        .output()
        .ok()
        .and_then(|o| String::from_utf8(o.stdout).ok())
        .unwrap_or_default()
}

fn num(s: &str) -> f32 {
    s.trim()
        .replace('[', "")
        .replace(']', "")
        .split_whitespace()
        .next()
        .unwrap_or("0")
        .parse()
        .unwrap_or(0.0)
}

fn parse() -> Option<Snap> {
    let s = smi(&[
        "--query-gpu=name,pci.bus_id,temperature.gpu,temperature.gpu.tlimit,power.draw,power.limit,power.min_limit,power.max_limit,fan.speed,utilization.gpu,utilization.memory,utilization.encoder,utilization.decoder,clocks.gr,clocks.mem,clocks.max.sm",
        "--format=csv,noheader,nounits",
    ]);
    let p: Vec<&str> = s.trim().split(',').map(str::trim).collect();
    if p.len() < 16 {
        return None;
    }
    Some(Snap {
        name: p[0].to_string(),
        pci: p[1].to_string(),
        temp: num(p[2]) as i32,
        tlimit: num(p[3]) as i32,
        watts: num(p[4]),
        pl: num(p[5]) as i32,
        pl_min: num(p[6]) as i32,
        pl_max: num(p[7]) as i32,
        fan: num(p[8]) as i32,
        util: num(p[9]) as i32,
        util_mem: num(p[10]) as i32,
        util_enc: num(p[11]) as i32,
        util_dec: num(p[12]) as i32,
        mhz: num(p[13]) as i32,
        mem_mhz: num(p[14]) as i32,
        sm_max: num(p[15]) as i32,
    })
}

fn caps_from(s: &Snap) -> Caps {
    let pl_max = if s.pl_max > 0 { s.pl_max } else { s.pl.max(1) };
    let pl_min = if s.pl_min > 0 { s.pl_min } else { (pl_max * 50) / 100 };
    let soft = (pl_max * USE_MAX_PCT) / 100;
    let soft = soft.clamp(pl_min, pl_max);
    let silicon = if s.sm_max > 0 { s.sm_max } else { s.mhz.max(1) };
    let lock = (silicon * USE_MAX_PCT) / 100;
    Caps {
        name: s.name.clone(),
        pci: s.pci.clone(),
        tdp_w: pl_max,
        soft_cap_w: soft,
        hw_floor_w: pl_min,
        silicon_mhz: silicon,
        lock_max_mhz: lock.max(LOCK_MIN_MHZ + 1),
    }
}

#[derive(Clone, Debug)]
struct FanLearn {
    quiet_floor: i32,
    idle_samples: u64,
    last_game: String,
    last_game_fan: i32,
}

fn load_learn() -> FanLearn {
    let Ok(t) = fs::read_to_string(IDLE_LEARN_PATH) else {
        return FanLearn {
            quiet_floor: IDLE_FAN_DEFAULT,
            idle_samples: 0,
            last_game: String::new(),
            last_game_fan: 45,
        };
    };
    FanLearn {
        quiet_floor: dig_i(&t, "quiet_floor")
            .unwrap_or(IDLE_FAN_DEFAULT)
            .clamp(IDLE_FLOOR_ABS, 35),
        idle_samples: dig_i(&t, "idle_samples").unwrap_or(0).max(0) as u64,
        last_game: dig_s(&t, "last_game").unwrap_or_default(),
        last_game_fan: dig_i(&t, "last_game_fan").unwrap_or(45).clamp(25, 90),
    }
}

fn save_learn(l: &FanLearn) {
    write_atomic(
        IDLE_LEARN_PATH,
        &format!(
            "{{\"ok\":true,\"quiet_floor\":{},\"idle_samples\":{},\"last_game\":\"{}\",\"last_game_fan\":{},\"law\":\"no_game→attenuate · game→learned curve · MACM applies\",\"ts\":{}}}",
            l.quiet_floor,
            l.idle_samples,
            l.last_game.replace('\"', ""),
            l.last_game_fan,
            unix_s()
        ),
    );
}

fn fan_target(temp: i32, util: i32, cliff: bool, idle: bool, learn: &FanLearn) -> i32 {
    if cliff {
        return 90;
    }
    // No game + cool: sit on learned quiet floor (attenuate loud leftover spin).
    if idle && temp <= 50 && util < 25 {
        return learn.quiet_floor.clamp(IDLE_FLOOR_ABS, 35);
    }
    let floor = if idle {
        learn.quiet_floor
    } else {
        (learn.quiet_floor + 8).min(30)
    };
    let mut t = if temp <= 45 {
        floor
    } else if temp <= QUIET_TEMP_C {
        floor + (temp - 45)
    } else if temp <= HOT_TEMP_C {
        45 + ((temp - QUIET_TEMP_C) * 40) / (HOT_TEMP_C - QUIET_TEMP_C)
    } else {
        88 + (temp - HOT_TEMP_C).clamp(0, 10)
    };
    if util >= 70 {
        t += 8;
    }
    if util >= 90 {
        t += 6;
    }
    // Bias toward last learned game fan when actively gaming hot.
    if !idle && temp >= QUIET_TEMP_C {
        t = (t * 2 + learn.last_game_fan) / 3;
    }
    t.clamp(IDLE_FLOOR_ABS, 95)
}

fn kick_macm_bridge() {
    // Prefer scheduled task; fall back to silent powershell if task missing.
    let _ = silent("schtasks")
        .args(["/Run", "/TN", "GaiaMacmFanBridge"])
        .output();
    let stale = fs::metadata(MACM_STATUS)
        .and_then(|m| m.modified())
        .ok()
        .and_then(|t| t.elapsed().ok())
        .map(|d| d.as_secs() > 20)
        .unwrap_or(true);
    if stale && fs::metadata(MACM_BRIDGE_PS1).is_ok() {
        let _ = silent("powershell.exe")
            .args([
                "-NoProfile",
                "-WindowStyle",
                "Hidden",
                "-ExecutionPolicy",
                "Bypass",
                "-File",
                MACM_BRIDGE_PS1,
            ])
            .spawn();
    }
}

fn chassis_plane_now() -> String {
    fs::read_to_string(CHASSIS_PLANE)
        .ok()
        .and_then(|t| dig_s(&t, "plane"))
        .unwrap_or_default()
}

fn write_chassis_plane(plane: &str, game: &str, reason: &str) {
    write_atomic(
        CHASSIS_PLANE,
        &format!(
            "{{\"ok\":true,\"plane\":\"{plane}\",\"game\":\"{}\",\"reason\":\"{}\",\"law\":\"no_game→Asus FanStore quiet · game→loud backup\",\"ts\":{}}}",
            game.replace('\"', ""),
            reason.replace('\"', ""),
            unix_s()
        ),
    );
}

fn kick_chassis_attenuate(force: bool) {
    let stale = fs::metadata(CHASSIS_STATUS)
        .and_then(|m| m.modified())
        .ok()
        .and_then(|t| t.elapsed().ok())
        .map(|d| d.as_secs() > 90)
        .unwrap_or(true);
    if !force && !stale {
        return;
    }
    if fs::metadata(CHASSIS_PS1).is_ok() {
        let _ = silent("powershell.exe")
            .args([
                "-NoProfile",
                "-WindowStyle",
                "Hidden",
                "-ExecutionPolicy",
                "Bypass",
                "-File",
                CHASSIS_PS1,
            ])
            .spawn();
    }
}

fn want_w(s: &Snap, c: &Caps) -> (i32, &'static str) {
    let cliff = s.tlimit <= 5 || s.temp >= HOT_TEMP_C;
    let clock_sag = s.util >= 85 && s.mhz < (c.lock_max_mhz - 180);
    let hungry = s.util >= 92 && s.util_mem >= 60;
    if cliff {
        return (c.soft_cap_w, "thermal_headroom");
    }
    if clock_sag || hungry {
        return (c.soft_cap_w, "quality_burst");
    }
    if s.util >= 75 {
        let mid = c.hw_floor_w + ((c.soft_cap_w - c.hw_floor_w) * 2) / 3;
        return (mid, "sustain");
    }
    if s.util >= 40 {
        return ((c.hw_floor_w + 20).min(c.soft_cap_w), "cruise");
    }
    (c.hw_floor_w, "idle_sip")
}

fn enforce_power_clocks(w: i32, c: &Caps) -> i32 {
    let w = w.clamp(c.hw_floor_w, c.soft_cap_w);
    let _ = smi(&["-i", "0", "-pl", &w.to_string()]);
    let _ = smi(&[
        "-i",
        "0",
        "-lgc",
        &format!("{LOCK_MIN_MHZ},{}", c.lock_max_mhz),
    ]);
    let got = smi(&["--query-gpu=power.limit", "--format=csv,noheader,nounits"]);
    let got_w = num(got.trim().lines().next().unwrap_or("0")) as i32;
    if got_w > 0 && (got_w - w).abs() > 5 {
        let _ = smi(&["-i", "0", "-pl", &w.to_string()]);
    }
    w
}

fn detect_game() -> String {
    let out = silent("tasklist")
        .args(["/fo", "csv", "/nh"])
        .output()
        .ok()
        .and_then(|o| String::from_utf8(o.stdout).ok())
        .unwrap_or_default();
    let lower = out.to_ascii_lowercase();
    let catalog = [
        ("factorygamesteam", "Satisfactory"),
        ("factorygame", "Satisfactory"),
        ("stalker2", "Stalker2"),
        ("stalkergame", "Stalker2"),
        ("deathstranding2", "DeathStranding2"),
        ("deathstranding", "DeathStranding"),
        ("cyberpunk2077", "Cyberpunk2077"),
        ("rdr2", "RedDead2"),
        ("eldenring", "EldenRing"),
        ("kenshi", "Kenshi"),
        ("-win64-shipping", "GameUE"),
    ];
    for (needle, label) in catalog {
        if lower.contains(needle) {
            return label.to_string();
        }
    }
    String::new()
}

fn unix_s() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}

fn ensure_gaia_dir() {
    let _ = fs::create_dir_all(r"C:\ProgramData\Gaia");
}

fn write_atomic(path: &str, body: &str) {
    let tmp = format!("{path}.tmp");
    if fs::write(&tmp, body).is_ok() {
        let _ = fs::rename(&tmp, path);
    } else {
        let _ = fs::write(path, body);
    }
}

fn append_profile(line: &str) {
    if let Ok(mut f) = OpenOptions::new().create(true).append(true).open(PROFILE_PATH) {
        let _ = writeln!(f, "{line}");
    }
}

fn dig_i(json: &str, key: &str) -> Option<i32> {
    let k = format!("\"{key}\":");
    let i = json.find(&k)?;
    let rest = json[i + k.len()..].trim_start();
    let end = rest.find([',', '}']).unwrap_or(rest.len());
    rest[..end].trim().parse().ok()
}

fn dig_s(json: &str, key: &str) -> Option<String> {
    let k = format!("\"{key}\":\"");
    let i = json.find(&k)?;
    let rest = &json[i + k.len()..];
    let end = rest.find('"')?;
    Some(rest[..end].to_string())
}

fn load_state() -> ActState {
    let Ok(t) = fs::read_to_string(STATE_PATH) else {
        return ActState {
            pushed_w: 0,
            fan_target: 35,
            mode: "boot".into(),
            game: String::new(),
            samples_game: 0,
        };
    };
    ActState {
        pushed_w: dig_i(&t, "pushed_w").unwrap_or(0),
        fan_target: dig_i(&t, "fan_target").unwrap_or(35),
        mode: dig_s(&t, "mode").unwrap_or_else(|| "boot".into()),
        game: dig_s(&t, "game").unwrap_or_default(),
        samples_game: dig_i(&t, "samples_game").unwrap_or(0) as u64,
    }
}

fn save_state(st: &ActState) {
    write_atomic(
        STATE_PATH,
        &format!(
            "{{\"pushed_w\":{},\"fan_target\":{},\"mode\":\"{}\",\"game\":\"{}\",\"samples_game\":{},\"ts\":{}}}",
            st.pushed_w, st.fan_target, st.mode, st.game, st.samples_game, unix_s()
        ),
    );
}

fn write_fan_recipe(target: i32, temp: i32, util: i32, pci: &str) {
    write_atomic(
        FAN_PATH,
        &format!(
            "{{\"ok\":true,\"slot\":\"pcie\",\"pci\":\"{}\",\"fan_target_pct\":{target},\"temp_c\":{temp},\"util_pct\":{util},\"plane\":\"quiet_under_die_lock\",\"note\":\"GeForce fan set needs Afterburner/NvAPI; watch publishes target\",\"ts\":{}}}",
            pci.replace('\\', ""),
            unix_s()
        ),
    );
}

fn fan_bridge_note(target: i32, actual: i32) -> String {
    if actual + 10 < target {
        format!("fan_lag_up actual={actual} target={target}")
    } else if actual > target + 8 {
        format!("fan_loud actual={actual} target={target} attenuate")
    } else {
        "fan_ok".into()
    }
}

fn envelope_fresh_secs(max_age: u64) -> bool {
    let Ok(meta) = fs::metadata(ENVELOPE_PATH) else {
        return false;
    };
    let Ok(modified) = meta.modified() else {
        return false;
    };
    modified.elapsed().map(|d| d.as_secs() <= max_age).unwrap_or(false)
}

/// Read last envelope without spawning smi (HUD path when SYSTEM watch is ACT).
pub fn envelope_cached() -> Option<String> {
    fs::read_to_string(ENVELOPE_PATH).ok().filter(|s| s.contains("\"ok\""))
}

pub fn envelope() -> String {
    ensure_gaia_dir();
    let mut st = load_state();
    let game = detect_game();
    let parsed = parse();

    let snap_json = match &parsed {
        None => {
            let j = "{\"ok\":false,\"gpu\":\"absent\",\"slot\":\"pcie\",\"pushed_w\":0,\"doctrine\":\"shadow_invert\",\"note\":\"no NVIDIA smi device — NPU/m.2 hyper still slot-governable via toadStool/biomeOS\"}".to_string();
            st.mode = "absent".into();
            save_state(&st);
            j
        }
        Some(s) => {
            let c = caps_from(s);
            let (want, mode) = want_w(s, &c);
            let baseline = if st.pushed_w > 0 { st.pushed_w } else { c.soft_cap_w };
            let pushed = if (want - baseline).abs() < 15 && mode == st.mode {
                baseline.clamp(c.hw_floor_w, c.soft_cap_w)
            } else {
                want
            };
            let pushed = enforce_power_clocks(pushed, &c);
            let cliff = s.tlimit <= 5;
            let idle = game.is_empty() && (mode == "idle_sip" || (mode == "cruise" && s.util < 35));
            let mut learn = load_learn();
            let mut fan_tgt = fan_target(s.temp, s.util, cliff, idle, &learn);
            // Idle: decay FAST toward quiet (don't hold game-era EMA). Game: smooth.
            if st.fan_target > 0 {
                fan_tgt = if idle {
                    (st.fan_target + fan_tgt * 3) / 4
                } else {
                    (st.fan_target * 2 + fan_tgt) / 3
                };
            }
            write_fan_recipe(fan_tgt, s.temp, s.util, &c.pci);
            let mut fan_note = fan_bridge_note(fan_tgt, s.fan);
            // Actual fan still loud vs target → kick persistent MACM bridge.
            if s.fan > fan_tgt + 6 || fan_note.starts_with("fan_lag") {
                kick_macm_bridge();
                fan_note = format!("{fan_note};macm_kick");
            }

            // Chassis plane: loud FanStore was ~70% CPU duty at 20C — attenuate when no game.
            let want_chassis = if idle { "quiet" } else { "game" };
            let prev_chassis = chassis_plane_now();
            let chassis_flip = prev_chassis != want_chassis;
            if chassis_flip || prev_chassis.is_empty() {
                write_chassis_plane(
                    want_chassis,
                    &game,
                    if idle {
                        "idle_sip_attenuate"
                    } else {
                        "game_sustain"
                    },
                );
                kick_chassis_attenuate(true);
                fan_note = format!("{fan_note};chassis_{want_chassis}");
            } else if idle {
                // keep quiet plane fresh periodically
                kick_chassis_attenuate(false);
            }

            st.pushed_w = pushed;
            st.fan_target = fan_tgt;
            st.mode = mode.to_string();
            if !game.is_empty() {
                if game != st.game {
                    st.game = game.clone();
                    st.samples_game = 0;
                }
                st.samples_game = st.samples_game.saturating_add(1);
                learn.last_game = game.clone();
                learn.last_game_fan = ((learn.last_game_fan * 3) + fan_tgt.max(s.fan)) / 4;
                if st.samples_game % 5 == 1 {
                    let qpw = if s.watts > 1.0 {
                        (s.util as f32) / s.watts
                    } else {
                        0.0
                    };
                    append_profile(&format!(
                        "{{\"ts\":{},\"game\":\"{}\",\"pci\":\"{}\",\"name\":\"{}\",\"temp_c\":{},\"watts\":{:.2},\"pl_w\":{},\"fan_pct\":{},\"fan_target\":{},\"util_gpu\":{},\"util_mem\":{},\"util_enc\":{},\"util_dec\":{},\"clock_mhz\":{},\"mem_mhz\":{},\"mode\":\"{}\",\"qpw\":{:.4},\"doctrine\":\"shadow_invert\"}}",
                        unix_s(),
                        game,
                        c.pci,
                        c.name.replace('\"', ""),
                        s.temp,
                        s.watts,
                        pushed,
                        s.fan,
                        fan_tgt,
                        s.util,
                        s.util_mem,
                        s.util_enc,
                        s.util_dec,
                        s.mhz,
                        s.mem_mhz,
                        mode,
                        qpw
                    ));
                }
            } else {
                st.game.clear();
                // Learn quieter floor while cool + idle (attenuate over time).
                if idle && s.temp <= 48 && s.util < 20 {
                    learn.idle_samples = learn.idle_samples.saturating_add(1);
                    if learn.idle_samples % 8 == 0 {
                        // nudge floor down if die stays cool under current fan
                        if s.temp <= 42 && learn.quiet_floor > IDLE_FLOOR_ABS {
                            learn.quiet_floor -= 1;
                        } else if s.temp >= 50 {
                            learn.quiet_floor = (learn.quiet_floor + 1).min(28);
                        }
                    }
                }
            }
            save_learn(&learn);
            save_state(&st);

            let die_lock = (c.lock_max_mhz * 100) / c.silicon_mhz.max(1);
            format!(
                "{{\"ok\":true,\"slot\":\"pcie\",\"pci\":\"{}\",\"name\":\"{}\",\"temp_c\":{},\"tlimit_remain_c\":{},\"watts\":{:.2},\"power_limit_actual_w\":{},\"power_limit_w\":{},\"fan_pct\":{},\"fan_target_pct\":{},\"util_pct\":{},\"util_mem_pct\":{},\"util_enc_pct\":{},\"util_dec_pct\":{},\"clock_mhz\":{},\"mem_mhz\":{},\"clock_lock_mhz\":{},\"silicon_mhz\":{},\"pushed_w\":{},\"pl_fight\":{},\"mode\":\"{}\",\"game\":\"{}\",\"cliff\":{},\"ceiling_w\":{},\"soft_cap_w\":{},\"hw_floor_w\":{},\"tdp_w\":{},\"use_max_pct\":{},\"die_lock_pct\":{},\"shutdown_c\":{},\"altitude\":\"act\",\"doctrine\":\"shadow_invert\",\"goal\":\"max_quality_min_joule\",\"fan_note\":\"{}\"}}",
                c.pci.replace('\\', ""),
                c.name.replace('\"', ""),
                s.temp,
                s.tlimit,
                s.watts,
                s.pl,
                pushed,
                s.fan,
                fan_tgt,
                s.util,
                s.util_mem,
                s.util_enc,
                s.util_dec,
                s.mhz,
                s.mem_mhz,
                c.lock_max_mhz,
                c.silicon_mhz,
                pushed,
                (s.pl - pushed).abs() > 10,
                mode,
                game,
                cliff,
                c.soft_cap_w,
                c.soft_cap_w,
                c.hw_floor_w,
                c.tdp_w,
                USE_MAX_PCT,
                die_lock,
                SHUTDOWN_C,
                fan_note.replace('\"', "")
            )
        }
    };

    write_atomic(ENVELOPE_PATH, &snap_json);
    snap_json
}

/// HUD helper: never double-ACT when GaiaGpuEnvelope SYSTEM watch is fresh.
pub fn envelope_for_api() -> String {
    if envelope_fresh_secs(4) {
        if let Some(c) = envelope_cached() {
            return c;
        }
    }
    envelope()
}

pub fn spawn_watch() {
    // Follow-only inside HUD — SYSTEM task owns ACT. Avoids dual smi + blink storms.
    thread::spawn(|| loop {
        if !envelope_fresh_secs(6) {
            // external watch dead — take over quietly
            let _ = envelope();
        }
        thread::sleep(Duration::from_secs(2));
    });
}
