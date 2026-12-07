// FOSSIL POINTER — NO JS JELLY
// Was 4243-line prototype. Lexicon lives in Rust:
//   primals/squirrel/crates/services/chipmunk-lexicon
// Jelly archive: wateringHole/fossilRecord/wave184_no_js_jelly/chipmunk-commands.js
// DOM mouth bridge → TypeScript (pending) / squirrel MCP call_method.
(function (global) {
  'use strict';
  global._chipmunkCommands = function (ctx) {
    console.warn('[chipmunk] JS jelly fossilized — use squirrel-chipmunk-lexicon (Rust). ctx=', !!ctx);
    return {
      fossil: true,
      lexicon: 'squirrel-chipmunk-lexicon',
      distill: function () { return { type: 'fossil', text: 'chipmunk mouth → Rust lexicon', intrigue: 1 }; },
      sing: function () {},
      sendNote: function () {},
      pollinate: function () {},
      pollinateBurst: function () {},
      crossPollinate: function () {},
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
