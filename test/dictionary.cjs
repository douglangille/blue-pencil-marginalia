// Node tests for the word list, against an in-memory stand-in for Obsidian's vault adapter. Run: node test/dictionary.cjs
const assert = require("assert");
const { Dictionary, cleanPath } = require("../src/dictionary");

const vault = (files = {}) => {
  const f = new Map(Object.entries(files)), dirs = new Set();
  for (const p of f.keys()) p.split("/").slice(0, -1).forEach((_, i, a) => dirs.add(a.slice(0, i + 1).join("/")));
  return {
    f,
    exists: async (p) => f.has(p) || dirs.has(p),
    stat: async (p) => (f.has(p) ? { type: "file" } : dirs.has(p) ? { type: "folder" } : null),
    read: async (p) => f.get(p),
    mkdir: async (p) => { dirs.add(p); },
    write: async (p, t) => { const d = p.split("/").slice(0, -1).join("/"); if (d && !dirs.has(d)) throw new Error("no folder " + d); f.set(p, t); },
  };
};
const make = (files, opts = {}) => { const v = vault(files), o = { dictionary: "", words: [], ...opts }; return { v, o, d: new Dictionary(v, o, async () => {}) }; };

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test("paths are cleaned", () => assert.strictEqual(cleanPath(" /a//b\\c.txt/ "), "a/b/c.txt"));
test("no file: words stay in the plugin", async () => { const { o, d, v } = make(); await d.add("zorblax"); await d.add("zorblax"); assert.deepStrictEqual(o.words, ["zorblax"]); assert.strictEqual(v.f.size, 0); });
test("choosing a new file makes its folders and moves the words", async () => {
  const { o, d, v } = make({}, { words: ["beta", "Alpha"] });
  await d.setFile("x/y/words.txt");
  assert.strictEqual(v.f.get("x/y/words.txt"), "Alpha\nbeta\n"); assert.deepStrictEqual(o.words, []); assert.strictEqual(o.dictionary, "x/y/words.txt");
});
test("choosing an existing file merges, without duplicates", async () => {
  const { d, v } = make({ "a/words.txt": "one\ntwo" }, { words: ["two", "three"] });
  await d.setFile("a/words.txt");
  assert.strictEqual(v.f.get("a/words.txt"), "one\nthree\ntwo\n");
});
test("an existing file is not rewritten when there is nothing to add", async () => { const { d, v } = make({ "w.txt": "b\na" }); await d.setFile("w.txt"); assert.strictEqual(v.f.get("w.txt"), "b\na"); });
test("a folder is refused and nothing changes", async () => {
  const { o, d } = make({ "a/words.txt": "" }, { words: ["keep"] });
  await assert.rejects(d.setFile("a"), /folder/);
  assert.strictEqual(o.dictionary, ""); assert.deepStrictEqual(o.words, ["keep"]);
});
test("add and replace write to the chosen file", async () => {
  const { d, v } = make({ "w.txt": "b" }, { dictionary: "w.txt" });
  await d.add("a"); assert.strictEqual(v.f.get("w.txt"), "a\nb\n");
  await d.write(["c"]); assert.strictEqual(v.f.get("w.txt"), "c\n"); assert.deepStrictEqual(await d.read(), ["c"]);
});

(async () => {
  let passed = 0, failed = 0;
  for (const [name, fn] of tests) try { await fn(); passed++; } catch (e) { failed++; console.log("FAIL", name, "\n   ", e.message.split("\n")[0]); }
  console.log(passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})();
