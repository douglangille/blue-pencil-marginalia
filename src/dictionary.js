// The personal word list: one word per line in a vault file the writer picks, or in the plugin's own data when no file is picked.
// Takes the vault adapter and the plugin's options, and imports nothing from Obsidian, so it is tested in Node.
const parse = (text) => [...new Set(String(text).split("\n").map((w) => w.trim()).filter(Boolean))];
const format = (words) => (words.length ? words.join("\n") + "\n" : "");
const sorted = (words) => parse(words.join("\n")).sort((a, b) => a.localeCompare(b));

// What the writer typed, as a vault path: forward slashes, none leading, trailing or doubled.
const cleanPath = (p) => String(p || "").trim().replace(/\\/g, "/").split("/").filter(Boolean).join("/");

async function ensureFolders(adapter, file) {
  const parts = file.split("/").slice(0, -1);
  for (let i = 1; i <= parts.length; i++) {
    const dir = parts.slice(0, i).join("/");
    if (!(await adapter.exists(dir))) await adapter.mkdir(dir);
  }
}
const readFile = async (adapter, file) => ((await adapter.exists(file)) ? parse(await adapter.read(file)) : []);
async function writeFile(adapter, file, words) { await ensureFolders(adapter, file); await adapter.write(file, format(words)); }

// opts: { dictionary: path or "", words: [] }. save() persists opts.
class Dictionary {
  constructor(adapter, opts, save) { this.adapter = adapter; this.opts = opts; this.save = save; }
  get file() { return cleanPath(this.opts.dictionary); }
  async read() { return this.file ? parse([...(await readFile(this.adapter, this.file)), ...this.opts.words].join("\n")) : parse(this.opts.words.join("\n")); }
  // Replace the whole list.
  async write(words) {
    if (this.file) { await writeFile(this.adapter, this.file, sorted(words)); this.opts.words = []; }
    else this.opts.words = sorted(words);
    await this.save();
  }
  async add(word) {
    const have = await this.read();
    if (!have.includes(word)) await this.write([...have, word]);
  }
  // Point at a file ("" for the plugin's own data). Words held in the plugin move into the file; the file is made if it is missing.
  // The file is written before the setting changes, so a failure leaves everything as it was.
  async setFile(path) {
    const file = cleanPath(path);
    if (file === this.file && !(file && this.opts.words.length)) return false;
    if (file) {
      const st = await this.adapter.stat(file);
      if (st && st.type === "folder") throw new Error(file + " is a folder. Name a file inside it.");
      const there = await readFile(this.adapter, file), extra = this.opts.words.filter((w) => !there.includes(w));
      if (!st || extra.length) await writeFile(this.adapter, file, sorted([...there, ...extra]));
      this.opts.words = [];
    }
    this.opts.dictionary = file;
    await this.save();
    return true;
  }
}

module.exports = { Dictionary, parse, cleanPath };
