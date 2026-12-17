/** S.7.4 links refer to an area of discussion or an existing site, never both. */
type Region = { label: string };
type Reference = { area: string; role: string; note: string; line: number };
type Links = { title: string; links: Reference[] };
type Geo = {
  schema:number; index:string; revision:string;
  areas:Record<string,Region>; works:Record<string,Links>; sites:Record<string,{docs:string[]}>;
};
const ROOT = "https://footprint.primals.eco/footprint/";

export async function fetchGeography(): Promise<Geo | undefined> {
  const ctrl = new AbortController();
  const timer = setTimeout(()=>ctrl.abort(),3800);
  try {
    const r=await fetch(ROOT+"atlas/reading-geography.json?v=74",{
      credentials:"omit",referrerPolicy:"no-referrer",signal:ctrl.signal
    });
    if (!r.ok) return;
    const g:Geo=await r.json();
    if (g.schema!==1 || !g.sites || !g.works || !g.areas) return;
    for (const w of Object.values(g.works)) {
      if (!Array.isArray(w.links) || !w.links.every(x=>Object.hasOwn(g.areas,x.area) &&
          typeof g.areas[x.area].label==="string" && typeof x.note==="string" && typeof x.role==="string")) return;
    }
    if (Object.values(g.sites).some(p=>!Array.isArray(p.docs))) return;
    return g;
  } catch { return; }
  finally { clearTimeout(timer); }
}

export function geography(root:ShadowRoot) {
  const earth = root.getElementById("world") as HTMLAnchorElement;
  let geo:Geo | undefined;
  function route(eye:string,work?:string,area?:string,site?:string) {
    const params = new URLSearchParams({eye});
    if (work) params.set("read",work);
    if (area) params.set("area",area);
    if (site) params.set("site",site);
    return ROOT+"membrane.html#"+params;
  }
  function links(id:string) {
    return geo && Object.hasOwn(geo.works,id) ? geo.works[id].links : [];
  }
  return {
    accept(g:Geo|undefined,index:string|undefined,revision:string) {
      geo=g && g.index===index && g.revision===revision ? g : undefined;
      return geo && Object.values(geo.works).filter(w=>w.links.length).length;
    },
    matches(id:string) { return links(id).length>0; },
    areas() {
      const book = geo;
      if (!book) return [] as {id:string; label:string; works:string[]}[];
      return Object.entries(book.areas).map(([id, area]) => ({
        id, label: area.label,
        works: Object.entries(book.works).filter(([, w]) => w.links.some(x => x.area===id)).map(([k]) => k)
      })).filter(area => area.works.length>0);
    },
    search(id:string) {
      return links(id).map(x=>[geo!.areas[x.area].label,x.role,x.note].join(" ")).join(" ");
    },
    update(eye:string,site?:string,work?:string) {
      const selected = site && geo && Object.hasOwn(geo.sites,site) ? geo.sites[site] : undefined;
      const area=work && links(work)[0]?.area;
      if (selected && (!work || selected.docs.includes(work))) {
        earth.href=route(eye,work,undefined,site);
        earth.textContent="Left Foot · Site";
      } else if (work && area) {
        earth.href=route(eye,work,area);
        earth.textContent="Left Foot · Context";
      } else {
        earth.href=ROOT;
        earth.textContent="Left Foot · Earth";
      }
    },
    show(card:HTMLElement,work:string,eye:string) {
      for (const ref of links(work)) {
        const block=document.createElement("section");
        block.className="area-ref";
        const label=document.createElement("small");
        label.textContent=ref.role+" · Context only";
        const note=document.createElement("p");
        note.textContent=ref.note;
        const a=document.createElement("a");
        a.textContent="View "+geo!.areas[ref.area].label+" on FootPrint →";
        a.href=route(eye,work,ref.area);
        block.append(label,note,a);
        card.append(block);
      }
    }
  };
}
