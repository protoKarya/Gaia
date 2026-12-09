# ORC juice · Hub live · 2026-12-09

## Built + ran

| Juice | Result |
|---|---|
| Richer Hub set | **12 meshes** · tents · rocks · sign · outhouse · bull · goat |
| Spiral hill layout | golden-angle cluster (eye-relative friendly) |
| Manager bind | real bake sizes · vb **4.7 MB** · ib **315 KB** |
| GPU encode | 98 850 verts · 12 draws · tex+nrm · **489 ms** · 5090 Vulkan |
| PNG | `telemetry/orc_hub_sky.png` |
| Live window | `--hub-live` → render3d with baked Hub DrawList |

## CLI

```powershell
cargo run --release --manifest-path engine\kenshi-reborn\Cargo.toml -- --hub-gpu
cargo run --release --manifest-path engine\kenshi-reborn\Cargo.toml -- --hub-live
```

## Law

Desk juice. Kenshi D3D11 still plays. Next: real HWND from bridge into this path.
