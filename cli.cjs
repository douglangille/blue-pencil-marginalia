#!/usr/bin/env node
// Headless Blue Pencil: the engine's analysis on a file, as a markdown report or JSON. No AI, no network, no build step.
//   node cli.cjs <file> [--examples=4] [--min-rate=5] [--strict] [--json]
// Spelling and grammar (Harper, offline):
//   node cli.cjs <file> --lint                            adds a spelling and grammar section (reads the word list, see below)
//   node cli.cjs --build-dictionary <folder> [<folder>…]  saves words flagged in 2+ of your finished files to dictionary.txt
// --mode is accepted and ignored, so older callers keep working.
"use strict";
const fs = require("fs"), path = require("path");
const { buildReport } = require("./engine/report");
const { createLinter, lintProse } = require("./engine/lint");

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith("--" + k + "=")); return a ? a.split("=")[1] : d; };
const pos = args.filter((a) => !a.startsWith("--"));

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".md") ? [path.join(d, e.name)] : []));

// The personal word list is one file. It lives in the vault so every device shares it (assets/blue-pencil/dictionary.txt under the folder you run from),
// else beside this file. --words=<file> or BLUE_PENCIL_DICTIONARY overrides both.
const vaultDict = path.join(process.cwd(), "assets", "blue-pencil", "dictionary.txt");
const dictPath = opt("words") || process.env.BLUE_PENCIL_DICTIONARY || (fs.existsSync(path.dirname(vaultDict)) ? vaultDict : path.join(__dirname, "dictionary.txt"));
const readWords = () => { try { return fs.readFileSync(dictPath, "utf8").split("\n").map((w) => w.trim()).filter(Boolean); } catch (e) { return []; } };

if (args.includes("--build-dictionary")) {
  if (!pos.length) { console.error("Usage: node cli.cjs --build-dictionary <folder> [<folder>…]"); process.exit(1); }
  (async () => {
    const linter = await createLinter();
    const seen = new Map();
    for (const f of pos.flatMap(walk)) for (const h of await lintProse(linter, fs.readFileSync(f, "utf8"), { skipNames: false })) {
      if (h.cls !== "sl-spell") continue;
      const w = fs.readFileSync(f, "utf8").slice(h.from, h.to);
      if (!/^[\p{L}][\p{L}'’-]*$/u.test(w)) continue;
      if (!seen.has(w)) seen.set(w, new Set());
      seen.get(w).add(f);
    }
    const words = [...seen].filter(([, s]) => s.size >= 2).map(([w]) => w.replace(/’/g, "'")).sort((a, b) => a.localeCompare(b));
    fs.writeFileSync(dictPath, words.join("\n") + "\n");
    console.log(`${words.length} words saved to ${dictPath} (flagged in 2+ files, so likely names and your own usage). Delete any that are real typos.`);
  })();
  return;
}

const file = pos[0];
if (!file) { console.error("Usage: node cli.cjs <file> [--examples=4] [--strict] [--json]"); process.exit(1); }
(async () => {
  const text = fs.readFileSync(file, "utf8");
  let lint = null;
  if (args.includes("--lint")) lint = await lintProse(await createLinter({ words: readWords() }), text);
  const r = buildReport(text, { file: path.basename(file), examples: +opt("examples", 4), minRate: +opt("min-rate", 5), strict: args.includes("--strict"), lint });
  console.log(args.includes("--json") ? JSON.stringify(r.data, null, 1) : r.markdown);
})();
