// Spelling and grammar need Harper's WebAssembly module (about 20 MB). It is not shipped with the plugin: the writer downloads it once, from Settings,
// into the plugin folder. This file does that download and loads Harper from the saved copy. Nothing here runs until they press the button.
// harper.js is ESM-only, so this one file uses import syntax; esbuild bundles it into the CommonJS main.js.
import { requestUrl } from "obsidian";
import { LocalLinter, Dialect, createBinaryModuleFromUrl } from "harper.js";
import Lint from "../engine/lint-core.js";

const VERSION = "3.0.0";
const URL_WASM = `https://cdn.jsdelivr.net/npm/harper.js@${VERSION}/dist/harper_wasm_bg.wasm`;
const SHA256 = "cb8aaa2a8618ffe770e4f1fb2a6b19f16c6c7ac7815dced8c2ff44cbfda48440"; // of that exact file; a download that differs is thrown away
const FILE = "harper.wasm";

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

class HarperStore {
  constructor(plugin) { this.plugin = plugin; this.linter = null; this.loading = null; }
  get path() { return this.plugin.manifest.dir + "/" + FILE; }
  get adapter() { return this.plugin.app.vault.adapter; }
  installed() { return this.adapter.exists(this.path); }
  async download(onStatus = () => {}) {
    onStatus("Downloading…");
    const res = await requestUrl({ url: URL_WASM });
    const buf = res.arrayBuffer;
    if (hex(await crypto.subtle.digest("SHA-256", buf)) !== SHA256) throw new Error("The downloaded file does not match the expected checksum, so it was not saved.");
    await this.adapter.writeBinary(this.path, buf);
    this.linter = null; this.loading = null;
  }
  async remove() { this.linter = null; this.loading = null; if (await this.installed()) await this.adapter.remove(this.path); }
  // The configured linter, loaded once. Rejects when the module is not installed.
  load(words, dialect) {
    if (!this.loading) {
      this.loading = (async () => {
        const bytes = await this.adapter.readBinary(this.path);
        const url = URL.createObjectURL(new Blob([bytes], { type: "application/wasm" }));
        this.linter = await Lint.configureLinter(new LocalLinter({ binary: createBinaryModuleFromUrl(url), dialect: Dialect[dialect] }), { words });
        this.personal = Lint.personal(this.linter, words);
        return this.linter;
      })().catch((e) => { this.loading = null; throw e; });
    }
    return this.loading;
  }
  async lint(text, words, dialect) { return Lint.lintProse(await this.load(words, dialect), text); }
  // A change made while the checker is still starting waits for it, so it isn't lost.
  async started() { if (this.loading) await this.loading.catch(() => {}); return !!this.linter; }
  async setWords(words) { if (await this.started()) await this.personal.setWords(words); }
  async setDialect(name) { if (await this.started()) await this.personal.setDialect(Dialect[name]); }
}

export { HarperStore, VERSION };
