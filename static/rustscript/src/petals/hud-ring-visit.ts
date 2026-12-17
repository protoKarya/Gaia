/** The camera defaults unknown spots to Desk. Resolve ring selections before
 * invoking it. Document destinations come from HUD chrome and organ links. */
const documents = new Map([
  ["university","https://gaia.primals.eco/"],
  ["hire","https://kevin.primals.eco/"],
  ["play","https://nestgate.io/play?from=hud-trefoil"],
  ["detroit","https://detroit.primals.eco/"],
  ["tuebor","https://tuebor.primals.eco/"],
  ["body","https://nestgate.io/?from=vitruvian"],
  ["klein","/"],
  ["flybrain","/flybrain"],
  ["water","https://water.primals.eco/"],
  ["litho","/static/dual-ide.htm"],
  ["earth","/right-foot/"],
]);

const feeds = new Map([
  ["art","/api/paintings"], ["skin","/api/paintings"], ["mesh","/api/mesh/crosstalk"],
  ["primals","/api/primals"], ["desk","/api/senses?vantage=local"],
  ["skunky","/api/senses"], ["corona","/api/corona"],
  ["self-fp",""], ["mirror",""], ["membrane","/api/membrane/svg"],
]);

type Seat = {
  GaiaHudCam?: { byId(id:string):unknown; goto(id:string):unknown };
  GaiaSelfFootPrint?: { mountInto(n:HTMLElement,opts:{compact:boolean}):void };
};

function element<K extends keyof HTMLElementTagNameMap>(host:HTMLElement, tag:K, text="") {
  const n=document.createElement(tag);
  n.textContent=text;
  host.append(n);
  return n;
}

function link(host:HTMLElement,url:string,label:string) {
  const a=element(host,"a",label);
  a.href=url;
  a.dataset.chromePreserve="1";
}

function drawing(host:HTMLElement,src:string,alt:string) {
  const img=element(host,"img");
  img.alt=alt;
  img.onerror=()=>img.replaceWith(document.createTextNode("Drawing unavailable."));
  img.src=src;
}

