// redox/litho-rhythm.js — LITHO DESK nestgate pulse + converse π-sort (<100L)
(function () {
  if (window.GaiaLithoRhythm) return;
  function T() { return window.GaiaLithoTable; }

  async function rhythm() {
    try {
      const [desks, pi] = await Promise.all([
        fetch('/api/desks', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
        fetch('/api/pi', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}))
      ]);
      const meta = document.getElementById('hud-meta');
      if (meta) meta.textContent = 'LITHO DESK · IDE of HUD · π ' + (pi.pi || 3.14159).toFixed(5) + ' · ' + (pi.beats || 0) + ' beats · nestgate ' + (pi.fold_host || 'OUT');
      const note = document.getElementById('work-dim');
      if (note && desks && desks.thesis) note.textContent = desks.thesis + ' · BLAKE3 ' + (desks.blake3_verified || 424);
      const utc = document.getElementById('sn-utc'); if (utc && pi.utc) utc.textContent = pi.utc;
      const hrt = document.getElementById('sn-heart'); if (hrt && pi.beats) hrt.textContent = '♥ litho · ' + pi.beats + ' beats';
      try { localStorage.setItem('litho-rhythm', JSON.stringify({ beats: pi.beats, pi: pi.pi, sun: pi.sun_song_hex, ts: Date.now() })); } catch (_) {}
    } catch (_) {}
  }

  function wireConverse() {
    const form = document.getElementById('converse'); if (!form) return;
    form.onsubmit = async (e) => {
      e.preventDefault();
      const table = T();
      const text = ((document.getElementById('say') || {}).value || '').trim(); if (!text) return;
      const note = table && table.st.focus ? table.workText(table.st.focus) : 'whole table · no card focused';
      const wb = document.getElementById('work-body'); if (wb) wb.textContent = 'π-sorting… ' + text;
      try {
        const resp = await fetch('/mcp', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jsonrpc: '2.0', id: Date.now(), method: 'tools/call', params: { name: 'observe_membrane', arguments: { focus: 'all' } } }) });
        const data = await resp.json();
        const out = ((data.result && data.result.content && data.result.content[0] && data.result.content[0].text) || JSON.stringify(data)).slice(0, 900);
        if (wb) wb.textContent = text + ' · ' + note;
        const mb = document.getElementById('mantra-body'); if (mb) mb.textContent = out.slice(0, 220);
      } catch (err) { if (wb) wb.textContent = String(err); }
      document.getElementById('say').value = '';
    };
  }

  function boot() { wireConverse(); rhythm(); setInterval(rhythm, 5000); }
  const api = { rhythm: rhythm, boot: boot, legacyGlobal: 'GaiaLithoRhythm' };
  window.GaiaLithoRhythm = api;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('litho-rhythm', api);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
