#![allow(dead_code)]
//! Desk instruments — the brick for the live-experiment math that the browser still runs.
//! Quality window, exact-variant collapse, chimera-like breakpoint, count Shannon,
//! and the twenty-slice band (peaks, gaps, thin). Anderson, LTEE, GPS, and MolSearch
//! stay in their petals; this file owns the rules added on the desk.

#[derive(Clone, Debug, PartialEq)]
pub struct Read {
    pub id: String,
    pub seq: String,
    pub qual: String,
}

#[derive(Clone, Debug, PartialEq)]
pub struct Variant {
    pub n: u64,
    pub taxon: &'static str,
}

#[derive(Clone, Debug)]
pub struct Slice {
    pub index: usize,
    pub n: usize,
    pub lo: f64,
    pub hi: f64,
}

#[derive(Clone, Debug)]
pub struct BandRead {
    pub counts: Vec<usize>,
    pub peaks: Vec<Slice>,
    pub gaps: Vec<Slice>,
    pub thin: Vec<Slice>,
}

pub fn inside_band(v: f64, lo: f64, hi: f64) -> bool {
    v >= lo && v <= hi
}

/// First window whose mean Phred is below `min_qual` sets the trim. Keep the read when the trim is at least `min_len`.
pub fn quality_filter(records: &[Read], min_qual: f64, window: usize, min_len: usize) -> Vec<Read> {
    let mut out = Vec::new();
    if window == 0 {
        return out;
    }
    for rec in records {
        let scores: Vec<i32> = rec.qual.bytes().map(|b| b as i32 - 33).collect();
        let mut trim = scores.len();
        if scores.len() >= window {
            for i in 0..=scores.len() - window {
                let mean = scores[i..i + window].iter().sum::<i32>() as f64 / window as f64;
                if mean < min_qual {
                    trim = i;
                    break;
                }
            }
        }
        if trim >= min_len {
            out.push(Read {
                id: rec.id.clone(),
                seq: rec.seq.chars().take(trim).collect(),
                qual: rec.qual.chars().take(trim).collect(),
            });
        }
    }
    out
}

/// Exact sequence collapse. The sequence stays off the object. Taxon stays unassigned.
pub fn dereplicate(seqs: &[&str]) -> Vec<Variant> {
    let mut order: Vec<&str> = Vec::new();
    let mut counts: Vec<u64> = Vec::new();
    for seq in seqs {
        if let Some(i) = order.iter().position(|s| s == seq) {
            counts[i] += 1;
        } else {
            order.push(seq);
            counts.push(1);
        }
    }
    let mut idx: Vec<usize> = (0..order.len()).collect();
    idx.sort_by(|a, b| counts[*b].cmp(&counts[*a]).then(a.cmp(b)));
    idx.into_iter()
        .map(|i| Variant { n: counts[i], taxon: "unassigned" })
        .collect()
}

pub fn shannon_counts(counts: &[u64]) -> f64 {
    let total: u64 = counts.iter().sum();
    if total == 0 {
        return 0.0;
    }
    let mut h = 0.0;
    for &c in counts {
        if c > 0 {
            let p = c as f64 / total as f64;
            h -= p * p.ln();
        }
    }
    h
}

/// Parent-breakpoint scan. A hit needs both arms at least `min_arm` and the right arm equal to that parent's remainder.
pub fn chimera_like(seq: &str, parents: &[&str], min_arm: usize) -> bool {
    let n = seq.len();
    if min_arm == 0 || n < min_arm.saturating_mul(2) {
        return false;
    }
    for (i, p) in parents.iter().enumerate() {
        for (j, q) in parents.iter().enumerate() {
            if i == j || p.len() < n || q.len() < n {
                continue;
            }
            for k in min_arm..=n - min_arm {
                if &seq[..k] == &p[..k] && &seq[k..] == &q[k..] {
                    return true;
                }
            }
        }
    }
    false
}

