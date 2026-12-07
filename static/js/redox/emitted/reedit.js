/* MEITOU protein · emitted from RNA petals/reedit.ts · do not hand-edit */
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

  // src/petals/reedit.ts
  var WHO = "Kevin Mok";
  var API = "/api/reedit";
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function when(ts) {
    if (!ts) return "";
    try {
      return new Date(ts * 1e3).toISOString().slice(0, 16).replace("T", " ") + "Z";
    } catch {
      return String(ts);
    }
  }
  function card(p) {
    const gate = p.from_gate ? `<span class="sn-pill">${esc(p.from_gate)}</span>` : "";
    const via = p.via ? `<span class="sn-pill">${esc(p.via)}</span>` : "";
    return `<article class="rd-post" data-via="${esc(p.via || "")}">
    <header><b>${esc(p.title || "thread")}</b> ${gate} ${via}<time>${esc(when(p.ts))}</time></header>
    <p class="rd-body">${esc(p.body || "")}</p>
    <p class="rd-meta text-muted">${esc(p.author || WHO)} \xB7 ${esc(p.channel || "reedit")}</p>
  </article>`;
  }
  async function readJson(res) {
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    const raw = await res.text();
    if (!ct.includes("json") || raw.trimStart().startsWith("<")) {
      throw new Error("reedit mouth returned HTML not JSON \xB7 wire /api/reedit");
    }
    return JSON.parse(raw);
  }
  async function load(host) {
    host.innerHTML = '<p class="text-muted">loading neutrino ledger\u2026</p>';
    try {
      const r = await fetch(API, { cache: "no-store", headers: { Accept: "application/json" } });
      const d = await readJson(r);
      const posts = d.posts || [];
      const camp = posts.filter((p) => (p.via || "") === "mirror-message" || /campfire/i.test(p.title || ""));
      const other = posts.filter((p) => !camp.includes(p));
      host.innerHTML = `<div class="rd-head"><b>REEDIT \xB7 ${posts.length}</b><span class="text-muted">neutrino ledger \xB7 Kevin Mok \xB7 not Reddit</span></div>` + (camp.length ? `<section class="rd-sec"><h3>\u{1F525} campfire coals \xB7 harvested</h3>${camp.map(card).join("")}</section>` : "") + (other.length ? `<section class="rd-sec"><h3>threads</h3>${other.map(card).join("")}</section>` : "") + `<form class="rd-compose" id="rd-form">
        <label>leave a coal / ask<div><input name="title" placeholder="title \xB7 campfire path" /><textarea name="body" rows="3" placeholder="ask Kevin \xB7 words land in neutrino" required></textarea></div></label>
        <button type="submit">post \u2192 reedit</button>
        <p id="rd-status" class="text-muted"></p>
      </form>`;
      const form = host.querySelector("#rd-form");
      form?.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        const fd = new FormData(form);
        const title = String(fd.get("title") || "ask");
        const body = String(fd.get("body") || "").trim();
        const st = host.querySelector("#rd-status");
        if (body.length < 2) {
          if (st) st.textContent = "too short";
          return;
        }
        if (st) st.textContent = "posting\u2026";
        try {
          const res = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ channel: "reedit", author: WHO, title, body })
          });
          const j = await readJson(res);
          if (st) st.textContent = j.ok ? "heard \xB7 in the ledger \xB7 Kevin Mok" : JSON.stringify(j);
          if (j.ok) setTimeout(() => load(host), 400);
        } catch (e) {
          if (st) st.textContent = String(e);
        }
      });
    } catch (e) {
      host.innerHTML = `<p class="text-muted">reedit ear quiet \xB7 ${esc(String(e))}</p>`;
    }
  }
  function mount(host) {
    if (!host) return;
    host.dataset.petal = "reedit";
    void load(host);
  }
  function boot() {
    const el = document.getElementById("sn-reedit") || document.getElementById("sn-watering") || document.querySelector('[data-mount="reedit"]');
    if (el instanceof HTMLElement) mount(el);
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (["watering", "reedit", "brain", "discuss", "ask"].includes(h)) {
      const stage = document.getElementById("hud-stage") || document.getElementById("hud-one");
      if (stage && !document.getElementById("sn-reedit")) {
        const box = document.createElement("div");
        box.id = "sn-reedit";
        box.style.cssText = "position:relative;z-index:45;margin:1rem auto;max-width:720px;padding:12px";
        stage.prepend(box);
        mount(box);
      }
    }
  }
  var api = { mount, boot, legacyGlobal: "GaiaReedit", v: 4 };
  register("reedit", api);
  var w = window;
  if (!w["GaiaReedit"]) w["GaiaReedit"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
