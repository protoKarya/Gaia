# Wave S numerical calibration — 14 Dec 2026

Python, native Rust, and WASM agree on one Eq. 6 function when the kelvin offset is passed in. The printed report can still hide a real difference.

## Conventions left in place

| Path | Eq. 6 offset | Radiation offset |
|---|---:|---:|
| FAO-56 as printed, Python default, groundSpring `PM_KELVIN_OFFSET`, barraCuda `batched_elementwise_f64.wgsl` | 273 | 273.16 |
| Historical airSpring `fao56_penman_monteith` | 273.15 | 273.16 |
| Hamon saturation density | 273.3 | — |

The historical Rust entry point still clamps a negative result to zero. The shared function does not. The Python 64/64 benchmark was run again after the default stayed at T+273: 64/64 pass.

## Same inputs, both offsets

Paper-rounded Bangkok intermediates, Python and Rust and WASM, absolute error 0 between languages:

| Convention | Raw ET₀ | Report |
|---|---:|---|
| T+273 | 5.713380333629949 | 005.713 |
| T+273.15 | 5.712515614432706 | 005.713 |

The absolute gap is 0.000864719197243 mm/day. The reports match. That is not numerical equivalence.

A negative vapour-pressure deficit stays negative in the shared function. Both offsets report 002.082. T = −273 with the printed offset returns non-finite in all three languages. The same temperature with 273.15 returns 1997.8270509980853.

Decimal ties use half away from zero on the original text: `1.0005` → `001.001`, `-1.0005` → `-001.001`, `0.0004` → `000.000`. NaN and infinity are non-finite. `1e20` overflows the thousandths integer.

## Recorded native receipt, unchanged

| Site | Raw | Report |
|---|---:|---|
| Bangkok | 5.7152653679955385 | 005.715 |
| Uccle | 3.8797046391079664 | 003.880 |
| Lyon | 4.559707801568142 | 004.560 |

## GPU

The f64 shader uses T+273. It was not dispatched. WebGPU has no native f64, so an FP32 result is not part of this comparison.

## Not claimed

The reporting field is not the paper's printed precision and not a universal accuracy claim. The paper's Bangkok value remains 5.72 within tolerance 0.15. The staged notebook HTML was not rebuilt.
