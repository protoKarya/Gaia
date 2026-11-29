//! json_min.rs — Zero-dependency JSON field + full escape decoder (<100 lines) for pure-std Rust builds.

pub fn esc(s: &str) -> String {
    let mut out = String::with_capacity(s.len() + 8);
    for c in s.chars() {
        match c {
            '"' => out.push_str("\\\""),
            '\\' => out.push_str("\\\\"),
            '\n' => out.push_str("\\n"),
            '\r' => out.push_str("\\r"),
            '\t' => out.push_str("\\t"),
            c if (c as u32) < 0x20 => out.push(' '),
            c => out.push(c),
        }
    }
    out
}

fn find_val<'a>(raw: &'a str, key: &str) -> Option<&'a str> {
    let needle = format!("\"{key}\":");
    if let Some(idx) = raw.find(&needle) {
        return Some(raw[idx + needle.len()..].trim_start());
    }
    let needle_sp = format!("\"{key}\"");
    let idx = raw.find(&needle_sp)?;
    let rest = raw[idx + needle_sp.len()..].trim_start();
    Some(rest.strip_prefix(':')?.trim_start())
}

pub fn str_field(raw: &str, key: &str) -> Option<String> {
    let rest = find_val(raw, key)?.strip_prefix('"')?;
    let mut out = String::with_capacity(rest.len().min(65536));
    let mut chars = rest.chars();
    while let Some(c) = chars.next() {
        match c {
            '"' => return Some(out),
            '\\' => match chars.next()? {
                'n' => out.push('\n'),
                'r' => out.push('\r'),
                't' => out.push('\t'),
                '"' => out.push('"'),
                '\\' => out.push('\\'),
                '/' => out.push('/'),
                'u' => {
                    let hex: String = chars.by_ref().take(4).collect();
                    if let Ok(cp) = u32::from_str_radix(&hex, 16) {
                        if let Some(ch) = char::from_u32(cp) {
                            out.push(ch);
                        }
                    }
                }
                other => out.push(other),
            },
            other => out.push(other),
        }
    }
    None
}

pub fn f64_field(raw: &str, key: &str) -> Option<f64> {
    let rest = find_val(raw, key)?;
    let end = rest
        .find(|c: char| !(c.is_ascii_digit() || c == '.' || c == '-' || c == '+'))
        .unwrap_or(rest.len());
    if end == 0 { return None; }
    rest[..end].parse::<f64>().ok()
}

pub fn bool_field(raw: &str, key: &str) -> Option<bool> {
    let rest = find_val(raw, key)?;
    if rest.starts_with("true") { Some(true) } else if rest.starts_with("false") { Some(false) } else { None }
}

pub fn query_param(query: &str, key: &str) -> Option<String> {
    for pair in query.split('&') {
        if pair.is_empty() { continue; }
        let mut it = pair.splitn(2, '=');
        let k = it.next().unwrap_or("");
        let v = it.next().unwrap_or("1");
        if k == key {
            return Some(v.replace("%20", " ").replace('+', " "));
        }
    }
    None
}
