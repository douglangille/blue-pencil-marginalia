// Node tests for the writer's data, against an in-memory stand-in for Obsidian's vault adapter. Run: node test/store.cjs
const assert = require("assert");
const { Store, cleanPath } = require("../src/store");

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
const make = (files, opts = {}) => {
  const v = vault(files), o = { folder: "", words: [], ignored: [], dialect: "American", minRate: 5, ...opts };
  return { v, o, s: new Store(v, o, async () => {}) };
};
const json = (v, p) => JSON.parse(v.f.get(p));

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test("paths are cleaned", () => assert.strictEqual(cleanPath(" /a//b\\c/ "), "a/b/c"));
test("no folder: everything stays in the plugin", async () => {
  const { o, s, v } = make();
  await s.addWord("zorblax"); await s.addWord("zorblax"); await s.ignore("r|x"); await s.set("minRate", 8);
  assert.deepStrictEqual([o.words, o.ignored, o.minRate, v.f.size], [["zorblax"], ["r|x"], 8, 0]);
});
test("a new folder is made and filled from the plugin", async () => {
  const { o, s, v } = make({}, { words: ["beta", "Alpha"], ignored: ["r|two\nlines"], dialect: "Canadian" });
  await s.setFolder("x/bp");
  assert.strictEqual(v.f.get("x/bp/dictionary.txt"), "Alpha\nbeta\n");
  assert.strictEqual(v.f.get("x/bp/ignored.txt"), "r|two\\nlines\n");
  assert.deepStrictEqual(json(v, "x/bp/settings.json"), { dialect: "Canadian", minRate: 5 });
  assert.deepStrictEqual([o.folder, o.words], ["x/bp", []]);
});
test("an existing folder wins on settings, and lists are merged", async () => {
  const { o, s, v } = make({ "bp/dictionary.txt": "one", "bp/ignored.txt": "a\n", "bp/settings.json": '{"dialect":"British","other":1}' }, { words: ["two"], ignored: ["b"], dialect: "Canadian", minRate: 9 });
  await s.setFolder("bp");
  assert.deepStrictEqual(s.words, ["one", "two"]);
  assert.deepStrictEqual(o.ignored, ["a", "b"]);
  assert.deepStrictEqual([o.dialect, o.minRate], ["British", 9]);
  assert.deepStrictEqual(json(v, "bp/settings.json"), { dialect: "British", other: 1, minRate: 9 });
});
test("changes made elsewhere are read", async () => {
  const { o, s, v } = make({ "bp/dictionary.txt": "one\n" }, { folder: "bp" });
  v.f.set("bp/settings.json", '{"minRate":0}'); v.f.set("bp/ignored.txt", "z\\ny\n"); v.f.set("bp/dictionary.txt", "one\nthree\n");
  await s.load();
  assert.deepStrictEqual([s.words, o.ignored, o.minRate], [["one", "three"], ["z\ny"], 0]);
});
test("a setting keeps the keys it does not know", async () => {
  const { s, v } = make({ "bp/settings.json": '{"other":true}' }, { folder: "bp" });
  await s.set("dialect", "British");
  assert.deepStrictEqual(json(v, "bp/settings.json"), { other: true, dialect: "British" });
});
test("a damaged settings file is never overwritten", async () => {
  const { o, s, v } = make({ "bp/settings.json": "{oops" }, { words: ["keep"] });
  await assert.rejects(s.setFolder("bp"), /not valid/);
  assert.deepStrictEqual([o.folder, o.words, v.f.size], ["", ["keep"], 1]);
  o.folder = "bp";
  await assert.rejects(s.set("minRate", 2), /not valid/);
  assert.strictEqual(v.f.get("bp/settings.json"), "{oops");
});
test("a file is refused as a folder", async () => { const { s } = make({ "a.txt": "" }); await assert.rejects(s.setFolder("a.txt"), /is a file/); });
test("two quick additions both land", async () => {
  const { s, v } = make({ "bp/dictionary.txt": "" }, { folder: "bp" });
  await Promise.all([s.addWord("b"), s.addWord("a")]);
  assert.strictEqual(v.f.get("bp/dictionary.txt"), "a\nb\n");
});
test("leaving the folder keeps the words in the plugin", async () => {
  const { o, s } = make({ "bp/dictionary.txt": "one\n" }, { folder: "bp" });
  await s.load(); await s.setFolder("");
  assert.deepStrictEqual([o.folder, o.words], ["", ["one"]]);
});
test("an old dictionary path becomes its folder", async () => {
  const { o, s, v } = make({ "a/bp/words.txt": "old\n" }, { dictionary: "a/bp/words.txt" });
  await s.migrate();
  assert.deepStrictEqual([o.folder, v.f.get("a/bp/dictionary.txt"), "dictionary" in o], ["a/bp", "old\n", false]);
});

(async () => {
  let passed = 0, failed = 0;
  for (const [name, fn] of tests) try { await fn(); passed++; } catch (e) { failed++; console.log("FAIL", name, "\n   ", e.message.split("\n")[0]); }
  console.log(passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})();
