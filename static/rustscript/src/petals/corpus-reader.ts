/** HUD and NestGate share one public, read-only catalog. No embedded renderer. */
import { fetchGeography, geography } from "./corpus-geography";
type Work = { id: string; title: string; href: string; kind: string; scope: string; status?: string; topic?: string };
type Place = { id: string; label: string; role: string; lat: number; lon: number; docs: Work[] };
type Catalog = { positions: Place[]; unplaced: Work[]; index_sha256?: string };
const HUD = "https://hud.primals.eco";
const BODY = "https://nestgate.io";
const MAP = "https://footprint.primals.eco/footprint/";
const CORPUS = HUD + "/right-foot/";
const isBody = location.origin === BODY;

function workLabel(w: Work): string {
  return w.topic && w.topic!==w.kind ? w.kind+" · "+w.topic : w.kind;
}

function validWork(w: Work): boolean {
  if (!w || typeof w.id !== "string" || !w.id || typeof w.title !== "string" ||
      typeof w.scope !== "string" || typeof w.kind !== "string" || typeof w.href !== "string") return false;
  try {
    const url = new URL(w.href);
    return url.origin === "https://protokarya.github.io" && !url.username && !url.password &&
      url.pathname.startsWith("/sporePrint/");
  } catch { return false; }
}

const EDITION = "9347be57e21ffbcd7df47df8df815d400b72a0b2";
const collections = ["Water and soil","Physics and materials","Measurement and uncertainty",
  "Computing and simulation","Games and perception","Provenance and publication","Thesis","Essays"];
const originalTopics: Record<string,string> = {
  instrument:"Water and soil", domain:"Water and soil", deepsea:"Measurement and uncertainty",
  ltee:"Measurement and uncertainty", ground:"Measurement and uncertainty"
};

// The geographic export owns place assignments, original IDs, scopes and links.
async function widerReading(): Promise<Work[]> {
  const ctrl = new AbortController();
  const timeout = setTimeout(()=>ctrl.abort(),6500);
  try {
    const r = await fetch("/static/js/redox/emitted/spore-reading.json?v=73", {
      credentials:"omit",signal:ctrl.signal
    });
    if (!r.ok) return [];
    const extra = await r.json();
    const rows: Work[] = extra.works;
    if (extra.revision!==EDITION || !Array.isArray(rows) || rows.length!==171 ||
        !rows.every(d=>validWork(d) && /^sp-[0-9a-f]{16}$/.test(d.id) && collections.includes(d.topic || "")) ||
        new Set(rows.map(d=>d.id)).size!==rows.length || new Set(rows.map(d=>d.href)).size!==rows.length)
      return [];
    return rows;
  } catch { return []; }
  finally { clearTimeout(timeout); }
}

