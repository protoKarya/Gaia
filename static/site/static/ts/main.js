/**
 * Gaia Mesh Site Tree nav chrome (Taxus TypeScript · no npm).
 * Mirrors organs → live HUD / nestgate tips.
 */
import { greeting } from "./greeting.js";
const ORGANS = [
    { href: "/", label: "Site" },
    { href: "/land/", label: "LAND" },
    { href: "/head/", label: "HEAD" },
    { href: "/body/", label: "BODY" },
    { href: "/crown/", label: "CROWN" },
    { href: "/other/", label: "OTHER" },
    { href: "https://hud.primals.eco/", label: "dissolve LIVE" },
];
document.body.dataset.taxusGreeting = greeting;
document.body.dataset.gaiaSiteTree = "1";
document.documentElement.dataset.meshLaw =
    "CROWN:github.io|HEAD:hud+self-fp|BODY:nestgate|LAND:primals|OTHER:earth-fp";
function knitNav() {
    if (document.getElementById("gaia-site-nav"))
        return;
    const nav = document.createElement("nav");
    nav.id = "gaia-site-nav";
    nav.setAttribute("aria-label", "Gaia mesh Site Tree organs");
    nav.style.cssText =
        "display:flex;flex-wrap:wrap;gap:8px;padding:10px 14px;border-bottom:1px solid #334155;font:700 11px/1.2 ui-monospace,monospace;background:#0c0a08;touch-action:manipulation";
    ORGANS.forEach((o) => {
        const a = document.createElement("a");
        a.href = o.href;
        a.textContent = o.label;
        a.style.cssText =
            "color:#99f6e4;text-decoration:none;border:1px solid #2dd4bf55;padding:10px 12px;border-radius:10px;min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent";
        nav.appendChild(a);
    });
    document.body.insertBefore(nav, document.body.firstChild);
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", knitNav);
}
else {
    knitNav();
}
//# sourceMappingURL=main.js.map