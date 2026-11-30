// redox/nest-browser.js — hud.nestgate.io RSS spine + allowlisted old-web pore. Not an exit. (<100L)
(function () {
  if (window.GaiaNestBrowser) return;
  const ALLOW = [
    { host: 'hud.nestgate.io', kind: 'self' },
    { host: 'nestgate.io', kind: 'source' },
    { host: 'www.nestgate.io', kind: 'source' },
    { host: 'web.archive.org', kind: 'old-web' },
    { host: 'archive.org', kind: 'old-web' },
    { host: 'en.wikipedia.org', kind: 'old-web' }
  ];
  function hostOf(u) { try { return new URL(u, location.origin).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  function ok(u) {
    const h = hostOf(u);
    if (!h) return false;
    if (h.endsWith('.onion')) return false;
    return ALLOW.some(function (a) { return h === a.host || h.endsWith('.' + a.host); });
  }
  function show(html) {
    const f = document.getElementById('sn-pore');
    if (!f) return;
    f.removeAttribute('src');
    f.srcdoc = html;
  }
  function openUrl(u) {
    if (/\.onion\b/i.test(u)) {
      show('<p style="padding:1rem;color:#94a3b8">This is a Tor pore label. Gaia is not an exit. Open it in Tor Browser.</p><p style="padding:0 1rem">' + u.replace(/[<>]/g, '') + '</p>');
      return;
    }
    if (!ok(u)) {
      show('<p style="padding:1rem;color:#f87171">Not on the allowlist. Gaia will not fetch that. Old web is archive.org. The pore is Tor Browser.</p>');
      return;
    }
    const abs = new URL(u, location.origin).href;
    if (new URL(abs).pathname === '/rss' || abs.endsWith('/rss')) {
      fetch(abs, { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (xml) {
        const items = [...new DOMParser().parseFromString(xml, 'text/xml').querySelectorAll('item')];
        show('<div style="padding:1rem;font:14px monospace;color:#e2e8f0;background:#02060e">' + items.map(function (it) {
          const t = (it.querySelector('title') || {}).textContent || '';
          const d = (it.querySelector('description') || {}).textContent || '';
          return '<h3 style="color:#fde047">' + t + '</h3><p style="color:#94a3b8">' + d + '</p>';
        }).join('') + '</div>');
      }).catch(function () { show('<p style="padding:1rem">spine quiet</p>'); });
      return;
    }
    show('<p style="padding:1rem;color:#99f6e4">Door · allowlisted. Gaia does not proxy. Walk it yourself.</p><p style="padding:0 1rem"><a href="' + abs + '" rel="noopener" target="_blank">' + abs + '</a></p>');
  }
  function spine(xml) {
    const box = document.getElementById('sn-spine');
    if (!box) return;
    const items = [...new DOMParser().parseFromString(xml, 'text/xml').querySelectorAll('item')].slice(0, 12);
    box.innerHTML = '<b>RSS SPINE</b>';
    items.forEach(function (it) {
      const t = (it.querySelector('title') || {}).textContent || 'beat';
      const l = (it.querySelector('link') || {}).textContent || '/rss';
      const a = document.createElement('a'); a.className = 'grx-vbtn'; a.href = l; a.textContent = t;
      a.onclick = function (ev) { ev.preventDefault(); openUrl(l); };
      box.appendChild(a);
    });
  }
  function doors() {
    const d = document.getElementById('sn-doors');
    if (!d) return;
    [['/rss', 'rss · this host'], ['https://nestgate.io/', 'tube · source'], ['https://web.archive.org/', 'wayback · old web'], ['https://archive.org/', 'archive.org']].forEach(function (p) {
      const a = document.createElement('a'); a.className = 'grx-vbtn'; a.href = p[0]; a.textContent = p[1];
      a.onclick = function (ev) { ev.preventDefault(); openUrl(p[0]); };
      d.appendChild(a);
    });
  }
  function boot() {
    const bar = document.getElementById('sn-addr');
    if (bar) {
      bar.innerHTML = '<input id="sn-url" placeholder="allowlisted door or .onion label" /><button class="grx-vbtn" id="sn-go">walk</button>';
      document.getElementById('sn-go').onclick = function () { openUrl(document.getElementById('sn-url').value.trim()); };
    }
    doors();
    fetch('/rss', { cache: 'no-store' }).then(function (r) { return r.text(); }).then(spine).catch(function () {});
    openUrl('/rss');
  }
  window.GaiaNestBrowser = { boot, openUrl, ok };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
