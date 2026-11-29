// redox/gpu-thermal.js — northGate RTX 5090 T.Limit envelope. 95C is shutdown. Never wrap JSON.
(function () {
  if (window.GaiaGpuThermal) return;
  function paint(j) {
    const el = document.getElementById('sn-gpu');
    if (!el || !j || !j.ok) return;
    el.textContent = 'GPU ' + j.temp_c + '°C · ' + j.power_limit_w + 'W · TΔ' + j.tlimit_remain_c;
    el.style.color = j.cliff ? '#f87171' : (j.tlimit_remain_c < 12 ? '#fbbf24' : '#86efac');
    el.title = (j.name || 'GPU') + ' fan ' + j.fan_pct + '% util ' + j.util_pct + '% ' + j.watts + 'W drawn · ceiling ' + j.ceiling_w + 'W';
  }
  function tick() {
    fetch('/api/gpu', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(paint).catch(function () {});
  }
  window.GaiaGpuThermal = { tick: tick };
  tick();
  setInterval(tick, 4000);
})();
