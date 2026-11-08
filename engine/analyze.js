"use strict";
// Whole-note analysis: no Obsidian, no DOM. Takes a compromise instance and text, returns hits with offsets,
// per-sentence and per-paragraph spans, counts, and stats. The plugin, the CLI and the Forge app all run this.
const { A, PHRASE_RULES, FILLER, FILLER_PHRASES, PUNCT, DIALOGUE, VAGUE, RADAR_STOP, FANCY_TAGS, NEUTRAL_TAG, LINKERS, CONTRACTION, NOM_RE, NOM_STOP, SPEC_TAGS } = require("./rules");

const LONG_WORDS = 25;      // sentence marked "long": the GOV.UK plain-language ceiling
const VERY_LONG_WORDS = 45; // sentence marked "very long"
const OPENER_RUN = 3;       // same first word, this many sentences in a row
const EVEN_RUN = 3;         // sentences of near-equal length in a row (within 30%, 6+ words)
const ZIGZAG_RUN = 6;       // sentences alternating long/short...
const ZIGZAG_DIFF = 8;      // ...each step at least this many words
const SHORT_PARA_WORDS = 15; // a one-sentence paragraph this short counts as a "punch"
const METRO_RUN = 4;        // punch paragraphs at near-regular spacing
const WPM = 238;
const THIRD = new Set(["he", "she", "him", "her", "his", "hers", "himself", "herself"]);
const SECOND = new Set(["you", "your", "yours", "yourself"]);
const SHORT_SENT = 5;       // a "short" sentence, in words
const BARE_SPEECH = 5;      // words outside the quotes that still count as bare speech
const STACC_RUN = 3;        // short sentences in a row
const PARAOPEN_RUN = 3;     // paragraphs opening on the same word
const TAGRUN = 4;           // dialogue paragraphs in a row each carrying a said/asked tag
const TALK_RUN = 6;         // dialogue paragraphs in a row with nothing but the speech
const RADAR_WINDOW = 25;   // words
const RADAR_MIN = 6;       // letters

// ---------- text prep ----------

// Same-length blanking so offsets still map back to the document.
function maskLine(text) {
  const blank = (m) => " ".repeat(m.length);
  return text
    .replace(/`[^`]*`/g, blank)
    .replace(/\]\([^)]*\)/g, blank)
    .replace(/https?:\/\/\S+/g, blank)
    .replace(/\[\[([^\]|]*\|)?/g, blank).replace(/\]\]/g, blank)
    .replace(/%%[^%]*%%/g, blank)
    .replace(/\$[^$\n]+\$/g, blank)
    .replace(/\[\^[^\]]+\]/g, blank)
    .replace(/^\s*(#{1,6}\s|(?:>\s?)+|[-*+]\s|\d+[.)]\s)(\[.\]\s)?(\[![^\]]+\][+-]?\s?)?/, blank)
    .replace(/[*~=]+|(?<![\p{L}\p{N}])_+|_+(?![\p{L}\p{N}])|[[\]]/gu, blank)
    .replace(/<[^>]+>/g, blank);
}

function wordCount(s) { return (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length; }

function syllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 1;
  if (w.length <= 3) return 1;
  const m = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "").match(/[aeiouy]{1,2}/g);
  return m ? m.length : 1;
}

// Offset just past a closing frontmatter fence, or 0 when the note has none (an unclosed "---" is just text).
function frontmatterEnd(text) {
  if (!/^---[ \t]*\n/.test(text)) return 0;
  const re = /\n(?:---|\.\.\.)[ \t]*(?:\n|$)/g;
  re.lastIndex = 3;
  const m = re.exec(text);
  return m ? m.index + m[0].length : 0;
}

// Frontmatter and fenced code, as a set of 0-based line indexes.
function skippedLines(lines, fmEnd) {
  const skip = new Set();
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].from < fmEnd) { skip.add(i); continue; }
    const f = /^\s*(```+|~~~+)/.exec(lines[i].text);
    if (fence) { skip.add(i); if (f && f[1][0] === fence[0] && f[1].length >= fence.length) fence = null; continue; }
    if (f) { fence = f[1]; skip.add(i); }
  }
  return skip;
}

