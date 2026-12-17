# biomeGate · headless stabilize + reboot · 2026-12-05

**Symptom:** blurry screen · keyboard dead · couldn’t log in (GDM/NVIDIA hang).  
**Decision:** **yes — headless beating heart.** GUI off. SSH + Ollama + primals = the node.

## What we did

1. `systemctl set-default multi-user.target` (no graphical login wall)  
2. **Stopped + disabled GDM** — frees 3090 for tissues  
3. Enabled on boot: `ssh` · `ollama` · `biomeos-*`  
4. `OLLAMA_HOST=0.0.0.0:11434` + UFW  
5. Rebooted · heart returned  

## How you use it now

| Need | How |
|------|-----|
| Operate | `ssh biomegate` → `root@192.168.4.114` |
| AI mouth | `http://192.168.4.114:11434` · fleet `:11435/v1` |
| Local text console | monitor may show login prompt on **tty** — try **Ctrl+Alt+F3** · login `root` / `biomegate` |
| GUI again (rare) | `systemctl isolate graphical.target` (temporary) |

Blurry desktop was GDM stuck — not “broken Gaia.” Heartbeat is network + GPU, not the login screen.
