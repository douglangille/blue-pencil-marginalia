"use strict";
// What a proofreading surface shows for one note: the marks in three categories (spelling, grammar, and the blue "editor" ones), each with
// its explanation and suggestions. Pure data in and out, so the Obsidian plugin, the Forge app and the tests all agree on it.
const { ITEMS, LABEL, HELP } = require("./registry");
const { selectSignals, MIN_RATE } = require("./signals");
const { analyzeDoc } = require("./analyze");
const nlp = require("./nlp");

const GROUP_OF = {};
for (const [title, rows] of ITEMS) for (const [cls] of rows) GROUP_OF[cls] = title;

// Every blue check by focus area: [title, [[class, short name, help]]]. The short name is the label before its bracket. Part-of-speech tags are not marks.
const CHECKS = [
  ...ITEMS.filter(([t]) => t !== "Syntax").map(([title, rows]) => [title, rows.map(([cls, label, , help]) => [cls, label.split(" (")[0], help])]),
  ["Proofreader", [["sl-lint", "Wording notes", "Wording, redundancy and readability notes from the spelling and grammar checker, like \"all of the\" for \"all the\"."]]],
];

const DEFAULTS = {
  cats: { spelling: true, grammar: true, style: true },
  off: [],        // blue checks turned off for good: never run
  muted: [],      // blue checks hidden for now: still counted, not drawn
  ignored: [],    // marks dismissed: "rule|text" for a lint hit, the check's class for a style one
  minRate: MIN_RATE, // a blue check shows at 3+ hits and at least this many per 1000 words
  head: -1,       // caret position, so the word being typed is not called a typo
};

// text: the note. lintHits: spelling and grammar hits (engine/lint-core.js shape) or []. Returns { items, counts, summary }.
// items are sorted by position; counts is blue marks by check whether or not that check is on or muted.
function collectMarks(text, config = {}, lintHits = [], analysis = null) {
  const cfg = { ...DEFAULTS, ...config, cats: { ...DEFAULTS.cats, ...(config.cats || {}) } };
  const ignored = new Set(cfg.ignored), off = new Set(cfg.off), muted = new Set(cfg.muted);
  const items = [], counts = {}, summary = { spelling: 0, grammar: 0, style: 0 };
  if (cfg.cats.style) {
    const a = analysis || analyzeDoc(nlp, text);
    const { interesting } = selectSignals(a, "all", cfg.minRate);
    const flagged = new Set(interesting.filter((r) => GROUP_OF[r.cls] && GROUP_OF[r.cls] !== "Syntax").map((r) => r.cls));
    for (const h of a.hits) {
      if (!flagged.has(h.cls) || ignored.has(h.cls) || off.has(h.cls) || h.to <= h.from || h.to > text.length) continue;
      counts[h.cls] = (counts[h.cls] || 0) + 1;
      if (muted.has(h.cls)) continue;
      items.push({ from: h.from, to: h.to, cat: "style", cls: h.cls, rule: h.cls, label: LABEL[h.cls], message: HELP[h.cls], suggestions: [], text: text.slice(h.from, h.to) });
      summary.style++;
    }
  }
  for (const h of lintHits) {
    const cat = h.category === "spelling" ? "spelling" : h.category === "grammar" ? "grammar" : "style";
    if (!cfg.cats[cat] || h.to <= h.from || h.to > text.length) continue;
    if (cat === "style") { if (off.has(h.cls)) continue; counts[h.cls] = (counts[h.cls] || 0) + 1; if (muted.has(h.cls)) continue; }
    const word = text.slice(h.from, h.to);
    if (ignored.has(h.rule + "|" + word)) continue;
    if (cat === "spelling" && cfg.head >= h.from && cfg.head <= h.to) continue;
    items.push({ from: h.from, to: h.to, cat, cls: h.cls, rule: h.rule, label: cat === "spelling" ? "Spelling" : cat === "grammar" ? "Grammar" : "Style", message: h.message, suggestions: h.suggestions || [], text: word });
    summary[cat]++;
  }
  items.sort((a, b) => a.from - b.from || a.to - b.to);
  return { items, counts, summary };
}

// The edit one suggestion makes to a mark: { from, to, insert }, or null when the text under the mark has changed since (the mark is stale).
function suggestionEdit(item, s, docText) {
  if (item.to > docText.length || docText.slice(item.from, item.to) !== item.text) return null;
  let { from, to } = item, insert = s.text;
  if (s.kind === "remove") {
    insert = "";
    if (docText.slice(from - 1, from) === " " && /[\s.,;:!?)]|^$/.test(docText.slice(to, to + 1))) from -= 1; // no double space left behind
  } else if (s.kind === "insert") { from = to; }
  return { from, to, insert };
}

module.exports = { CHECKS, GROUP_OF, DEFAULTS, collectMarks, suggestionEdit };
