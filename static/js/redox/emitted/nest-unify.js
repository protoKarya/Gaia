/* MEITOU protein · emitted from RNA petals/nest-unify.ts · NEST-01 organ lifecycle */
"use strict";
(() => {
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

  const TIMEOUT_MS = 8000;
  var st = { from: "", to: "", open: false, layer: "null" };

  function root() {
    return document.documentElement;
  }
  function stripNestedFrames() {
    document.querySelectorAll('iframe#sn-litho-frame, iframe[data-nest-frame="1"]').forEach((n) => n.remove());
  }
  function enter(from, to) {
    st.from = from;
    st.to = to;
    st.open = true;
    st.layer = "nest";
    root().dataset.nest = "open";
    try {
      window.dispatchEvent(new CustomEvent("gaia-nest", { detail: { from, to, open: true } }));
    } catch {
    }
  }
  function collapse() {
    st.open = false;
    try {
      window.dispatchEvent(new CustomEvent("gaia-nest", { detail: { from: st.from, to: st.to, open: false } }));
    } catch {
    }
  }
  function disclose() {
    collapse();
    stripNestedFrames();
    st.layer = "null";
    root().dataset.nest = "null";
    try {
      window.dispatchEvent(new CustomEvent("gaia-nest", { detail: { from: st.from, to: st.to, open: false, layer: "null", disclose: true } }));
    } catch {
    }
  }
  function resolve() {
    disclose();
  }
  function toNull() {
    resolve();
  }

  async function probeOrgan(o) {
    const started = Date.now();
    const ctrl = new AbortController();
    const t = window.setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    const url = o.probe && o.probe.startsWith("http")
      ? o.probe
      : o.probe
        ? new URL(o.probe, o.href).toString()
        : o.href;
    try {
      const res = await fetch(url, { signal: ctrl.signal, mode: "cors", credentials: "omit" });
      window.clearTimeout(t);
      const ms = Date.now() - started;
      if (res.status === 401 || res.status === 403) return { id: o.id, state: "unauthorized", at: new Date().toISOString(), ms };
      if (res.status >= 500) return { id: o.id, state: "error", at: new Date().toISOString(), ms };
      if (!res.ok) return { id: o.id, state: "unavailable", at: new Date().toISOString(), ms };
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("json")) {
        const j = await res.json().catch(() => null);
        if (!j) return { id: o.id, state: "stale", at: new Date().toISOString(), ms };
        return { id: o.id, state: "live", at: new Date().toISOString(), ms };
      }
      const text = await res.text();
      if (text.trim().length < 32) return { id: o.id, state: "stale", at: new Date().toISOString(), ms };
      return { id: o.id, state: "live", at: new Date().toISOString(), ms };
    } catch (e) {
      window.clearTimeout(t);
      const ms = Date.now() - started;
      if ((e && e.name) === "AbortError") return { id: o.id, state: "stale", at: new Date().toISOString(), ms };
      return { id: o.id, state: "offline", at: new Date().toISOString(), ms };
    }
  }

  async function paintOrganCards() {
    const box = document.getElementById("sn-organ-cards");
    if (!box) return;
    box.textContent = "probing organs…";
    let organs = [];
    try {
      const res = await fetch("/api/nest", { credentials: "omit" });
      const j = await res.json();
      organs = (j && j.organ_lifecycle && j.organ_lifecycle.organs) || [];
    } catch {
      organs = [
        { id: "hud", href: "https://hud.primals.eco/senses", probe: "/api/nest" },
        { id: "nestgate", href: "https://nestgate.io/", probe: "/" },
        { id: "play", href: "https://nestgate.io/play", probe: "/play" },
        { id: "clutch", href: "https://clutch.primals.eco/", probe: "/graph.json" }
      ];
    }
    const results = await Promise.all(organs.map(probeOrgan));
    box.innerHTML = results
      .map((r) => `<a class="grx-vbtn" data-organ="${r.id}" data-state="${r.state}" href="#">${r.id}: <b>${r.state}</b> · ${r.ms}ms</a>`)
      .join(" ");
    try {
      window.dispatchEvent(new CustomEvent("gaia-organ-life", { detail: { results, at: new Date().toISOString() } }));
    } catch {
    }
  }

  var api = { enter, collapse, disclose, resolve, toNull, stripNestedFrames, paintOrganCards, probeOrgan, st, legacyGlobal: "GaiaNest", v: 5 };
  register("nest-unify", api);
  var w = window;
  w.GaiaNestUnify = api;
  w.GaiaNest = api;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { void paintOrganCards(); });
  } else {
    void paintOrganCards();
  }
})();
