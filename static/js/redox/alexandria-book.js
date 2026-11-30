// redox/alexandria-book.js — Dewey shape. Glossary epitope. Index location. Out and back. (<100L)
(function () {
  if (window.GaiaAlexandria) return;
  const COL = { '000': '#fde047', '100': '#c084fc', '200': '#4ade80', '300': '#d4a574', '400': '#67e8f9', '500': '#60a5fa', '600': '#fb923c', '700': '#f472b6', '800': '#a3e635', '900': '#94a3b8' };
  function chip(href, lab, n) {
    const c = COL[n] || '#d4a574';
    return `<a class="grx-vbtn" href="${href}" style="border-color:${c};color:${c}">${lab}<small> · ${n}</small></a>`;
  }
  function dewey(el, d) {
    if (!el) return;
    const faces = d.faces || [];
    const rows = (d.classes || []).map(function (k) {
      const links = faces.filter((f) => f.dewey === k.n).map((f) => chip(f.href, f.name, k.n)).join('');
      return `<section class="sn-self-wide"><b style="color:${COL[k.n]}">${k.n} · ${k.name}</b>${links}<span class="sn-pill">${k.hold}</span></section>`;
    }).join('');
    el.innerHTML = `<div class="sn-box" style="border-color:#fde047"><h3><span>DEWEY · the shape · out and back</span><a class="grx-vbtn" href="/alexandria">000 ↗</a></h3>${rows}</div>`;
  }
  function gloss(el, d) {
    if (!el) return;
    const terms = (d.glossary || []).slice().sort((a, b) => String(a.term).localeCompare(b.term));
    const links = terms.map((t) => `<a class="grx-vbtn" href="${t.href}" title="${t.def}">${t.term}<small> · ${t.def}</small></a>`).join('');
    el.innerHTML = `<div class="sn-box" style="border-color:#4ade80"><h3><span>GLOSSARY · epitope of words</span></h3>\
      <div class="sn-kv">Meaning survives when bits drop. These are the conserved shapes.</div>\
      <nav class="sn-self-wide">${links}</nav></div>`;
  }
  function catalog(el, d) {
    if (!el) return;
    const faces = (d.faces || []).slice().sort((a, b) => String(a.name).localeCompare(b.name));
    const links = faces.map((f) => chip(f.href, f.name, f.dewey)).join('');
    el.innerHTML = `<div class="sn-box" style="border-color:#c084fc"><h3><span>INDEX · location in the book</span></h3>\
      <div class="sn-kv">Alphabet last. Dewey number is the shelf. Bestiary is the animal in its habitat.</div>\
      <nav class="sn-self-wide">${links}</nav></div>`;
  }
  function beasts(el, m) {
    if (!el) return;
    const links = (m.bestiary || []).map((b) => chip(b.walk || '/bestiary', `${b.id} · ${b.animal || ''} @ ${b.habitat || ''}`, b.dewey)).join('');
    el.innerHTML = `<div class="sn-box" style="border-color:#60a5fa"><h3><span>BESTIARY · animals of the mesh</span><a class="grx-vbtn" href="/bestiary">walk ↗</a></h3>\
      <div class="sn-kv">bearDog in the mountains. songBird in the forest. How-to is the future walk.</div>\
      <nav class="sn-self-wide">${links}</nav></div>`;
  }
  function edgeList(el, title, items) {
    if (!el) return;
    el.innerHTML = '<b>' + title + '</b>' + items.join('');
  }
  async function boot() {
    const d = await fetch('/api/dewey', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({ classes: [], faces: [], glossary: [] }));
    const m = await fetch('/api/museum', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({ bestiary: [] }));
    const extra = (m.bestiary || []).map((b) => ({ term: b.id, def: `${b.animal || b.role} · ${b.habitat || ''} · ${b.how || b.role}`, href: b.walk || '/bestiary' }));
    d.glossary = (d.glossary || []).concat(extra);
    const o = await fetch('/api/family', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({ families: [] }));
    const here = (window.GaiaCogenFacets && window.GaiaCogenFacets.famOf) ? window.GaiaCogenFacets.famOf(window.GaiaCogenFacets.face()) : '';
    const famEl = document.getElementById('sn-family');
    if (famEl) {
      famEl.innerHTML = (o.families || []).map(function (f) {
        const on = f.id === here ? ' · here' : '';
        const kids = (f.siblings || []).map((s) => `<a href="${s.href}">${s.name}</a>`).join('');
        return `<b>FAMILY · ${f.id}${on}</b><a href="${f.href}">${f.org} ↗</a>${kids}`;
      }).join('');
    }
    const edge = document.getElementById('sn-edge');
    if (edge) {
      const faces = (d.faces || []).slice().sort((a, b) => String(a.name).localeCompare(b.name));
      const terms = (d.glossary || []).slice().sort((a, b) => String(a.term).localeCompare(b.term));
      edgeList(document.getElementById('sn-catalog'), 'INDEX', faces.map((f) => `<a href="${f.href}">${f.name}<small> · ${f.dewey}</small></a>`));
      edgeList(document.getElementById('sn-glossary'), 'GLOSSARY', terms.slice(0, 48).map((t) => `<a href="${t.href}" title="${t.def}">${t.term}</a>`));
      dewey(document.getElementById('sn-dewey'), d);
      beasts(document.getElementById('sn-beasts'), m);
      return;
    }
    const focus = (document.querySelector('main[data-book]') || {}).dataset && document.querySelector('main[data-book]').dataset.book || 'all';
    const dew = document.getElementById('sn-dewey');
    const glo = document.getElementById('sn-glossary');
    const cat = document.getElementById('sn-catalog');
    const be = document.getElementById('sn-beasts');
    if (focus === 'all' || focus === 'dewey') dewey(dew, d); else if (dew) dew.remove();
    if (focus === 'all' || focus === 'glossary') gloss(glo, d); else if (glo) glo.remove();
    if (focus === 'all' || focus === 'index') catalog(cat, d); else if (cat) cat.remove();
    if (focus === 'all' || focus === 'index' || focus === 'glossary') beasts(be, m); else if (be) be.remove();
  }
  window.GaiaAlexandria = { boot };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
