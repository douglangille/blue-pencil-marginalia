// Tests for the spelling and grammar layer (Harper). Skipped when harper.js is not installed.
// Run: node test/lint.cjs
const assert = require("assert");
const fs = require("fs"), path = require("path");
if (!fs.existsSync(path.join(__dirname, "..", "node_modules", "harper.js"))) { console.log("harper.js not installed, skipping lint tests"); process.exit(0); }
const lint = require("../engine/lint");
let passed = 0, failed = 0;
const test = async (name, fn) => { try { await fn(); passed++; } catch (e) { failed++; console.log("FAIL", name, "\n   ", e.message.split("\n")[0]); } };
(async () => {
  const linter = await lint.createLinter({ words: ["Toulaney"] });
  const run = (t, o) => lint.lintProse(linter, t, o);
  const words = (t, hs) => hs.map((h) => t.slice(h.from, h.to));
  await test("a misspelling is a spelling hit with a suggestion", async () => {
    const t = "She recieved the letter."; const hs = (await run(t)).filter((h) => h.category === "spelling");
    assert(words(t, hs).includes("recieved")); assert(hs[0].suggestions.some((s) => s.kind === "replace" && s.text === "received"));
  });
  await test("American spelling is the default", async () => {
    assert.strictEqual((await run("The color of the center was gray.")).filter((h) => h.category === "spelling").length, 0);
  });
  await test("profanity and a three-dot ellipsis are not flagged", async () => {
    assert.strictEqual((await run("Shit. Dude... that was something.")).filter((h) => h.rule === "AvoidCurses" || h.rule === "UseEllipsisCharacter").length, 0);
  });
  await test("a word on the personal list is not flagged", async () => {
    assert.strictEqual((await run("Toulaney arrived early.")).filter((h) => h.category === "spelling").length, 0);
  });
  await test("a mid-sentence capitalized unknown word is treated as a name", async () => {
    assert.strictEqual((await run("They drove past Zxqvland on the way.")).filter((h) => h.category === "spelling").length, 0);
    assert((await run("They drove past Zxqvland on the way.", { skipNames: false })).some((h) => h.category === "spelling"));
  });
  await test("frontmatter is ignored and offsets still line up", async () => {
    const t = "---\ntitle: Teh Thing\n---\nShe recieved it."; const hs = await run(t);
    assert(!words(t, hs).includes("Teh")); assert(words(t, hs).includes("recieved"));
  });
  await test("offsets are UTF-16 units after an emoji", async () => {
    const t = "😀 She recieved it."; const hs = (await run(t)).filter((h) => h.category === "spelling");
    assert.deepStrictEqual(words(t, hs), ["recieved"]);
  });
  await test("grammar agreement is a grammar hit", async () => {
    const t = "He keep the receipts."; assert((await run(t)).some((h) => h.category === "grammar"));
  });
  await test("personal words survive a change of dialect", async () => {
    const { Dialect } = await import("harper.js");
    const own = await lint.createLinter({ words: ["zorblax"] }), p = lint.personal(own, ["zorblax"]);
    const flagged = async () => (await lint.lintProse(own, "The zorblax and the quimble arrived.")).filter((h) => h.category === "spelling").length;
    assert.strictEqual(await flagged(), 1);
    await p.setDialect(Dialect.Canadian); assert.strictEqual(await flagged(), 1);
    await p.setWords(["zorblax", "quimble"]); await p.setDialect(Dialect.British); assert.strictEqual(await flagged(), 0);
  });
  console.log(passed + " passed, " + failed + " failed"); process.exit(failed ? 1 : 0);
})();
