/* MEITOU protein · emitted from RNA petals/pnp-enzyme-lab.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/pnp-enzyme-lab.ts
  (() => {
    function register2(id, api2) {
      const w = window;
      if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
      api2.rna = true;
      api2.emit = true;
      return w.GaiaAmalgam.register(id, api2);
    }
    const LAW = "eat our own thesis \xB7 nest instantiates generation\u2260verification \xB7 crown orbits living face";
    const CROWN = "https://protokarya.github.io/sporePrint/methodology/p-np-enzyme-thesis/";
    const STAMP = "/data/gut/pnp-enzyme-thesis.json";
    const DOGFOOD = "/data/gut/pnp-enzyme-dogfood.json";
    const LABS = [
      "pnp-enzyme",
      "pnp-enzyme-dogfood",
      "pnp-enzyme-asymmetry",
      "pnp-enzyme-genome",
      "pnp-enzyme-ai-compiler",
      "pnp-enzyme-alphafold",
      "pnp-enzyme-landauer"
    ];
    let stamp = null;
    let dogfood = null;
    const state = { runs: [], busy: false };
    function esc(s) {
      return String(s == null ? "" : s).replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
      );
    }
    function host() {
      let el = document.getElementById("pnp-enzyme-lab");
      if (!el) {
        el = document.createElement("div");
        el.id = "pnp-enzyme-lab";
        el.setAttribute("data-petal", "pnp-enzyme-lab");
        const shell = document.querySelector(".exp-shell") || document.querySelector("main") || document.body;
        shell.insertBefore(el, shell.firstChild);
      }
      return el;
    }
    function setStatus(msg, ok) {
      const st = document.getElementById("pnp-status");
      if (!st) return;
      st.textContent = msg;
      st.className = "pnp-status" + (ok === true ? " ok" : ok === false ? " bad" : "");
    }
    async function postRun(lab, kind, result) {
      const body = {
        lab,
        kind,
        source: "pnp-enzyme-lab",
        interaction: "human",
        params_json: JSON.stringify({ thesis: "p-np-enzyme", crown: CROWN, lab }),
        result_json: JSON.stringify(result || { score: 1, opened: true })
      };
      const r = await fetch("/api/experiments/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body)
      });
      let j = null;
      try {
        j = await r.json();
      } catch (_) {
      }
      if (!r.ok || !j || j.ok === false) {
        throw new Error(j && (j.why || j.error) || "http-" + r.status);
      }
      return j;
    }
    function signalRuns() {
      return (state.runs || []).filter((r) => {
        const kind = String(r.kind || "");
        if (/^(page-open|ui-click|interaction)$/i.test(kind)) return false;
        return true;
      });
    }
    function paintRuns() {
      const tb = document.getElementById("pnp-runs");
      if (!tb) return;
      const rows = signalRuns().slice(0, 16);
      if (!rows.length) {
        tb.innerHTML = '<tr><td colspan="5" class="muted">no ledger rows yet \u2014 stamp a claim</td></tr>';
        return;
      }
      tb.innerHTML = rows.map(
        (r) => `<tr><td><code>${esc((r.id || "").slice(0, 28))}</code></td><td>${esc(r.kind)}</td><td>${esc(r.lab)}</td><td>${esc(r.gate || "\u2014")}</td><td>${esc(r.ts || "")}</td></tr>`
      ).join("");
    }
    async function loadRuns() {
      try {
        const packs = await Promise.all(
          LABS.map(
            (lab) => fetch("/api/experiments/runs?limit=30&lab=" + encodeURIComponent(lab), { cache: "no-store" }).then((r) => r.json()).catch(() => ({ runs: [] }))
          )
        );
        const all = [].concat(...packs.map((p) => p && p.runs || []));
        const seen = /* @__PURE__ */ new Set();
        state.runs = all.filter((r) => {
          const id = String(r && r.id || "");
          if (!id || seen.has(id)) return false;
          seen.add(id);
          return true;
        }).sort((a, b) => String(b.ts || "").localeCompare(String(a.ts || "")));
        paintRuns();
      } catch (e) {
        setStatus("ledger miss \xB7 " + String(e && e.message ? e.message : e), false);
      }
    }
    async function onStamp(btn) {
      if (state.busy) return;
      const lab = btn.getAttribute("data-pnp-run");
      const label = btn.getAttribute("data-label") || lab;
      state.busy = true;
      btn.disabled = true;
      setStatus("stamping " + label + "\u2026", null);
      try {
        const j = await postRun(lab, "dogfood-stamp", {
          score: 1,
          label,
          counts: dogfood && dogfood.counts || {},
          asymmetry: dogfood && dogfood.asymmetry || {}
        });
        setStatus("stamped \xB7 " + (j.id || "?") + " \xB7 gate=" + (j.gate || "?"), true);
        await loadRuns();
      } catch (e) {
        setStatus("stamp miss \xB7 " + String(e && e.message ? e.message : e), false);
      } finally {
        btn.disabled = false;
        state.busy = false;
      }
    }
    function paint(el) {
      const th = stamp && stamp.thesis || {};
      const domains = stamp && stamp.domains || [];
      const df = dogfood || {};
      const counts = df.counts || {};
      const asym = df.asymmetry || {};
      const gens = df.generators || [];
      const vers = df.verifiers || [];
      const claims = df.claims || domains;
      el.innerHTML = `

      <section class="pnp-card" data-law="${esc(LAW)}">

        <p class="pnp-kicker">P\u2260NP \xB7 ENZYME \xB7 DOGFOOD \xB7 CROWN</p>

        <h2>${esc(th.title || "Generation-Verification Asymmetry")}</h2>

        <p class="pnp-lead">${esc(stamp && stamp.law || LAW)}. Crown thesis is a snapshot; nest must keep the asymmetry runnable.</p>

        <p class="pnp-meta">

          <span class="pnp-pill hot">sources ${esc(counts.thesis_sources || 0)}/${esc(counts.thesis_sources_claimed || 4)}</span>

          <span class="pnp-pill">words ${esc(counts.thesis_words_max || "\u2014")}</span>

          <span class="pnp-pill">gen ${esc(counts.generators || 0)}</span>

          <span class="pnp-pill">verify ${esc(counts.verifiers || 0)}</span>

          <span class="pnp-pill">collapsed? ${esc(asym.collapsed === false ? "no" : "?")}</span>

        </p>

        <div class="pnp-cta">

          <a class="pnp-btn hot" data-pnp="crown" href="${esc(th.crown || CROWN)}" rel="noopener">crown thesis \u2197</a>

          <a class="pnp-btn" data-pnp="dogfood-api" href="/api/enzyme/dogfood">dogfood JSON</a>

          <a class="pnp-btn" href="/api/enzyme">thesis JSON</a>

          <a class="pnp-btn" href="/barracuda">barraCuda sibling</a>

          <a class="pnp-btn" href="/gps">GPS sibling</a>

          <button type="button" class="pnp-btn" data-pnp-run="pnp-enzyme-dogfood" data-label="stamp dogfood prove">stamp dogfood prove</button>

        </div>

        <p class="pnp-status" id="pnp-status">dogfood = nest generation\u2260verification proof</p>

        <section class="pnp-dogfood" id="dogfood">

          <p class="pnp-kicker">NEST DOGFOOD \xB7 ${esc(df.scanned_at || "scan")}</p>

          <p class="pnp-meta">${esc(df.law || LAW)}</p>

          <div class="pnp-grid">

            <article class="pnp-comp">

              <h3>generation <em>${esc(gens.filter((g) => g.present).length)}</em></h3>

              <p>AI / shaders / model diaspora invent candidates</p>

              <p class="pnp-meta">${gens.map((g) => esc(g.id) + "\xD7" + esc(g.n)).join(" \xB7 ") || "\u2014"}</p>

            </article>

            <article class="pnp-comp">

              <h3>verification <em>${esc(vers.filter((v) => v.present).length)}</em></h3>

              <p>compiler \xB7 ledger \xB7 dogfood stamps check</p>

              <p class="pnp-meta">${vers.map((v) => esc(v.id) + "\xD7" + esc(v.n)).join(" \xB7 ") || "\u2014"}</p>

            </article>

          </div>

        </section>

        <p class="pnp-meta">Claims \xB7 stamp living runs</p>

        <div class="pnp-grid">

          ${claims.map((c) => {
        const id = c.id || c.label;
        const lab = c.lab || "pnp-enzyme";
        return `<article class="pnp-comp" data-claim="${esc(id)}">

              <h3>${esc(c.label || id)} <em>${esc(c.status || "claim")}</em></h3>

              <p>${esc(c.say || "")}</p>

              <p class="pnp-meta"><code>${esc(lab)}</code></p>

              <div class="pnp-cta">

                <button type="button" class="pnp-btn" data-pnp-run="${esc(lab)}" data-label="stamp ${esc(id)}">stamp</button>

              </div>

            </article>`;
      }).join("")}

        </div>

        <h3 class="pnp-runs-h">Ledger \xB7 enzyme thesis runs</h3>

        <div class="exp-table-wrap"><table class="exp-table"><thead><tr>

          <th>run</th><th>kind</th><th>lab</th><th>gate</th><th>ts</th>

        </tr></thead><tbody id="pnp-runs"></tbody></table></div>

        <p class="pnp-foot">${esc(LAW)} \xB7 <a href="/api/enzyme/dogfood">dogfood</a> \xB7 <a href="${esc(CROWN)}">crown</a></p>

      </section>`;
      el.querySelectorAll("[data-pnp-run]").forEach((btn) => {
        btn.addEventListener("click", () => void onStamp(btn));
      });
      el.querySelectorAll("a[data-pnp]").forEach((a) => {
        a.addEventListener("click", () => {
          void postRun("pnp-enzyme", "thesis-open", {
            score: 1,
            target: a.getAttribute("data-pnp"),
            href: a.getAttribute("href")
          }).then((j) => setStatus("open stamped \xB7 " + (j.id || "?"), true)).catch((e) => setStatus("open miss \xB7 " + e.message, false));
        });
      });
      paintRuns();
    }
    async function load() {
      try {
        const r = await fetch(STAMP, { cache: "no-store" });
        if (r.ok) stamp = await r.json();
      } catch (_) {
      }
      try {
        const d = await fetch(DOGFOOD, { cache: "no-store" });
        if (d.ok) dogfood = await d.json();
      } catch (_) {
      }
      if (!stamp) {
        stamp = {
          law: LAW,
          thesis: { title: "Generation-Verification Asymmetry", crown: CROWN },
          domains: []
        };
      }
    }
    async function boot() {
      if (document.documentElement.dataset.pnpEnzymeBound === "1") return;
      document.documentElement.dataset.pnpEnzymeBound = "1";
      await load();
      paint(host());
      await loadRuns();
      try {
        const j = await postRun("pnp-enzyme-dogfood", "dogfood-scan-view", {
          score: 1,
          sources: dogfood && dogfood.counts && dogfood.counts.thesis_sources || 0,
          generators: dogfood && dogfood.counts && dogfood.counts.generators || 0,
          verifiers: dogfood && dogfood.counts && dogfood.counts.verifiers || 0
        });
        setStatus(
          "dogfood viewed \xB7 sources=" + (dogfood && dogfood.counts && dogfood.counts.thesis_sources || "?") + " \xB7 gen\u2260verify intact \xB7 id=" + (j.id || "?"),
          true
        );
        await loadRuns();
      } catch (_) {
      }
    }
    const css = document.createElement("style");
    css.id = "pnp-enzyme-css";
    css.textContent = `

#pnp-enzyme-lab{margin:0 0 18px}

.pnp-card{background:#120e0c;border:1px solid #3a2a22;border-radius:14px;padding:16px 18px;color:#e8e0d6}

.pnp-kicker{margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#e8a87c}

.pnp-card h2{margin:0 0 6px;color:#f7efe6;font-size:1.3rem}

.pnp-lead{margin:0 0 10px;color:#a89f93;max-width:58em;font-size:.95rem}

.pnp-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px;color:#a89f93;font-size:.85rem}

.pnp-pill{border:1px solid #4a382e;border-radius:999px;padding:2px 8px;font-size:11px;color:#d4b59a}

.pnp-pill.hot{border-color:#c47a4a;color:#f0c9a0}

.pnp-dogfood{background:#0c0908;border:1px solid #3a2a22;border-radius:12px;padding:12px;margin:0 0 14px}

.pnp-comp em{color:#f0c9a0;font-style:normal;font-size:.85rem;margin-left:6px}

.pnp-cta{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}

.pnp-btn{appearance:none;border:1px solid #4a382e;background:#0a0807;color:#e8a87c;border-radius:8px;padding:8px 12px;text-decoration:none;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer}

.pnp-btn.hot{background:#c47a4a;border-color:#c47a4a;color:#1a0e08}

.pnp-btn:disabled{opacity:.55;cursor:wait}

.pnp-status{margin:0 0 12px;color:#a89f93;font-size:.85rem}

.pnp-status.ok{color:#d4e8a0}

.pnp-status.bad{color:#f0a0a0}

.pnp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:0 0 14px}

.pnp-comp{background:#0c0908;border:1px solid #2a1e18;border-radius:10px;padding:12px}

.pnp-comp h3{margin:0 0 6px;color:#f7efe6;font-size:1rem}

.pnp-comp p{margin:0 0 8px;color:#a89f93;font-size:.85rem}

.pnp-runs-h{margin:0 0 8px;color:#e8a87c;font-size:.95rem}

.pnp-foot{margin:10px 0 0;color:#6b5e54;font-size:12px}

.pnp-foot a{color:#e8a87c}`;
    if (!document.getElementById("pnp-enzyme-css")) document.head.appendChild(css);
    const api = { v: 1, rna: true, boot, load, postRun, loadRuns, law: LAW, legacyGlobal: "GaiaPnpEnzyme" };
    register2("pnp-enzyme-lab", api);
    window.GaiaPnpEnzyme = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
    else void boot();
  })();
  try {
    register("pnp-enzyme-lab", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
