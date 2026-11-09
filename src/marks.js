// The editor side of Blue Pencil: paints the engine's marks as CodeMirror decorations (red wavy spelling, green dashed grammar, blue highlight for the rest)
// and tells the plugin when a mark is tapped. The engine (engine/proof.js) decides what the marks are; this file only draws and keeps them current.
const { Decoration, ViewPlugin, EditorView } = require("@codemirror/view");
const { StateEffect } = require("@codemirror/state");
const E = require("../engine");

const MAX_CHARS = 400000; // past this the analysis would stall typing, so no marks
const STYLE_DELAY = 450, LINT_DELAY = 900;
const CLASS = { spelling: "bp bp-spell", grammar: "bp bp-gram", style: "bp bp-note" };

const refresh = StateEffect.define();

// plugin supplies: opts (settings), profileFor(analysis), lint(text), onMarks(view, result).
function marksExtension(plugin) {
  const view = ViewPlugin.fromClass(class {
    constructor(v) {
      this.v = v; this.decorations = Decoration.none; this.items = [];
      this.version = 0; this.lintVersion = -1; this.lintHits = []; this.styleTimer = null; this.lintTimer = null;
      this.schedule(0);
    }
    update(u) {
      if (u.docChanged) {
        this.version++;
        this.decorations = this.decorations.map(u.changes);
        this.items = this.items.map((i) => ({ ...i, from: u.changes.mapPos(i.from, 1), to: u.changes.mapPos(i.to, -1) })).filter((i) => i.to > i.from);
      }
      const poked = u.transactions.some((t) => t.effects.some((e) => e.is(refresh)));
      if (u.docChanged || poked) this.schedule(u.docChanged && !poked ? STYLE_DELAY : 0);
    }
    schedule(delay) {
      clearTimeout(this.styleTimer); clearTimeout(this.lintTimer);
      if (!plugin.active()) { this.decorations = Decoration.none; this.items = []; plugin.onMarks(this.v, { items: [], counts: {}, summary: { spelling: 0, grammar: 0, style: 0 } }); return; }
      this.styleTimer = setTimeout(() => this.build(), delay);
      if (plugin.lintReady() && (plugin.opts.cats.spelling || plugin.opts.cats.grammar)) this.lintTimer = setTimeout(() => this.runLint(), Math.max(delay, LINT_DELAY));
    }
    async runLint() {
      const v = this.version, text = this.v.state.doc.toString();
      if (text.length > MAX_CHARS) return;
      try { this.lintHits = await plugin.lint(text); this.lintVersion = v; } catch (e) { plugin.logError("lint", e); this.lintHits = []; this.lintVersion = -1; }
      plugin.lintWarm = true;
      if (this.version === v) this.build();
    }
    build() {
      const doc = this.v.state.doc, text = doc.toString();
      let result = { items: [], counts: {}, summary: { spelling: 0, grammar: 0, style: 0 } };
      try {
        if (text.length <= MAX_CHARS) {
          const a = E.analyze(text);
          const head = this.v.hasFocus ? this.v.state.selection.main.head : -1;
          const o = plugin.opts;
          result = E.collectMarks(text, { cats: o.cats, off: o.off, muted: o.muted, ignored: o.ignored, profile: plugin.profileFor(a), head }, this.lintVersion === this.version ? this.lintHits : [], a);
        }
      } catch (e) { plugin.logError("paint", e); }
      // Until the first lint of the session comes back, the panel says the checker is starting.
      result.checking = !plugin.lintWarm && text.length <= MAX_CHARS && plugin.lintReady() && !!(plugin.opts.cats.spelling || plugin.opts.cats.grammar) && this.lintVersion !== this.version;
      this.items = result.items;
      this.decorations = Decoration.set(result.items.map((i) => Decoration.mark({ class: CLASS[i.cat], attributes: { title: i.message } }).range(i.from, i.to)), true);
      plugin.onMarks(this.v, result);
    }
    destroy() { clearTimeout(this.styleTimer); clearTimeout(this.lintTimer); }
  }, { decorations: (v) => v.decorations });

  // A tap on a mark opens its card; the smallest mark under the tap wins.
  const tap = EditorView.domEventHandlers({
    click(e, v) {
      const pl = v.plugin(view);
      if (!pl || !plugin.active() || !pl.items.length) return false;
      const pos = v.posAtCoords({ x: e.clientX, y: e.clientY });
      if (pos == null) return false;
      const hit = pl.items.filter((i) => pos >= i.from && pos <= i.to).sort((a, b) => (a.to - a.from) - (b.to - b.from))[0];
      if (!hit) return false;
      const a = v.coordsAtPos(hit.from), b = v.coordsAtPos(hit.to) || a;
      if (!a) return false;
      plugin.showCard(v, hit, { left: a.left, right: b.right, top: Math.min(a.top, b.top), bottom: Math.max(a.bottom, b.bottom) });
      return false;
    },
  });
  return [view, tap];
}

// Applies one suggestion to a mark through the editor. False when the text under the mark has changed since.
function applySuggestion(v, item, s) {
  const edit = E.suggestionEdit(item, s, v.state.doc.toString());
  if (!edit) return false;
  v.dispatch({ changes: edit, selection: { anchor: edit.from + edit.insert.length }, userEvent: "input.complete" });
  return true;
}

module.exports = { marksExtension, applySuggestion, refresh };