// Prose blocks (consecutive plain lines) and single-line non-prose blocks (headings, lists, quotes, tables).
function toBlocks(text) {
  const lines = [];
  let off = 0;
  for (const t of text.split("\n")) { lines.push({ from: off, text: t }); off += t.length + 1; }
  const skip = skippedLines(lines, frontmatterEnd(text));
  const blocks = [];
  let cur = null;
  const close = () => { if (cur) { blocks.push(cur); cur = null; } };
  lines.forEach((l, i) => {
    if (skip.has(i) || !l.text.trim() || /^\s*([-*_]\s*){3,}$/.test(l.text) || /^\s*!\[/.test(l.text)) return close();
    const masked = maskLine(l.text);
    if (/^\s{0,3}#{1,6}\s|^\s*([-*+]|\d+[.)])\s|^\s*>|^\s*\|/.test(l.text)) {
      close();
      blocks.push({ from: l.from, text: masked, prose: false, kind: /^\s{0,3}#{1,6}\s/.test(l.text) ? "heading" : /^\s*([-*+]|\d+[.)])\s/.test(l.text) ? "list" : "other" });
    } else if (cur) {
      cur.text += "\n" + masked;
    } else {
      cur = { from: l.from, text: masked, prose: true };
    }
  });
  close();
  return blocks;
}

// ---------- per-block analysis (cached) ----------

function bucket(tags) {
  if (tags.includes("Adverb")) return "adv";
  if (tags.includes("Adjective")) return "adj";
  if (tags.includes("Verb") || tags.includes("Auxiliary") || tags.includes("Modal") || tags.includes("Copula")) return "verb";
  if (tags.includes("Conjunction") || tags.includes("Preposition") || tags.includes("Connector")) return "conj";
  if (tags.includes("Noun") || tags.includes("Pronoun")) return "noun";
  return null;
}

function stemOf(lw) {
  const rw = lw.replace(/[^a-z']/g, "");
  if (rw.length < 4 || RADAR_STOP.has(rw)) return null;
  const st = rw.replace(/(ing|ed|es|s)$/, "");
  return st.length >= 4 ? st : rw;
}

function analyzeBlock(nlp, text, prose) {
  const hits = [], sents = [], toks = [];
  let nWords = 0, nAdv = 0, syl = 0, nTok = 0, nPast = 0, nThird = 0, nSecond = 0, nAdj = 0, nComplex = 0, nContr = 0, nSpec = 0;
  const lws = [], blockStems = new Set(), tagPos = [];
  const add = (from, to, cls) => { if (to > from) hits.push({ from, to, cls }); };
  const spans = [];
  DIALOGUE.lastIndex = 0;
  let md;
  while ((md = DIALOGUE.exec(text))) { if (md[0].length < 2) { DIALOGUE.lastIndex++; continue; } spans.push([md.index, md.index + md[0].length]); add(md.index, md.index + md[0].length, "sl-dialogue"); }
  const inSpan = (i) => spans.some((sp) => i >= sp[0] && i < sp[1]);
  for (const s of nlp(text).json({ offset: true })) {
    const terms = [];
    for (const t of s.terms) {
      const from = t.offset.start, to = from + t.offset.length;
      if (to > from && /[\p{L}\p{N}]/u.test(text.slice(from, to))) terms.push({ from, to, tags: t.tags, lw: t.text.toLowerCase() });
    }
    if (!terms.length) continue;
    const sFrom = terms[0].from;
    let sTo = terms[terms.length - 1].to;
    while (/[.!?…"”'’)\]]/.test(text[sTo] || "")) sTo++;
    const stext = text.slice(sFrom, sTo);
    const words = wordCount(stext);
    const stems = [], openStems = [];
    const t0 = terms[0], t1 = terms[1];
    if (VAGUE.has(t0.lw) && !(/^(this|that|these|those)$/.test(t0.lw) && t1 && /Noun|Adjective|Value|Cardinal/.test(t1.tags.join(" ")))) add(t0.from, t0.to, "sl-vague");

    // syntax and word-level
    let run = null, passive = false;
    terms.forEach((t, i) => {
      const stm = stemOf(t.lw);
      if (stm && t.lw.replace(/[^a-z']/g, "").length >= RADAR_MIN) toks.push({ i: nTok + i, key: stm, from: t.from, to: t.to });
      const b = bucket(t.tags);
      if (b) add(t.from, t.to, "sl-" + b);
      if (b === "adv") nAdv++;
      if (b === "adj") nAdj++;
      lws.push(t.lw);
      if (stm) { stems.push(stm); blockStems.add(stm); if (i < 4) openStems.push(stm); }
      if (!t.tags.includes("ProperNoun") && syllables(t.lw) >= 3) nComplex++;
      const raw = text.slice(t.from, t.to);
      const isSpec = !/^i['\u2019]|^i$/.test(t.lw) && (t.tags.some((g) => SPEC_TAGS.has(g)) && (!t.tags.includes("Acronym") || /^[A-Z]{2,}$/.test(raw)) || (/\d/.test(raw) && t.tags.some((g) => g === "Value" || g === "Cardinal" || g === "Money" || g === "Percent")));
      if (isSpec) { nSpec++; add(t.from, t.to, "sl-spec"); }
      if (NOM_RE.test(t.lw) && t.lw.length >= 7 && !NOM_STOP.has(t.lw) && !/^[A-Z]/.test(text[t.from])) add(t.from, t.to, "sl-nom");
      if (t.tags.includes("PastTense")) nPast++;
      if (THIRD.has(t.lw)) nThird++; else if (SECOND.has(t.lw)) nSecond++;
      if (FILLER.has(t.lw)) add(t.from, t.to, "sl-filler");
      const prev = terms[i - 1];
      if (prev && prev.lw === t.lw && /^[a-z']+$/.test(t.lw) && t.lw !== "had" && t.lw !== "that" && !text.slice(prev.to, t.from).trim()) add(prev.from, t.to, "sl-repeat");
      if (t.lw === "which" && prev && /,\s*$/.test(text.slice(prev.to, t.from))) add(t.from, t.to, "sl-which");
      if (t.tags.includes("Passive") || (run && t.tags.includes("Auxiliary"))) {
        run = run || { from: t.from, n: 0 };
        run.to = t.to; run.n++;
      } else if (run) { if (run.n) { add(run.from, run.to, "sl-passive"); passive = true; } run = null; }
    });
    if (run && run.n) { add(run.from, run.to, "sl-passive"); passive = true; }
    FILLER_PHRASES.lastIndex = 0;
    let m;
    while ((m = FILLER_PHRASES.exec(stext))) add(sFrom + m.index, sFrom + m.index + m[0].length, "sl-filler");

    // triplets: a, b, and c with three words of the same kind
    for (let i = 0; i + 3 < terms.length; i++) {
      const [a, b, c, d] = [terms[i], terms[i + 1], terms[i + 2], terms[i + 3]];
      const ba = bucket(a.tags);
      if (!ba || ba === "conj" || ba !== bucket(b.tags) || ba !== bucket(d.tags)) continue;
      if ((c.lw !== "and" && c.lw !== "or")) continue;
      if (/^\s*,\s*$/.test(text.slice(a.to, b.from)) && /^\s*,?\s*$/.test(text.slice(b.to, c.from)) && /^\s+$/.test(text.slice(c.to, d.from)))
        add(a.from, d.to, "sl-triplet");
    }

    // phrase rules, one sentence at a time
    for (const cls in PHRASE_RULES) for (const re of PHRASE_RULES[cls]) {
      re.lastIndex = 0;
      while ((m = re.exec(stext))) {
        if (!m[0]) { re.lastIndex++; continue; }
        if (cls === "sl-tagadv" && m[1]) add(sFrom + m.index + m[0].length - m[1].length, sFrom + m.index + m[0].length, cls);
        else add(sFrom + m.index, sFrom + m.index + m[0].length, cls);
      }
    }
    CONTRACTION.lastIndex = 0;
    nContr += (stext.match(CONTRACTION) || []).length;
    // fancy dialogue tags: a speech verb next to a quote mark
    FANCY_TAGS.lastIndex = 0;
    while ((m = FANCY_TAGS.exec(stext))) {
      const ctx = text.slice(Math.max(0, sFrom + m.index - 14), sFrom + m.index + m[0].length + 14);
      if (/["\u201c\u201d]/.test(ctx)) add(sFrom + m.index, sFrom + m.index + m[0].length, "sl-tagfancy");
    }
    // rhetorical question outside dialogue
    if (/\?["\u201d\u2019')\]]*$/.test(stext) && !inSpan(sFrom + stext.lastIndexOf("?"))) add(sFrom, sTo, "sl-rhetq");
    // stacked modifiers: 2+ adverbs or 3+ adjectives in a row
    for (let i = 0; i < terms.length;) {
      const bk = bucket(terms[i].tags);
      if (bk !== "adv" && bk !== "adj") { i++; continue; }
      let j = i;
      while (j + 1 < terms.length) {
        const n1 = terms[j + 1];
        if (bucket(n1.tags) === bk && /^[\s,]*$/.test(text.slice(terms[j].to, n1.from))) j++;
        else if ((n1.lw === "and" || n1.lw === "or") && terms[j + 2] && bucket(terms[j + 2].tags) === bk) j += 2;
        else break;
      }
      const cnt = terms.slice(i, j + 1).filter((t) => bucket(t.tags) === bk).length;
      if (cnt >= (bk === "adv" ? 2 : 3)) add(terms[i].from, terms[j].to, "sl-stack");
      i = j + 1;
    }
    if (words <= 8 && /^not\b/i.test(stext)) add(sFrom, sTo, "sl-negpar");

    if (prose) {
      if (words >= VERY_LONG_WORDS) add(sFrom, sTo, "sl-vlong");
      else if (words >= LONG_WORDS) add(sFrom, sTo, "sl-long");
    }
    nTok += terms.length;
    nWords += words;
    syl += (stext.match(/[A-Za-z]+/g) || []).reduce((n, w) => n + syllables(w), 0);
    sents.push({ from: sFrom, to: sTo, words, text: stext, first: terms[0].lw, firstTo: terms[0].to, passive, stems: [...new Set(stems)], open: openStems, openTo: terms[Math.min(3, terms.length - 1)].to, link: LINKERS.has(terms[0].lw) || bucket(terms[0].tags) === "adv" });
  }
  PUNCT.lastIndex = 0;
  let m2;
  while ((m2 = PUNCT.exec(text))) {
    add(m2.index, m2.index + 1, "sl-punct");
    if (m2[0] === ";" && inSpan(m2.index)) add(m2.index, m2.index + 1, "sl-dlgsemi");
  }
  NEUTRAL_TAG.lastIndex = 0;
  let mt;
  while ((mt = NEUTRAL_TAG.exec(text))) if (!inSpan(mt.index)) tagPos.push([mt.index, mt.index + mt[0].length]);

  if (prose && sents.length >= 2) { // aphoristic beat-closer candidate
    const last = sents[sents.length - 1], prev = sents[sents.length - 2];
    if (last.words <= 8 && prev.words >= 10 && /^(?:and )?(?:that|this|it)(?:['’]s| was| is| were)\b/i.test(last.text)) add(last.from, last.to, "sl-closer");
  }
  if (prose && sents.length) { // wrap-up tail: a closing participial or "a reminder of" phrase
    const last = sents[sents.length - 1];
    const wt = /,\s+((?:(?!(?:(?:some|no|any|every)?thing|morning|evening|king|string|spring|ring|wing|ceiling|darling|sibling|swing|bring|sing|cling)\b)[a-z]+ing|a (?:reminder|testament|symbol|sign|promise)|proof|evidence)\b[^,.;!?]*)[.!?…"”']*$/i.exec(last.text);
    if (wt && wordCount(wt[1]) >= 3) add(last.from + wt.index + wt[0].indexOf(wt[1]), last.to, "sl-tail");
  }
  const dlg = (text.match(/["“][^"”]*["”]/g) || []).reduce((n, q) => n + wordCount(q), 0);
  const outside = spans.reduce((t, sp) => t.slice(0, sp[0]) + " ".repeat(sp[1] - sp[0]) + t.slice(sp[1]), text);
  return { hits, sents, toks, nTok, nWords, nAdv, nPast, nThird, nSecond, nAdj, nComplex, nContr, nSpec, lws, stems: [...blockStems], tagPos, outsideWords: wordCount(outside), syl, dlg, dlgPara: /^\s*["“]/.test(text) };
}

// ---------- whole-note analysis ----------

// ---------- pacing: how unevenly the prose is paced, from the series of sentence lengths ----------
const meanOf = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sdOf = (a) => { const m = meanOf(a); return Math.sqrt(meanOf(a.map((x) => (x - m) ** 2))); };

// Lumpiness as tsfeatures defines it (variance of the variances over tiled windows), made scale-free
// by dividing by the mean window variance. Even pacing gives a low value, bursts of wildness a high one.
function lumpiness(x, win = 10) {
  const v = [];
  for (let i = 0; i + win <= x.length; i += win) v.push(sdOf(x.slice(i, i + win)) ** 2);
  if (v.length < 3 || !meanOf(v)) return null;
  return sdOf(v) / meanOf(v);
}

// Detrended fluctuation analysis exponent of the series (the Hurst-style measure used on sentence
// lengths in literary texts). Near 0.5 is random pacing, above 0.5 is persistent (long stretches stay
// long or short), below 0.5 is anti-persistent (a steady long/short alternation).
function dfaExponent(x) {
  const N = x.length;
  if (N < 40) return null;
  const mu = meanOf(x);
  const y = [];
  let c = 0;
  for (const v of x) { c += v - mu; y.push(c); }
  const pts = [];
  for (let n = 4; n <= Math.floor(N / 4); n = Math.ceil(n * 1.35)) {
    const k = Math.floor(N / n);
    let F = 0;
    for (let b = 0; b < k; b++) {
      const seg = y.slice(b * n, (b + 1) * n), tm = (n - 1) / 2, sm = meanOf(seg);
      let num = 0, den = 0;
      for (let i = 0; i < n; i++) { num += (i - tm) * (seg[i] - sm); den += (i - tm) ** 2; }
      const sl = num / den, ic = sm - sl * tm;
      for (let i = 0; i < n; i++) F += (seg[i] - (sl * i + ic)) ** 2;
    }
    if (F > 0) pts.push([Math.log(n), Math.log(Math.sqrt(F / (k * n)))]);
  }
  if (pts.length < 4) return null;
  const xm = meanOf(pts.map((p) => p[0])), ym = meanOf(pts.map((p) => p[1]));
  let nu = 0, de = 0;
  for (const [a, b] of pts) { nu += (a - xm) * (b - ym); de += (a - xm) ** 2; }
  return nu / de;
}

// Moving-average type-token ratio: vocabulary diversity that doesn't depend on length.
function mattr(ws, win = 50) {
  if (!ws.length) return 0;
  if (ws.length <= win) return new Set(ws).size / ws.length;
  const c = new Map();
  let uniq = 0, sum = 0;
  for (let i = 0; i < ws.length; i++) {
    c.set(ws[i], (c.get(ws[i]) || 0) + 1); if (c.get(ws[i]) === 1) uniq++;
    if (i >= win) { const o = ws[i - win]; c.set(o, c.get(o) - 1); if (c.get(o) === 0) uniq--; }
    if (i >= win - 1) sum += uniq / win;
  }
  return sum / (ws.length - win + 1);
}

const blockCache = new Map();
const CACHE_CHARS = 2e6; // keys are whole paragraphs; this caps what the cache holds
let cacheChars = 0;
let memo = { text: null, result: null };

function analyzeDoc(nlp, text) {
  if (memo.text === text) return memo.result;
  const hits = [], sents = [], paras = [], allLws = [], tagRuns = [];
  let words = 0, adv = 0, syl = 0, dlgWords = 0, dlgParas = 0, tokBase = 0, past = 0, third = 0, second = 0, adj = 0, complex = 0, contr = 0, spec = 0, headings = 0, lists = 0;
  const radar = [];
  toBlocks(text).forEach((b, bi) => {
    const key = (b.prose ? "p|" : "n|") + b.text;
    let r = blockCache.get(key);
    if (!r) {
      r = analyzeBlock(nlp, b.text, b.prose);
      if (cacheChars > CACHE_CHARS) { blockCache.clear(); cacheChars = 0; }
      blockCache.set(key, r);
      cacheChars += key.length;
    }
    for (const h of r.hits) hits.push({ from: b.from + h.from, to: b.from + h.to, cls: h.cls, b: bi });
    if (!b.prose) { if (b.kind === "heading") headings++; else if (b.kind === "list") lists++; return; }
    for (const t of r.toks) radar.push({ i: tokBase + t.i, key: t.key, from: b.from + t.from, to: b.from + t.to, b: bi });
    tokBase += r.nTok;
    if (!r.sents.length) return;
    const para = { b: bi, from: b.from, to: b.from + b.text.length, words: r.nWords, sents: r.sents.length, firstSent: sents.length, dlg: r.dlgPara, outside: r.outsideWords, tags: r.tagPos.map((t) => [b.from + t[0], b.from + t[1]]), stems: new Set(r.stems) };
    paras.push(para);
    for (const s of r.sents) sents.push({ from: b.from + s.from, to: b.from + s.to, words: s.words, first: s.first, firstTo: b.from + s.firstTo, passive: s.passive, b: bi, p: paras.length - 1, stems: s.stems, open: s.open, openTo: b.from + s.openTo, link: s.link });
    for (const w of r.lws) allLws.push(w);
    adj += r.nAdj; complex += r.nComplex; contr += r.nContr; spec += r.nSpec;
    past += r.nPast; third += r.nThird; second += r.nSecond;
    words += r.nWords; adv += r.nAdv; syl += r.syl; dlgWords += r.dlg; dlgParas += r.dlgPara ? 1 : 0;
  });
  const flag = (from, to, cls, b) => hits.push({ from, to, cls, b });

  // repetition radar: a content word recurring within RADAR_WINDOW words
  const seen = new Map();
  for (const t of radar) {
    const p = seen.get(t.key);
    if (p && t.i - p.i <= RADAR_WINDOW) {
      if (!p.flagged) flag(p.from, p.to, "sl-radar", p.b);
      flag(t.from, t.to, "sl-radar", t.b);
      seen.set(t.key, { ...t, flagged: true });
    } else seen.set(t.key, { ...t, flagged: false });
  }
  // same word opening sentences in a row, within a paragraph
  for (let i = 0; i < sents.length;) {
    let j = i;
    while (j + 1 < sents.length && sents[j + 1].b === sents[i].b && sents[j + 1].first === sents[i].first) j++;
    if (j - i + 1 >= OPENER_RUN) for (let k = i; k <= j; k++) flag(sents[k].from, sents[k].firstTo, "sl-opener", sents[k].b);
    i = j + 1;
  }
  // near-equal-length runs, within a paragraph
  let longestEven = 0;
  for (let i = 0; i < sents.length;) {
    let j = i, lo = sents[i].words, hi = lo;
    while (j + 1 < sents.length && sents[j + 1].b === sents[i].b) {
      const w = sents[j + 1].words, nlo = Math.min(lo, w), nhi = Math.max(hi, w);
      if (nlo < 6 || nhi / nlo > 1.3) break;
      lo = nlo; hi = nhi; j++;
    }
    if (j - i + 1 >= EVEN_RUN && lo >= 6) {
      longestEven = Math.max(longestEven, j - i + 1);
      for (let k = i; k <= j; k++) flag(sents[k].from, sents[k].to, "sl-even", sents[k].b);
      i = j + 1;
    } else i++;
  }
  // alternating long/short across the note
  let zigzags = 0;
  for (let i = 0; i + 1 < sents.length;) {
    let j = i, sign = 0;
    while (j + 1 < sents.length) {
      const d = sents[j + 1].words - sents[j].words;
      if (Math.abs(d) < ZIGZAG_DIFF || (sign && Math.sign(d) === sign)) break;
      sign = Math.sign(d); j++;
    }
    if (j - i + 1 >= ZIGZAG_RUN) { zigzags++; for (let k = i; k <= j; k++) flag(sents[k].from, sents[k].to, "sl-zigzag", sents[k].b); i = j + 1; }
    else i = Math.max(j, i + 1);
  }
  // punch paragraphs at near-regular spacing
  const punch = paras.map((p, i) => (p.sents === 1 && p.words <= SHORT_PARA_WORDS ? i : -1)).filter((i) => i >= 0);
  for (let i = 0; i < punch.length;) {
    let j = i, gap = null;
    while (j + 1 < punch.length) {
      const g = punch[j + 1] - punch[j];
      if (g < 2 || (gap !== null && Math.abs(g - gap) > 1)) break;
      gap = g; j++;
    }
    if (j - i + 1 >= METRO_RUN) { for (let k = i; k <= j; k++) flag(paras[punch[k]].from, paras[punch[k]].to, "sl-metro", paras[punch[k]].b); i = j + 1; }
    else i++;
  }

  // staccato: 3+ very short sentences in a row, within a paragraph
  for (let i = 0; i < sents.length;) {
    let j = i;
    if (sents[i].words > SHORT_SENT) { i++; continue; }
    while (j + 1 < sents.length && sents[j + 1].b === sents[i].b && sents[j + 1].words <= SHORT_SENT) j++;
    if (j - i + 1 >= STACC_RUN) for (let k = i; k <= j; k++) flag(sents[k].from, sents[k].to, "sl-stacc", sents[k].b);
    i = j + 1;
  }
  // paragraphs opening on the same word, 3+ in a row
  for (let i = 0; i < paras.length;) {
    const w0 = sents[paras[i].firstSent] && sents[paras[i].firstSent].first;
    let j = i;
    while (w0 && j + 1 < paras.length && sents[paras[j + 1].firstSent] && sents[paras[j + 1].firstSent].first === w0) j++;
    if (j - i + 1 >= PARAOPEN_RUN) for (let k = i; k <= j; k++) { const s0 = sents[paras[k].firstSent]; flag(s0.from, s0.firstTo, "sl-paraopen", paras[k].b); }
    i = j + 1;
  }
  // topic jump: a sentence whose opening links back to nothing earlier in its paragraph
  const pre = (x) => x.slice(0, 5);
  for (let i = 1, seen = new Set((sents[0] ? sents[0].stems : []).map(pre)); i < sents.length; i++) {
    const s0 = sents[i];
    if (s0.b !== sents[i - 1].b) { seen = new Set(s0.stems.map(pre)); continue; }
    if (s0.words >= 8 && sents[i - 1].words >= 5 && !s0.link && s0.open.length && seen.size >= 4 && !s0.open.some((x) => seen.has(pre(x)))) flag(s0.from, s0.openTo, "sl-jump", s0.b);
    for (const x of s0.stems) seen.add(pre(x));
  }
  // dialogue runs: attribution on every line, and talking heads
  for (let i = 0; i < paras.length;) {
    if (!paras[i].dlg) { i++; continue; }
    let j = i;
    while (j + 1 < paras.length && paras[j + 1].dlg && paras[j + 1].b === paras[j].b + 1) j++;
    const run = paras.slice(i, j + 1);
    let k = 0;
    while (k < run.length) { // neutral tag on every paragraph, 4+ in a row
      if (!run[k].tags.length) { k++; continue; }
      let e = k;
      while (e + 1 < run.length && run[e + 1].tags.length) e++;
      if (e - k + 1 >= TAGRUN) for (let q = k; q <= e; q++) for (const t of run[q].tags) flag(t[0], t[1], "sl-tagrun", run[q].b);
      k = e + 1;
    }
    k = 0;
    while (k < run.length) { // pure speech, nothing but a tag, 6+ in a row
      if (run[k].outside > BARE_SPEECH) { k++; continue; }
      let e = k;
      while (e + 1 < run.length && run[e + 1].outside <= BARE_SPEECH) e++;
      if (e - k + 1 >= TALK_RUN) for (let q = k; q <= e; q++) flag(run[q].from, run[q].to, "sl-talk", run[q].b);
      k = e + 1;
    }
    i = j + 1;
  }

  const lens = sents.map((s) => s.words);
  const mean = lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0;
  const sd = lens.length ? Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / lens.length) : 0;
  const counts = {}, inParas = {};
  for (const h of hits) { counts[h.cls] = (counts[h.cls] || 0) + 1; (inParas[h.cls] = inParas[h.cls] || new Set()).add(h.b); }
  const proseBlocks = new Set(paras.map((p) => p.b));
  const paraHits = {};
  for (const cls in inParas) paraHits[cls] = [...inParas[cls]].filter((b) => proseBlocks.has(b)).length;
  const heat = new Map();
  for (const h of hits) if (!/^sl-(noun|verb|adj|adv|conj)$/.test(h.cls)) { const s = heat.get(h.b) || new Set(); s.add(h.cls); heat.set(h.b, s); }
  for (const p of paras) p.heat = heat.has(p.b) ? heat.get(p.b).size : 0;

  const stats = {
    words, sentences: sents.length, paragraphs: paras.length,
    avgSentence: mean, variation: mean ? sd / mean : 0,
    grade: sents.length && words ? 0.39 * (words / sents.length) + 11.8 * (syl / words) - 15.59 : 0,
    minutes: words / WPM,
    adverbPct: words ? (100 * adv) / words : 0,
    passivePct: sents.length ? (100 * sents.filter((s) => s.passive).length) / sents.length : 0,
    dialogueParaPct: paras.length ? (100 * dlgParas) / paras.length : 0,
    dialogueWordPct: words ? (100 * dlgWords) / words : 0,
    longestEven, zigzags,
    pastPct: words ? (100 * past) / words : 0,
    thirdPct: words ? (100 * third) / words : 0,
    secondPct: words ? (100 * second) / words : 0,
    lumpiness: lumpiness(lens),
    pacing: dfaExponent(lens),
    mattr: mattr(allLws),
    complexPct: words ? (100 * complex) / words : 0,
    fog: sents.length && words ? 0.4 * (words / sents.length + (100 * complex) / words) : 0,
    adjPct: words ? (100 * adj) / words : 0,
    shortPct: sents.length ? (100 * sents.filter((x) => x.words <= SHORT_SENT).length) / sents.length : 0,
    paraCV: paras.length > 1 ? Math.sqrt(paras.reduce((a, p) => a + (p.words - words / paras.length) ** 2, 0) / paras.length) / (words / paras.length) : 0,
    longestPara: paras.reduce((a, p) => Math.max(a, p.words), 0),
    headingsPer1000: words ? (1000 * headings) / words : 0,
    listPer1000: words ? (1000 * lists) / words : 0,
    contractPer100: words ? (100 * contr) / words : 0,
    specificsPer100: words ? (100 * spec) / words : 0,
    openClose: (() => {
      if (paras.length < 2 || paras[0].words < 15 || paras[paras.length - 1].words < 15) return 0;
      const a0 = paras[0].stems, z = paras[paras.length - 1].stems;
      let both = 0;
      for (const x of a0) if (z.has(x)) both++;
      const un = a0.size + z.size - both;
      return un ? both / un : 0;
    })(),
  };
  const result = { hits, sents, paras, stats, counts, paraHits };
  memo = { text, result };
  return result;
}



module.exports = { analyzeDoc, lumpiness, dfaExponent, mattr, syllables, frontmatterEnd, meanOf, LONG_WORDS, VERY_LONG_WORDS, SHORT_SENT };