pub fn band_counts(values: &[f64], lo: f64, hi: f64, bins: usize) -> Vec<usize> {
    let mut counts = vec![0usize; bins.max(1)];
    let bins = counts.len();
    let width = if hi > lo { (hi - lo) / bins as f64 } else { 1.0 };
    for &v in values {
        if !inside_band(v, lo, hi) {
            continue;
        }
        let mut i = if width == 0.0 { 0 } else { ((v - lo) / width).floor() as isize };
        if i < 0 {
            i = 0;
        }
        if i as usize >= bins {
            i = bins as isize - 1;
        }
        counts[i as usize] += 1;
    }
    counts
}

/// A gap is an empty slice. A thin slice is under a quarter of the typical nonempty slice, and under 8 when that quarter is smaller. A peak is taller than both neighbors and at least that typical slice.
pub fn band_read(values: &[f64], lo: f64, hi: f64, bins: usize) -> BandRead {
    let counts = band_counts(values, lo, hi, bins);
    let bins = counts.len();
    let width = if hi > lo { (hi - lo) / bins as f64 } else { 1.0 };
    let mut nonempty: Vec<usize> = counts.iter().copied().filter(|&c| c > 0).collect();
    nonempty.sort_unstable();
    let med = if nonempty.is_empty() { 0 } else { nonempty[nonempty.len() / 2] };
    let thin_cut = 8.max(((med as f64) * 0.25).ceil() as usize);
    let mut peaks = Vec::new();
    let mut gaps = Vec::new();
    let mut thin = Vec::new();
    for (i, &n) in counts.iter().enumerate() {
        let slice = Slice { index: i, n, lo: lo + i as f64 * width, hi: lo + (i as f64 + 1.0) * width };
        let left = if i == 0 { 0 } else { counts[i - 1] };
        let right = if i + 1 >= bins { 0 } else { counts[i + 1] };
        if n == 0 {
            gaps.push(slice.clone());
        } else if n < thin_cut {
            thin.push(slice.clone());
        }
        if n > left && n > right && n >= med && n > 0 {
            peaks.push(slice);
        }
    }
    BandRead { counts, peaks, gaps, thin }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn rough() -> Read {
        Read {
            id: "t".into(),
            seq: "A".repeat(60) + &"C".repeat(20),
            qual: "I".repeat(60) + &"\"".repeat(20),
        }
    }

    #[test]
    fn quality_window_trims_to_59() {
        let kept = quality_filter(&[rough()], 20.0, 4, 50);
        assert_eq!(kept.len(), 1);
        assert_eq!(kept[0].seq.len(), 59);
    }

    #[test]
    fn exact_variants_collapse_unassigned() {
        let rows = dereplicate(&["AA", "AA", "TT"]);
        assert_eq!(rows.len(), 2);
        assert_eq!(rows[0], Variant { n: 2, taxon: "unassigned" });
        assert_eq!(rows[1].taxon, "unassigned");
    }

    #[test]
    fn breakpoint_is_chimera_like() {
        let parent_a = "ACAC".repeat(50) + &"GTGT".repeat(50);
        let parent_b = "CGCG".repeat(50) + &"TATA".repeat(50);
        let chim = format!("{}{}", &parent_a[..80], &parent_b[80..]);
        let parents = [parent_a.as_str(), parent_b.as_str()];
        assert!(chimera_like(&chim, &parents, 40));
        assert!(!chimera_like(&parent_a, &parents, 40));
    }

    #[test]
    fn shannon_of_two_and_one() {
        let h = shannon_counts(&[2, 1]);
        let expect = -(2.0 / 3.0) * (2.0 / 3.0_f64).ln() - (1.0 / 3.0) * (1.0 / 3.0_f64).ln();
        assert!((h - expect).abs() < 1e-12);
    }

    #[test]
    fn band_marks_a_hole_and_a_peak() {
        let mut values = Vec::new();
        for _ in 0..5 {
            values.push(1.1);
        }
        for _ in 0..9 {
            values.push(3.1);
        }
        let read = band_read(&values, 0.0, 4.0, 4);
        assert_eq!(read.counts, vec![0, 5, 0, 9]);
        assert_eq!(read.gaps.len(), 2);
        assert_eq!(read.peaks.len(), 1);
        assert_eq!(read.peaks[0].n, 9);
        assert!(inside_band(1.1, 0.0, 4.0));
        assert!(!inside_band(4.1, 0.0, 4.0));
    }
}