function mount() {
  const arrival = new URLSearchParams(location.search);
  const handoff = arrival.get("read") === "1";
  const dock = handoff ? null : document.getElementById("gaia-right-foot");
  if (window.top !== window || document.getElementById("gaia-corpus") ||
      !(isBody || location.origin === HUD)) return;
  const host = document.createElement("div");
  host.id = "gaia-corpus";
  (dock || document.body).append(host);
  const root = host.attachShadow({mode:"open"});
  let markup = `
<style>
:host{all:initial;color-scheme:dark}
*{box-sizing:border-box}
dialog{width:min(940px,96vw);max-width:100%;height:min(690px,92dvh);max-height:100%;padding:0;background:#10242a;color:#f3faf6;font:15px/1.5 system-ui,sans-serif;border:1px solid #446360;border-radius:20px;box-shadow:0 30px 100px #0009}
dialog::backdrop{background:#041115bf}
dialog[open]{display:flex;flex-direction:column}
section.corpus-dock{display:flex;flex-direction:column;width:100%;height:100%;min-height:0;padding:0;background:transparent;color:#f3faf6;font:15px/1.5 system-ui,sans-serif;border:0;border-radius:0;overflow:hidden}
section.corpus-dock main{flex:1;min-height:0}
header,footer,nav,.filters{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
header,footer{padding:16px 22px;justify-content:space-between}
header{border-bottom:1px solid #365052}
footer{border-top:1px solid #365052;font-size:14px}
h1,h2,h3,p{margin:0}
h1{font-size:22px;letter-spacing:-.6px}h2{font-size:23px;line-height:1.24;margin:6px 0 14px}
h3{font-size:17px;line-height:1.35}
small,.tag{font:600 11px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:1.2px;color:#9ae5c5}
a[aria-disabled=true]{opacity:.55;cursor:wait;pointer-events:none}
a{color:#a1edd2;text-underline-offset:4px}
button,input,select,a.pill{font:inherit;border-radius:10px;border:1px solid #466565;padding:9px 12px;background:#132f34;color:inherit;min-height:42px}
a.pill{text-decoration:none;display:inline-flex;align-items:center}
button,a{cursor:pointer;touch-action:manipulation}
button:hover,a.pill:hover{background:#234748}
:focus-visible{outline:3px solid #ffd28c;outline-offset:2px}
[aria-current=true],button[aria-pressed=true]{background:#b4efd5!important;color:#092c27!important}
main{display:grid;grid-template-columns:40% 60%;min-height:0;flex:1}
aside,article{padding:20px;min-width:0;overflow:auto;overscroll-behavior:contain}
aside{background:#0b1e24;display:flex;flex-direction:column;gap:12px}
input{width:100%;font-size:16px}input::placeholder{color:#b1c6c6}
.filters{gap:6px;font-size:13px}.filters button{padding:7px 10px;min-height:36px}
#subject{max-width:100%;width:100%;padding:6px 8px;font-size:14px;min-height:36px}
#toolbar{display:flex;align-items:center;justify-content:space-between;gap:6px}
#pager:not([hidden]){display:flex;align-items:center;gap:5px}
#pager button{font-size:18px;min-height:32px;padding:0 9px}
button:disabled{opacity:.4;cursor:default}
.shelf{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;margin:6px 0}
.shelf b{color:#9ae5c5;font:600 13px ui-monospace,monospace}
#related>h3{margin-top:14px}
#list{overflow:auto;min-height:0;padding:4px;overscroll-behavior:contain}
.row{display:block;text-align:left;width:100%;border:0;border-radius:8px;background:transparent;padding:10px;overflow-wrap:anywhere}
.row span{display:block;font-size:12px;opacity:.84;margin-top:3px}
.row[aria-current=true] span{color:#184c44}
article{overflow-wrap:anywhere}
#detail>p,#count,#receipt{font-size:13px;color:#bfd2d3}
#receipt:not(:empty){border-left:3px solid #f3be73;padding:6px 12px;margin:14px 0;color:#ffda9d}
section{border-top:1px solid #355257;margin-top:14px;padding:15px 0}
section p{color:#c2d5d4;font-size:14px;margin:6px 0 14px}
section button{font-size:14px}
#close{font-size:21px;padding:2px 12px}
@media(max-width:680px){
dialog{height:96dvh;border-radius:14px}header,footer{padding:10px 12px;gap:6px}
header nav{gap:4px;font-size:13px}h1{font-size:17px}header small{font-size:10px}
a.pill{padding:7px}main{grid-template-columns:1fr;grid-template-rows:minmax(215px,45%) 1fr}
aside,article{padding:10px 14px}aside{gap:5px}article{border-top:1px solid #446360}
footer{font-size:13px}#count{font-size:12px}h2{font-size:19px}.filters button{min-height:32px}
}
@media(max-height:590px){dialog{height:98dvh;overflow:auto}main{display:block;overflow:visible;flex:none}aside{height:285px}header{position:sticky;top:0;background:#10242a;z-index:1}}
</style>
<dialog aria-labelledby="title">
<header><div><small id="surface"></small><h1 id="title"></h1></div>
<nav aria-label="HUD eye"><a class="pill" id="left">Left eye</a><a class="pill" id="right">Right eye</a>
<button id="close" aria-label="Close reader">×</button></nav></header>
<main><aside><input type="search" id="search" aria-label="Search places and works" placeholder="Search places and works">
<div class="filters"><button id="places">Places</button><button id="works">Core works</button><button id="complete">Complete</button><button id="unplaced">Unplaced</button></div>
<select id="subject" aria-label="Reading collection" hidden><option value="">All collections</option></select>
<div id="toolbar"><p id="count" role="status">Loading catalog…</p>
<div id="pager" hidden><button id="prev" aria-label="Previous results">‹</button><button id="next" aria-label="Next results">›</button></div></div><div id="list"></div></aside>
<article tabindex="-1" aria-label="Selected reading"><div id="detail"></div><p id="receipt" role="status"></p><div id="related"></div></article></main>
<footer><a id="world">Left Foot · Earth</a><a id="gis">Left Foot · Map</a><a class="pill" id="cross"></a></footer>
</dialog>`;
  if (dock) markup = markup.replace("<dialog ", '<section class="corpus-dock" ').replace("</dialog>", "</section>");
  root.innerHTML = markup;
  const el = (id:string) => root.getElementById(id)!;
  const pane = root.querySelector(dock ? "section.corpus-dock" : "dialog") as HTMLElement;
  const dialog = dock ? {
    open: true,
    close() {},
    showModal() {},
    addEventListener: pane.addEventListener.bind(pane) as HTMLElement["addEventListener"],
    onclose: null as null | (() => void),
  } : pane as HTMLDialogElement;
  const input = root.querySelector("input")!;
  const article = root.querySelector("article")!;
  const subject = root.querySelector("select")!;
  let page = 0;
  let extended = false;
  const geo = geography(root);
  const q = new URLSearchParams(location.search);
  const initial = q.get("eye") || document.body.dataset.eyeRole;
  let eye: "left" | "right" = initial === "left" || initial === "right" ? initial : innerWidth < 680 ? "left" : "right";
  const modes = ["places","works","complete","unplaced"] as const;
  let mode: typeof modes[number] = q.get("work") || isBody ? "works" : "places";
  let data: Catalog | undefined;
  let site: Place | undefined;
  let work: Work | undefined;
  const books = new Map<string,Work>();
  const library = new Map<string,Work>();
  let corpusWorks = 0;
  let corpusUnplaced = 0;
  let offMap = 0;
  let request: AbortController | undefined;
  let activeSite: Place | undefined;
  let busy = false;
  function text(parent: HTMLElement, tag:string, value:string) {
    const node = document.createElement(tag);
    node.textContent = value;
    parent.append(node);
    return node;
  }
  function link(id:string, href:string) {
    const node = el(id) as HTMLAnchorElement | null;
    if (node) node.href = href;
  }
  function route(body:boolean, side: "left" | "right" = eye) {
    const u = new URL(body ? BODY+"/" : HUD+"/");
    u.searchParams.set("read","1");
    u.searchParams.set("eye",side);
    if (site) u.searchParams.set("site",site.id);
    if (work) u.searchParams.set("work",work.id);
    const incoming = q.get("collection") || "";
    const shelf = subject.value || (!extended && collections.includes(incoming) ? incoming : "");
    if (shelf && mode!=="places") u.searchParams.set("collection",shelf);
    return u;
  }
  function navigation() {
    if (dock) {
      const url = new URL(location.href);
      url.searchParams.delete("eye");
      history.replaceState(history.state, "", url);
      return;
    }
    for (const key of ["left","right","cross"]) el(key).removeAttribute("aria-disabled");
    for (const side of ["left","right"] as const) {
      link(side,route(false,side).href);
      el(side).setAttribute("aria-current",String(side===eye));
    }
    geo.update(eye,site?.id,work?.id);
    link("cross",route(!isBody).href);
    el("cross").textContent = isBody ? "Return to HUD" : "Open in NestGate";
    const url = new URL(location.href);
    const state = route(isBody);
    for (const key of ["read","site","work","eye","collection"]) {
      const value = state.searchParams.get(key);
      if (value) url.searchParams.set(key,value); else url.searchParams.delete(key);
    }
    history.replaceState(history.state,"",url);
  }
  el("surface").textContent = isBody ? "NestGate / Body" : "HUD / Head";
  el("title").textContent = dock ? "Left foot · inner root" : isBody ? "Left foot · corpus" : "Corpus";
  link("world",MAP);
  link("gis",CORPUS);
  if (dock) {
    el("surface").textContent = "3rd eye · L × R";
    const nav = root.querySelector("nav");
    if (nav) nav.innerHTML = '<span class="pill">3rd eye · L × R</span>';
    el("close")?.remove();
  } else el("close").onclick = () => dialog.close();
  dialog.onclose = () => {
    request?.abort();
    request=undefined;
    activeSite=undefined;
    const url = new URL(location.href);
    for (const key of ["read","site","work","collection"]) url.searchParams.delete(key);
    history.replaceState(history.state,"",url);
    document.getElementById("right-foot-hud")?.focus();
  };
  function list(reveal=false) {
    if (!data) return;
    for (const key of modes) el(key).setAttribute("aria-pressed",String(mode===key));
    const term = input.value.trim().toLocaleLowerCase();
    const target = el("list");
    target.replaceChildren();
    const rows: (Place|Work)[] = mode === "places" ? data.positions :
      mode === "complete" ? Array.from(library.values()) :
      mode === "works" ? Array.from((subject.value ? library : books).values()) : data.unplaced;
    subject.hidden = !extended || mode==="places";
    const matches = rows.filter(row => {
      if (!("docs" in row) && subject.value &&
          (subject.value==="context" ? !geo.matches(row.id) : row.topic!==subject.value)) return false;
      const fields = "docs" in row ? [row.label,row.role,...row.docs.map(d=>d.title)] : [row.title,row.kind,row.scope,row.topic,geo.search(row.id)];
      return fields.join(" ").toLocaleLowerCase().includes(term);
    });
    const size = extended ? 24 : Math.max(1,matches.length);
    if (reveal) {
      const i=matches.findIndex(row=>row.id===(mode==="places"?site:work)?.id);
      if (i>=0) page=Math.floor(i/size);
    }
    page=Math.max(0,Math.min(page,Math.ceil(matches.length/size)-1));
    const start=page*size;
    el("pager").hidden=matches.length<=size;
    (el("prev") as HTMLButtonElement).disabled=page===0;
    (el("next") as HTMLButtonElement).disabled=start+size>=matches.length;
    const range=matches.length>size ? (start+1)+"–"+Math.min(matches.length,start+size)+" of " : "";
    el("count").textContent = range + matches.length + (mode==="places"?" place records":matches.length===1?" work":" works");
    if (!matches.length) text(target,"p","No matches. Try another name or category.");
    for (const row of matches.slice(start,start+size)) {
      const place = "docs" in row;
      const btn = text(target,"button",place ? row.label : row.title);
      btn.className = "row";
      btn.setAttribute("aria-current",String(row.id===(place?site:work)?.id));
      text(btn,"span",place ? row.role : workLabel(row)+(geo.matches(row.id)?" · Map context":""));
      btn.onclick = () => {
        site = place ? row : undefined;
        work = place ? undefined : row;
        render();
        article.focus({preventScroll:true});
      };
    }
    const current = target.querySelector<HTMLElement>('[aria-current=true]');
    if (reveal && current) target.scrollTop += current.getBoundingClientRect().top-target.getBoundingClientRect().top-4;
  }
  async function receipt(p:Place) {
    const ctrl = new AbortController();
    request = ctrl;
    const line = el("receipt");
    line.textContent = "Checking nearby publications…";
    const timeout = setTimeout(()=>ctrl.abort(),6000);
    try {
      const url = new URL("provision",MAP);
      for (const [name,val] of Object.entries({west:p.lon-.05,east:p.lon+.05,south:p.lat-.05,north:p.lat+.05}))
        url.searchParams.set(name,val.toFixed(5));
      url.searchParams.set("z","8");
      url.searchParams.set("layers","places");
      const response = await fetch(url,{credentials:"omit",cache:"no-store",signal:ctrl.signal});
      if (!response.ok) throw Error();
      const r = await response.json();
      if (ctrl!==request || !dialog.open) return;
      if (typeof r.cell!=="string" || !r.corpus || r.corpus.state==="unavailable" || !Array.isArray(r.right_foot)) throw Error();
      if (data?.index_sha256 && data.index_sha256!==r.corpus.index_sha256) {
        line.textContent="Catalog versions differ. Showing the saved reading list.";
        return;
      }
      const count = r.right_foot.filter((entry:{role:string})=>entry.role==="publication").length;
      line.textContent = "Cell "+r.cell+" · "+count+" nearby "+(count===1?"publication":"publications")+
        " · "+(r.warm?"warm":"cold")+(r.slice?" · slice "+String(r.slice).slice(0,10):"");
    } catch {
      if (ctrl===request && dialog.open) line.textContent = "Provision unavailable. The catalog remains readable.";
    } finally { clearTimeout(timeout); }
  }
  function meshCorpus(host: HTMLElement) {
    if (!data) return;
    const nodes = new Map<string, {title:string; outer:boolean}>();
    for (const place of data.positions) for (const doc of place.docs) nodes.set(doc.id, {title: doc.title, outer: false});
    for (const area of geo.areas()) for (const id of area.works) {
      const doc = library.get(id);
      if (!doc || nodes.has(id)) continue;
      nodes.set(id, {title: doc.title, outer: true});
    }
    const groups: string[][] = [];
    const seen = new Set<string>();
    for (const place of data.positions) {
      const ids = [...new Set(place.docs.map(d => d.id))].sort();
      const key = ids.join("|");
      if (ids.length < 2 || seen.has(key)) continue;
      seen.add(key);
      groups.push(ids);
    }
    for (const area of geo.areas()) {
      const ids = area.works.filter((id: string) => nodes.has(id));
      if (ids.length >= 2) groups.push(ids);
    }
    const edges = new Set<string>();
    for (const ids of groups) {
      for (let i = 0; i < ids.length; i++) {
        const a = ids[i], b = ids[(i + 1) % ids.length];
        if (a !== b) edges.add(a < b ? a + "|" + b : b + "|" + a);
      }
      for (let i = 2; i < ids.length - 1; i++) {
        const a = ids[0], b = ids[i];
        edges.add(a < b ? a + "|" + b : b + "|" + a);
      }
    }
    const at = new Map<string, {x:number; y:number}>();
    function ring(list: string[], radius: number) {
      list.forEach((id, i) => {
        const turn = (i / list.length) * Math.PI * 2 - Math.PI / 2;
        at.set(id, {x: 320 + Math.cos(turn) * radius, y: 320 + Math.sin(turn) * radius});
      });
    }
    ring([...nodes].filter(([, n]) => !n.outer).map(([id]) => id), 150);
    ring([...nodes].filter(([, n]) => n.outer).map(([id]) => id), 250);
    text(host, "p", "Corpus triangulation. Not a map. Works that share a reading form triangles. Context stays on the outer ring.");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 640 640");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Corpus triangulation. Not a map.");
    svg.style.cssText = "width:100%;height:auto;background:#071018;border-radius:12px";
    for (const key of edges) {
      const [a, b] = key.split("|");
      const left = at.get(a), right = at.get(b);
      if (!left || !right) continue;
      const line = document.createElementNS(svg.namespaceURI, "line");
      line.setAttribute("x1", String(left.x));
      line.setAttribute("y1", String(left.y));
      line.setAttribute("x2", String(right.x));
      line.setAttribute("y2", String(right.y));
      line.setAttribute("stroke", "#88ddbd");
      line.setAttribute("stroke-width", "1.2");
      svg.append(line);
    }
    for (const [id, node] of nodes) {
      const point = at.get(id);
      if (!point) continue;
      const dot = document.createElementNS(svg.namespaceURI, "circle") as SVGCircleElement;
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      dot.setAttribute("r", node.outer ? "5" : "7");
      dot.setAttribute("fill", node.outer ? "#23e8d0" : "#f6bb46");
      const tip = document.createElementNS(svg.namespaceURI, "title");
      tip.textContent = node.title;
      dot.append(tip);
      dot.style.cursor = "pointer";
      dot.addEventListener("click", () => {
        const doc = library.get(id) || books.get(id);
        if (!doc) return;
        work = doc; site = undefined; mode = "works"; render();
      });
      svg.append(dot);
    }
    host.append(svg);
  }
  function render(message="") {
    if (site!==activeSite) {
      request?.abort();
      request=undefined;
      el("receipt").textContent="";
      activeSite=site;
      if (site) void receipt(site);
    }
    navigation();
    list(true);
    const detail=el("detail"), related=el("related");
    detail.replaceChildren(); related.replaceChildren();
    article.scrollTop=0;
    if (message) text(detail,"p",message);
    article.append(el(work?"related":"receipt"),el(work?"receipt":"related"));
    if (!data) return;
    if (site) {
      text(detail,"small",site.role);
      text(detail,work?"h3":"h2",site.label);
      if (!work) text(detail,"p",site.lat.toFixed(4)+"°, "+site.lon.toFixed(4)+"° · "+site.docs.length+" linked works");

    } else if (!work) {
      text(detail,"small",isBody?"Body of work":"Reading by place");
      text(detail,"h2",corpusWorks+" works · "+data.positions.length+" place records");
      const placed = corpusUnplaced===1 ? "1 document has no coordinate." : corpusUnplaced+" documents have no coordinate.";
      text(detail,"p","Choose a place to see its reading list, or search all works. "+placed);
      if (offMap) text(detail,"p",offMap+" readings are off the map. Choose a collection to open them.");
      if (isBody || dock) meshCorpus(related);
      if (extended && Array.from(library.keys()).some(id=>geo.matches(id))) {
        const context=text(related,"button","Explore map context");
        context.className="shelf";
        text(context,"b",String(Array.from(library.keys()).filter(id=>geo.matches(id)).length));
        context.onclick=()=>{
          mode="works";subject.value="context";input.value="";results();
          el("list").querySelector("button")?.focus();
        };
      }
      if (extended && isBody) {
        text(related,"h3","Browse by collection");
        for (const topic of collections) {
          const shelf=text(related,"button",topic);
          shelf.className="shelf";
          const group=Array.from(library.values()).filter(d=>d.topic===topic);
          text(shelf,"b",String(group.length));
          shelf.onclick=()=>{
            mode="works";subject.value=topic;input.value="";page=0;
            work=group[0];site=undefined;render();
          };
        }
      }
      text(related,"h3","Start with a place");
      for (const id of ["yellowstone","gap:grid","atlas:lansing","seismic:WVT","water:wooster"]) {
        const p = data.positions.find(x=>x.id===id);
        if (!p) continue;
        const btn=text(related,"button",p.label);
        btn.className="row";
        text(btn,"span",p.role);
        btn.onclick=()=>{ site=p; mode="places"; input.value=""; render(); };
      }
    }
    for (const d of work ? [work] : site?.docs || []) {
      const card=text(related,"section","");
      text(card,"small",workLabel(d)+(d.status?" · "+d.status:""));
      text(card,work?"h2":"h3",d.title);
      if (!work && d.scope) text(card,"p",d.scope);
      if (!work) {
        const pick=text(card,"button",isBody?"View work":"Select work");
        pick.onclick=()=>{ work=d; render(); article.focus({preventScroll:true}); };
      } else {
        const source=text(card,"a","Read on sporePrint ↗") as HTMLAnchorElement;
        if (d.scope) text(card,"p",d.scope);
        source.href=d.href; source.target="_blank"; source.rel="noopener noreferrer";
        if (!site) geo.show(card,d.id,eye);
        if (site) {
          const back=text(related,"button","All works for "+site.label);
          back.onclick=()=>{work=undefined;render();};
        } else {
          const sites=data.positions.filter(p=>p.docs.some(x=>x.id===d.id));
          text(related,"h3",sites.length?"Linked places ("+sites.length+")":geo.matches(d.id)?"No assigned study site":"No assigned location");
          if (d.topic) {
            const peers=Array.from(library.values()).filter(x=>x.topic===d.topic);
            const i=peers.indexOf(d);
            if (i>=0 && peers.length>1) {
              const more=text(related,"section","");
              text(more,"small","More in "+d.topic);
              for (let j=1;j<=Math.min(3,peers.length-1);j++) {
                const other=peers[(i+j)%peers.length];
                const pick=text(more,"button",other.title);
                pick.className="row";
                pick.onclick=()=>{mode="works";subject.value=d.topic!;input.value="";work=other;render();};
              }
            }
          }
          for (const p of sites) {
            const button=text(related,"button",p.label);
            button.className="row";
            text(button,"span",p.role);
            button.onclick=()=>{site=p;mode="places";input.value="";render();};
          }
        }
      }
    }
  }
  // Keep HUD hotkeys from consuming keystrokes typed into the reader.
  dialog.addEventListener("keydown",e=>e.stopPropagation());
  function results(n=0) {
    page=n;
    el("list").scrollTop=0;
    list();
  }
  input.oninput=()=>results();
  el("prev").onclick=()=>results(page-1);
  el("next").onclick=()=>results(page+1);
  subject.onchange=()=>results();
  for (const key of modes) el(key).onclick=()=>{
    mode=key;
    input.value="";
    subject.value="";
    results();
  };
  async function open() {
    const role = document.body.dataset.eyeRole;
    if (!isBody && (role==="left" || role==="right")) eye=role;
    if (!dialog.open) dialog.showModal();
    if (data) { render(); return; }
    if (busy) return;
    // A deep link must resolve before an eye switch can carry its public IDs.
    if (!dock && (q.has("work") || q.has("site"))) {
      for (const key of ["left","right","cross"]) el(key).setAttribute("aria-disabled","true");
    } else if (!dock) {
      for (const side of ["left","right"] as const) link(side,route(false,side).href);
      link("cross",route(!isBody).href);
      el("cross").textContent = isBody ? "Return to HUD" : "Open in NestGate";
    }
    busy=true;
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),10000);
    el("count").textContent="Loading catalog…";
    el("list").replaceChildren();
    try {
      const supplement=widerReading();
      const geographyRequest=fetchGeography();
      const response=await fetch(CORPUS+"corpus.json",{credentials:"omit",cache:"no-store",signal:ctrl.signal});
      if (!response.ok) throw Error();
      const raw: Catalog=await response.json();
      if (!Array.isArray(raw.positions) || !Array.isArray(raw.unplaced) ||
          !raw.positions.every(p=>p && typeof p.id==="string" && typeof p.label==="string" &&
            typeof p.role==="string" && Number.isFinite(p.lat) && Math.abs(p.lat)<=90 &&
            Number.isFinite(p.lon) && Math.abs(p.lon)<=180 && Array.isArray(p.docs))) throw Error();
      const docs=raw.positions.flatMap(p=>p.docs).concat(raw.unplaced);
      if (!docs.every(validWork)) throw Error();
      books.clear();
      library.clear();
      for (const d of docs) {
        books.set(d.id,d);
        library.set(d.id,d);
      }
      corpusWorks = books.size;
      corpusUnplaced = raw.unplaced.length;
      const extra=await supplement;
      const contextCount=geo.accept(await geographyRequest,raw.index_sha256,EDITION);
      const original=new Set(docs.map(d=>d.href));
      extended=extra.length>0 && !extra.some(d=>books.has(d.id));
      if (extended) {
        const byURL=new Map(extra.map(d=>[d.href,d.topic]));
        for (const d of docs) d.topic=byURL.get(d.href) || originalTopics[d.id];
        for (const d of extra) {
          if (original.has(d.href)) continue;
          library.set(d.id,d);
        }
        offMap = library.size - books.size;
        for (const topic of collections) subject.add(new Option(topic,topic));
        if (contextCount) subject.add(new Option("Map context ("+contextCount+")","context"));
        const incoming=q.get("collection");
        if (incoming && (collections.includes(incoming) || (contextCount && incoming==="context")) && mode!=="places") subject.value=incoming;
      }
      data=raw;
      site=data.positions.find(p=>p.id===q.get("site"));
      work=library.get(q.get("work") || "");
      if (work && subject.value && (subject.value==="context" ? !geo.matches(work.id) : work.topic!==subject.value)) subject.value="";
      const unknown = (q.has("site")&&!site)||(q.has("work")&&!work);
      const mismatch=site && work && !site.docs.some(d=>d.id===work?.id);
      if (mismatch) site=undefined;
      if (dialog.open) render(unknown||mismatch ? "Selection unavailable in this catalog. Only verified links are shown." :
        !extended ? "Showing the geographic catalog. The wider collection is unavailable." : "");
    } catch {
      el("count").textContent="Catalog unavailable. The map links below still work.";
      text(el("list"),"button","Retry").onclick=()=>void open();
    } finally { clearTimeout(timer);busy=false; }
  }
  host.addEventListener("gaia-read",()=>void open());
  host.addEventListener("gaia-dock",()=>{
    if (new URLSearchParams(location.search).get("read") === "1") return;
    const slot = document.getElementById("gaia-right-foot");
    if (!slot || (slot.contains(host) && root.querySelector("section.corpus-dock"))) return;
    host.remove();
    mount();
  });
  void open();
}
mount();
