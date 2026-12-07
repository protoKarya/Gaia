/* MEITOU protein · emitted from RNA petals/berry-help.ts · do not hand-edit */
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

  // src/petals/berry-help.ts
  var boot = () => {
  };
  (function() {
    if (window._berryHelp) return;
    window._berryHelp = true;
    let PAGE_HELP = {
      "/": {
        greeting: "you're on the HUD \u2014 the main observation surface. everything lives here.",
        tips: [
          "the nav ring at top connects all 49+ pages",
          "scroll down \u2014 the chipmunk has things to show you",
          "the data feeds update as the organism grows",
          "try /water.html for a gentler start"
        ]
      },
      "/water.html": {
        greeting: "the watering hole. the lazy river. everything flows through here.",
        tips: [
          "just scroll. the river carries you.",
          "each section is a different depth",
          "links glow when they lead somewhere alive"
        ]
      },
      "/trail.html": {
        greeting: "the trail \u2014 all 539 papers in order. it's a long walk.",
        tips: [
          "start anywhere. they're numbered but you don't need to go in order",
          "each paper links to the next",
          "the search works \u2014 try a keyword"
        ]
      },
      "/nest.html": {
        greeting: "the Klein gate. inside IS outside here. it folds.",
        tips: [
          "this is nestgate.io rendered inside the HUD",
          "the fold means: you looking at it IS it looking at you",
          "try the navigation \u2014 each face shows different data"
        ]
      },
      "/springs": {
        greeting: "springs \u2014 the living water. what's active right now.",
        tips: [
          "each spring is a running process or live data source",
          "green = alive. dim = sleeping. red = needs attention",
          "springs feed into the feeds which feed into the HUD"
        ]
      },
      "/nightbox.html": {
        greeting: "the nightbox \u2014 leave a message. Berry reads everything.",
        tips: [
          "type anything. a question. a thought. your name. nothing.",
          "every message goes into the nightbox feed",
          "Berry sorts them: dead nerve? bug? human reaching out?"
        ]
      },
      "/easel.html": {
        greeting: "the easel \u2014 watch the chipmunk paint.",
        tips: [
          "the visualizations are generated from live data",
          "some are interactive \u2014 try clicking or hovering",
          "the Klein bottle, the membrane, the cosmic view"
        ]
      }
    };
    let GENERIC_HELP = {
      greeting: "Berry's here. you pressed the button \u2014 what can't you see?",
      tips: [
        "try the nav ring at the top \u2014 it connects everything",
        "/ takes you to the main HUD",
        "/water.html is the gentlest entrance",
        "/trail.html walks you through all 539 papers",
        "/nightbox.html lets you leave a message"
      ]
    };
    let SYMPTOMS = [
      { label: "nothing loads / blank screen", fix: "the membrane uses modern JS. try Chrome, Firefox, or Edge. Safari works but some visualizations need WebGL." },
      { label: "text is too small / can't read", fix: "try Ctrl/Cmd + to zoom. the HUD uses monospace font at 12-14px. it's designed for screens, not phones (but the PWA helps on mobile)." },
      { label: "I don't know what this IS", fix: "it's a living research organism. 539 papers. a Detroit investigation. 341 entities. a chipmunk. start at /water.html \u2014 the river explains everything." },
      { label: "I don't know what to DO", fix: "explore. click things. read. the 100 unclassified entities need human help \u2014 you might see something the machines missed." },
      { label: "something looks broken", fix: "leave a note in the nightbox (/nightbox.html). Berry reads everything. include what you saw and where." },
      { label: "I want to use this code", fix: "it's AGPL-3.0. take it. build. if you serve it, share your source too. github.com/ecoPrimals and github.com/ecoPrimal." },
      { label: "I want to talk to a human", fix: "eco.primal@pm.me \u2014 Kevin reads it. or leave a nightbox message. or clone the repo and open an issue." }
    ];
    function createBerryButton() {
      let btn = document.createElement("button");
      btn.id = "berry-help-btn";
      btn.innerHTML = "\u{1F43F}\uFE0F";
      btn.title = "can't see what you see? Berry helps.";
      btn.setAttribute("aria-label", "Help \u2014 can't see what you see");
      let scrollbarW = window.innerWidth - document.documentElement.clientWidth;
      let edgeOffset = Math.max(4, scrollbarW + 2) + "px";
      Object.assign(btn.style, {
        position: "fixed",
        bottom: "12px",
        right: edgeOffset,
        zIndex: "9999",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        border: "1px solid rgba(210,153,34,0.3)",
        background: "rgba(1,4,9,0.92)",
        color: "#d29922",
        fontSize: "20px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 0.2s ease, opacity 0.2s ease",
        boxShadow: "none"
      });
      btn.addEventListener("mouseenter", function() {
        btn.style.borderColor = "rgba(210,153,34,0.6)";
        btn.style.transform = "scale(1.08)";
      });
      btn.addEventListener("mouseleave", function() {
        btn.style.borderColor = "rgba(210,153,34,0.3)";
        btn.style.transform = "scale(1)";
      });
      btn.addEventListener("click", togglePanel);
      document.body.appendChild(btn);
    }
    function createPanel() {
      let panel = document.createElement("div");
      panel.id = "berry-help-panel";
      let scrollbarW = window.innerWidth - document.documentElement.clientWidth;
      let edgeOffset = Math.max(4, scrollbarW + 2) + "px";
      Object.assign(panel.style, {
        position: "fixed",
        bottom: "58px",
        right: edgeOffset,
        zIndex: "9998",
        width: "360px",
        maxWidth: "calc(100vw - 24px)",
        maxHeight: "65vh",
        overflowY: "auto",
        background: "rgba(13,17,23,0.97)",
        border: "1px solid rgba(210,153,34,0.2)",
        borderRadius: "10px",
        padding: "0",
        display: "none",
        transform: "translateY(8px)",
        opacity: "0",
        transition: "transform 0.2s ease, opacity 0.2s ease",
        fontFamily: "'SF Mono', ui-monospace, monospace",
        fontSize: "12px",
        color: "#c9d1d9",
        boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
        transition: "opacity 0.2s ease"
      });
      let path = location.pathname.replace(/\/+$/, "") || "/";
      let help = PAGE_HELP[path] || GENERIC_HELP;
      let html = '<div style="padding:16px 16px 8px;border-bottom:1px solid #21262d">';
      html += '<div style="color:#d29922;font-size:11px;margin-bottom:6px">\u{1F43F}\uFE0F Berry:</div>';
      html += '<div style="color:#e6edf3;line-height:1.6">' + help.greeting + "</div>";
      html += "</div>";
      html += '<div style="padding:12px 16px;border-bottom:1px solid #21262d">';
      html += '<div style="color:#8b949e;font-size:10px;margin-bottom:6px">on this page:</div>';
      for (let i = 0; i < help.tips.length; i++) {
        html += '<div style="color:#c9d1d9;padding:3px 0;padding-left:12px;position:relative">';
        html += '<span style="position:absolute;left:0;color:#3fb950">\xB7</span>';
        html += help.tips[i] + "</div>";
      }
      html += "</div>";
      html += '<div style="padding:12px 16px;border-bottom:1px solid #21262d">';
      html += `<div style="color:#8b949e;font-size:10px;margin-bottom:8px">what's wrong?</div>`;
      for (let j = 0; j < SYMPTOMS.length; j++) {
        html += '<button class="berry-symptom" data-idx="' + j + '" style="';
        html += "display:block;width:100%;text-align:left;background:rgba(22,27,34,0.8);";
        html += "border:1px solid #21262d;border-radius:6px;padding:8px 10px;margin-bottom:4px;";
        html += 'color:#c9d1d9;font-size:11px;cursor:pointer;font-family:inherit;transition:all .15s">';
        html += SYMPTOMS[j].label + "</button>";
      }
      html += "</div>";
      html += '<div id="berry-fix" style="display:none;padding:12px 16px;background:rgba(63,185,80,0.06);';
      html += 'border-top:1px solid rgba(63,185,80,0.2)">';
      html += '<div style="color:#3fb950;font-size:10px;margin-bottom:6px">\u{1F43F}\uFE0F Berry says:</div>';
      html += '<div id="berry-fix-text" style="color:#e6edf3;line-height:1.6"></div>';
      html += "</div>";
      html += '<div style="padding:12px 16px;text-align:center">';
      html += '<a href="/nightbox.html" style="color:#d29922;font-size:11px;text-decoration:none">';
      html += "\u{1F4EE} still stuck? leave a message in the nightbox</a>";
      html += "</div>";
      panel.innerHTML = html;
      document.body.appendChild(panel);
      let btns = panel.querySelectorAll(".berry-symptom");
      for (let k = 0; k < btns.length; k++) {
        btns[k].addEventListener("mouseenter", function() {
          this.style.borderColor = "#58a6ff";
          this.style.background = "rgba(22,27,34,1)";
        });
        btns[k].addEventListener("mouseleave", function() {
          this.style.borderColor = "#21262d";
          this.style.background = "rgba(22,27,34,0.8)";
        });
        btns[k].addEventListener("click", function() {
          let idx = parseInt(this.getAttribute("data-idx"));
          let fixArea = document.getElementById("berry-fix");
          let fixText = document.getElementById("berry-fix-text");
          fixArea.style.display = "block";
          fixText.textContent = SYMPTOMS[idx].fix;
          try {
            let log = JSON.parse(localStorage.getItem("berry-help-log") || "[]");
            log.push({
              ts: (/* @__PURE__ */ new Date()).toISOString(),
              page: location.pathname,
              symptom: SYMPTOMS[idx].label
            });
            if (log.length > 50) log = log.slice(-50);
            localStorage.setItem("berry-help-log", JSON.stringify(log));
          } catch (e) {
          }
          fixArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      }
      return panel;
    }
    let panelEl = null;
    function togglePanel() {
      if (!panelEl) {
        panelEl = createPanel();
      }
      let showing = panelEl.style.display !== "none";
      let btn = document.getElementById("berry-help-btn");
      if (!showing) {
        panelEl.style.display = "block";
        panelEl.offsetHeight;
        panelEl.style.transform = "translateY(0)";
        panelEl.style.opacity = "1";
        btn.innerHTML = "\u2715";
        btn.style.background = "rgba(210,153,34,0.15)";
        btn.style.borderColor = "#d29922";
      } else {
        panelEl.style.transform = "translateY(8px)";
        panelEl.style.opacity = "0";
        setTimeout(function() {
          panelEl.style.display = "none";
        }, 200);
        btn.innerHTML = "\u{1F43F}\uFE0F";
        btn.style.background = "rgba(1,4,9,0.92)";
        btn.style.borderColor = "rgba(210,153,34,0.3)";
      }
    }
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && panelEl && panelEl.style.display !== "none") {
        togglePanel();
      }
    });
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", createBerryButton);
    } else {
      createBerryButton();
    }
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("berry-help", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
