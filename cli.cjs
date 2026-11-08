#!/usr/bin/env node
// Headless Blue Pencil: the engine's analysis on a file, as a markdown report or JSON. No AI, no network, no build step.
//   node cli.cjs <file> [--mode=essay|story|auto] [--examples=4] [--strict] [--json]
//   node cli.cjs --build-profile=essay|story <folder>     writes profile-<kind>.json beside this file
// Compares against profile-essay.json / profile-story.json beside this file, when they exist.
const fs = require("fs"), path = require("path");
const { analyze, buildProfile } = require("./engine");
const { buildReport } = require("./engine/report");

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

const file = pos[0];
if (!file) { console.error("Usage: node cli.cjs <file> [--mode=essay|story|auto] [--examples=4] [--strict] [--json]\n       node cli.cjs --build-profile=essay|story <folder>"); process.exit(1); }
const profiles = {};
for (const k of ["essay", "story"]) { try { profiles[k] = JSON.parse(fs.readFileSync(path.join(__dirname, `profile-${k}.json`), "utf8")); } catch (e) {} }
const r = buildReport(fs.readFileSync(file, "utf8"), { file: path.basename(file), mode: opt("mode", "auto"), profiles, examples: +opt("examples", 4), strict: args.includes("--strict") });
console.log(args.includes("--json") ? JSON.stringify(r.data, null, 1) : r.markdown);
