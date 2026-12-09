# biomeGate · Ubuntu pre-login recovery

**Stamp:** 2026-12-05  
**Goal:** get Threadripper seat back on LAN → Ollama → water fleet `:11435` (then double RAM)

## Diagnosis (remote)

| fact | value |
|---|---|
| **Wrong SSH seat** | `192.168.4.3` = Tik/MikroTik — **not** biomegate |
| **Live Ubuntu** | `192.168.4.114` (+ alt NIC `.113`) · MAC `94:e6:f7:2c:e1:10` |
| **sshd** | `OpenSSH_10.2p1 Ubuntu-2ubuntu3.8` · **port 22 OPEN** |
| **Auth** | our `id_ed25519_vps` → **Permission denied** (key wiped/never enrolled post-update) |
| **Symptom match** | GDM/NVIDIA “stuck before login” while sshd already up |

`~/.ssh/config` Host `biomegate` remapped → `.114`.

Historical ASRock MAC `b4:2e:99:a7:91:a5` @ `.198` is **unreachable** right now.

## Console unlock (at the box)

1. Keyboard on biomegate → **Ctrl+Alt+F3** (TTY). If blank, try F2/F4.  
2. Log in with local password.  
3. Kill graphical wedging if needed:
   ```bash
   sudo systemctl isolate multi-user.target
   # optional nvidia unwind after bad LTS/driver leap:
   # sudo ubuntu-drivers autoinstall && sudo reboot
   ```
4. Enroll polaris agent key:
   ```bash
   sudo mkdir -p /root/.ssh && sudo chmod 700 /root/.ssh
   echo 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDrOYDeRz5XH/NdVAixDM4E7QTB1nSwjjkiFfYi2f+FD northgate-to-golgiBody' \
     | sudo tee -a /root/.ssh/authorized_keys
   sudo chmod 600 /root/.ssh/authorized_keys
   ```
5. From polaris:
   ```powershell
   ssh biomegate "hostname; nvidia-smi -L; free -h; ss -ltn | grep 11434"
   ```

## Once SSH works — fleet join

```bash
# on biomegate
curl -fsSL https://ollama.com/install.sh | sh   # if missing
systemctl enable --now ollama
# pull dated tissues preferred — never :latest for house law
```

Then on polaris add to `ollama-fleet-proxy.py` GATES:

```python
"biomeGate": {"url": "http://192.168.4.114:11434", "gpu": "TR+GPU", "vram": 24, "priority": 1},
```

`powershell -File scripts/gaian/water_fleet_enmesh.ps1`

## RAM double

Do **after** network+SSH stable (avoid mid-recovery reseat). Power off → seat second bank → memtest/quick boot → `free -h`.

## Note on 3090

Manifest maps **RTX 3090** historically to **strandGate** (`.169` class). biomeGate notes list Threadripper + other GPUs. Confirm `nvidia-smi` on-box after unlock — if 3090 is seated here now, fleet fleet GPU label accordingly.

Gut: `data/gut/biomegate-prelogin.json`
