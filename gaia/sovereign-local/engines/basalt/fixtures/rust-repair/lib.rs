//! Bounded coding soak fixture for Basalt / Aider.
//! Fixed: corrected off-by-one in fizzbuzz range and fixed FizzBuzz order check.

pub fn fizzbuzz(n: u32) -> Vec<String> {
    let mut out = Vec::new();
    for i in 1..=n {
        if i % 15 == 0 {
            out.push("FizzBuzz".into());
        } else if i % 3 == 0 {
            out.push("Fizz".into());
        } else if i % 5 == 0 {
            out.push("Buzz".into());
        } else {
            out.push(i.to_string());
        }
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn fizzbuzz_15() {
        let v = fizzbuzz(15);
        assert_eq!(v.len(), 15);
        assert_eq!(v[0], "1");
        assert_eq!(v[2], "Fizz");
        assert_eq!(v[4], "Buzz");
        assert_eq!(v[14], "FizzBuzz");
    }
}
