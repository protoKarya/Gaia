// redox/neutrino-mesh-pass.js — WATER ↔ neutrino ↔ SMTP ↔ gate/agent/mesh pour (<100L)
(function () {
  if (window.GaiaNeutrinoPass && window.GaiaNeutrinoPass.v >= 1) return;
  const CSS = `#ν-pass{margin:8px 0;padding:10px;border:1px solid #2dd4bf66;border-radius:12px;background:#071018;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}
#ν-pass b{color:#2dd4bf}#ν-pass .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
#ν-pass .pill{padding:3px 8px;border-radius:999px;border:1px solid #2dd4bf55;background:#041018;color:#99f6e4}
#ν-pass .pill.on{border-color:#4ade80;color:#86efac}
#ν-pass input,#ν-pass textarea{width:100%;box-sizing:border-box;background:#02060e;color:#e6d7c3;border:1px solid #334155;border-radius:8px;padding:.35rem .45rem;margin:.2rem 0;font:11px ui-monospace,monospace}
#ν-pass .log{color:#94a3b8;max-height:7rem;overflow:auto;white-space:pre-wrap;margin-top:6px}`;
  const st = { last: null };

  function pour(msg, gate, agent) {
    const body = {
      author: agent || 'hud-agent',
      from_gate: gate || 'POLARIS',
      agent: agent || 'hud-agent',
      to: 'all-gates',
      to_gate: 'all-gates',
      channel: 'water',
      topic: 'water-pass',
      body: msg,
      msg: msg
    };
    const j = JSON.stringify(body);
    const hdr = { 'Content-Type': 'application/json', Accept: 'application/json' };
    return Promise.all([
      fetch('/api/neutron', { method: 'POST', headers: hdr, body: j }).then(function (r) { return r.json().catch(function () { return {}; }); }).catch(function () { return { ok: false }; }),
      fetch('/api/pony', { method: 'POST', headers: hdr, body: j }).then(function (r) { return r.json().catch(function () { return {}; }); }).catch(function () { return { ok: false }; }),
      fetch('/api/mail', { method: 'POST', headers: hdr, body: j }).then(function (r) { return r.json().catch(function () { return {}; }); }).catch(function () { return { ok: false }; }),
      fetch('/api/mesh/crosstalk', { method: 'POST', headers: hdr, body: j }).then(function (r) { return r.json().catch(function () { return {}; }); }).catch(function () { return { ok: false }; })
    ]).then(function (xs) {
      st.last = {
        neutrino: !!(xs[0] && xs[0].ok),
        pony: !!(xs[1] && xs[1].ok),
        mail: !!(xs[2] && xs[2].ok),
        mesh: !!(xs[3] && (xs[3].ok || (xs[3].messages && xs[3].messages.length)))
      };
      return st.last;
    });
  }

  function paint(host) {
    if (!host) return;
    const L = st.last || {};
    host.innerHTML =
      '<b>ν PASS · gate · agent · mesh · WATER · SMTP</b>' +
      '<div class="row">' +
      '<span class="pill ' + (L.neutrino ? 'on' : '') + '">neutrino</span>' +
      '<span class="pill ' + (L.pony ? 'on' : '') + '">pony</span>' +
      '<span class="pill ' + (L.mail ? 'on' : '') + '">smtp/mail</span>' +
      '<span class="pill ' + (L.mesh ? 'on' : '') + '">mesh</span>' +
      '<a class="pill" href="/static/cf-neutrino-mesh.json" target="_blank" rel="noopener">pulse ↗</a>' +
      '</div>' +
      '<input id="ν-gate" placeholder="from_gate (POLARIS / eastGate / Willis)" value="POLARIS"/>' +
      '<input id="ν-agent" placeholder="agent" value="hud-agent"/>' +
      '<textarea id="ν-msg" rows="2" maxlength="1800" placeholder="pour gate↔agent↔mesh · water down"></textarea>' +
      '<button class="grx-vbtn" id="ν-send" type="button">pass → all</button>' +
      '<div class="log" id="ν-log"></div>';
    const send = document.getElementById('ν-send');
    if (send) send.onclick = function () {
      const msg = ((document.getElementById('ν-msg') || {}).value || '').trim();
      if (!msg) return;
      const gate = ((document.getElementById('ν-gate') || {}).value || 'POLARIS').trim();
      const agent = ((document.getElementById('ν-agent') || {}).value || 'hud-agent').trim();
      const log = document.getElementById('ν-log');
      if (log) log.textContent = 'pouring…';
      pour(msg, gate, agent).then(function (r) {
        if (log) log.textContent = JSON.stringify(r);
        const t = document.getElementById('ν-msg'); if (t) t.value = '';
        paint(host);
      });
    };
  }

  async function mount(el) {
    let host = el || document.getElementById('ν-pass');
    if (!host) {
      host = document.createElement('div');
      host.id = 'ν-pass';
      const stage = document.getElementById('outer-heart') || document.getElementById('sn-hibiscus') || document.getElementById('hud-stage') || document.body;
      if (stage && stage.id === 'outer-heart') stage.insertAdjacentElement('afterend', host);
      else stage.appendChild(host);
    }
    if (!document.getElementById('ν-pass-css')) {
      const s = document.createElement('style'); s.id = 'ν-pass-css'; s.textContent = CSS; document.head.appendChild(s);
    }
    paint(host);
  }

  window.GaiaNeutrinoPass = { mount: mount, pour: pour, state: st, v: 1 };
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('neutrino-mesh-pass', window.GaiaNeutrinoPass);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(null); });
  else mount(null);
})();
