"use strict";
// Which flags are worth showing in this note: 3 or more hits, at or above a minimum rate per 1000 words. One instance of most patterns is normal; the signal is the count.
// Shared by the report and any surface that paints marks.
const { STORY_ONLY, ESSAY_ONLY } = require("./registry");

// Classes that are context or structure, not signals worth listing.
const SKIP = /^sl-(noun|verb|adj|adv|conj|dialogue|spec|radar|passive)$/;
const MIN_HITS = 3;
const MIN_RATE = 5; // the default; the writer can move it. It only bites in longer pieces, since 3 hits in under 600 words is already over 5.

// a: analyzeDoc result. minRate: hits per 1000 words. mode: "all", "essay" or "story" (which checks are hidden). Returns every flag row, and the ones that matter, busiest first.
function selectSignals(a, mode, minRate = MIN_RATE) {
  const W = a.stats.words, kw = W / 1000;
  const hidden = mode === "all" ? [] : mode === "story" ? ESSAY_ONLY : STORY_ONLY;
  const rows = [];
  for (const cls of Object.keys(a.counts)) {
    if (SKIP.test(cls) || hidden.includes(cls)) continue;
    const n = a.counts[cls];
    rows.push({ cls, n, paras: a.paraHits[cls] || 0, rate: W ? n / kw : 0 });
  }
  const interesting = rows.filter((r) => r.n >= MIN_HITS && r.rate >= minRate).sort((x, y) => y.rate - x.rate);
  return { rows, interesting };
}

module.exports = { selectSignals, SKIP, MIN_HITS, MIN_RATE };
