/* MEITOU protein · emitted from RNA petals/signal-button.ts · do not hand-edit */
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

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/signal-button.ts
  var boot = () => {
  };
  (function() {
    let countEl = document.getElementById("nft-count-display");
    if (countEl) {
      fetch("https://git.primals.eco/nft-count", { cache: "no-store" }).then(function(r) {
        return r.json();
      }).then(function(d) {
        if (d.count > 0) countEl.textContent = d.count;
      }).catch(function() {
      });
    }
    let btn = document.getElementById("nft-btn");
    if (!btn) return;
    let fill = document.getElementById("nft-fill"), counter = document.getElementById("nft-counter"), result = document.getElementById("nft-result"), receipt = document.getElementById("nft-receipt"), nameInput = document.getElementById("nft-name"), events = [], startTime = Date.now(), needed = 30, pressed = false;
    function addEvent(t, v) {
      if (pressed) return;
      events.push({ t, v, ts: Date.now() - startTime });
      let pct = Math.min(100, events.length / needed * 100);
      fill.style.width = pct + "%";
      counter.textContent = events.length + " entropy events";
      if (events.length >= needed && !btn.disabled) return;
      if (events.length >= needed) {
        btn.disabled = false;
        btn.style.background = "#cc0000";
        btn.style.borderColor = "#ff3333";
        btn.style.color = "#fff";
        btn.style.cursor = "pointer";
        btn.innerHTML = "PRESS<br>THE<br>BUTTON";
        btn.onmouseenter = function() {
          btn.style.background = "#ff0000";
          btn.style.boxShadow = "0 0 60px rgba(255,0,0,0.5)";
          btn.style.transform = "scale(1.05)";
        };
        btn.onmouseleave = function() {
          btn.style.background = "#cc0000";
          btn.style.boxShadow = "none";
          btn.style.transform = "";
        };
      }
    }
    document.addEventListener("mousemove", function(e) {
      addEvent("m", e.clientX ^ e.clientY);
    });
    document.addEventListener("keydown", function(e) {
      addEvent("k", e.keyCode || 0);
    });
    document.addEventListener("scroll", function() {
      addEvent("s", window.scrollY);
    });
    btn.addEventListener("click", function() {
      if (btn.disabled || pressed) return;
      pressed = true;
      btn.style.background = "#663300";
      btn.style.borderColor = "#884400";
      btn.style.color = "#ffaa00";
      btn.style.cursor = "wait";
      btn.innerHTML = "fermenting...";
      let payload = JSON.stringify({
        name: nameInput && nameInput.value.trim() || "anonymous artisan",
        events: events.length,
        entropy: events.map(function(e) {
          return e.v;
        }).join(","),
        duration: Date.now() - startTime,
        source: window.location.hostname
      });
      fetch("https://git.primals.eco/contribute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload
      }).then(function(r) {
        return r.text();
      }).then(function(html) {
        let m = html.match(/<pre[^>]*>([\s\S]*?)<\/pre>/);
        if (m) {
          receipt.textContent = m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
        } else {
          receipt.textContent = html.replace(/<[^>]+>/g, "");
        }
        result.style.display = "block";
        btn.innerHTML = "\u2713";
        btn.style.background = "#1a4a1a";
        btn.style.borderColor = "#3fb950";
        btn.style.color = "#3fb950";
      }).catch(function(e) {
        receipt.textContent = "Connection to provenance trio failed: " + e.message + "\nTry pressing THE BUTTON directly at https://git.primals.eco/contribute";
        result.style.display = "block";
        btn.innerHTML = "retry?";
        btn.style.background = "#cc0000";
        pressed = false;
      });
    });
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("signal-button", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
