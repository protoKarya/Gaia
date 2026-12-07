/* MEITOU protein · emitted from RNA petals/desk-knn.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // src/petals/desk-knn.ts
  function toks(s) {
    return (s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter((w2) => w2.length > 2);
  }
  function dice(a, b) {
    if (!a.length || !b.length) return 0;
    const A = {};
    a.forEach((t) => {
      A[t] = 1;
    });
    let hit = 0;
    b.forEach((t) => {
      if (A[t]) hit += 1;
    });
    return 2 * hit / (a.length + b.length);
  }
  function here() {
    const h1 = document.querySelector("#sn-corpus h1, article h1, .hero h1")?.textContent || "";
    const path = (location.pathname || "/").replace(/[-_/]/g, " ");
    return toks(`${h1} ${path} ${document.title || ""} detroit public record`);
  }
  function items(dewey, feet, museum) {
    const out = [];
    const add = (name, href, kind) => {
      if (!name || !href) return;
      out.push({ name, href, kind, t: toks(`${name} ${href}`) });
    };
    (dewey.faces || []).forEach((f) => add(f.name, f.href, "desk"));
    (dewey.glossary || []).forEach((t) => add(t.term, t.href, "term"));
    (dewey.bestiary || []).forEach((b) => add(b.id, b.href || "/bestiary", "beast"));
    (feet.feet || []).forEach((f) => add(f.title, f.href, "foot"));
    (museum.cards || museum.beasts || []).forEach((c) => add(c.title || c.id || c.name, c.href, "card"));
    return out;
  }
  function rank(seed, all) {
    return all.map((it) => ({ ...it, s: dice(seed, it.t) })).filter((it) => (it.s || 0) > 0.02 && it.href.indexOf(location.pathname) < 0).sort((a, b) => (b.s || 0) - (a.s || 0));
  }
  function paint(near) {
    const idx = document.getElementById("sn-index");
    if (!idx) return;
    let bard = document.getElementById("sn-bard");
    if (!bard) {
      bard = document.createElement("div");
      bard.id = "sn-bard";
      const head = idx.querySelector(":scope > b");
      if (head && head.nextSibling) idx.insertBefore(bard, head.nextSibling);
      else idx.insertBefore(bard, idx.firstChild);
    }
    const top = near.slice(0, 6);
    bard.innerHTML = "<b>NEAR</b>" + (top.map((it) => `<a href="${it.href}">${it.name} <small>${it.kind}</small></a>`).join("") || '<p class="muted">neighbors warming</p>');
    const cat = document.getElementById("sn-catalog");
    if (!cat) return;
    const byHref = {};
    near.forEach((it) => {
      byHref[it.href] = it.s || 0;
    });
    Array.from(cat.querySelectorAll("a")).sort((a, b) => (byHref[b.getAttribute("href") || ""] || 0) - (byHref[a.getAttribute("href") || ""] || 0)).forEach((a) => cat.appendChild(a));
  }
  function boot() {
    if (!document.documentElement.hasAttribute("data-paint")) return;
    const seed = here();
    Promise.all([
      fetch("/api/dewey", { cache: "no-store" }).then((r) => r.json()).catch(() => ({})),
      fetch("/api/thymus/feet", { cache: "no-store" }).then((r) => r.json()).catch(() => ({})),
      fetch("/api/museum", { cache: "no-store" }).then((r) => r.json()).catch(() => ({}))
    ]).then((pack) => paint(rank(seed, items(pack[0], pack[1], pack[2]))));
  }
  var api = { boot, paint, legacyGlobal: "GaiaDeskKnn", v: 3, rna: true };
  register("desk-knn", api);
  var w = window;
  if (!w.GaiaDeskKnn) w.GaiaDeskKnn = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
