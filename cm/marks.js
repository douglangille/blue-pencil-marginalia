// Blue Pencil in a CodeMirror 6 editor: paints the engine's marks (red wavy spelling, green dashed grammar, blue highlight for the rest) and reports taps.
// Shared by the Obsidian plugin and the Forge app, so nothing here may import Obsidian. The engine (engine/proof.js) decides what the marks are.
// ESM on purpose: a CommonJS require() would make a bundler pull in a second copy of CodeMirror.
import { Decoration, ViewPlugin, EditorView } from "@codemirror/view";
import { StateEffect } from "@codemirror/state";
import E from "../engine";

const MAX_CHARS = 400000; // past this the analysis would stall typing, so no marks
const STYLE_DELAY = 450, LINT_DELAY = 900;
const CLASS = { spelling: "bp bp-spell", grammar: "bp bp-gram", style: "bp bp-note" };

export const refresh = StateEffect.define(); // dispatch when the host's settings change: check again now
const painted = StateEffect.define();        // dispatched after a build so the editor redraws
const empty = () => ({ items: [], counts: {}, summary: { spelling: 0, grammar: 0, style: 0 } });

// host supplies:
//   config(view)           -> { on, cats, off, muted, ignored }
//   linter(view)           -> async (text) => hits, or null when spelling and grammar aren't available
//   profileFor(view, a)    -> the usual-range profile for analysis a, or null
//   onResult(view, result) -> { items, counts, summary, checking }
//   onTap(view, item, rect)
//   onError(where, e)
export function proofExtension(host) {
  let warm = false; // true once any lint of the session has come back
  const plugin = ViewPlugin.fromClass(class {
    constructor(v) {
      this.v = v; this.decorations = Decoration.none; this.result = empty();
      this.version = 0; this.lintVersion = -1; this.lintHits = []; this.styleTimer = null; this.lintTimer = null;
      this.schedule(0);
    }
    update(u) {
      if (u.docChanged) {
        this.version++;
        this.decorations = this.decorations.map(u.changes);
        this.result = { ...this.result, items: this.result.items.map((i) => ({ ...i, from: u.changes.mapPos(i.from, 1), to: u.changes.mapPos(i.to, -1) })).filter((i) => i.to > i.from) };
      }
      const poked = u.transactions.some((t) => t.effects.some((e) => e.is(refresh)));
      if (u.docChanged || poked) this.schedule(u.docChanged && !poked ? STYLE_DELAY : 0);
    }
    schedule(delay) {
      clearTimeout(this.styleTimer); clearTimeout(this.lintTimer);
      const cfg = host.config(this.v);
      if (!cfg.on) { this.decorations = Decoration.none; this.result = empty(); this.styleTimer = setTimeout(() => this.publish(), 0); return; } // never dispatch from inside an update
      this.styleTimer = setTimeout(() => this.build(), delay);
      if (host.linter(this.v) && (cfg.cats.spelling || cfg.cats.grammar)) this.lintTimer = setTimeout(() => this.runLint(), Math.max(delay, LINT_DELAY));
    }
    async runLint() {
      const v = this.version, text = this.v.state.doc.toString(), lint = host.linter(this.v);
      if (!lint || text.length > MAX_CHARS) return;
      try { this.lintHits = await lint(text); this.lintVersion = v; } catch (e) { host.onError("lint", e); this.lintHits = []; this.lintVersion = -1; }
      warm = true;
      if (this.version === v && !this.dead) this.build();
    }
    build() {
      const text = this.v.state.doc.toString(), cfg = host.config(this.v), fits = text.length <= MAX_CHARS;
      let result = empty();
      try {
        if (fits && cfg.on) {
          const a = E.analyze(text);
          const head = this.v.hasFocus ? this.v.state.selection.main.head : -1;
          result = E.collectMarks(text, { cats: cfg.cats, off: cfg.off, muted: cfg.muted, ignored: cfg.ignored, profile: host.profileFor(this.v, a), head }, this.lintVersion === this.version ? this.lintHits : [], a);
        }
      } catch (e) { host.onError("paint", e); }
      result.checking = !warm && fits && !!host.linter(this.v) && !!(cfg.cats.spelling || cfg.cats.grammar) && this.lintVersion !== this.version;
      this.result = result;
      this.decorations = Decoration.set(result.items.map((i) => Decoration.mark({ class: CLASS[i.cat], attributes: i.message ? { title: i.message } : {} }).range(i.from, i.to)), true);
      this.publish();
    }
    publish() {
      if (this.dead) return;
      try { this.v.dispatch({ effects: painted.of(null) }); } catch (e) { return; /* the view was destroyed */ }
      host.onResult(this.v, this.result);
    }
    destroy() { this.dead = true; clearTimeout(this.styleTimer); clearTimeout(this.lintTimer); }
  }, { decorations: (v) => v.decorations });

  // A tap on a mark; the smallest mark under the tap wins.
  const tap = EditorView.domEventHandlers({
    click(e, v) {
      const pl = v.plugin(plugin);
      if (!pl || !host.config(v).on || !pl.result.items.length) return false;
      const pos = v.posAtCoords({ x: e.clientX, y: e.clientY });
      if (pos == null) return false;
      const hit = pl.result.items.filter((i) => pos >= i.from && pos <= i.to).sort((a, b) => (a.to - a.from) - (b.to - b.from))[0];
      if (!hit) return false;
      const a = v.coordsAtPos(hit.from), b = v.coordsAtPos(hit.to) || a;
      if (!a) return false;
      host.onTap(v, hit, { left: a.left, right: b.right, top: Math.min(a.top, b.top), bottom: Math.max(a.bottom, b.bottom) });
      return false;
    },
  });
  return { extension: [plugin, tap], result: (view) => { const p = view.plugin(plugin); return p ? p.result : empty(); } };
}

// Applies one suggestion to a mark through the editor. False when the text under the mark has changed since.
export function applySuggestion(v, item, s) {
  const edit = E.suggestionEdit(item, s, v.state.doc.toString());
  if (!edit) return false;
  v.dispatch({ changes: edit, selection: { anchor: edit.from + edit.insert.length }, userEvent: "input.complete" });
  return true;
}
