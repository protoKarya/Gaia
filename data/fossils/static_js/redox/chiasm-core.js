// redox/chiasm-core.js — Left eye (mobile) ⟂ Right eye (browser) lock · amalgam (<100L)
(function () {
  if (window.GaiaChiasmCore && window.GaiaChiasmCore.v >= 3) return;
  const bc = (function () { try { return new BroadcastChannel('gaia-stereo-chiasm'); } catch (_) { return null; } })();
  const ideBc = (function () { try { return new BroadcastChannel('gaia-ide-focus'); } catch (_) { return null; } })();
  const st = { role: 'third', vantage: 'local', locked: true, remotes: { north: '132831540', east: '19091278' } };

  function apply() {
    const b = document.body; if (!b) return;
    b.setAttribute('data-eye-role', st.role);
    b.setAttribute('data-stereo', st.locked ? 'locked' : 'float');
    b.setAttribute('data-third-eye', 'open');
    b.dataset.bodyState = st.locked ? 'locked' : 'float';
    document.documentElement.dataset.chiasm = st.role;
    let pill = document.getElementById('stereo-hud-pill');
    if (!pill && document.getElementById('hud-one')) {
      pill = document.createElement('div'); pill.id = 'stereo-hud-pill';
      pill.style.cssText = 'position:fixed;top:8px;right:8px;z-index:1002;font:10px ui-monospace,monospace;padding:4px 8px;border-radius:8px;border:1px solid #5aad72;background:#0a0c10;color:#5aad72';
      document.body.appendChild(pill);
    }
    if (pill) {
      const lab = st.role === 'left' ? 'L·mobile' : st.role === 'right' ? 'R·browser' : '3rd·HUD';
      pill.textContent = (st.locked ? '🔒 ' : '○ ') + lab + ' · ▣ outer · ☮ inner';
      pill.classList.toggle('trinocular', st.locked);
    }
  }

  function setRole(eye) {
    st.role = eye === 'left' || eye === 'right' ? eye : 'third';
    st.locked = true; apply();
    const msg = { type: 'role', eye: st.role, locked: true, ts: Date.now() };
    if (bc) try { bc.postMessage(msg); } catch (_) {}
    if (ideBc) try { ideBc.postMessage({ ide: st.role === 'left' ? 'i2' : st.role === 'right' ? 'i0' : 'i1', eye: st.role, litho: true, ts: msg.ts }); } catch (_) {}
  }
  function setVantage(v) { st.vantage = v || 'local'; }

  if (bc) bc.addEventListener('message', function (e) {
    if (!e.data) return;
    if (e.data.eye || e.data.role) { st.role = e.data.eye || e.data.role; st.locked = true; apply(); }
  });

  function boot() {
    const q = new URLSearchParams(location.search || '');
    const eye = (q.get('eye') || '').toLowerCase();
    if (eye === 'left' || eye === 'right') setRole(eye);
    else if (/Android|Pixel|iPhone|iPad|Mobile/i.test(navigator.userAgent || '')) setRole('left');
    else setRole('right');
    apply();
  }

  const api = { setRole: setRole, apply: apply, setVantage: setVantage, state: st, remotes: st.remotes, v: 3, legacyGlobal: 'GaiaChiasmCore', boot: boot };
  window.GaiaChiasmCore = api;
  window.GaiaRedoxBus = window.GaiaRedoxBus || { state: { vantage: 'local' }, setVantage: setVantage, setKlein: function () {} };
  window.GaiaRedoxBus.setVantage = setVantage;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('chiasm-core', api);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
