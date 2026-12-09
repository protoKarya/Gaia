#!/bin/bash
# Gaia self-owns chassis PWM on biomegate (Linux hwmon).
# Idempotent: discover pwm nodes, set quiet duty, persist via systemd timer.
set -euo pipefail

STATE_DIR=/var/lib/biomeos/gaia-chassis
LOG=/var/log/biomeos-gaia-chassis.log
QUIET_PWM_PCT="${GAIA_CHASSIS_QUIET_PCT:-18}"  # idle floor 0-100
mkdir -p "$STATE_DIR"
exec >>"$LOG" 2>&1
echo "==== $(date -Is) gaia_chassis_self_own start floor=$QUIET_PWM_PCT"
# TRX40 AORUS MASTER — IT87 SuperIO
modprobe it87 2>/dev/null || true
modprobe gigabyte-wmi 2>/dev/null || true

# Live: k10temp + optional NVIDIA util → duty (idle low, spike up)
cpu_c=$(cat /sys/class/hwmon/hwmon*/temp1_input 2>/dev/null | head -1 || true)
cpu_c=${cpu_c:-40000}
cpu_c=$((cpu_c / 1000))
gpu_util=0
gpu_temp=0
if command -v nvidia-smi >/dev/null 2>&1; then
  line=$(nvidia-smi --query-gpu=temperature.gpu,utilization.gpu --format=csv,noheader,nounits 2>/dev/null | head -1 | tr -d ' ' || true)
  if [[ -n "$line" ]]; then
    gpu_temp=${line%%,*}
    gpu_util=${line##*,}
  fi
fi
gpu_temp=${gpu_temp:-0}
gpu_util=${gpu_util:-0}
heat=$cpu_c
if [[ "$gpu_temp" =~ ^[0-9]+$ ]] && [[ "$gpu_temp" -gt "$heat" ]]; then heat=$gpu_temp; fi
pct=$QUIET_PWM_PCT
if [[ "$heat" -gt 42 ]]; then pct=$((pct + (heat - 42))); fi
if [[ "$heat" -gt 60 ]]; then pct=$((pct + (heat - 60))); fi
if [[ "$gpu_util" =~ ^[0-9]+$ ]] && [[ "$gpu_util" -gt 25 ]]; then pct=$((pct + (gpu_util - 25) / 3)); fi
if [[ "$pct" -lt 14 ]]; then pct=14; fi
if [[ "$pct" -gt 85 ]]; then pct=85; fi
QUIET_PWM_PCT=$pct
echo "live heat=${heat}C gpu_util=${gpu_util} -> pct=${QUIET_PWM_PCT}"

mapfile -t PWMS < <(find /sys/class/hwmon -type f -regex '.*/pwm[0-9]+$' 2>/dev/null | sort)
if [[ ${#PWMS[@]} -eq 0 ]]; then
  mapfile -t PWMS < <(ls /sys/devices/platform/it87.*/hwmon/hwmon*/pwm[0-9] 2>/dev/null | sort || true)
fi
mapfile -t FANS < <(find /sys/class/hwmon -type f -name 'fan*_input' 2>/dev/null | sort)

echo "hwmon names:"
for d in /sys/class/hwmon/hwmon*; do
  [[ -e "$d/name" ]] && echo "  $(basename "$d")=$(cat "$d/name") pwms=$(ls "$d"/pwm[0-9] 2>/dev/null | wc -l)"
done

echo "fans_in:"
for f in "${FANS[@]:-}"; do
  [[ -z "${f:-}" ]] && continue
  echo "  $f=$(cat "$f" 2>/dev/null || echo '?')"
done

applied=0
for p in "${PWMS[@]:-}"; do
  [[ -z "${p:-}" ]] && continue
  # Skip if not writable
  if [[ ! -w "$p" ]]; then
    echo "skip_ro $p"
    continue
  fi
  en="${p}_enable"
  # 1 = manual on most chips
  if [[ -w "$en" ]]; then
    echo 1 >"$en" 2>/dev/null || echo 1 >"$en" || true
  fi
  # pwm is 0-255
  val=$(( QUIET_PWM_PCT * 255 / 100 ))
  [[ $val -lt 20 ]] && val=20
  [[ $val -gt 255 ]] && val=255
  if echo "$val" >"$p" 2>/dev/null; then
    echo "set $p -> $val (${QUIET_PWM_PCT}%)"
    applied=$((applied+1))
  else
    echo "fail $p"
  fi
done

cat >"$STATE_DIR/status.json" <<EOF
{"ok":true,"owner":"gaia","plane":"quiet","pct":$QUIET_PWM_PCT,"applied":$applied,"host":"$(hostname)","ts":"$(date -Is)"}
EOF
echo "done applied=$applied status=$STATE_DIR/status.json"
