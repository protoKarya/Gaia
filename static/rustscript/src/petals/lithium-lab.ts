/**
 * lithium-lab — MEITOU RNA · LiTHIUM suite + living sporePrint (thesis/science/methodology)
 * Protein: emitted/lithium-lab.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

"use strict";
(() => {
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  const LAW = "LiTHIUM composes Springs · sporePrint pages live here · redox keeps doors honest";
  const LABS = ["lithium-suite", "lithium-bioinformatics", "lithium-spring-probe", "lithium-isolation", "lithium-thesis", "lithium-pages"];
  const MODES = [
    { id: "suite", label: "suite" },
    { id: "thesis", label: "thesis" },
    { id: "science", label: "science" },
    { id: "method", label: "methodology" },
    { id: "springs", label: "springs" }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  function host() {
    let el = document.getElementById("lithium-lab");
    if (!el) {
      el = document.createElement("div");
      el.id = "lithium-lab";
      el.setAttribute("data-petal", "lithium-lab");
      const shell = document.querySelector(".exp-shell") || document.body;
      const redox = document.getElementById("tideglass-redox");
      if (redox && redox.parentNode) redox.parentNode.insertBefore(el, redox);
      else shell.insertBefore(el, shell.firstChild.nextSibling);
    }
    return el;
  }

  const state = {
    suite: null,
    thesis: null,
    pages: null,
    chapter: null,
    page: null,
    probe: null,
    runs: [],
    ch: null,
    pageKey: null,
    mode: "suite",
    busy: false
  };

  function setStatus(msg, ok) {
    const st = document.getElementById("li-status");
    if (!st) return;
    st.textContent = msg;
    st.className = "li-status" + (ok === true ? " ok" : ok === false ? " bad" : "");
  }

  function emitFocus(detail) {
    try {
      window.dispatchEvent(new CustomEvent("gaia:lithium-focus", { detail: detail || {} }));
      window.dispatchEvent(new CustomEvent("gaia:tideglass-focus", { detail: Object.assign({ source: "lithium" }, detail || {}) }));
    } catch (_) {}
  }

  async function postRun(lab, kind, result) {
    const body = {
      lab,
      kind,
      source: "lithium-lab",
      interaction: "human",
      params_json: JSON.stringify({ suite: "LiTHIUM", chapter: state.ch, page: state.pageKey, mode: state.mode }),
      result_json: JSON.stringify(result || { score: 1 })
    };
    const r = await fetch("/api/experiments/runs", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j || j.ok === false) throw new Error((j && (j.why || j.error)) || "http-" + r.status);
    return j;
  }

  function chapterIds() {
    return (state.thesis && state.thesis.chapters ? state.thesis.chapters : [])
      .filter((c) => c.present)
      .map((c) => c.id)
      .concat(["enzyme"]);
  }

  async function loadChapter(id) {
    if (state.busy) return;
    state.busy = true;
    state.ch = id;
    state.mode = "thesis";
    setStatus("loading thesis " + id + "…", null);
    try {
      const j = await fetch("/api/lithium/thesis?ch=" + encodeURIComponent(id), { cache: "no-store" }).then((r) => r.json());
      if (!j || !j.ok) throw new Error((j && j.why) || "chapter miss");
      state.chapter = j;
      state.page = null;
      paint();
      animatePanel();
      location.hash = "thesis-" + id;
      emitFocus({ chapter: id, title: j.title, species: "thesis", skin: "sporePrint", cell: id });
      setStatus("thesis · " + (j.title || id) + " · " + (j.words || 0) + " words", true);
      await postRun("lithium-thesis", "thesis-dwell", { ch: id, title: j.title, words: j.words });
      await loadRuns();
    } catch (e) {
      setStatus("thesis miss · " + String(e.message || e), false);
    } finally {
      state.busy = false;
    }
  }

  async function loadPage(kind, id) {
    if (state.busy) return;
    state.busy = true;
    state.pageKey = kind + ":" + id;
    state.mode = kind === "methodology" ? "method" : "science";
    setStatus("loading " + kind + " " + id + "…", null);
    try {
      const j = await fetch("/api/lithium/pages?kind=" + encodeURIComponent(kind) + "&id=" + encodeURIComponent(id), { cache: "no-store" }).then((r) => r.json());
      if (!j || !j.ok) throw new Error((j && j.why) || "page miss");
      state.page = j;
      state.chapter = null;
      paint();
      animatePanel();
      location.hash = "page-" + kind + "-" + id;
      emitFocus({ page: id, kind, title: j.title, species: kind, skin: "sporePrint", cell: id });
      setStatus(kind + " · " + (j.title || id) + " · " + (j.words || 0) + " words", true);
      await postRun("lithium-pages", "page-dwell", { kind, id, title: j.title, words: j.words });
      await loadRuns();
    } catch (e) {
      setStatus("page miss · " + String(e.message || e), false);
    } finally {
      state.busy = false;
    }
  }

  function animatePanel() {
    const box = document.getElementById("li-chapter");
    if (!box) return;
    box.classList.remove("li-in");
    void box.offsetWidth;
    box.classList.add("li-in");
  }

  function stepChapter(dir) {
    const ids = chapterIds();
    if (!ids.length) return;
    let i = ids.indexOf(state.ch);
    if (i < 0) i = dir > 0 ? -1 : 0;
    i = (i + dir + ids.length) % ids.length;
    loadChapter(ids[i]);
  }

  function paintBodyHtml(j) {
    if (!j) return "<p class='muted'>Pick a living page.</p>";
    return (
      "<article class='li-chapter-body'><header><h3>" +
      esc(j.title) +
      "</h3><p class='muted'>" +
      esc(j.description || "") +
      " · " +
      esc(j.words) +
      " words" +
      (state.mode === "thesis"
        ? " · <button type='button' class='li-btn' data-li='prev'>prev</button> <button type='button' class='li-btn' data-li='next'>next</button>"
        : "") +
      (j.crown ? " · <a class='li-btn' href='" + esc(j.crown) + "' rel='noopener'>crown</a>" : "") +
      "</p></header><div class='li-md'>" +
      (j.html || "") +
      "</div></article>"
    );
  }

  async function loadRuns() {
    try {
      const packs = await Promise.all(
        LABS.map((lab) =>
          fetch("/api/experiments/runs?limit=16&lab=" + encodeURIComponent(lab), { cache: "no-store" })
            .then((r) => r.json())
            .catch(() => ({ runs: [] }))
        )
      );
      const all = [].concat(...packs.map((p) => (p && p.runs) || []));
      const seen = new Set();
      state.runs = all.filter((r) => {
        const id = String((r && r.id) || "");
        if (!id || seen.has(id)) return false;
        seen.add(id);
        return true;
      });
      const tb = document.getElementById("li-runs");
      if (!tb) return;
      tb.innerHTML = state.runs.length
        ? state.runs
            .slice(0, 16)
            .map(
              (r) =>
                "<tr><td><code>" +
                esc(String(r.id || "").slice(0, 28)) +
                "</code></td><td>" +
                esc(r.kind) +
                "</td><td>" +
                esc(r.lab) +
                "</td><td>" +
                esc(r.gate || "—") +
                "</td><td>" +
                esc(r.ts || "") +
                "</td></tr>"
            )
            .join("")
        : "<tr><td colspan='5' class='muted'>no LiTHIUM ledger rows yet</td></tr>";
    } catch (_) {}
  }

  function chipRail(rows, attr, active) {
    return (rows || [])
      .map((c) => {
        const on = active === c.id ? " on" : "";
        const miss = c.present === false ? " miss" : "";
        return `<button type="button" class="li-ch${on}${miss}" ${attr}="${esc(c.id)}" ${c.present === false ? "disabled" : ""}>${esc(c.title || c.id)}</button>`;
      })
      .join("");
  }

  function springsPanel() {
    const by = (state.probe && state.probe.by_spring) || {};
    const keys = Object.keys(by).sort();
    if (!keys.length) return "<p class='muted'>Spring probe empty — run spring_surface_probe.</p>";
    return (
      "<div class='li-grid'>" +
      keys
        .map((k) => {
          const s = by[k];
          return (
            "<article class='li-comp'><h3>" +
            esc(k) +
            " <em>" +
            esc(s.method_count || 0) +
            "</em></h3><p>" +
            esc(((s.methods || []).slice(0, 4) || []).join(" · ") || "—") +
            "</p></article>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function suitePanel() {
    const pkgs = (state.suite && state.suite.packages) || [];
    return (
      "<div class='li-grid'>" +
      pkgs
        .map(
          (p) =>
            `<article class="li-comp"><h3>${esc(p.id)} <em>${esc(p.status)}</em></h3><p>${esc(p.objective || "")}</p><button type="button" class="li-btn" data-li-pkg="${esc(p.id)}">stamp package</button></article>`
        )
        .join("") +
      "</div>"
    );
  }

  function thesisPanel() {
    const chapters = (state.thesis && state.thesis.chapters) || [];
    return (
      "<div class='li-chapters'>" +
      chipRail(chapters, "data-ch", state.ch) +
      `<button type="button" class="li-ch hot${state.ch === "enzyme" ? " on" : ""}" data-ch="enzyme">P≠NP enzyme methodology</button>` +
      "</div><div id='li-chapter' class='li-chapter'>" +
      paintBodyHtml(state.chapter) +
      "</div>"
    );
  }

  function pageChip(c, kind, active) {
    const on = active === c.id ? " on" : "";
    const miss = c.present === false ? " miss" : "";
    return `<button type="button" class="li-ch${on}${miss}" data-page-kind="${esc(kind)}" data-page-id="${esc(c.id)}" ${c.present === false ? "disabled" : ""}>${esc(c.title || c.id)}</button>`;
  }

  function pagesPanel(kind) {
    const featured = kind === "methodology" ? (state.pages && state.pages.methodology) || [] : (state.pages && state.pages.science) || [];
    const all = kind === "methodology"
      ? ((state.pages && state.pages.all && state.pages.all.methodology) || [])
      : ((state.pages && state.pages.all && state.pages.all.science) || []);
    const featIds = new Set(featured.map((c) => c.id));
    const rest = all.filter((c) => !featIds.has(c.id));
    const active = state.pageKey && state.pageKey.startsWith(kind + ":") ? state.pageKey.split(":")[1] : null;
    const page = state.page;
    const reading = page && page.html ? page.html : "<p class='muted'>Choose a paper.</p>";
    const context = page
      ? "<b>" + esc(page.title || kind) + "</b><p>" + esc(page.description || "") + "</p><p>" + esc(page.words || 0) + " words</p>" +
        (page.crown ? "<a class='li-btn' href='" + esc(page.crown) + "' rel='noopener'>crown</a>" : "")
      : "<b>" + esc(kind) + "</b><p>Choose a paper. The wide panel is the read.</p>";
    return (
      "<div class='li-phi'>" +
      "<nav class='li-side' aria-label='" + esc(kind) + "'><div class='li-chapters'>" +
      featured.map((c) => pageChip(c, kind, active)).join("") +
      (rest.length
        ? `<details class="li-more"><summary>all ${kind} · ${rest.length} more</summary><div class="li-chapters">${rest.map((c) => pageChip(c, kind, active)).join("")}</div></details>`
        : "") +
      "</div></nav><article id='li-chapter' class='li-chapter li-read'><div class='li-md'>" +
      reading +
      "</div></article><aside class='li-context'>" +
      context +
      "</aside></div>"
    );
  }

  function paint() {
    const el = host();
    const s = state.suite || {};
    const working = s.working || {};
    const probe = state.probe || {};
    let body = suitePanel();
    if (state.mode === "thesis") body = thesisPanel();
    else if (state.mode === "science") body = pagesPanel("science");
    else if (state.mode === "method") body = pagesPanel("methodology");
    else if (state.mode === "springs") body = springsPanel();

    el.innerHTML = `
<section class="li-card li-live" data-law="${esc(LAW)}" data-mode="${esc(state.mode)}">
  <p class="li-kicker">LiTHIUM · REDOX · sporePrint LIVING</p>
  <h2>Applied scientific suite</h2>
  <p class="li-lead">${esc(LAW)}. Thesis, science, and methodology pages dwell as ledger runs.</p>
  <p class="li-meta">
    <span class="li-pill hot">pkgs ${(s.packages || []).length}</span>
    <span class="li-pill">bio ${working.bioinformatics ? "live" : "—"}</span>
    <span class="li-pill">thesis ${(state.thesis && state.thesis.n) || "—"}</span>
    <span class="li-pill">science ${(state.pages && state.pages.n_science) || ((state.pages && state.pages.science) || []).length}</span>
    <span class="li-pill">method ${(state.pages && state.pages.n_methodology) || ((state.pages && state.pages.methodology) || []).length}</span>
    <span class="li-pill">springs ${probe.spring_count || "—"}</span>
  </p>
  <div class="li-modes">${MODES.map((m) => `<button type="button" class="li-mode${state.mode === m.id ? " on" : ""}" data-mode="${m.id}">${m.label}</button>`).join("")}</div>
  <div class="li-cta">
    <a class="li-btn hot" href="/api/lithium">suite</a>
    <a class="li-btn" href="/api/lithium/thesis">thesis</a>
    <a class="li-btn" href="/api/lithium/pages">pages</a>
    <a class="li-btn" href="/enzyme">enzyme</a>
    <a class="li-btn" href="/experiments">desk</a>
    <a class="li-btn" href="#redox">redox</a>
    <button type="button" class="li-btn" data-li="stamp-suite">stamp suite</button>
  </div>
  <p class="li-status" id="li-status">ready</p>
  <div class="li-panel">${body}</div>
  <h3 class="li-runs-h">Ledger · LiTHIUM runs</h3>
  <div class="exp-table-wrap"><table class="exp-table"><thead><tr><th>run</th><th>kind</th><th>lab</th><th>gate</th><th>ts</th></tr></thead><tbody id="li-runs"></tbody></table></div>
</section>`;

    el.querySelectorAll("[data-mode]").forEach((b) =>
      b.addEventListener("click", () => {
        state.mode = b.getAttribute("data-mode") || "suite";
        paint();
        loadRuns();
      })
    );
    el.querySelectorAll("[data-ch]").forEach((btn) => btn.addEventListener("click", () => loadChapter(btn.getAttribute("data-ch"))));
    el.querySelectorAll("[data-page-id]").forEach((btn) =>
      btn.addEventListener("click", () => loadPage(btn.getAttribute("data-page-kind"), btn.getAttribute("data-page-id")))
    );
    el.querySelector('[data-li="prev"]')?.addEventListener("click", () => stepChapter(-1));
    el.querySelector('[data-li="next"]')?.addEventListener("click", () => stepChapter(1));
    el.querySelectorAll("[data-li-pkg]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        try {
          const id = btn.getAttribute("data-li-pkg");
          const j = await postRun("lithium-" + id, "package-dwell", { package: id });
          setStatus("stamped · " + (j.id || id), true);
          await loadRuns();
        } catch (e) {
          setStatus(String(e.message || e), false);
        }
      })
    );
    el.querySelector('[data-li="stamp-suite"]')?.addEventListener("click", async () => {
      try {
        const j = await postRun("lithium-suite", "suite-dwell", { packages: ((s && s.packages) || []).length });
        setStatus("suite stamped · " + (j.id || "?"), true);
        await loadRuns();
      } catch (e) {
        setStatus(String(e.message || e), false);
      }
    });
  }

  async function boot() {
    paint();
    try {
      register("lithium-lab", { rna: true, v: 4, kind: "petal", suite: "LiTHIUM" });
    } catch (_) {}
    window.addEventListener("keydown", (ev) => {
      if (!document.getElementById("lithium-lab")) return;
      const tag = (ev.target && ev.target.tagName) || "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (ev.key === "n" || ev.key === "N") stepChapter(1);
      if (ev.key === "p" || ev.key === "P") stepChapter(-1);
    });
    try {
      const [suite, thesis, pages, probe] = await Promise.all([
        fetch("/api/lithium", { cache: "no-store" }).then((r) => r.json()),
        fetch("/api/lithium/thesis", { cache: "no-store" }).then((r) => r.json()),
        fetch("/api/lithium/pages", { cache: "no-store" }).then((r) => r.json()),
        fetch("/data/gut/spring-surface-probe.json", { cache: "no-store" })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null)
      ]);
      state.suite = suite;
      state.thesis = thesis;
      state.pages = pages;
      state.probe = probe;
      paint();
      setStatus(
        "LiTHIUM live · pkgs " +
          ((suite && suite.packages && suite.packages.length) || 0) +
          " · thesis " +
          ((thesis && thesis.n) || 0) +
          " · science " +
          ((pages && pages.science && pages.science.length) || 0),
        true
      );
      await loadRuns();
      const h = location.hash || "";
      if (h.startsWith("#thesis-")) await loadChapter(h.slice(8));
      else if (h.startsWith("#page-")) {
        const rest = h.slice(6);
        const i = rest.indexOf("-");
        if (i > 0) await loadPage(rest.slice(0, i), rest.slice(i + 1));
      }
    } catch (e) {
      setStatus("boot miss · " + String(e.message || e), false);
    }
  }

  if (!document.getElementById("lithium-lab-css")) {
    const css = document.createElement("style");
    css.id = "lithium-lab-css";
    css.textContent = `.li-more{margin:10px 0 0;color:#9a958d}.li-more summary{cursor:pointer;color:#7dd3a0;font:600 12px/1.4 system-ui,sans-serif}.li-more .li-chapters{margin-top:8px}`;
    document.head.appendChild(css);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  try {
    register("lithium-lab", { rna: true, v: 4, kind: "petal" });
  } catch (_) {}
})();
