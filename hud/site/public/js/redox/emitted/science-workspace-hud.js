/* Wave H · scientific workspace: conversation + citations + demo artifacts */
(() => {
  const CSS = `#science-workspace-hud{margin:8px 0;padding:12px;border:1px solid #7dd3fc55;border-radius:12px;background:#061018;color:#e8eef2;font:12px/1.4 ui-monospace,monospace}
#science-workspace-hud textarea{width:100%;min-height:64px;background:#0b1520;color:#e8eef2;border:1px solid #334155;border-radius:8px}
#science-workspace-hud button{margin:6px 6px 0 0;padding:4px 10px;border-radius:8px;border:1px solid #7dd3fc;background:#0c2740;color:#e0f2fe;cursor:pointer}
#science-workspace-hud .cite{color:#93c5fd}#science-workspace-hud .think{color:#94a3b8;white-space:pre-wrap;max-height:120px;overflow:auto}`;
  const st = { sid: localStorage.getItem("gaia-session-id") || "", last: null };

  function paint(host) {
    const r = st.last || {};
    host.innerHTML =
      "<b>SCIENCE WORKSPACE</b> · Gaia local · public corpus" +
      "<div>session <code>" + (st.sid || "new") + "</code> · preferred from /api/local-ai</div>" +
      '<textarea id="sw-q" placeholder="Scientific question…"></textarea>' +
      "<div><button id=\"sw-ask\">Ask Gaia</button><button id=\"sw-open\">Reopen session</button>" +
      '<a href="/api/science/workspace">workspace json</a> · <a href="/api/wave-h-lit">lit</a> · <a href="/api/wave-h-pfas">pfas</a></div>' +
      (r.thinking ? '<div class="think">thinking: ' + String(r.thinking).slice(0, 800) + "</div>" : "") +
      (r.response ? "<pre>" + String(r.response).slice(0, 4000) + "</pre>" : "") +
      (r.empty_note ? "<div>" + r.empty_note + "</div>" : "");
    const ask = host.querySelector("#sw-ask");
    const open = host.querySelector("#sw-open");
    if (ask) ask.onclick = () => send(host);
    if (open) open.onclick = () => reopen(host);
  }

  async function send(host) {
    const q = (host.querySelector("#sw-q") || {}).value || "Summarize local AI routing law.";
    const body = { prompt: q, session_id: st.sid, model: "qwen3:8b" };
    const r = await fetch("/api/gaia/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    st.last = await r.json();
    if (st.last.session_id) {
      st.sid = st.last.session_id;
      localStorage.setItem("gaia-session-id", st.sid);
    }
    paint(host);
  }

  async function reopen(host) {
    if (!st.sid) return;
    const r = await fetch("/api/gaia/session?id=" + encodeURIComponent(st.sid));
    st.last = { response: JSON.stringify(await r.json(), null, 2) };
    paint(host);
  }

  async function mount() {
    let host = document.getElementById("science-workspace-hud");
    if (!host) {
      host = document.createElement("div");
      host.id = "science-workspace-hud";
      const stage = document.getElementById("hud-stage") || document.querySelector("main.sn-wrap") || document.body;
      stage.insertBefore(host, stage.firstChild);
    }
    if (!document.getElementById("science-workspace-hud-css")) {
      const s = document.createElement("style");
      s.id = "science-workspace-hud-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    paint(host);
  }
  window.GaiaScienceWorkspace = { mount };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
