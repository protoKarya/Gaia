"""Parity clamp — Wave I coding rehearsal (synthetic issue)."""

def clamp(x: float, lo: float, hi: float) -> float:
    if lo > hi:
        raise ValueError("lo > hi")
    return max(lo, min(hi, x))
