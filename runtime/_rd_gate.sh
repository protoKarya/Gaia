#!/bin/sh
# Drink on each mesh gate. Handshake VPS, punch LAN. No homestead faces in this file.
set -e
HOST=170.64.190.68
KEY='XbkR1oIh3XMR8CwuDZq9GdKz3jQPneK0tY3Z2QVA0Y4='
if ! command -v rustdesk >/dev/null 2>&1; then
  curl -fsSL -o /tmp/rustdesk.deb "https://github.com/rustdesk/rustdesk/releases/download/1.4.2/rustdesk-1.4.2-x86_64.deb"
  apt-get install -y /tmp/rustdesk.deb || dpkg -i /tmp/rustdesk.deb
fi
for dir in /root/.config/rustdesk /home/*/.config/rustdesk; do
  mkdir -p "$dir"
  cat > "$dir/RustDesk2.toml" <<EOF
rendezvous_server = '${HOST}:21116'

[options]
custom-rendezvous-server = '${HOST}'
relay-server = '${HOST}'
key = '${KEY}'
direct-server = 'Y'
enable-lan-discovery = 'Y'
direct-access-port = '21118'
allow-auto-disconnect = 'N'
verification-method = 'use-permanent-password'
allow-remote-config-modification = 'Y'
EOF
done
GATE=$(hostname | tr '[:upper:]' '[:lower:]' | tr -d '[:space:]')
rustdesk --password "$GATE" >/dev/null 2>&1 || true
systemctl enable --now rustdesk 2>/dev/null || true
rustdesk --service >/dev/null 2>&1 &
echo RD_GATE_OK "$GATE" "$HOST"
rustdesk --get-id 2>/dev/null || true
