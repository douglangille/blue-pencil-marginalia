"use strict";
// Usual-range profiles: how a body of finished writing measures, and which kind of writing an open note resembles.
const { RULES_VERSION, FLAG_CLASSES } = require("./registry");

const PROFILE_STATS = ["avgSentence", "variation", "lumpiness", "pacing", "grade", "adverbPct", "passivePct", "dialogueParaPct", "dialogueWordPct", "longestEven", "pastPct", "thirdPct", "secondPct", "mattr", "fog", "complexPct", "adjPct", "shortPct", "paraCV", "longestPara", "headingsPer1000", "listPer1000", "contractPer100", "specificsPer100", "openClose"];

// Essay or story? Naive Bayes over six numbers, using the means and spreads in the two profiles.
const DETECT = ["pastPct", "thirdPct", "secondPct", "dialogueParaPct", "grade", "rate:sl-filter"];
function classify(a, profiles) {
  const w = a.stats.words;
  if (w < 150 || !profiles.essay || !profiles.story) return null;
  const vals = { pastPct: a.stats.pastPct, thirdPct: a.stats.thirdPct, secondPct: a.stats.secondPct, dialogueParaPct: a.stats.dialogueParaPct, grade: a.stats.grade, "rate:sl-filter": ((a.counts["sl-filter"] || 0) * 1000) / w };
  const ll = { essay: 0, story: 0 };
  for (const k of DETECT) for (const lab of ["essay", "story"]) {
    const m = profiles[lab].metrics[k];
    if (!m || m.sd == null) return null;
    const sd = Math.max(m.sd, 0.3);
    ll[lab] += -Math.log(sd) - (vals[k] - m.mean) ** 2 / (2 * sd * sd);
  }
  const pStory = 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, ll.story - ll.essay))));
  return { label: pStory >= 0.5 ? "story" : "essay", p: Math.max(pStory, 1 - pStory) };
}

function quant(arr) {
  const v = [...arr].sort((a, b) => a - b);
  const q = (p) => v[Math.min(v.length - 1, Math.floor(p * v.length))];
  const mean = v.reduce((a, b) => a + b, 0) / v.length;
  const sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length);
  return { p10: q(0.1), p90: q(0.9), mean, sd };
}


// rows: analyzeDoc results for the finished pieces (the caller drops short ones). Returns the profile object saved as profile-<kind>.json.
function buildProfile(kind, folder, rows) {
  const metrics = {};
  for (const k of PROFILE_STATS) metrics[k] = quant(rows.map((a) => a.stats[k]).filter((v) => Number.isFinite(v)));
  for (const c of FLAG_CLASSES) metrics["rate:" + c] = quant(rows.map((a) => ((a.counts[c] || 0) * 1000) / a.stats.words));
  return { kind, folder, built: new Date().toISOString(), rules: RULES_VERSION, n: rows.length, metrics };
}

module.exports = { PROFILE_STATS, DETECT, classify, quant, buildProfile };
