//! Deliberately broken fixture for bounded Aider/OpenCode comparison.
//! Agents must make `add` return the sum — nothing else in the mesh.

/// Add two integers.
pub fn add(a: i32, b: i32) -> i32 {
    // BUG: returns difference — acceptance test expects sum
    a - b
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn add_sums() {
        assert_eq!(add(2, 3), 5);
        assert_eq!(add(-1, 1), 0);
    }
}
