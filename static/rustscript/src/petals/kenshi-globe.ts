/**
 * kenshi-globe — live snowglobe for kenshi.reborn
 * Drinks kenshi-world plate + biomemap; towns as agents; camera pin glows.
 * Protein: emitted/kenshi-globe.js + static/js/kenshi-globe.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let boot: () => void = () => {};
(function () {
  if (window.GaiaKenshiGlobe && window.GaiaKenshiGlobe.live) return;

  const F = ["#d4a574", "#5aad72", "#5b8fd4", "#d45b5b", "#9b7ed4"];
  const GEO_URLS = [
    "/data/reality/kenshi-world.geojson",
    "/footprint/data/reality/kenshi-world.geojson",
    "http://127.0.0.1:3847/data/reality/kenshi-world.geojson",
  ];
  const BIOME_URLS = [
    "/data/game/biomemap.png",
    "/footprint/data/game/biomemap.png",
    "http://127.0.0.1:3847/data/game/biomemap.png",
  ];

  let world = { towns: [], camera: null, routes: [], loaded: false };
  let biomeImg = null;

  function canvas() {
    let cv = document.getElementById("sn-kenshi") || document.getElementById("hud-kenshi");
    if (cv) return cv;
    const face = document.documentElement.getAttribute("data-face") || "";
    const force = document.documentElement.getAttribute("data-kenshi-globe") === "1" || !!document.getElementById("kenshi-globe-host");
    if (face !== "gis" && !force) return null;
    const host = document.getElementById("kenshi-globe-host");
    cv = document.createElement("canvas");
    cv.id = "hud-kenshi";
    cv.width = 210;
    cv.height = 210;
    cv.style.cssText =
      "position:fixed;left:.618rem;bottom:.618rem;z-index:40;width:13rem;height:13rem;border-radius:50%;border:2px solid #7a5f3e;box-shadow:inset 0 0 28px #d4a57440,0 0 18px #08090b;cursor:pointer";
    if (host) {
      cv.style.position = "relative";
      cv.style.left = "0";
      cv.style.bottom = "0";
      host.appendChild(cv);
    } else {
      document.body.appendChild(cv);
    }
    cv.title = "kenshi.reborn · snowglobe · live world";
    cv.addEventListener("click", function () {
      location.href = "/kenshi-reborn.html";
    });
    return cv;
  }

  async function drinkWorld() {
    for (const url of GEO_URLS) {
      try {
        const r = await fetch(url, { cache: "no-store" });
        if (!r.ok) continue;
        const doc = await r.json();
        const feats = doc.features || [];
        world.towns = feats.filter((f) => f.properties && f.properties.kind === "kenshi-town");
        world.camera = feats.find((f) => f.properties && f.properties.kind === "kenshi-camera") || null;
        world.routes = feats.filter((f) => f.properties && f.properties.kind === "kenshi-route");
        world.loaded = true;
        break;
      } catch (_) {}
    }
    for (const url of BIOME_URLS) {
      try {
        const img = new Image();
        img.crossOrigin = "anonymous";
        await new Promise((res, rej) => {
          img.onload = () => res();
          img.onerror = rej;
          img.src = url;
        });
        biomeImg = img;
        break;
      } catch (_) {}
    }
  }

    function project(lon, lat, w, h, r) {
      // Ganymede pad — Kenshi is a moon of Jupiter
      const WEST = 178.0,
      EAST = 182.0,
      SOUTH = 28.0,
      NORTH = 32.0;
    const nx = (lon - WEST) / (EAST - WEST);
    const ny = (lat - SOUTH) / (NORTH - SOUTH);
    const x = w / 2 + (nx - 0.5) * r * 1.7;
    const y = h / 2 - (ny - 0.5) * r * 1.7;
    return { x, y };
  }

  function __bootInner() {
    const cv = canvas();
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const w = cv.width,
      h = cv.height,
      r = Math.min(w, h) / 2 - 4;

    const snow = Array.from({ length: 28 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      s: 0.4 + Math.random() * 1.2,
    }));

    // fallback agents until world loads
    let agents = Array.from({ length: 40 }, (_, i) => {
      const a = Math.random() * 6.28,
        d = Math.random() * r * 0.82;
      return {
        x: w / 2 + Math.cos(a) * d,
        y: h / 2 + Math.sin(a) * d,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        f: i % 5,
        name: "",
      };
    });

    drinkWorld().then(() => {
      if (!world.towns.length) return;
      agents = world.towns.map((f, i) => {
        const [lon, lat] = f.geometry.coordinates;
        const p = project(lon, lat, w, h, r);
        return {
          x: p.x,
          y: p.y,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          f: i % 5,
          name: f.properties.name || "",
          major: ["The Hub", "Squin", "Rebirth", "Blister Hill", "Heft"].includes(f.properties.name),
        };
      });
    });

    // refresh plate every 90s while play-watch rewires
    setInterval(() => {
      drinkWorld().then(() => {
        if (!world.towns.length) return;
        agents = world.towns.map((f, i) => {
          const [lon, lat] = f.geometry.coordinates;
          const p = project(lon, lat, w, h, r);
          return {
            x: p.x,
            y: p.y,
            vx: (Math.random() - 0.5) * 0.12,
            vy: (Math.random() - 0.5) * 0.12,
            f: i % 5,
            name: f.properties.name || "",
            major: ["The Hub", "Squin", "Rebirth", "Blister Hill", "Heft"].includes(f.properties.name),
          };
        });
      });
    }, 90000);

    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r, 0, 6.28);
      ctx.clip();

      if (biomeImg) {
        ctx.globalAlpha = 0.92;
        ctx.drawImage(biomeImg, w / 2 - r, h / 2 - r, r * 2, r * 2);
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#08090b55";
        ctx.fillRect(0, 0, w, h);
      } else {
        const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, r);
        g.addColorStop(0, "#1a140e");
        g.addColorStop(1, "#08090b");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // routes
      if (world.routes.length) {
        ctx.strokeStyle = "#f2d48a88";
        ctx.lineWidth = 1.2;
        world.routes.forEach((route) => {
          const coords = route.geometry.coordinates || [];
          if (coords.length < 2) return;
          ctx.beginPath();
          coords.forEach((c, i) => {
            const p = project(c[0], c[1], w, h, r);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.stroke();
        });
      }

      snow.forEach((p) => {
        p.y += p.s;
        if (p.y > h) {
          p.y = 0;
          p.x = Math.random() * w;
        }
        ctx.fillStyle = "#e0dcd655";
        ctx.fillRect(p.x, p.y, 1.4, 1.4);
      });

      agents.forEach((a) => {
        a.x += a.vx;
        a.y += a.vy;
        const dx = a.x - w / 2,
          dy = a.y - h / 2,
          d = Math.hypot(dx, dy);
        if (d > r - 8) {
          a.vx -= (dx / d) * 0.08;
          a.vy -= (dy / d) * 0.08;
        }
        a.vx *= 0.98;
        a.vy *= 0.98;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.major ? 3.2 : 2.2, 0, 6.28);
        ctx.fillStyle = a.name === "Rebirth" ? "#e8b86d" : F[a.f];
        ctx.fill();
      });

      if (world.camera && world.camera.geometry) {
        const [lon, lat] = world.camera.geometry.coordinates;
        const p = project(lon, lat, w, h, r);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, 6.28);
        ctx.strokeStyle = "#ff6b4a";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#ff6b4acc";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, 6.28);
        ctx.fill();
      }

      ctx.restore();
      ctx.strokeStyle = "#d4a57488";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r, 0, 6.28);
      ctx.stroke();
      ctx.fillStyle = "#d4a574";
      ctx.font = "bold 9px ui-monospace,monospace";
      ctx.fillText(world.loaded ? "ganymede · jupiter III" : "kenshi.reborn", 10, h - 14);
      requestAnimationFrame(tick);
    }
    tick();
  }

  window.GaiaKenshiGlobe = { boot, live: true };
  boot = __bootInner;
})();

const api = {
  v: 3,
  rna: true,
  live: true,
  boot: () => boot(),
  stack: STACK_LAW,
};
register("kenshi-globe", api);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as kenshiGlobe };
