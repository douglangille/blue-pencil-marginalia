"use strict";
// The headless report: the engine's analysis on one text, as data (json) and as markdown for a reader or the blue-pencil skill.
const nlp = require("./nlp");
const { analyzeDoc } = require("./analyze");
const { LABEL, categoryOf } = require("./registry");
const { GROUP_OF } = require("./proof");
const { selectSignals, MIN_RATE } = require("./signals");
const { LINT_LABEL } = require("./lint");

const NUM = [["avgSentence", "Average sentence (words)"], ["variation", "Sentence variation"], ["lumpiness", "Lumpiness"], ["pacing", "Pacing exponent"], ["grade", "Reading grade"], ["contractPer100", "Contractions per 100 words"], ["shortPct", "Short sentences %"], ["paraCV", "Paragraph variation"], ["adverbPct", "Adverbs %"], ["passivePct", "Passive %"], ["specificsPer100", "Specifics per 100 words"], ["mattr", "Vocabulary diversity"]];
const f = (n, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : "-");

// opts: { file, examples, strict, lint, minRate }
// lint: optional hits from lintProse (spelling and grammar), already computed, since Harper is async.
function buildReport(text, opts = {}) {
  const { file = "text", examples = 4, strict = false, lint = null, minRate = MIN_RATE } = opts;
  const a = analyzeDoc(nlp, text);
  const W = a.stats.words, kw = W / 1000;
  const lineOf = (off) => text.slice(0, off).split("\n").length;
  const snip = (h) => {
    const ls = text.lastIndexOf("\n", h.from - 1) + 1, le = text.indexOf("\n", h.to); const line = text.slice(ls, le < 0 ? undefined : le);
    const s = Math.max(0, h.from - ls - 50), e = Math.min(line.length, h.to - ls + 50);
    return (s ? "…" : "") + line.slice(s, e).trim() + (e < line.length ? "…" : "");
  };
  const { interesting } = selectSignals(a, "all", minRate);
  const em = (text.match(/—/g) || []).length, semi = (text.match(/;/g) || []).length;
  const punctRate = W ? (em + semi) / kw : 0;
  const numbers = NUM.map(([k, label]) => ({ key: k, label, value: a.stats[k] })).filter((n) => Number.isFinite(n.value));

  const data = {
    file, words: W, sentences: a.stats.sentences, paragraphs: a.stats.paragraphs,
    dashes: { emDashes: em, semicolons: semi, ratePer1000: punctRate, strict },
    numbers,
    signals: interesting.map((r) => ({ rule: r.cls, group: GROUP_OF[r.cls], label: LABEL[r.cls] || r.cls, category: categoryOf(r.cls), hits: r.n, paragraphs: r.paras, ratePer1000: r.rate })),
    lint: lint ? lint.map((h) => ({ rule: h.rule, class: h.cls, category: h.category, kind: h.kind, from: h.from, to: h.to, line: lineOf(h.from), text: text.slice(h.from, h.to), message: h.message, suggestions: h.suggestions })) : null,
    hits: a.hits.filter((h) => interesting.some((r) => r.cls === h.cls)).map((h) => ({ rule: h.cls, category: categoryOf(h.cls), from: h.from, to: h.to, line: lineOf(h.from), text: text.slice(h.from, h.to), context: snip(h) })),
  };

  const out = [];
  out.push(`# Blue Pencil report: ${file}`, "", `${W} words, ${a.stats.sentences} sentences, ${a.stats.paragraphs} paragraphs.`, "");
  if (strict) out.push("## Hard rules (strict: a draft written by an agent)", `- Em dashes: ${em}${em ? " FAIL" : " ok"}`, `- Semicolons: ${semi}${semi ? " FAIL" : " ok"}`, "");
  else out.push("## Em dashes and semicolons", `- Em dashes: ${em}. Semicolons: ${semi}. Rate: ${f(punctRate)} per 1000 words.`, "- A cluster is worth a look. A lone instance is not.", "");
  out.push("## Numbers");
  for (const n of numbers) out.push(`- ${n.label}: ${f(n.value, 2)}`);
  out.push("", `## Signals (3 or more hits and at least ${minRate} per 1000 words)`, "", "| Group | Signal | Hits | Paragraphs | Rate |", "|---|---|---|---|---|");
  for (const r of interesting) out.push(`| ${GROUP_OF[r.cls]} | ${LABEL[r.cls] || r.cls} | ${r.n} | ${r.paras}/${a.stats.paragraphs} | ${f(r.rate)} |`);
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
      for (const h of hs.slice(0, Math.max(examples, 8))) out.push(`- L${lineOf(h.from)}: "${text.slice(h.from, h.to).slice(0, 40)}"${h.suggestions[0] ? ` → ${h.suggestions[0].kind === "remove" ? "(delete)" : h.suggestions[0].text}` : ""} (${h.message.replace(/\s+/g, " ").slice(0, 90)})`);
      if (hs.length > Math.max(examples, 8)) out.push(`- …and ${hs.length - Math.max(examples, 8)} more`);
    }
  }
  out.push("", "Signals, not verdicts. A mark means look, not fix. Protect rough edges you chose.");
  return { data, markdown: out.join("\n") };
}

module.exports = { buildReport };
