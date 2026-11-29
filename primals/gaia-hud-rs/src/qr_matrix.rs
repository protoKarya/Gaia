//! qr_matrix.rs — Pure-Rust ISO/IEC 18004 QR Version 4-L (33x33) Encoder + GF(256) RS-20 ECC (<100 lines).

fn rs_ec20(data: &[u8; 80]) -> [u8; 20] {
    let mut exp = [0u8; 512];
    let mut log = [0usize; 256];
    let mut x = 1u16;
    for i in 0..255 {
        exp[i] = x as u8;
        exp[i + 255] = x as u8;
        log[x as usize] = i;
        x <<= 1;
        if x & 0x100 != 0 { x ^= 0x11d; }
    }
    let mul = |a: u8, b: u8| -> u8 { if a == 0 || b == 0 { 0 } else { exp[log[a as usize] + log[b as usize]] } };
    let mut g = vec![1u8];
    for i in 0..20 {
        let mut ng = vec![0u8; g.len() + 1];
        for (j, &gv) in g.iter().enumerate() { ng[j] ^= gv; ng[j + 1] ^= mul(gv, exp[i]); }
        g = ng;
    }
    let mut rem = [0u8; 20];
    for &b in data {
        let f = b ^ rem[0];
        rem.copy_within(1..20, 0);
        rem[19] = 0;
        for j in 0..20 { rem[j] ^= mul(g[j + 1], f); }
    }
    rem
}

pub fn encode_qr_v4l(url: &str) -> [[bool; 33]; 33] {
    let ub = url.as_bytes();
    let mut bits = Vec::with_capacity(640);
    let push_n = |v: &mut Vec<u8>, val: usize, n: usize| { for i in (0..n).rev() { v.push(((val >> i) & 1) as u8); } };
    push_n(&mut bits, 0b0100, 4);
    push_n(&mut bits, ub.len().min(78), 8);
    for &b in ub.iter().take(78) { push_n(&mut bits, b as usize, 8); }
    for _ in 0..4.min(640usize.saturating_sub(bits.len())) { bits.push(0); }
    while bits.len() % 8 != 0 { bits.push(0); }
    let mut data = [0u8; 80];
    for i in 0..80 {
        data[i] = if i * 8 < bits.len() { (0..8).fold(0u8, |a, k| (a << 1) | bits[i * 8 + k]) }
        else if (i - bits.len() / 8) % 2 == 0 { 0xEC } else { 0x11 };
    }
    let ec = rs_ec20(&data);
    let (mut m, mut used) = ([[false; 33]; 33], [[false; 33]; 33]);
    for (fr, fc) in [(0usize, 0usize), (0, 26), (26, 0)] {
        for r in 0..7 {
            for c in 0..7 {
                m[fr + r][fc + c] = r == 0 || r == 6 || c == 0 || c == 6 || ((2..=4).contains(&r) && (2..=4).contains(&c));
                used[fr + r][fc + c] = true;
            }
        }
        for i in 0..8 {
            if fr + 7 < 33 && fc + i < 33 { used[fr + 7][fc + i] = true; }
            if fr >= 1 && fc + i < 33 { used[fr - 1][fc + i] = true; }
            if fc + 7 < 33 && fr + i < 33 { used[fr + i][fc + 7] = true; }
            if fc >= 1 && fr + i < 33 { used[fr + i][fc - 1] = true; }
        }
    }
    // ISO Table E.1 Version 4 alignment center is (26, 26) -> 5x5 from 24..=28!
    for r in 24..=28 { for c in 24..=28 { m[r][c] = r == 24 || r == 28 || c == 24 || c == 28 || (r == 26 && c == 26); used[r][c] = true; } }
    for i in 8..25 { m[6][i] = i % 2 == 0; m[i][6] = i % 2 == 0; used[6][i] = true; used[i][6] = true; }
    m[25][8] = true; used[25][8] = true;
    let fpos1 = [(8,0),(8,1),(8,2),(8,3),(8,4),(8,5),(8,7),(8,8),(7,8),(5,8),(4,8),(3,8),(2,8),(1,8),(0,8)];
    for (i, &(r, c)) in fpos1.iter().enumerate() {
        let bit = ((0x77C4u16 >> (14 - i)) & 1) == 1;
        m[r][c] = bit; used[r][c] = true;
        let (r2, c2) = if i < 7 { (32 - i, 8) } else { (8, 25 + (i - 7)) };
        m[r2][c2] = bit; used[r2][c2] = true;
    }
    let (mut bi, mut col, mut up) = (0usize, 32isize, true);
    while col > 0 {
        if col == 6 { col -= 1; }
        for s in 0..33 {
            let r = if up { 32 - s } else { s };
            for dc in [0isize, -1] {
                let c = (col + dc) as usize;
                if !used[r][c] {
                    let bit = if bi >= 800 {
                        false
                    } else {
                        let cw = if bi / 8 < 80 { data[bi / 8] } else { ec[bi / 8 - 80] };
                        ((cw >> (7 - (bi % 8))) & 1) == 1
                    };
                    m[r][c] = bit ^ ((r + c) % 2 == 0);
                    bi += 1;
                }
            }
        }
        up = !up; col -= 2;
    }
    m
}
