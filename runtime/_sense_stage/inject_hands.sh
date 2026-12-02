
set -e
export PATH=/root/.cargo/bin:/opt/cargo/bin:/usr/bin:/bin
export CARGO_HOME=/opt/cargo RUSTUP_HOME=/opt/rustup
mkdir -p /opt/Gaia/primals/squirrel
tar -C /opt/Gaia/primals/squirrel -xzf /tmp/gaia-hands-rs.tgz
cd /opt/Gaia/primals/squirrel/gaia-hands-rs
cargo build --release
install -m 755 target/release/gaia-hands /usr/local/bin/gaia-hands
test -x /usr/local/bin/gaia-hands && echo HANDS_OK
ls -l /usr/local/bin/gaia-hands
