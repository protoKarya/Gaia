/**
 * aspect-stabilize — L 9:16 · Gaia 1:1 (9:9≡16:16) · R 16:9 on ALL Gaia sites.
 * Protein: emitted/aspect-stabilize.js
 * Loaded by chrome-wire + doc_wrap + experiment faces so phone/desk frames stabilize mesh-wide.
 */
export const ASPECT_LAW = {
  L: "9:16",
  R: "16:9",
  Gaia: "1:1",
  aliases: ["9:9", "16:16", "square", "gaia", "1:1"],
  say: "L mobile 9:16 · R desk 16:9 · Gaia square 9:9≡16:16",
} as const;

declare global {
  interface Window {
    GaiaAspectStabilize?: {
      law: typeof ASPECT_LAW;
      run: () => string;
      detectSeat: () => string;
      apply: (seat: string) => unknown;
      v: number;
    };
    GaiaStereoChiasm?: {
      aspectChiasm?: () => unknown;
      aspectLaw?: () => { seat?: string };
    };
  }
}

// Browser IIFE lives in emitted protein; this RNA documents the law for MEITOU.