async function render(key:string,path:string,host:HTMLElement,signal:AbortSignal) {
  const win=window as unknown as Seat;
  if (key==="self-fp") {
    const original=document.querySelector<SVGSVGElement>("#self-footprint #sfp-map");
    if (!win.GaiaSelfFootPrint && !original) throw Error();
    if (original) {
      // Keep the live SVG, its node listeners and unique IDs intact.
      const surface=original.parentElement!;
      const marker=document.createComment("SELF map");
      surface.before(marker);
      host.append(surface);
      signal.addEventListener("abort",()=>marker.replaceWith(surface),{once:true});
    } else win.GaiaSelfFootPrint!.mountInto(host,{compact:true});
    return;
  }
  if (key==="mirror") {
    element(host,"p","As above, so below · HUD and FootPrint");
    link(host,"/senses#vitruvian","HUD · compound eye");
    link(host,"https://footprint.primals.eco/footprint/membrane.html","FootPrint · thin map");
    link(host,"https://nestgate.io/atlas","NestGate · atlas");
    return;
  }
  if (key==="membrane") {
    drawing(host,path,"Live membrane");
    return;
  }
  const response=await fetch(path,{signal,cache:"no-store"});
  if (!response.ok) throw Error();
  const data=await response.json();
  if (signal.aborted) return;
  if (data.ok===false) throw Error();
  if (key==="art") {
    const gallery=element(host,"div");
    gallery.className="vl-gallery";
    for (const work of data.paintings) {
      if (typeof work.url!=="string" || !/^\/paintings\/[^/]+\.(jpe?g|webp|png)$/i.test(work.url)) continue;
      const a=element(gallery,"a");
      a.href=work.url;
      const img=element(a,"img");
      img.loading="lazy";
      img.alt=work.title || work.name;
      img.src=work.url;
      element(a,"span",img.alt);
    }
    if (!gallery.childElementCount) throw Error();
  } else if (key==="skin") {
    element(host,"p","Ectoderm · "+data.total_eaten+" works");
    element(host,"small","Open 365 on the metabolism ring to browse the gallery.");
    const list=element(host,"ul");
    for (const work of data.paintings.slice(0,12)) element(list,"li",work.title || work.name);
  } else if (key==="mesh") {
    element(host,"p","Crosstalk");
    // Counts only. Do not mirror messages or task contents onto the face.
    element(host,"strong",data.messages.length+" messages · "+data.tasks.length+" tasks");
  } else if (key==="primals") {
    element(host,"p",data.primals_alive+" of "+data.primals_total+" alive");
    const list=element(host,"ul");
    for (const item of data.roster) element(list,"li",item.id+" · "+(item.alive?"alive":"quiet"));
  } else if (key==="desk") {
    element(host,"p","Local senses · "+data.primals_alive+" primals · "+data.capabilities+" capabilities");
    link(host,"/experiments","Experiments");
    link(host,"/static/dual-ide.htm","Dual IDE");
  } else if (key==="skunky") {
    element(host,"p","Nest · "+(data.swarmvine_gossip.alive ? "SwarmVine live" : "SwarmVine quiet"));
    drawing(host,"/api/atlas/svg","Solar atlas");
    link(host,"https://nestgate.io/?from=hud-trefoil","Open NestGate");
  } else if (key==="corona") {
    if (!data.corona_svg) throw Error();
    element(host,"p",data.moon_phase+" · "+data.moon_lit_pct+"% lit");
    drawing(host,"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(data.corona_svg),"NestGate orrery");
  }
}

export function visit(key:string, source:HTMLButtonElement, rail:HTMLDetailsElement) {
  const url=documents.get(key);
  if (url) { location.assign(url); return; }
  const path=feeds.get(key);
  if (path===undefined) { source.click(); return; }
  const cam=(window as unknown as Seat).GaiaHudCam;
  const dialog=document.createElement("dialog");
  dialog.id="vl-destination";
  dialog.dataset.destination=key;
  dialog.setAttribute("aria-labelledby","vl-destination-title");
  const header=element(dialog,"header");
  const title=element(header,"h2",source.textContent || key);
  title.id="vl-destination-title";
  const close=element(header,"button","Back to rings");
  close.type="button";
  close.onclick=()=>dialog.close();
  const content=element(dialog,"article");
  const controller=new AbortController();
  const from=location.href;
  const previous=history.state;
  const hash="#"+(source.dataset.tab || key);
  const leave=()=>dialog.close();
  dialog.onclose=()=>{
    window.removeEventListener("popstate",leave);
    if(location.hash===hash) history.replaceState(previous,"",from);
    controller.abort();
    dialog.remove();
    if (rail.isConnected) {
      rail.open=true;
      rail.querySelector<HTMLButtonElement>('[data-route="'+key+'"]')?.focus({preventScroll:true});
    }
  };
  document.body.append(dialog);
  dialog.showModal();
  history.replaceState(previous,"",hash);
  window.addEventListener("popstate",leave,{once:true});
  if (cam?.byId(key)) cam.goto(key);
  content.setAttribute("aria-busy","true");
  void render(key,path,content,controller.signal).catch(()=>{
    if (!controller.signal.aborted) content.textContent="This view is unavailable. Close and retry.";
  }).finally(()=>content.removeAttribute("aria-busy"));
}

export function open(key: string): void {
  const name = (key || "").replace(/^#/, "").toLowerCase();
  if (documents.has(name)) {
    location.assign(documents.get(name)!);
    return;
  }
  if (!feeds.has(name)) return;
  if (document.querySelector(`dialog[data-destination="${name}"]`)) return;
  const source = document.querySelector<HTMLButtonElement>(`[data-route="${name}"]`) || document.createElement("button");
  if (!source.isConnected) source.type = "button";
  if (!source.textContent) source.textContent = name === "self-fp" ? "SELF FP" : name;
  source.dataset.tab = name;
  const rail = source.closest("details") || document.createElement("details");
  visit(name, source, rail);
}

const ringApi = { open, visit };
(window as unknown as { GaiaRingVisit?: typeof ringApi }).GaiaRingVisit = ringApi;
window.addEventListener("popstate", () => {
  const name = (location.hash || "").replace(/^#/, "").toLowerCase();
  if (feeds.has(name)) open(name);
});
