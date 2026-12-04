"use strict";
// Spelling and grammar proofreading with Harper (offline, WebAssembly; American spelling by default, since that is how the finished corpus is spelled).
// This file never imports Harper itself, so a browser bundle can use it with its own copy of the WebAssembly module. engine/lint.js is the Node entry.
// Async because Harper loads a WebAssembly module. Returns hits in the same shape as analyzeDoc, with a category for coloring.
const { frontmatterEnd } = require("./analyze");

// kind (Harper's word) -> [class, category]
const KIND = {
  Spelling: ["sl-spell", "spelling"], Typo: ["sl-spell", "spelling"],
  Agreement: ["sl-gram", "grammar"], Grammar: ["sl-gram", "grammar"], Usage: ["sl-gram", "grammar"], Punctuation: ["sl-gram", "grammar"],
  BoundaryError: ["sl-gram", "grammar"], Capitalization: ["sl-gram", "grammar"], Repetition: ["sl-gram", "grammar"], WordOrder: ["sl-gram", "grammar"],
  Eggcorn: ["sl-gram", "grammar"], Malapropism: ["sl-gram", "grammar"], Nonstandard: ["sl-gram", "grammar"],
};
// What a suggestion does to the flagged span: replace it, delete it, or insert text after it. Harper's SuggestionKind order.
const SUGGEST = ["replace", "remove", "insert"];
const STYLE = ["sl-lint", "style"]; // anything else Harper reports: style, readability, redundancy, word choice, formatting
const LINT_LABEL = { "sl-spell": "Spelling", "sl-gram": "Grammar", "sl-lint": "Proofreading style" };

// Harper rules off by default, for fiction and personal essays: profanity, "..." as a typo, dash and title-case house style, Oxford comma,
// long sentences (the style engine already reports them), and the casual-speech rules (gotta, gonna, regional words, "a couple things").
// Callers pass their own list to override.
const DEFAULT_DISABLED = ["AvoidCurses", "UseEllipsisCharacter", "Dashes", "UseTitleCase", "OxfordComma", "LongSentences", "Gotta", "Gonna", "Regionalisms", "QuantifierNeedsOf", "NoFrenchSpaces", "SplitWords", "CompoundNouns", "DisjointPrefixes"];

// Applies the standard setup to a Harper LocalLinter: rules off, personal words on. Shared by Node and browser callers.
async function configureLinter(linter, opts = {}) {
  await linter.setup();
  const cfg = await linter.getLintConfig();
  for (const r of opts.disable || DEFAULT_DISABLED) if (r in cfg) cfg[r] = false;
  await linter.setLintConfig(cfg);
  if (opts.words && opts.words.length) await linter.importWords(opts.words);
  return linter;
}

// Changes to a running linter's personal words and dialect. Harper forgets imported words when the dialect changes, so they are put back.
// words: the list the linter was configured with. One change at a time, so two can't interleave.
function personal(linter, words = []) {
  let list = [...words], queue = Promise.resolve();
  const serial = (fn) => { const next = queue.then(fn); queue = next.catch(() => {}); return next; };
  const put = async () => { await linter.clearWords(); if (list.length) await linter.importWords(list); };
  return {
    setWords: (next) => serial(async () => { list = [...next]; await put(); }),
    setDialect: (dialect) => serial(async () => { await linter.setDialect(dialect); await put(); }), // dialect: Harper's Dialect value
  };
}

// Same-length blanking of the YAML frontmatter, so offsets still map back to the document.
function blankFrontmatter(text) {
  const end = frontmatterEnd(text);
  return end ? text.slice(0, end).replace(/[^\n]/g, " ") + text.slice(end) : text;
}

async function lintProse(linter, text, opts = {}) {
  const t = blankFrontmatter(text);
  const out = [];
  const byRule = await linter.organizedLints(t, { language: "markdown" });
  for (const [rule, lints] of Object.entries(byRule)) {
    for (const l of lints) {
      const [cls, category] = KIND[l.lint_kind()] || STYLE;
      const sp = l.span(), from = sp.start, to = sp.end; // Harper reports UTF-16 offsets, like JavaScript strings
      // A capitalized unknown word in mid-sentence is almost always a name, not a typo.
      if (cls === "sl-spell" && opts.skipNames !== false && /^\p{Lu}/u.test(t.slice(from, to)) && /[a-z,;:)]\s+$/.test(t.slice(Math.max(0, from - 3), from))) continue;
      out.push({ cls, category, kind: l.lint_kind(), rule, from, to, message: l.message(), suggestions: l.suggestions().map((s) => ({ kind: SUGGEST[s.kind()] || "replace", text: s.get_replacement_text() })) });
    }
  }
  return out.sort((a, b) => a.from - b.from || a.to - b.to);
}

module.exports = { configureLinter, personal, lintProse, KIND, LINT_LABEL, DEFAULT_DISABLED };
