//! pi_sun.rs — eaten runtime/_sun.pi · physical sun @ eastGate (<100L)
use std::f64::consts::PI;
use std::time::{SystemTime, UNIX_EPOCH};

const LAT: f64 = 42.73;
const LON: f64 = -84.48;
const NOTES: [&str; 12] = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

fn unix() -> f64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs_f64()).unwrap_or(0.0)
}

pub fn json() -> String {
    let now = unix();
    let days = now / 86400.0;
    // 1970-01-01 → approximate UTC civil fields
    let doy = (((days as i64 + 719163) % 365) + 1) as f64; // coarse day-of-year
    let utc_hour = ((now % 86400.0) / 3600.0).rem_euclid(24.0);
    let declination = 23.44 * ((360.0 / 365.0) * (doy - 81.0) * PI / 180.0).sin();
    let solar_noon = 12.0 - (LON / 15.0);
    let hour_angle = (utc_hour - solar_noon) * 15.0;
    let lat_r = LAT.to_radians();
    let dec_r = declination.to_radians();
    let ha_r = hour_angle.to_radians();
    let sin_elev = (lat_r.sin() * dec_r.sin() + lat_r.cos() * dec_r.cos() * ha_r.cos()).clamp(-1.0, 1.0);
    let elev = sin_elev.asin().to_degrees();
    let cos_az = ((dec_r.sin() - lat_r.sin() * sin_elev) / (lat_r.cos() * elev.to_radians().cos() + 1e-10)).clamp(-1.0, 1.0);
    let mut az = cos_az.acos().to_degrees();
    if hour_angle > 0.0 {
        az = 360.0 - az;
    }
    let phase = if elev > 6.0 {
        "day"
    } else if elev > 0.0 {
        "golden"
    } else if elev > -6.0 {
        "civil_twilight"
    } else if elev > -12.0 {
        "nautical_twilight"
    } else if elev > -18.0 {
        "astronomical_twilight"
    } else {
        "night"
    };
    let quality = match phase {
        "day" => "maj7",
        "golden" => "add9",
        "civil_twilight" => "dim",
        "nautical_twilight" => "sus4",
        "astronomical_twilight" => "min9",
        _ => "min7",
    };
    let root = NOTES[((((elev + 90.0) / 180.0) * 12.0) as usize) % 12];
    let color_temp = if elev > 20.0 {
        5600
    } else if elev > 6.0 {
        4800
    } else if elev > 0.0 {
        3200
    } else if elev > -6.0 {
        2400
    } else if elev > -12.0 {
        1800
    } else {
        1200
    };
    let local = (utc_hour + LON / 15.0).rem_euclid(24.0);
    let season = if doy < 80.0 || doy > 355.0 {
        "winter"
    } else if doy < 172.0 {
        "spring"
    } else if doy < 266.0 {
        "summer"
    } else {
        "autumn"
    };
    format!(
        "{{\"ok\":true,\"organ\":\"pi-sun\",\"legacy\":\"runtime/_sun.pi\",\"redox\":\"gaia-hud-rs/pi_sun.rs\",\"eaten\":true,\
\"law\":\"PHYSICAL SUN · eastGate is the P in P!=NP\",\
\"anchor\":{{\"lat\":{LAT},\"lon\":{LON},\"place\":\"eastGate, Michigan\",\"shell\":\"troposphere\"}},\
\"elevation_deg\":{elev:.1},\"azimuth_deg\":{az:.1},\"declination_deg\":{declination:.2},\
\"phase\":\"{phase}\",\"season\":\"{season}\",\"utc_hour\":{utc_hour:.2},\"local_solar_hour\":{local:.2},\
\"chord\":\"{root}{quality}\",\"root\":\"{root}\",\"quality\":\"{quality}\",\"color_temp_k\":{color_temp},\
\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python _sun\"}}"
    )
}
