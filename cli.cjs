#!/usr/bin/env node
// Headless Blue Pencil: the engine's analysis on a file, as a markdown report or JSON. No AI, no network, no build step.
//   node cli.cjs <file> [--mode=essay|story|auto] [--examples=4] [--strict] [--json]
//   node cli.cjs --build-profile=essay|story <folder>     writes profile-<kind>.json beside this file
// Spelling and grammar (Harper, offline):
//   node cli.cjs <file> --lint                            adds a spelling and grammar section (reads the word list, see below)
//   node cli.cjs --build-dictionary <folder> [<folder>…]  saves words flagged in 2+ of your finished files to dictionary.txt
// Compares against profile-essay.json / profile-story.json beside this file, when they exist.
"use strict";
const fs = require("fs"), path = require("path");
const { analyze, buildProfile } = require("./engine");
const { buildReport } = require("./engine/report");
const { createLinter, lintProse } = require("./engine/lint");

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith("--" + k + "=")); return a ? a.split("=")[1] : d; };
const pos = args.filter((a) => !a.startsWith("--"));

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".md") ? [path.join(d, e.name)] : []));

const kind = opt("build-profile");
if (kind) {
  if (!["essay", "story"].includes(kind) || !pos[0]) { console.error("Usage: node cli.cjs --build-profile=essay|story <folder>"); process.exit(1); }
  const rows = walk(pos[0]).map((f) => analyze(fs.readFileSync(f, "utf8"))).filter((a) => a.stats.words >= 300);
  if (rows.length < 3) { console.error(`Need at least 3 notes of 300+ words in ${pos[0]} (found ${rows.length}).`); process.exit(1); }
  const prof = buildProfile(kind, pos[0], rows);
  fs.writeFileSync(path.join(__dirname, `profile-${kind}.json`), JSON.stringify(prof, null, 1));
  console.log(`${kind} profile built from ${rows.length} pieces in ${pos[0]}.`);
  process.exit(0);
}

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
if (!file) { console.error("Usage: node cli.cjs <file> [--mode=essay|story|auto] [--examples=4] [--strict] [--json]\n       node cli.cjs --build-profile=essay|story <folder>"); process.exit(1); }
const profiles = {};
for (const k of ["essay", "story"]) { try { profiles[k] = JSON.parse(fs.readFileSync(path.join(__dirname, `profile-${k}.json`), "utf8")); } catch (e) {} }
(async () => {
  const text = fs.readFileSync(file, "utf8");
  let lint = null;
  if (args.includes("--lint")) lint = await lintProse(await createLinter({ words: readWords() }), text);
  const r = buildReport(text, { file: path.basename(file), mode: opt("mode", "auto"), profiles, examples: +opt("examples", 4), strict: args.includes("--strict"), lint });
  console.log(args.includes("--json") ? JSON.stringify(r.data, null, 1) : r.markdown);
})();
