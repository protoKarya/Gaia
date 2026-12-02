from pathlib import Path
import subprocess, time
HBBS = Path("/etc/systemd/system/hbbs-membrane.service")
HBBR = Path("/etc/systemd/system/hbbr-membrane.service")
HBBS.write_text("""[Unit]
Description=RustDesk hbbs membrane (KEYLESS open)
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
WorkingDirectory=/opt/membrane
ExecStart=/opt/membrane/hbbs -r relay.primals.eco:21117 -k _
Restart=always
RestartSec=2

[Install]
WantedBy=multi-user.target
""")
HBBR.write_text("""[Unit]
Description=RustDesk hbbr membrane (KEYLESS open)
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
WorkingDirectory=/opt/membrane
ExecStart=/opt/membrane/hbbr -k _
Restart=always
RestartSec=2

[Install]
WantedBy=multi-user.target
""")
subprocess.run(["systemctl","daemon-reload"], check=True)
subprocess.run(["systemctl","restart","hbbs-membrane","hbbr-membrane"], check=True)
time.sleep(2)
print("active", subprocess.run(["systemctl","is-active","hbbs-membrane","hbbr-membrane"], capture_output=True, text=True).stdout)
print("hbbs", subprocess.run(["ps","-o","args=","-C","hbbs"], capture_output=True, text=True).stdout.strip())
print("hbbr", subprocess.run(["ps","-o","args=","-C","hbbr"], capture_output=True, text=True).stdout.strip())
print(HBBS.read_text())
print(HBBR.read_text())