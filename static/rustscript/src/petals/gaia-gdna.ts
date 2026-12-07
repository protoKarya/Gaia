/**
 * gaia-gdna — evolved from static/js/gaia-gdna.js (RNA).
 * Protein: emitted/gaia-gdna.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let boot: () => void = () => {};
(function () {
if(!window.G) return;
  let G = window.G;
  
  function drawDNA(ctx, t) {
    let cx=G.cx, cy=G.cy, R=G.R;
    ctx.save();
    // Double helix along the spine
    let steps = 60;
    let helixR = R*0.06;
    let helixH = R*0.8;
    ctx.lineWidth = 1;
    for(let s=0;s<2;s++){
      ctx.beginPath();
      ctx.strokeStyle = s===0 ? 'rgba(100,200,255,0.1)' : 'rgba(255,100,200,0.1)';
      for(let i=0;i<=steps;i++){
        let frac = i/steps;
        let angle = frac*Math.PI*6 + t*0.002 + s*Math.PI;
        let x = cx + R*0.12 + Math.cos(angle)*helixR;
        let y = cy - helixH/2 + frac*helixH;
        if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    // Base pairs — rungs of the ladder
    for(let i=0;i<steps;i+=3){
      let frac = i/steps;
      let angle = frac*Math.PI*6 + t*0.002;
      let x1 = cx + R*0.12 + Math.cos(angle)*helixR;
      let x2 = cx + R*0.12 + Math.cos(angle+Math.PI)*helixR;
      let y = cy - helixH/2 + frac*helixH;
      ctx.strokeStyle = 'rgba(180,180,255,0.04)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(x1,y);
      ctx.lineTo(x2,y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(180,180,255,0.15)';
    ctx.font = '8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('gDNA', cx+R*0.12, cy-helixH/2-R*0.03);
    ctx.restore();
  }
  
  G.drawModules.push(drawDNA);

  boot = function () {};

})();
const api = {
  v: 2,
  rna: true,
  boot: () => boot(),
  stack: STACK_LAW,
};
register("gaia-gdna", api);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as gaiaGdna };
