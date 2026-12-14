//! kevin_hpc.rs — public HPC from HARDWARE.md. Never LAN. Never phone. Never homestead. (<100L)

pub fn json() -> String {
    const GATES: &str = "[\
{\"id\":\"eastGate\",\"tier\":\"alive\",\"cpu\":\"i9-12900K 16C/32T\",\"gpu\":\"RTX 4070 12GB\",\"ram_gb\":128,\"role\":\"BRAIN · forgejo · ollama\"},\
{\"id\":\"northGate\",\"tier\":\"alive\",\"cpu\":\"9950X3D 16C/32T\",\"gpu\":\"RTX 5090 32GB GDDR7\",\"ram_gb\":96,\"role\":\"HEART · 63 models\"},\
{\"id\":\"ironGate\",\"tier\":\"alive\",\"cpu\":\"i9-14900K 24C/32T 6GHz\",\"gpu\":\"RTX 5070 12GB\",\"ram_gb\":94,\"role\":\"FORGE 2 · rover\"},\
{\"id\":\"sporeGate\",\"tier\":\"alive\",\"cpu\":\"Ryzen 5 6600H 6C/12T\",\"gpu\":\"—\",\"ram_gb\":27,\"role\":\"FORGE · DNS · NAT\"},\
{\"id\":\"graftGate\",\"tier\":\"alive\",\"cpu\":\"Apple M4 10C\",\"gpu\":\"M4 + 16-core Neural Engine\",\"ram_gb\":16,\"role\":\"Darwin builder\"},\
{\"id\":\"grapheneGate\",\"tier\":\"alive\",\"cpu\":\"Tensor G3\",\"gpu\":\"Mali-G715\",\"ram_gb\":8,\"role\":\"diamond lens · 37 sensors\"},\
{\"id\":\"swiftGate\",\"tier\":\"alive\",\"cpu\":\"Ryzen 5800X 8C/16T\",\"gpu\":\"RTX 3070 FE 8GB\",\"ram_gb\":16,\"role\":\"mesh node\"},\
{\"id\":\"deckGate\",\"tier\":\"alive\",\"cpu\":\"Steam Deck Aerith Zen2+RDNA2\",\"gpu\":\"8 CU 1.6 TFLOPS\",\"ram_gb\":16,\"role\":\"HUD kiosk\"},\
{\"id\":\"frameGate\",\"tier\":\"alive\",\"cpu\":\"Snapdragon 8 Gen 3\",\"gpu\":\"ARM SteamOS\",\"ram_gb\":0,\"role\":\"Gaia face\"},\
{\"id\":\"flockGate\",\"tier\":\"remote\",\"cpu\":\"i9-13900K 24C/32T\",\"gpu\":\"RTX 3070 Ti 8GB\",\"ram_gb\":64,\"role\":\"NYC brother node\"},\
{\"id\":\"strandGate\",\"tier\":\"hpc\",\"cpu\":\"Dual EPYC 7452 64C/128T\",\"gpu\":\"RTX 3090 + RX 6950 XT\",\"ram_gb\":256,\"role\":\"HPC crown · dual-vendor\"},\
{\"id\":\"biomeGate\",\"tier\":\"hpc\",\"cpu\":\"Threadripper 3970X 32C/64T\",\"gpu\":\"RTX 5060 8GB accelerator\",\"ram_gb\":247,\"role\":\"HPC backend · CPU knee 32 physical\"},\
{\"id\":\"westGate\",\"tier\":\"archive\",\"cpu\":\"Ryzen 7 5700X\",\"gpu\":\"RTX 3070 8GB\",\"ram_gb\":64,\"role\":\"50.7TB ZFS · loamSpine\"},\
{\"id\":\"southGate\",\"tier\":\"canary\",\"cpu\":\"Ryzen 7 5800X3D\",\"gpu\":\"RTX 4060 8GB\",\"ram_gb\":128,\"role\":\"NUCLEUS canary\"},\
{\"id\":\"jupiter2\",\"tier\":\"bringup\",\"cpu\":\"SpacemiT K3 RVA23 16C\",\"gpu\":\"IMG PowerVR + 60 TOPS IME2\",\"ram_gb\":32,\"role\":\"9th ISA · RISC-V\"},\
{\"id\":\"pi500\",\"tier\":\"bringup\",\"cpu\":\"BCM2712 ×3\",\"gpu\":\"—\",\"ram_gb\":24,\"role\":\"ARM64 gossip · ~5W each\"}\
]";
    const SPECIAL: &str = "[\
{\"id\":\"titan-v\",\"why\":\"1:2 native f64 · only cards where native FP64 beats df64\"},\
{\"id\":\"mi50\",\"why\":\"sovereign amdgpu · no CUDA\"},\
{\"id\":\"rx6950\",\"why\":\"NVIDIA+AMD side by side on one gate\"},\
{\"id\":\"akida\",\"why\":\"3× BrainChip AKD1000 · sub-mW ESN · pure Rust\"},\
{\"id\":\"solokey\",\"why\":\"4× FIDO2 roots of trust for bearDog\"}\
]";
    format!(
        "{{\"ok\":true,\"organ\":\"hpc\",\"law\":\"anti-secret · named gates public · lot unpainted · phone unprinted · house WAN unprinted\",\"who\":\"Kevin Mok · artisan ME\",\"where\":\"two ~100-year houses · Lansing, Michigan · 10G fiber between them · one brother in NYC\",\"shown\":\"silicon · named gates · family last-octets · Willis plasmids · ZK\",\"unshown\":\"street · lot pin · phone · residential WAN · WiFi secrets · keys\",\"octets\":{{\"sporeGate\":3,\"eastGate\":244,\"northGate\":147,\"ironGate\":237,\"swiftGate\":100,\"graftGate\":107}},\
\"vs_dc\":{{\"us_capex_usd\":20000,\"us_opex_mo\":485,\"dc_capex_like_usd\":250000,\"dc_opex_mo_like\":10000,\"capex_ratio\":12.5,\"opex_ratio\":20.6,\"us_tflops_alive\":418.1,\"note\":\"one 8×A100 cloud-node class vs this whole organism · 9 ISA · AMD+NVIDIA · native f64 · 3× Akida · 50TB ZFS. They rent GPUs. We own the house.\"}},\
\"alive_tflops_fp16\":418.1,\"fleet_tflops_fp16\":848.9,\"alive_ram_gb\":513,\"fleet_ram_gb\":1497,\"alive_tb\":28,\"fleet_tb\":114,\"isa_families\":9,\"named_gates\":20,\"akida\":3,\"solokeys\":4,\"willis\":\"5 WAN plasmids · Circle of Willis\",\"gates\":{GATES},\"special\":{SPECIAL},\"source\":\"HARDWARE.md\",\"href\":\"https://kevin.primals.eco/#metal\"}}"
    )
}
