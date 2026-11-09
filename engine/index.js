"use strict";
// Blue Pencil engine: the one analysis every surface uses (Obsidian plugin, CLI, Forge app, skill).
const nlp = require("./nlp");
const A = require("./analyze");
const R = require("./registry");
const P = require("./profile");
const G = require("./signals");
const PR = require("./proof");
const { SYNTAX } = R;

// What covers the caret or selection: flags, sentence, paragraph.
function describeAt(a, from, to) {
  const hit = a.hits.filter((h) => (from === to ? h.from <= from && h.to >= from : h.to > from && h.from < to));
  const sent = a.sents.find((x) => x.from <= to && x.to >= from);
  const para = a.paras.find((p) => p.from <= to && p.to >= from);
  return {
    tags: [...new Set(hit.filter((h) => SYNTAX.test(h.cls)).map((h) => h.cls))],
    flags: [...new Set(hit.filter((h) => !SYNTAX.test(h.cls)).map((h) => h.cls))],
    sent, para,
  };
}

const analyze = (text) => A.analyzeDoc(nlp, text);

module.exports = { nlp, analyze, describeAt, ...A, ...R, ...P, ...G, ...PR };
