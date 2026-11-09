"use strict";
// Which flags are worth showing in this note: those above your usual rate, or, with no profile, any with 3 or more hits.
// One instance of most patterns is normal; the signal is the count. Shared by the report and any surface that paints marks.
const { STORY_ONLY, ESSAY_ONLY } = require("./registry");

// Classes that are context or structure, not signals worth listing.
const SKIP = /^sl-(noun|verb|adj|adv|conj|dialogue|spec|radar|passive)$/;
const PLAIN_MIN_HITS = 3;

// a: analyzeDoc result. profile: the usual-range profile for this mode, or null. Returns every flag row, the ones that matter, and the helper that compares a value to the usual range.
function selectSignals(a, mode, profile) {
  const W = a.stats.words, kw = W / 1000;
  const hidden = mode === "all" ? [] : mode === "story" ? ESSAY_ONLY : STORY_ONLY; // "all" hides nothing (the Forge app lists every check)
  const mark = (key, v) => { const p = profile && profile.metrics[key]; if (!p || !Number.isFinite(v)) return null; return { lo: p.p10, hi: p.p90, st: v < p.p10 ? "lo" : v > p.p90 ? "hi" : "ok" }; };
  const rows = [];
  for (const cls of Object.keys(a.counts)) {
    if (SKIP.test(cls) || hidden.includes(cls)) continue;
    const n = a.counts[cls], rate = W ? n / kw : 0, u = mark("rate:" + cls, rate);
    rows.push({ cls, n, paras: a.paraHits[cls] || 0, rate, u });
  }
  const interesting = rows.filter((r) => (r.u ? r.u.st === "hi" : r.n >= PLAIN_MIN_HITS)).sort((x, y) => (y.u ? y.rate / (y.u.hi || 0.1) : 1) - (x.u ? x.rate / (x.u.hi || 0.1) : 1));
  return { rows, interesting, mark };
}

module.exports = { selectSignals, SKIP, PLAIN_MIN_HITS };
