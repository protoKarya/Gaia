/**
 * localize — timezone/locale → tuebor zones (RNA).
 * Protein: emitted/localize.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

function detect() {
    let tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    let lang = navigator.language || "en";
    let zone = "globe";
    if (tz.includes("America/Detroit") || tz.includes("America/New_York")) zone = "michigan";
    else if (tz.includes("America/Chicago")) zone = "midwest";
    else if (tz.includes("America/")) zone = "us";
    else if (tz.includes("Europe/")) zone = "europe";
    else if (tz.includes("Asia/")) zone = "asia";
    else if (tz.includes("Australia/")) zone = "oceania";
    document.body.setAttribute("data-locale-zone", zone);
    document.body.setAttribute("data-locale-lang", lang.slice(0,2));
    return { zone: zone, lang: lang, tz: tz };
  }

function boot(): void {
  (detect)();
}

const api = {
  v: 2,
  rna: true,
  detect: detect,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "Localize",
};
register("localize", api);
(window as unknown as Record<string, unknown>).Localize = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as localize };
