/**
 * molsearch-core — classic window-safe RNA
 * Protein served at: /static/molsearch-core.js (NOT amalgam emit — the desk and Node load that file)
 * Seeded MCTS on the LEAD descriptors. A catalog screen stays out of this petal.
 */
// @ts-nocheck

/* MolSearch fixture core. Same heuristic as ecoPrimals/tideGlass tideglass-molsearch:
   apply_action, Lipinski score, UCB1, and MCTS optimize on the LEAD compound.
   Descriptor edits, not a chemistry library and not a screened catalog. */
(function (root) {
  "use strict";

  var VERSION = "molsearch-core 1";
  var ACTIONS = ["methyl", "hydroxyl", "remove", "saturate", "fluorine"];

  function mulberry32(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function lead() {
    return {
      id: "LEAD",
      bits: [1, 0, 1, 0],
      mw: 350,
      logP: 3,
      tpsa: 70,
      hba: 4,
      hbd: 2,
      rotatable: 3,
      aromatic: 2
    };
  }

  function clone(state) {
    return {
      id: state.id,
      bits: state.bits.slice(),
      mw: state.mw,
      logP: state.logP,
      tpsa: state.tpsa,
      hba: state.hba,
      hbd: state.hbd,
      rotatable: state.rotatable,
      aromatic: state.aromatic
    };
  }

  function applyAction(state, action) {
    var next = clone(state);
    if (action === "methyl" || action === "hydroxyl") {
      next.mw += 15;
      next.logP += 0.3;
      next.bits.push(1);
    } else if (action === "remove") {
      next.mw = Math.max(50, next.mw - 15);
      next.logP -= 0.2;
      if (next.bits.length) next.bits.pop();
    } else if (action === "saturate") {
      next.aromatic += 1;
      next.tpsa += 5;
      next.bits.push(1);
    } else if (action === "fluorine") {
      next.hba += 1;
      next.tpsa += 3;
    }
    return next;
  }

  function lipinski(state) {
    var score = 1;
    if (state.mw > 500) score -= 0.25;
    if (state.logP > 5) score -= 0.25;
    if (state.hba > 10) score -= 0.25;
    if (state.hbd > 5) score -= 0.25;
    return Math.max(0, Math.min(1, score));
  }

  function potencyProxy(state) {
    return Math.abs(state.logP - 2.5) / 5 + state.mw / 500;
  }

  function scoreState(state, target) {
    var potency = 1 / (1 + Math.abs(potencyProxy(state) - target));
    return potency * 0.7 + lipinski(state) * 0.3;
  }

  function node(state, action, depth) {
    return { state: state, action: action || null, visits: 0, total: 0, children: [], depth: depth || 0 };
  }

  function ucb1(child, parentVisits, c) {
    if (child.visits === 0) return Infinity;
    var exploit = child.total / child.visits;
    var explore = c * Math.sqrt(Math.log(parentVisits) / child.visits);
    return exploit + explore;
  }

  function bestChild(parent, c) {
    var best = -1;
    var bestScore = -Infinity;
    var i;
    for (i = 0; i < parent.children.length; i++) {
      var score = ucb1(parent.children[i], parent.visits, c);
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    }
    return best;
  }

  function selectPath(rootNode, c) {
    var path = [];
    var current = rootNode;
    while (current.children.length) {
      var index = bestChild(current, c);
      if (index < 0) break;
      path.push(index);
      current = current.children[index];
    }
    return path;
  }

  function nodeAt(rootNode, path) {
    var current = rootNode;
    var i;
    for (i = 0; i < path.length; i++) {
      current = current.children[path[i]];
      if (!current) return null;
    }
    return current;
  }

  function backprop(rootNode, path, reward) {
    rootNode.visits += 1;
    rootNode.total += reward;
    var i;
    for (i = 0; i < path.length; i++) {
      var step = nodeAt(rootNode, path.slice(0, i + 1));
      if (!step) break;
      step.visits += 1;
      step.total += reward;
    }
  }

  function optimize(initial, options) {
    var opts = options || {};
    var actions = opts.actions || ACTIONS;
    if (!actions.length) return { error: "MCTS requires at least one molecular action" };
    var iterations = opts.iterations == null ? 100 : opts.iterations;
    var maxDepth = opts.maxDepth == null ? 4 : opts.maxDepth;
    var c = opts.exploration == null ? 1.414 : opts.exploration;
    var target = opts.target == null ? 0.5 : opts.target;
    var rng = mulberry32(opts.seed == null ? 2026 : opts.seed);
    var rootNode = node(clone(initial), null, 0);
    var bestReward = -Infinity;
    var bestState = clone(initial);
    var bestActions = [];
    var n;
    for (n = 0; n < iterations; n++) {
      var path = selectPath(rootNode, c);
      var leaf = nodeAt(rootNode, path);
      if (!leaf) continue;
      var rewardPath = path;
      if (leaf.depth < maxDepth) {
        var action = actions[Math.floor(rng() * actions.length)];
        var childState = applyAction(leaf.state, action);
        leaf.children.push(node(childState, action, leaf.depth + 1));
        rewardPath = path.concat([leaf.children.length - 1]);
      }
      var state = nodeAt(rootNode, rewardPath).state;
      var rollout = Math.floor(rng() * 4);
      var k;
      for (k = 0; k < rollout; k++) {
        state = applyAction(state, actions[Math.floor(rng() * actions.length)]);
      }
      var reward = scoreState(state, target);
      backprop(rootNode, rewardPath, reward);
      if (reward > bestReward) {
        bestReward = reward;
        bestState = state;
        bestActions = [];
        var walk = rootNode;
        var p;
        for (p = 0; p < rewardPath.length; p++) {
          walk = walk.children[rewardPath[p]];
          if (walk && walk.action) bestActions.push(walk.action);
        }
      }
    }
    return {
      best_reward: bestReward,
      iterations: iterations,
      mw: bestState.mw,
      logP: bestState.logP,
      actions: bestActions,
      initial_score: scoreState(initial, target)
    };
  }

  function selfCheck() {
    var results = [];
    function check(what, pass, detail) {
      results.push({ what: what, pass: !!pass, detail: detail });
    }
    var base = { id: "LEAD", bits: [0, 1], mw: 300, logP: 2, tpsa: 60, hba: 3, hbd: 1, rotatable: 2, aromatic: 1 };
    var added = applyAction(base, "methyl");
    check("methyl adds 15 Da", added.mw === 315, String(added.mw));
    check("methyl raises logP by 0.3", Math.abs(added.logP - 2.3) < 1e-12, String(added.logP));
    var heavy = clone(base);
    heavy.mw = 600;
    heavy.logP = 6;
    heavy.hba = 11;
    heavy.hbd = 6;
    check("Lipinski drops four quarters", lipinski(heavy) === 0, String(lipinski(heavy)));
    var child = node(lead(), "methyl", 1);
    check("unvisited UCB1 is open", ucb1(child, 1, 1.414) === Infinity, "inf");
    var empty = optimize(lead(), { actions: [], seed: 2026 });
    check("no actions is an error", !!empty.error, empty.error || "");
    var start = lead();
    var run = optimize(start, { iterations: 100, maxDepth: 4, target: 0.5, seed: 2026 });
    var again = optimize(start, { iterations: 100, maxDepth: 4, target: 0.5, seed: 2026 });
    check("100 iterations", run.iterations === 100, String(run.iterations));
    check("reward holds half the start", run.best_reward >= run.initial_score * 0.5, run.best_reward + " vs " + run.initial_score);
    check("same seed repeats", run.best_reward === again.best_reward && run.mw === again.mw, String(run.best_reward));
    var passed = results.filter(function (row) { return row.pass; }).length;
    return {
      version: VERSION,
      results: results,
      passed: passed,
      total: results.length,
      ok: passed === results.length,
      best_reward: run.best_reward,
      initial_score: run.initial_score,
      mw: run.mw,
      logP: run.logP
    };
  }

  var api = {
    VERSION: VERSION,
    applyAction: applyAction,
    lipinski: lipinski,
    scoreState: scoreState,
    optimize: optimize,
    lead: lead,
    selfCheck: selfCheck
  };
  root.MolSearchCore = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : globalThis);
