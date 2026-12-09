/* MEITOU protein · emitted from RNA petals/bingocube.ts · do not hand-edit */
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

  // src/petals/bingocube.ts
  var boot = () => {
  };
  (function() {
    const PALETTE_16 = [
      [100, 149, 237],
      [60, 179, 113],
      [255, 215, 0],
      [220, 20, 60],
      [138, 43, 226],
      [255, 140, 0],
      [46, 139, 87],
      [199, 21, 133],
      [0, 191, 255],
      [154, 205, 50],
      [255, 105, 180],
      [64, 224, 208],
      [255, 69, 0],
      [186, 85, 211],
      [50, 205, 50],
      [255, 20, 147]
    ];
    function fnv64(str) {
      let h1 = 2166136261, h2 = 2166136261;
      for (let i = 0; i < str.length; i++) {
        let c = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 16777619);
        h2 = Math.imul(h2 ^ c + 158, 16777619);
      }
      return [h1 >>> 0, h2 >>> 0];
    }
    function xorshift(seed) {
      let s = seed | 1;
      return function() {
        s ^= s << 13;
        s ^= s >> 17;
        s ^= s << 5;
        return (s >>> 0) / 4294967296;
      };
    }
    function generate(entityId, gridSize) {
      gridSize = gridSize || 5;
      let [seedA, seedB] = fnv64(entityId + "_BINGOCUBE_V1");
      let rngA = xorshift(seedA);
      let rngB = xorshift(seedB);
      let boardA = genBoard(gridSize, rngA);
      let boardB = genBoard(gridSize, rngB);
      let grid = [];
      for (let i = 0; i < gridSize; i++) {
        grid[i] = [];
        for (let j = 0; j < gridSize; j++) {
          let [ha, hb] = fnv64("CELL_" + i + "_" + j + "_" + boardA[i][j] + "_" + boardB[i][j]);
          grid[i][j] = (ha ^ hb) % 16;
        }
      }
      return grid;
    }
    function genBoard(size, rng) {
      let board = [];
      for (let i = 0; i < size; i++) {
        board[i] = [];
        for (let j = 0; j < size; j++) {
          board[i][j] = Math.floor(rng() * 100);
        }
      }
      return board;
    }
    function subcube(grid, x) {
      let size = grid.length;
      let total = size * size;
      let revealCount = Math.ceil(x * total);
      let cells = [];
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          let [s] = fnv64("SCALAR_" + i + "_" + j + "_" + grid[i][j]);
          cells.push({ i, j, scalar: s, color: grid[i][j] });
        }
      }
      cells.sort((a, b) => b.scalar - a.scalar);
      let revealed = /* @__PURE__ */ new Set();
      for (let k = 0; k < revealCount && k < cells.length; k++) {
        revealed.add(cells[k].i + "," + cells[k].j);
      }
      return { revealed, cells: cells.slice(0, revealCount) };
    }
    function renderToCanvas(canvas, entityId, opts) {
      opts = opts || {};
      let gridSize = opts.gridSize || 5;
      let cellPx = opts.cellPx || 8;
      let revealX = opts.revealX != null ? opts.revealX : 1;
      let entityType = opts.entityType || "entity";
      let fogColor = opts.fogColor || "#1e1e23";
      let grid = generate(entityId, gridSize);
      let sub = subcube(grid, revealX);
      let size = gridSize * cellPx;
      canvas.width = size;
      canvas.height = size;
      let ctx = canvas.getContext("2d");
      let borderColors = {
        false_face: "#FF0000",
        true_face: "#00FF88",
        person: "#6495ED",
        institution: "#FFD700",
        corporation: "#e040fb",
        legal_case: "#FF9100",
        article: "#888888",
        event: "#00BFFF",
        concept: "#9ACD32",
        infrastructure: "#2E8B57",
        evidence: "#FF4500"
      };
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          let key = i + "," + j;
          if (sub.revealed.has(key)) {
            let c = PALETTE_16[grid[i][j]];
            ctx.fillStyle = "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
          } else {
            ctx.fillStyle = fogColor;
          }
          ctx.fillRect(j * cellPx, i * cellPx, cellPx, cellPx);
        }
      }
      let bc = borderColors[entityType] || "#444";
      ctx.strokeStyle = bc;
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, size, size);
      return canvas;
    }
    function toDataURL(entityId, opts) {
      let canvas = document.createElement("canvas");
      renderToCanvas(canvas, entityId, opts);
      return canvas.toDataURL();
    }
    function toGradient(entityId, gridSize) {
      gridSize = gridSize || 3;
      let grid = generate(entityId, gridSize);
      let colors = [];
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          let c = PALETTE_16[grid[i][j]];
          colors.push("rgb(" + c[0] + "," + c[1] + "," + c[2] + ")");
        }
      }
      let step = 100 / colors.length;
      let stops = colors.map((c, i) => c + " " + i * step + "% " + (i + 1) * step + "%");
      return "linear-gradient(135deg, " + stops.join(", ") + ")";
    }
    function entityHash(entityId) {
      let [h1, h2] = fnv64(entityId + "_ZK_IDENTITY");
      return ((h1 ^ h2) >>> 0).toString(16).padStart(8, "0").slice(0, 8);
    }
    function fogFromZoom(zoom, minZoom, maxZoom) {
      minZoom = minZoom || 4;
      maxZoom = maxZoom || 18;
      let t = (zoom - minZoom) / (maxZoom - minZoom);
      return Math.max(0.08, Math.min(1, t));
    }
    window.BingoCube = {
      generate,
      subcube,
      renderToCanvas,
      toDataURL,
      toGradient,
      entityHash,
      fogFromZoom,
      PALETTE_16
    };
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("bingocube", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
