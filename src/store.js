// The writer's own data: the word list, the dismissed marks and the shared settings. With a Blue Pencil folder picked, each is a file in it,
// so other tools (the Forge app, the CLI) read and write the same things. With none, it all stays in the plugin's data.
//   dictionary.txt  one word per line
//   ignored.txt     one dismissed mark per line ("rule|text" or a check's class; a newline inside is written \n)
//   settings.json   { "dialect": "American", "minRate": 5 }, plus whatever else is in it, which is kept
// Takes the vault adapter and the plugin's options, and imports nothing from Obsidian, so it is tested in Node.
const FILES = { words: "dictionary.txt", ignored: "ignored.txt", settings: "settings.json" };
const SHARED = ["dialect", "minRate"];

const lines = (text) => [...new Set(String(text).split("\n").map((w) => w.trim()).filter(Boolean))];
const format = (list) => (list.length ? list.join("\n") + "\n" : "");
const sorted = (words) => lines(words.join("\n")).sort((a, b) => a.localeCompare(b));
const encode = (key) => key.replace(/\n/g, "\\n");
const decode = (line) => line.replace(/\\n/g, "\n");
// What the writer typed, as a vault path: forward slashes, none leading, trailing or doubled.
const cleanPath = (p) => String(p || "").trim().replace(/\\/g, "/").split("/").filter(Boolean).join("/");

async function ensureFolders(adapter, folder) {
  const parts = folder.split("/");
  for (let i = 1; i <= parts.length; i++) {
    const dir = parts.slice(0, i).join("/");
    if (!(await adapter.exists(dir))) await adapter.mkdir(dir);
  }
}
const readText = async (adapter, file) => ((await adapter.exists(file)) ? adapter.read(file) : null);
// Throws on a file that is not a JSON object, so a damaged one is never overwritten.
function parseSettings(text, file) {
  if (text == null || !text.trim()) return {};
  let v;
  try { v = JSON.parse(text); } catch (e) { v = null; }
  if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error(file + " is not valid. Fix or delete it.");
  return v;
}
const valid = { dialect: (v) => typeof v === "string" && v.length > 0, minRate: (v) => Number.isFinite(v) && v >= 0 };

// opts: { folder, words, ignored, dialect, minRate }. save() persists opts.
class Store {
  constructor(adapter, opts, save) { this.adapter = adapter; this.opts = opts; this.save = save; this.words = [...opts.words]; this.queue = Promise.resolve(); }
  get folder() { return cleanPath(this.opts.folder); }
  path(kind, folder = this.folder) { return folder + "/" + FILES[kind]; }
  owns(path) { return !!this.folder && Object.keys(FILES).some((k) => this.path(k) === path); }
  // One change at a time, so two quick taps can't write over each other.
  serial(fn) { const next = this.queue.then(fn); this.queue = next.catch(() => {}); return next; }
  async put(file, text) { await ensureFolders(this.adapter, file.slice(0, file.lastIndexOf("/"))); await this.adapter.write(file, text); }

  // Bring memory up to date with the files.
  load() { return this.serial(() => this.loadNow()); }
  async loadNow() {
    if (!this.folder) { this.words = [...this.opts.words]; return; }
    const a = this.adapter;
    this.words = lines((await readText(a, this.path("words"))) || "");
    const ignored = await readText(a, this.path("ignored"));
    if (ignored != null) this.opts.ignored = lines(ignored).map(decode);
    const settings = parseSettings(await readText(a, this.path("settings")), this.path("settings"));
    for (const k of SHARED) if (valid[k](settings[k])) this.opts[k] = settings[k];
    await this.save();
  }

  addWord(word) {
    return this.serial(async () => {
      await this.loadNow();
      if (this.words.includes(word)) return;
      await this.writeWordsNow([...this.words, word]);
    });
  }
  writeWords(words) { return this.serial(() => this.writeWordsNow(words)); }
  async writeWordsNow(words) {
    const list = sorted(words);
    if (this.folder) await this.put(this.path("words"), format(list));
    else { this.opts.words = list; await this.save(); }
    this.words = list;
  }

  ignore(key) { return this.setIgnored((list) => (list.includes(key) ? list : [...list, key])); }
  clearIgnored() { return this.setIgnored(() => []); }
  setIgnored(change) {
    return this.serial(async () => {
      await this.loadNow();
      const list = change(this.opts.ignored);
      if (this.folder) await this.put(this.path("ignored"), format(list.map(encode)));
      this.opts.ignored = list;
      await this.save();
    });
  }

  // A shared setting: "dialect" or "minRate".
  set(key, value) {
    return this.serial(async () => {
      if (this.folder) {
        const file = this.path("settings"), settings = parseSettings(await readText(this.adapter, file), file);
        await this.put(file, JSON.stringify({ ...settings, [key]: value }, null, 2) + "\n");
      }
      this.opts[key] = value;
      await this.save();
    });
  }

  // Point at a folder ("" for the plugin's own data). Words and dismissed marks are merged into what is there, and a setting already in
  // settings.json wins over the plugin's. Everything is read before anything is written, and the choice is saved last.
  setFolder(path) {
    return this.serial(async () => {
      const folder = cleanPath(path), a = this.adapter;
      if (folder === this.folder) return false;
      if (!folder) { // keep a working copy of the words in the plugin
        this.opts.words = [...this.words];
        this.opts.folder = "";
        await this.save();
        return true;
      }
      const st = await a.stat(folder);
      if (st && st.type !== "folder") throw new Error(folder + " is a file. Name a folder.");
      const file = (k) => this.path(k, folder);
      const wordsThere = await readText(a, file("words")), ignoredThere = await readText(a, file("ignored")), settingsThere = await readText(a, file("settings"));
      const settings = parseSettings(settingsThere, file("settings"));

      const words = sorted([...lines(wordsThere || ""), ...this.opts.words]);
      const ignored = [...new Set([...lines(ignoredThere || "").map(decode), ...this.opts.ignored])];
      const merged = { ...settings };
      for (const k of SHARED) if (!valid[k](merged[k])) merged[k] = this.opts[k];

      if (wordsThere == null || words.length !== lines(wordsThere).length) await this.put(file("words"), format(words));
      if (ignored.length !== lines(ignoredThere || "").length) await this.put(file("ignored"), format(ignored.map(encode)));
      if (SHARED.some((k) => merged[k] !== settings[k])) await this.put(file("settings"), JSON.stringify(merged, null, 2) + "\n");

      this.words = words;
      Object.assign(this.opts, { folder, words: [], ignored });
      for (const k of SHARED) this.opts[k] = merged[k];
      await this.save();
      return true;
    });
  }

  // 0.10.0 named a dictionary file. Its folder becomes the Blue Pencil folder, and its words go along.
  async migrate() {
    const old = cleanPath(this.opts.dictionary);
    if (!old) return;
    const text = await readText(this.adapter, old);
    this.opts.words = sorted([...this.opts.words, ...lines(text || "")]);
    this.words = [...this.opts.words];
    const folder = old.split("/").slice(0, -1).join("/");
    if (folder && !this.folder) await this.setFolder(folder);
    delete this.opts.dictionary;
    await this.save();
  }
}

module.exports = { Store, FILES, cleanPath, lines };
