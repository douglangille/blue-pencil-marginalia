"use strict";
// The headless report: the engine's analysis on one text, as data (json) and as markdown for a reader or the blue-pencil skill.
const nlp = require("./nlp");
const { analyzeDoc } = require("./analyze");
const { LABEL, STORY_ONLY, ESSAY_ONLY, categoryOf } = require("./registry");
const { classify } = require("./profile");
const { LINT_LABEL } = require("./lint");

// Classes that are context or structure, not signals worth listing.
const SKIP = /^sl-(noun|verb|adj|adv|conj|dialogue|spec|radar|passive)$/;
const NUM = [["avgSentence", "Average sentence (words)"], ["variation", "Sentence variation"], ["lumpiness", "Lumpiness"], ["pacing", "Pacing exponent"], ["grade", "Reading grade"], ["contractPer100", "Contractions per 100 words"], ["shortPct", "Short sentences %"], ["paraCV", "Paragraph variation"], ["adverbPct", "Adverbs %"], ["passivePct", "Passive %"], ["specificsPer100", "Specifics per 100 words"], ["mattr", "Vocabulary diversity"]];
const f = (n, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : "-");

// opts: { file, mode: "essay"|"story"|"auto", profiles: {essay, story}, examples, strict, lint }
// lint: optional hits from lintProse (spelling and grammar), already computed, since Harper is async.
function buildReport(text, opts = {}) {
  const { file = "text", profiles = {}, examples = 4, strict = false, lint = null } = opts;
  const a = analyzeDoc(nlp, text);
  let mode = opts.mode || "auto", modeNote = "";
  if (mode === "auto") { const c = classify(a, profiles); mode = c ? c.label : "essay"; modeNote = c ? ` (auto, ${Math.round(c.p * 100)}%)` : " (auto failed, defaulted)"; }
  const prof = profiles[mode];
  const W = a.stats.words, kw = W / 1000;
  const hidden = mode === "story" ? ESSAY_ONLY : STORY_ONLY;
  const lineOf = (off) => text.slice(0, off).split("\n").length;
  const snip = (h) => {
    const ls = text.lastIndexOf("\n", h.from - 1) + 1, le = text.indexOf("\n", h.to); const line = text.slice(ls, le < 0 ? undefined : le);
    const s = Math.max(0, h.from - ls - 50), e = Math.min(line.length, h.to - ls + 50);
    return (s ? "…" : "") + line.slice(s, e).trim() + (e < line.length ? "…" : "");
  };
  const mark = (key, v) => { const p = prof && prof.metrics[key]; if (!p || !Number.isFinite(v)) return null; return { lo: p.p10, hi: p.p90, st: v < p.p10 ? "lo" : v > p.p90 ? "hi" : "ok" }; };

  const rows = [];
  for (const cls of Object.keys(a.counts)) {
    if (SKIP.test(cls) || hidden.includes(cls)) continue;
    const n = a.counts[cls], rate = W ? n / kw : 0, u = mark("rate:" + cls, rate);
    rows.push({ cls, n, paras: a.paraHits[cls] || 0, rate, u });
  }
  const em = (text.match(/—/g) || []).length, semi = (text.match(/;/g) || []).length;
  const punctRate = W ? (em + semi) / kw : 0, punctUsual = mark("rate:sl-punct", punctRate);
  const interesting = rows.filter((r) => (r.u ? r.u.st === "hi" : r.n >= 3)).sort((x, y) => (y.u ? y.rate / (y.u.hi || 0.1) : 1) - (x.u ? x.rate / (x.u.hi || 0.1) : 1));
  const numbers = NUM.map(([k, label]) => ({ key: k, label, value: a.stats[k], usual: mark(k, a.stats[k]) })).filter((n) => n.usual && n.usual.st !== "ok");

  const data = {
    file, mode, words: W, sentences: a.stats.sentences, paragraphs: a.stats.paragraphs, profile: prof ? { n: prof.n, folder: prof.folder } : null,
    dashes: { emDashes: em, semicolons: semi, ratePer1000: punctRate, usual: punctUsual, strict },
    numbers,
    signals: interesting.map((r) => ({ rule: r.cls, label: LABEL[r.cls] || r.cls, category: categoryOf(r.cls), hits: r.n, paragraphs: r.paras, ratePer1000: r.rate, usualMax: r.u ? r.u.hi : null })),
    lint: lint ? lint.map((h) => ({ rule: h.rule, class: h.cls, category: h.category, kind: h.kind, from: h.from, to: h.to, line: lineOf(h.from), text: text.slice(h.from, h.to), message: h.message, suggestions: h.suggestions })) : null,
    hits: a.hits.filter((h) => interesting.some((r) => r.cls === h.cls)).map((h) => ({ rule: h.cls, category: categoryOf(h.cls), from: h.from, to: h.to, line: lineOf(h.from), text: text.slice(h.from, h.to), context: snip(h) })),
  };

  const out = [];
  out.push(`# Blue Pencil report: ${file}`, "", `${W} words, ${a.stats.sentences} sentences, ${a.stats.paragraphs} paragraphs. Mode: ${mode}${modeNote}.${prof ? ` Compared with your usual range (${prof.n} finished ${mode === "story" ? "stories" : "essays"}).` : " No profile found, so no comparison."}`, "");
  if (strict) out.push("## Hard rules (strict: a draft written by an agent)", `- Em dashes: ${em}${em ? " FAIL" : " ok"}`, `- Semicolons: ${semi}${semi ? " FAIL" : " ok"}`, "");
  else out.push("## Em dashes and semicolons", `- Em dashes: ${em}. Semicolons: ${semi}. Rate: ${f(punctRate)} per 1000 words${punctUsual ? ` (usual max ${f(punctUsual.hi)}, ${punctUsual.st === "hi" ? "above" : "within"})` : ""}.`, "- A cluster above your usual rate is worth a look. A lone instance is not.", "");
  out.push("## Numbers outside your usual range");
  for (const n of numbers) out.push(`- ${n.label}: ${f(n.value, 2)} ${n.usual.st === "hi" ? "▲" : "▼"} (usual ${f(n.usual.lo, 2)} to ${f(n.usual.hi, 2)})`);
  if (!numbers.length) out.push("- none");
  out.push("", "## Signals above your usual rate (per 1000 words)", "", "| Signal | Hits | Paragraphs | Rate | Usual max |", "|---|---|---|---|---|");
  for (const r of interesting) out.push(`| ${LABEL[r.cls] || r.cls} | ${r.n} | ${r.paras}/${a.stats.paragraphs} | ${f(r.rate)} | ${r.u ? f(r.u.hi) : "n/a"} |`);
  if (!interesting.length) out.push("| none | | | | |");
  out.push("", "## Examples (for judgment, one line each)");
  for (const r of interesting) {
    out.push(`- **${LABEL[r.cls] || r.cls}**`);
    for (const h of a.hits.filter((x) => x.cls === r.cls).slice(0, examples)) out.push(`  - L${lineOf(h.from)}: ${snip(h)}`);
  }
  if (lint) {
    const cats = ["spelling", "grammar", "style"].map((c) => [c, lint.filter((h) => h.category === c)]);
    out.push("", "## Spelling and grammar (Harper)", "", cats.map(([c, hs]) => `${c}: ${hs.length}`).join(", ") + ".");
    for (const [c, hs] of cats) {
      if (!hs.length) continue;
      out.push("", `**${LINT_LABEL[hs[0].cls]}**`);
      for (const h of hs.slice(0, Math.max(examples, 8))) out.push(`- L${lineOf(h.from)}: "${text.slice(h.from, h.to).slice(0, 40)}"${h.suggestions[0] ? ` → ${h.suggestions[0]}` : ""} (${h.message.replace(/\s+/g, " ").slice(0, 90)})`);
      if (hs.length > Math.max(examples, 8)) out.push(`- …and ${hs.length - Math.max(examples, 8)} more`);
    }
  }
  out.push("", "Signals, not verdicts. A mark means look, not fix. Protect rough edges you chose.");
  return { data, markdown: out.join("\n") };
}

module.exports = { buildReport };
