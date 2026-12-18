/* MEITOU protein · emitted from RNA petals/campfire-stories.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // src/types/common.ts
  var STACK_LAW = "crown:github.io>HEAD:hud+footprint+numinous>BODY:nestgate~primals";

  // src/petals/campfire-stories.ts
  function living(path2) {
    const p = String(path2 || "").toLowerCase();
    if (!p || p === "/") return "the door";
    if (p.indexOf("corona") >= 0) return "the corona";
    if (p.indexOf("neuronod") >= 0 || p.indexOf("/gut") >= 0) return "the gut";
    if (p.indexOf("chipmunk") >= 0) return "chipmunk";
    if (p.indexOf("berry") >= 0 || p.indexOf("nightbox") >= 0) return "berry";
    if (p.indexOf("campfire") >= 0) return "the fire";
    if (p.indexOf("spore") >= 0 || p.indexOf("cogen") >= 0) return "the crown";
    if (p.indexOf("detroit") >= 0) return "the left hand";
    if (p.indexOf("tuebor") >= 0 || p.indexOf("library") >= 0) return "the right hand";
    if (p.indexOf("nestgate") >= 0) return "the body";
    if (p.indexOf("right-foot") >= 0) return "the left foot";
    if (p.indexOf("footprint") >= 0 || p.indexOf("orrery") >= 0) return "the right foot";
    if (p.indexOf("/senses") >= 0 || p.indexOf("hud") >= 0) return "the face";
    if (p.indexOf("water") >= 0) return "water";
    if (p.indexOf("rain") >= 0) return "rain";
    if (p.indexOf("skunky") >= 0) return "skunky";
    if (p.indexOf("play") >= 0) return "play";
    const tail = p.split("/").filter(Boolean).pop() || "the path";
    return tail.replace(/\.(json|js|html)$/, "").replace(/[-_]/g, " ");
  }
  function seatsOf(paths) {
    const out = [];
    (paths || []).forEach((path2) => {
      const seat = living(path2);
      if (out.indexOf(seat) < 0) out.push(seat);
    });
    return out.slice(0, 3);
  }
  function card(t) {
    const seats = seatsOf(t.paths);
    const trail = seats.join(" \u2192 ") || "the fire";
    const ret = t.returns ? ` \xB7 returned ${t.returns}` : "";
    return `<div class="sn-box" data-seat="${trail}"><b>${t.archetype || "traveler"}</b> \xB7 ${t.where || "WAN"}${ret}<div>${trail}</div></div>`;
  }
  function entryCss() {
    if (document.getElementById("cf-entry-css")) return;
    const s = document.createElement("style");
    s.id = "cf-entry-css";
    s.textContent = [
      "html:has(#sn-campfire.cf-entry){--mesh-side:min(220px,calc(100vw / 5.236))}",
      "#sn-campfire.cf-entry{position:fixed;z-index:40;top:8px;bottom:52px;left:8px;right:auto;width:var(--mesh-side);max-width:var(--mesh-side);max-height:none;overflow:auto;display:flex;flex-direction:column;gap:6px;margin:0;padding:8px 10px;box-sizing:border-box;border:1px solid #5aad7266;border-radius:12px;background:#071018f2;color:#e0dcd6;font:12px/1.35 ui-monospace,monospace}",
      "html:has(#sn-campfire.cf-entry) body{padding-left:calc(var(--mesh-side) + 20px);box-sizing:border-box}",
      "#sn-campfire.cf-entry .cf-head{display:flex;flex-direction:column;align-items:flex-start;flex-wrap:nowrap;gap:4px}",
      "#sn-campfire.cf-entry .cf-head b{color:#d4a574}",
      "#sn-campfire.cf-entry .cf-sit{color:#fde68a}",
      "#sn-campfire.cf-entry .cf-story{margin:0}",
      "#sn-campfire.cf-entry .cf-quiet{color:#8a857e}",
      "#sn-campfire.cf-entry .cf-body{display:flex;flex-direction:column;align-items:stretch;gap:4px;min-width:0}",
      "#sn-campfire.cf-entry .cf-body p,#sn-campfire.cf-entry .sn-box,#sn-campfire.cf-entry .sn-pill{display:block;margin:0;max-width:100%;overflow-wrap:anywhere}",
      "#cf-ember{position:fixed;z-index:45;left:0;top:0;width:9px;height:9px;margin:-4px 0 0 -4px;border-radius:50%;background:#f0883e;box-shadow:0 0 8px #f0883e;pointer-events:none}",
      "@media(max-width:720px){#sn-campfire.cf-entry{width:var(--mesh-side);max-width:var(--mesh-side)}}"
    ].join("");
    document.head.appendChild(s);
  }
  function seatName(hit) {
    const node = hit && hit.closest ? hit.closest("[id^='vl-joint-'], [data-who], [data-zone], a[href], button") : null;
    if (!node) return "the fire";
    const named = node.getAttribute("data-seat") || node.getAttribute("aria-label") || node.getAttribute("data-who") || node.getAttribute("data-zone") || (node.id || "").replace("vl-joint-", "");
    if (named) return named.indexOf("/") >= 0 ? living(named) : named;
    const raw = (node.textContent || "the fire").trim().slice(0, 80);
    return raw.indexOf("/") >= 0 ? living(raw) : raw.slice(0, 32);
  }
  function follow(el) {
    if (document.documentElement.dataset.cfFollow === "1") return;
    document.documentElement.dataset.cfFollow = "1";
    const ember = document.createElement("i");
    ember.id = "cf-ember";
    ember.setAttribute("aria-hidden", "true");
    document.body.appendChild(ember);
    let x = window.innerWidth / 2;
    let y = 72;
    let tx = x;
    let ty = y;
    document.addEventListener("pointermove", (ev) => {
      tx = ev.clientX;
      ty = ev.clientY;
      const sit = el.querySelector(".cf-sit");
      const under = document.elementFromPoint(ev.clientX, ev.clientY);
      if (sit) sit.textContent = "you \xB7 " + seatName(under);
    }, { passive: true });
    const step = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      ember.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function mount(el) {
    if (!el) return;
    entryCss();
    el.classList.add("cf-entry");
    el.dataset.entry = "human";
    el.innerHTML = '<div class="cf-head"><b>CAMPFIRE</b> <span class="cf-sit">you \xB7 the fire</span></div><p class="cf-story cf-quiet">the old fire is the door. the coal stays on this page.</p><div class="cf-body"></div>';
    follow(el);
    const here = location.pathname || "/";
    const hud = (location.hostname || "").indexOf("github.io") >= 0 ? "https://hud.primals.eco" : "";
    Promise.all([
      fetch(hud + "/api/campfire", { cache: "no-store", mode: "cors" }).then((r) => r.ok ? r.json() : {}).catch(() => ({})),
      fetch(hud + "/api/shadow", { cache: "no-store", mode: "cors" }).then((r) => r.ok ? r.json() : {}).catch(() => ({}))
    ]).then(([c, sh]) => {
      const story = ((c.stories || [])[0] || {}).story || "";
      const now = c.now && typeof c.now.humans === "number" ? c.now.humans : null;
      const then = c.then && typeof c.then.humans === "number" ? c.then.humans : null;
      const era = [c.era, c.predates ? "predates " + c.predates : ""].filter(Boolean).join(" \xB7 ");
      const you = ((sh.pins || []).find((p) => p.you) || {}).cc || "";
      const near = (c.nearby || []).map((n) => {
        const mine = you && n.where === you;
        return `<span class="sn-pill"${mine ? ' style="border-color:#4ade80"' : ""}>${mine ? "you \xB7 " : ""}${n.where} \xB7 ${n.n}</span>`;
      }).join(" ");
      const walked = (c.paths || []).find((p) => p.why === here) || (c.paths || [])[0] || {};
      const head = el.querySelector(".cf-head b");
      if (head) head.textContent = now === null ? "CAMPFIRE" : "CAMPFIRE \xB7 NOW " + now;
      const line = el.querySelector(".cf-story");
      if (line) {
        line.classList.remove("cf-quiet");
        line.textContent = story || "the WAN count is quiet";
        if (era) line.title = era;
      }
      const body = el.querySelector(".cf-body");
      if (!body) return;
      const walkedLine = walked.why ? `<p data-seat="${living(walked.why)}">${walked.humans || 0} humans have walked ${living(walked.why)}</p>` : "";
      const thenLine = then === null ? "" : `<p class="cf-quiet">then ${then} sat here \xB7 the membrane keeps the path, not the name</p>`;
      body.innerHTML = walkedLine + `<div>${near}</div>` + (c.stories || []).slice(1).map((s) => `<p>${s.story || ""}</p>`).join("") + (c.travelers || []).slice(0, 8).map(card).join("") + thenLine;
    });
  }
  function boot() {
    const h = (location.hostname || "").toLowerCase();
    const mesh = h.endsWith("primals.eco") || h.endsWith("nestgate.io") || h.endsWith("github.io") || h.startsWith("hud.");
    if (!mesh && !document.getElementById("sn-campfire")) return;
    const skin = window.GaiaCampfireSkin;
    skin?.ensure?.();
    let el = document.getElementById("sn-campfire");
    if (!el) {
      el = document.createElement("div");
      el.id = "sn-campfire";
      document.body.appendChild(el);
    }
    mount(el);
  }
  var api = {
    v: 2,
    rna: true,
    mount,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaCampfire"
  };
  register("campfire-stories", api);
  window.GaiaCampfire = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  var hostName = (location.hostname || "").toLowerCase();
  var path = location.pathname || "";
  if (hostName === "hud.primals.eco" && (path === "/" || /^\/senses\/?$/.test(path)) && !document.querySelector('script[src*="hud-vitruvian-live.js?v=foot12"]')) {
    const cross = document.createElement("script");
    cross.src = "/static/js/redox/emitted/hud-vitruvian-live.js?v=foot12";
    cross.onload = () => {
      try {
        window.GaiaVitruvianLive?.mount?.();
      } catch {
      }
    };
    (document.head || document.documentElement).appendChild(cross);
  }
})();
