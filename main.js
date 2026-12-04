var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// vendor/compromise.js
var require_compromise = __commonJS({
  "vendor/compromise.js"(exports2, module2) {
    !(function(e, t) {
      "object" == typeof exports2 && "undefined" != typeof module2 ? module2.exports = t() : "function" == typeof define && define.amd ? define(t) : (e = "undefined" != typeof globalThis ? globalThis : e || self).nlp = t();
    })(exports2, function() {
      "use strict";
      var e = { methods: { one: {}, two: {}, three: {}, four: {} }, model: { one: {}, two: {}, three: {} }, compute: {}, hooks: [] };
      const t = { compute: function(e2) {
        const { world: t2 } = this, n2 = t2.compute;
        return "string" == typeof e2 && Object.hasOwn(n2, e2) ? n2[e2](this) : Array.isArray(e2) ? e2.forEach((r2) => {
          Object.hasOwn(t2.compute, r2) ? n2[r2](this) : console.warn("no compute:", e2);
        }) : "function" == typeof e2 ? e2(this) : console.warn("no compute:", e2), this;
      } };
      var n = { forEach: function(e2) {
        return this.fullPointer.forEach((t2, n2) => {
          const r2 = this.update([t2]);
          e2(r2, n2);
        }), this;
      }, map: function(e2, t2) {
        const n2 = this.fullPointer.map((t3, n3) => {
          const r3 = this.update([t3]), o2 = e2(r3, n3);
          return void 0 === o2 ? this.none() : o2;
        });
        if (0 === n2.length) return t2 || this.update([]);
        if (void 0 !== n2[0]) {
          if ("string" == typeof n2[0]) return n2;
          if ("object" == typeof n2[0] && (null === n2[0] || !n2[0].isView)) return n2;
        }
        let r2 = [];
        return n2.forEach((e3) => {
          r2 = r2.concat(e3.fullPointer);
        }), this.toView(r2);
      }, filter: function(e2) {
        let t2 = this.fullPointer;
        return t2 = t2.filter((t3, n2) => {
          const r2 = this.update([t3]);
          return e2(r2, n2);
        }), this.update(t2);
      }, find: function(e2) {
        const t2 = this.fullPointer.find((t3, n2) => {
          const r2 = this.update([t3]);
          return e2(r2, n2);
        });
        return this.update([t2]);
      }, some: function(e2) {
        return this.fullPointer.some((t2, n2) => {
          const r2 = this.update([t2]);
          return e2(r2, n2);
        });
      }, random: function(e2 = 1) {
        let t2 = this.fullPointer, n2 = Math.floor(Math.random() * t2.length);
        return n2 + e2 > this.length && (n2 = this.length - e2, n2 = n2 < 0 ? 0 : n2), t2 = t2.slice(n2, n2 + e2), this.update(t2);
      } };
      const r = { termList: function() {
        return this.methods.one.termList(this.docs);
      }, terms: function(e2) {
        const t2 = this.match(".");
        return "number" == typeof e2 ? t2.eq(e2) : t2;
      }, groups: function(e2) {
        if (e2 || 0 === e2) return this.update(this._groups[e2] || []);
        const t2 = {};
        return Object.keys(this._groups).forEach((e3) => {
          t2[e3] = this.update(this._groups[e3]);
        }), t2;
      }, eq: function(e2) {
        let t2 = this.pointer;
        return t2 || (t2 = this.docs.map((e3, t3) => [t3])), t2[e2] ? this.update([t2[e2]]) : this.none();
      }, first: function() {
        return this.eq(0);
      }, last: function() {
        const e2 = this.fullPointer.length - 1;
        return this.eq(e2);
      }, firstTerms: function() {
        return this.match("^.");
      }, lastTerms: function() {
        return this.match(".$");
      }, slice: function(e2, t2) {
        let n2 = this.pointer || this.docs.map((e3, t3) => [t3]);
        return n2 = n2.slice(e2, t2), this.update(n2);
      }, all: function() {
        return this.update().toView();
      }, fullSentences: function() {
        const e2 = this.fullPointer.map((e3) => [e3[0]]);
        return this.update(e2).toView();
      }, none: function() {
        return this.update([]);
      }, isDoc: function(e2) {
        if (!e2 || !e2.isView) return false;
        const t2 = this.fullPointer, n2 = e2.fullPointer;
        return !t2.length !== n2.length && t2.every((e3, t3) => !!n2[t3] && e3[0] === n2[t3][0] && e3[1] === n2[t3][1] && e3[2] === n2[t3][2]);
      }, wordCount: function() {
        return this.docs.reduce((e2, t2) => (e2 += t2.filter((e3) => "" !== e3.text).length, e2), 0);
      }, isFull: function() {
        const e2 = this.pointer;
        if (!e2) return true;
        if (0 === e2.length || 0 !== e2[0][0]) return false;
        let t2 = 0, n2 = 0;
        return this.document.forEach((e3) => t2 += e3.length), this.docs.forEach((e3) => n2 += e3.length), t2 === n2;
      }, getNth: function(e2) {
        return "number" == typeof e2 ? this.eq(e2) : "string" == typeof e2 ? this.if(e2) : this;
      } };
      r.group = r.groups, r.fullSentence = r.fullSentences, r.sentence = r.fullSentences, r.lastTerm = r.lastTerms, r.firstTerm = r.firstTerms;
      const o = { ...r, ...t, ...n };
      o.get = o.eq;
      class View {
        constructor(t2, n2, r2 = {}) {
          [["document", t2], ["world", e], ["_groups", r2], ["_cache", null], ["viewType", "View"]].forEach((e2) => {
            Object.defineProperty(this, e2[0], { value: e2[1], writable: true });
          }), this.ptrs = n2;
        }
        get docs() {
          let t2 = this.document;
          return this.ptrs && (t2 = e.methods.one.getDoc(this.ptrs, this.document)), t2;
        }
        get pointer() {
          return this.ptrs;
        }
        get methods() {
          return this.world.methods;
        }
        get model() {
          return this.world.model;
        }
        get hooks() {
          return this.world.hooks;
        }
        get isView() {
          return true;
        }
        get found() {
          return this.docs.length > 0;
        }
        get length() {
          return this.docs.length;
        }
        get fullPointer() {
          const { docs: e2, ptrs: t2, document: n2 } = this, r2 = t2 || e2.map((e3, t3) => [t3]);
          return r2.map((e3) => {
            let [t3, r3, o2, a2, s2] = e3;
            return r3 || (r3 = 0), o2 || (o2 = (n2[t3] || []).length), n2[t3]?.[r3] && (a2 || (a2 = n2[t3][r3].id), n2[t3][o2 - 1] && (s2 || (s2 = n2[t3][o2 - 1].id))), [t3, r3, o2, a2, s2];
          });
        }
        update(e2) {
          const t2 = new View(this.document, e2);
          if (this._cache && e2?.length > 0) {
            const n2 = [];
            e2.forEach((e3, t3) => {
              const [r2, o2, a2] = e3;
              (1 === e3.length || 0 === o2 && this.document[r2].length === a2) && (n2[t3] = this._cache[r2]);
            }), n2.length > 0 && (t2._cache = n2);
          }
          return t2.world = this.world, t2;
        }
        toView(e2) {
          return new View(this.document, e2 || this.pointer);
        }
        fromText(e2) {
          const { methods: t2 } = this, n2 = t2.one.tokenize.fromString(e2, this.world), r2 = new View(n2);
          return r2.world = this.world, r2.compute(["normal", "freeze", "lexicon"]), this.world.compute.preTagger && r2.compute("preTagger"), r2.compute("unfreeze"), r2;
        }
        clone() {
          let e2 = this.document.slice(0);
          e2 = e2.map((e3) => e3.map((e4) => ((e4 = { ...e4 }).tags = new Set(e4.tags), e4)));
          const t2 = this.update(this.pointer);
          return t2.document = e2, t2._cache = this._cache, t2;
        }
      }
      Object.assign(View.prototype, o);
      const a = function(e2) {
        return e2 && "object" == typeof e2 && !Array.isArray(e2);
      }, s = (e2) => "__proto__" === e2 || "constructor" === e2 || "prototype" === e2;
      function i2(e2, t2) {
        if (a(t2)) for (const n2 in t2) s(n2) || (a(t2[n2]) ? (e2[n2] || Object.assign(e2, { [n2]: {} }), i2(e2[n2], t2[n2])) : Object.assign(e2, { [n2]: t2[n2] }));
        return e2;
      }
      const l = function(e2, t2, n2, r2) {
        if (Array.isArray(e2)) return void e2.forEach((e3) => l(e3, t2, n2, r2));
        const { methods: o2, model: a2, compute: u2, hooks: c2 } = t2;
        e2.methods && (function(e3, t3) {
          for (const n3 in t3) s(n3) || (e3[n3] || (e3[n3] = {}), Object.assign(e3[n3], t3[n3]));
        })(o2, e2.methods), e2.model && i2(a2, e2.model), e2.irregulars && (function(e3, t3) {
          const n3 = e3.two.models || {};
          Object.keys(t3).forEach((e4) => {
            t3[e4].pastTense && (n3.toPast && (n3.toPast.ex[e4] = t3[e4].pastTense), n3.fromPast && (n3.fromPast.ex[t3[e4].pastTense] = e4)), t3[e4].presentTense && (n3.toPresent && (n3.toPresent.ex[e4] = t3[e4].presentTense), n3.fromPresent && (n3.fromPresent.ex[t3[e4].presentTense] = e4)), t3[e4].gerund && (n3.toGerund && (n3.toGerund.ex[e4] = t3[e4].gerund), n3.fromGerund && (n3.fromGerund.ex[t3[e4].gerund] = e4)), t3[e4].comparative && (n3.toComparative && (n3.toComparative.ex[e4] = t3[e4].comparative), n3.fromComparative && (n3.fromComparative.ex[t3[e4].comparative] = e4)), t3[e4].superlative && (n3.toSuperlative && (n3.toSuperlative.ex[e4] = t3[e4].superlative), n3.fromSuperlative && (n3.fromSuperlative.ex[t3[e4].superlative] = e4));
          });
        })(a2, e2.irregulars), e2.compute && Object.assign(u2, e2.compute), c2 && (t2.hooks = c2.concat(e2.hooks || [])), e2.api && e2.api(n2), e2.lib && Object.keys(e2.lib).forEach((t3) => r2[t3] = e2.lib[t3]), e2.tags && r2.addTags(e2.tags), e2.words && r2.addWords(e2.words), e2.frozen && r2.addWords(e2.frozen, true), e2.mutate && e2.mutate(t2, r2);
      }, u = globalThis.process?.env ?? globalThis.env ?? {}, c = { tags: Boolean(u.DEBUG_TAGS) }, h = function(e2, t2, n2) {
        const { methods: r2 } = n2, o2 = new t2([]);
        if (o2.world = n2, "number" == typeof e2 && (e2 = String(e2)), !e2) return o2;
        if ("string" == typeof e2) return new t2(r2.one.tokenize.fromString(e2, n2));
        if (a2 = e2, "[object Object]" === Object.prototype.toString.call(a2) && e2.isView) return new t2(e2.document, e2.ptrs);
        var a2;
        if (Array.isArray(e2)) {
          if (Array.isArray(e2[0])) {
            const n4 = e2.map((e3) => e3.map((e4) => ({ text: e4, normal: e4, pre: "", post: " ", tags: /* @__PURE__ */ new Set() })));
            return new t2(n4);
          }
          const n3 = e2.map((e3) => e3.terms.map((e4) => (Array.isArray(e4.tags) && (e4.tags = new Set(e4.tags)), e4)));
          return new t2(n3);
        }
        return o2;
      }, d = { ...e }, m = function(e2, t2) {
        t2 && m.addWords(t2);
        const n2 = h(e2, View, d);
        return e2 && n2.compute(d.hooks), n2;
      };
      Object.defineProperty(m, "_world", { value: d, writable: true }), m.tokenize = function(e2, t2) {
        const { compute: n2 } = this._world;
        t2 && m.addWords(t2);
        const r2 = h(e2, View, d);
        return n2.contractions && r2.compute(["alias", "normal", "machine", "contractions"]), r2;
      }, m.plugin = function(e2) {
        return l(e2, this._world, View, this), this;
      }, m.extend = m.plugin, m.world = function() {
        return this._world;
      }, m.model = function() {
        return this._world.model;
      }, m.methods = function() {
        return this._world.methods;
      }, m.hooks = function() {
        return this._world.hooks;
      }, m.verbose = function(e2) {
        const t2 = globalThis.process?.env ?? globalThis.env ?? {};
        return c.tags = "tagger" === e2 || true === e2, t2.DEBUG_TAGS = !!c.tags || "", t2.DEBUG_MATCH = "match" === e2 || true === e2 || "", t2.DEBUG_CHUNKS = "chunker" === e2 || true === e2 || "", this;
      }, m.version = "14.18.0";
      var p = { one: { cacheDoc: function(e2) {
        const t2 = e2.map((e3) => {
          const t3 = /* @__PURE__ */ new Set();
          return e3.forEach((e4) => {
            "" !== e4.normal && t3.add(e4.normal), e4.switch && t3.add(`%${e4.switch}%`), e4.implicit && t3.add(e4.implicit), e4.machine && t3.add(e4.machine), e4.root && t3.add(e4.root), e4.alias && e4.alias.forEach((e5) => t3.add(e5)), e4.tags.forEach((e5) => {
              t3.add("#" + e5);
            });
          }), t3;
        });
        return t2;
      } } };
      const f = { cache: function() {
        return this._cache = this.methods.one.cacheDoc(this.document), this;
      }, uncache: function() {
        return this._cache = null, this;
      } };
      var g = { api: function(e2) {
        Object.assign(e2.prototype, f);
      }, compute: { cache: function(e2) {
        e2._cache = e2.methods.one.cacheDoc(e2.document);
      } }, methods: p };
      const b = (e2) => /^\p{Lu}[\p{Ll}'’]/u.test(e2) || /^\p{Lu}$/u.test(e2), v = (e2, t2, n2) => (n2.forEach((e3) => e3.dirty = true), e2 && e2.splice(t2, 0, ...n2), e2), w = function(e2) {
        const t2 = e2.at(-1);
        !t2 || / $/.test(t2.post) || /[-–—]/.test(t2.post) || (t2.post += " ");
      }, y = (e2, t2, n2) => {
        const r2 = /[-.?!,;:)–—'"]/g, o2 = e2[t2 - 1];
        if (!o2) return;
        const a2 = o2.post;
        if (r2.test(a2)) {
          const e3 = a2.match(r2).join(""), t3 = n2.at(-1);
          t3.post = e3 + t3.post, o2.post = o2.post.replace(r2, "");
        }
      };
      let P = 0;
      const k = (e2) => (e2 = e2.length < 3 ? "0" + e2 : e2).length < 3 ? "0" + e2 : e2, N = function(e2) {
        let [t2, n2] = e2.index || [0, 0];
        P += 1, P = P > 46655 ? 0 : P, t2 = t2 > 46655 ? 0 : t2, n2 = n2 > 1294 ? 0 : n2;
        let r2 = k(P.toString(36));
        r2 += k(t2.toString(36));
        let o2 = n2.toString(36);
        return o2 = o2.length < 2 ? "0" + o2 : o2, r2 += o2, r2 += parseInt(36 * Math.random(), 10).toString(36), e2.normal + "|" + r2.toUpperCase();
      }, A = function(e2) {
        e2.has("@hasContraction") && "function" == typeof e2.contractions && e2.grow("@hasContraction").contractions().expand();
      }, $ = function(e2, t2, n2) {
        const { document: r2, world: o2 } = t2;
        t2.uncache();
        const a2 = t2.fullPointer, s2 = t2.fullPointer;
        t2.forEach((i4, l2) => {
          const u2 = i4.fullPointer[0], [c2] = u2, h2 = r2[c2];
          let d2 = (function(e3, t3) {
            const { methods: n3 } = t3;
            return "string" == typeof e3 ? n3.one.tokenize.fromString(e3, t3)[0] : "object" == typeof e3 && e3.isView ? e3.clone().docs[0] || [] : Array.isArray(e3) ? Array.isArray(e3[0]) ? e3[0] : e3 : [];
          })(e2, o2);
          0 !== d2.length && (d2 = (function(e3) {
            return e3.map((e4) => (e4.id = N(e4), e4));
          })(d2), n2 ? (A(t2.update([u2]).firstTerm()), (function(e3, t3, n3, r3) {
            const [o3, a3, s3] = t3;
            0 === a3 || s3 === r3[o3].length ? w(n3) : (w(n3), w([e3[t3[1]]])), (function(e4, t4, n4) {
              const r4 = e4[t4];
              if (0 !== t4 || !b(r4.text)) return;
              n4[0].text = n4[0].text.replace(/^\p{Ll}/u, (e5) => e5.toUpperCase());
              const o4 = e4[t4];
              o4.tags.has("ProperNoun") || o4.tags.has("Acronym") || b(o4.text) && o4.text.length > 1 && (o4.text = o4.text.replace(/^\p{Lu}/u, (e5) => e5.toLowerCase()));
            })(e3, a3, n3), v(e3, a3, n3);
          })(h2, u2, d2, r2)) : (A(t2.update([u2]).lastTerm()), (function(e3, t3, n3, r3) {
            const [o3, , a3] = t3, s3 = (r3[o3] || []).length;
            a3 < s3 ? (y(e3, a3, n3), w(n3)) : s3 === a3 && (w(e3), y(e3, a3, n3), r3[o3 + 1] && (n3.at(-1).post += " ")), v(e3, t3[2], n3), t3[4] = n3.at(-1).id;
          })(h2, u2, d2, r2)), r2[c2]?.[u2[1]] && (u2[3] = r2[c2][u2[1]].id), s2[l2] = u2, u2[2] += d2.length, a2[l2] = u2);
        });
        const i3 = t2.toView(a2);
        return t2.ptrs = s2, i3.compute(["id", "index", "freeze", "lexicon"]), i3.world.compute.preTagger && i3.compute("preTagger"), i3.compute("unfreeze"), i3;
      }, C = { insertAfter: function(e2) {
        return $(e2, this, false);
      }, insertBefore: function(e2) {
        return $(e2, this, true);
      } };
      C.append = C.insertAfter, C.prepend = C.insertBefore, C.insert = C.insertAfter;
      const x2 = /\$[0-9a-z]+/g, G = {}, H = (e2) => e2.replace(/^\p{Ll}/u, (e3) => e3.toUpperCase()), O = (e2) => e2.replace(/^\p{Lu}/u, (e3) => e3.toLowerCase());
      G.replaceWith = function(e2, t2 = {}) {
        let n2 = this.fullPointer;
        true === t2 && (t2 = { tags: true, case: true, possessives: true });
        const r2 = this;
        if (this.uncache(), "function" == typeof e2) return (function(e3, t3, n3) {
          return e3.forEach((e4) => {
            const r3 = t3(e4);
            e4.replaceWith(r3, n3);
          }), e3;
        })(r2, e2, t2);
        const o2 = r2.docs[0];
        if (!o2) return r2;
        const a2 = t2.possessives && o2.at(-1).tags.has("Possessive"), s2 = t2.case && (i3 = o2[0].text, /^\p{Lu}[\p{Ll}'’]/u.test(i3) || /^\p{Lu}$/u.test(i3));
        var i3;
        e2 = (function(e3, t3) {
          if ("string" != typeof e3) return e3;
          const n3 = t3.groups();
          return e3 = e3.replace(x2, (e4) => {
            const t4 = e4.replace(/\$/, "");
            return Object.hasOwn(n3, t4) ? n3[t4].text() : e4;
          }), e3;
        })(e2, r2);
        const l2 = this.update(n2);
        n2 = n2.map((e3) => e3.slice(0, 3));
        let u2 = (l2.docs[0] || []).map((e3) => Array.from(e3.tags));
        const c2 = l2.docs[0][0].pre, h2 = l2.docs[0].at(-1).post;
        if ("string" == typeof e2 && (e2 = this.fromText(e2).compute("id")), r2.insertAfter(e2), l2.has("@hasContraction") && r2.contractions && r2.grow("@hasContraction+").contractions().expand(), r2.delete(l2), a2) {
          const e3 = r2.docs[0].at(-1);
          e3.tags.has("Possessive") || (e3.text += "'s", e3.normal += "'s", e3.tags.add("Possessive"));
        }
        if (c2 && r2.docs[0] && (r2.docs[0][0].pre = c2), h2 && r2.docs[0]) {
          const e3 = r2.docs[0].at(-1);
          e3.post.trim() || (e3.post = h2);
        }
        const d2 = r2.toView(n2).compute(["index", "freeze", "lexicon"]);
        if (d2.world.compute.preTagger && d2.compute("preTagger"), d2.compute("unfreeze"), t2.tags && (u2 = u2.slice(0, e2.wordCount()), d2.terms().forEach((e3, t3) => {
          e3.tagSafe(u2[t3]);
        })), !d2.docs[0] || !d2.docs[0][0]) return d2;
        if (t2.case) {
          const e3 = s2 ? H : O;
          d2.docs[0][0].text = e3(d2.docs[0][0].text);
        }
        return d2;
      }, G.replace = function(e2, t2, n2) {
        if (e2 && !t2) return this.replaceWith(e2, n2);
        const r2 = this.match(e2);
        return r2.found ? (this.soften(), r2.replaceWith(t2, n2)) : this;
      };
      const E3 = (e2, t2, n2) => {
        let r2 = 0;
        for (; r2 < e2.length; ) {
          if (!t2.includes(e2[r2])) {
            r2++;
            continue;
          }
          const o2 = r2;
          for (; r2 < e2.length && t2.includes(e2[r2]); ) r2++;
          if (r2 < e2.length && n2.includes(e2[r2])) return e2.slice(0, o2) + e2.slice(r2);
        }
        return e2;
      }, I = { remove: function(e2) {
        const { indexN: t2 } = this.methods.one.pointer;
        this.uncache();
        let n2 = this.all(), r2 = this;
        e2 && (n2 = this, r2 = this.match(e2));
        const o2 = !n2.ptrs;
        r2.has("@hasContraction") && r2.contractions && r2.grow("@hasContraction").contractions().expand();
        let a2 = n2.fullPointer;
        const s2 = r2.fullPointer.reverse(), i3 = (function(e3, t3) {
          t3.forEach((t4) => {
            const [n3, r3, o3] = t4, a3 = o3 - r3;
            e3[n3] && (o3 === e3[n3].length && o3 > 1 && (function(e4, t5) {
              const n4 = e4.length - 1, r4 = e4[n4], o4 = e4[n4 - t5];
              o4 && r4 && (o4.post += r4.post, o4.post = E3(o4.post, " ", ".?!,;:"), o4.post = E3(o4.post, ",;:", ".?!"));
            })(e3[n3], a3), e3[n3].splice(r3, a3));
          });
          for (let t4 = e3.length - 1; t4 >= 0; t4 -= 1) if (0 === e3[t4].length && (e3.splice(t4, 1), t4 === e3.length && e3[t4 - 1])) {
            const n3 = e3[t4 - 1].at(-1);
            n3 && (n3.post = n3.post.trimEnd());
          }
          return e3;
        })(this.document, s2);
        return a2 = (function(e3, t3) {
          return e3 = e3.map((e4) => {
            const [n3] = e4;
            return t3[n3] ? (t3[n3].forEach((t4) => {
              const n4 = t4[2] - t4[1];
              e4[1] <= t4[1] && e4[2] >= t4[2] && (e4[2] -= n4);
            }), e4) : e4;
          }), e3.forEach((t4, n3) => {
            if (0 === t4[1] && 0 == t4[2]) for (let t5 = n3 + 1; t5 < e3.length; t5 += 1) e3[t5][0] -= 1, e3[t5][0] < 0 && (e3[t5][0] = 0);
          }), e3 = (e3 = e3.filter((e4) => e4[2] - e4[1] > 0)).map((e4) => (e4[3] = null, e4[4] = null, e4));
        })(a2, t2(s2)), n2.ptrs = a2, n2.document = i3, n2.compute("index"), o2 && (n2.ptrs = void 0), e2 ? n2.toView(a2) : (this.ptrs = [], n2.none());
      } };
      I.delete = I.remove;
      const F = { pre: function(e2, t2) {
        return void 0 === e2 && this.found ? this.docs[0][0].pre : (this.docs.forEach((n2) => {
          const r2 = n2[0];
          true === t2 ? r2.pre += e2 : r2.pre = e2;
        }), this);
      }, post: function(e2, t2) {
        return void 0 === e2 ? this.docs.at(-1).at(-1).post : (this.docs.forEach((n2) => {
          const r2 = n2.at(-1);
          true === t2 ? r2.post += e2 : r2.post = e2;
        }), this);
      }, trim: function() {
        if (!this.found) return this;
        const e2 = this.docs, t2 = e2[0][0];
        t2.pre = t2.pre.trimStart();
        const n2 = e2.at(-1).at(-1);
        return n2.post = n2.post.trimEnd(), this;
      }, hyphenate: function() {
        return this.docs.forEach((e2) => {
          e2.forEach((t2, n2) => {
            0 !== n2 && (t2.pre = ""), e2[n2 + 1] && (t2.post = "-");
          });
        }), this;
      }, dehyphenate: function() {
        const e2 = /[-–—]/;
        return this.docs.forEach((t2) => {
          t2.forEach((t3) => {
            e2.test(t3.post) && (t3.post = " ");
          });
        }), this;
      }, toQuotations: function(e2, t2) {
        return e2 || (e2 = '"'), t2 || (t2 = '"'), this.docs.forEach((n2) => {
          n2[0].pre = e2 + n2[0].pre;
          const r2 = n2.at(-1);
          r2.post = t2 + r2.post;
        }), this;
      }, toParentheses: function(e2, t2) {
        return e2 || (e2 = "("), t2 || (t2 = ")"), this.docs.forEach((n2) => {
          n2[0].pre = e2 + n2[0].pre;
          const r2 = n2.at(-1);
          r2.post = t2 + r2.post;
        }), this;
      } };
      F.deHyphenate = F.dehyphenate, F.toQuotation = F.toQuotations;
      var V = { alpha: (e2, t2) => e2.normal < t2.normal ? -1 : e2.normal > t2.normal ? 1 : 0, length: (e2, t2) => {
        const n2 = e2.normal.trim().length, r2 = t2.normal.trim().length;
        return n2 < r2 ? 1 : n2 > r2 ? -1 : 0;
      }, wordCount: (e2, t2) => e2.words < t2.words ? 1 : e2.words > t2.words ? -1 : 0, sequential: (e2, t2) => e2[0] < t2[0] ? 1 : e2[0] > t2[0] ? -1 : e2[1] > t2[1] ? 1 : -1, byFreq: function(e2) {
        const t2 = /* @__PURE__ */ Object.create(null);
        return e2.forEach((e3) => {
          var _a3;
          t2[_a3 = e3.normal] ?? (t2[_a3] = 0), t2[e3.normal] += 1;
        }), e2.sort((e3, n2) => {
          const r2 = t2[e3.normal], o2 = t2[n2.normal];
          return r2 < o2 ? 1 : r2 > o2 ? -1 : 0;
        }), e2;
      } };
      const D = /* @__PURE__ */ new Set(["index", "sequence", "seq", "sequential", "chron", "chronological"]), T = /* @__PURE__ */ new Set(["freq", "frequency", "topk", "repeats"]), z = /* @__PURE__ */ new Set(["alpha", "alphabetical"]);
      var B = { unique: function() {
        const e2 = /* @__PURE__ */ new Set(), t2 = this.filter((t3) => {
          const n2 = t3.text("machine");
          return !e2.has(n2) && (e2.add(n2), true);
        });
        return t2;
      }, reverse: function() {
        let e2 = this.pointer || this.docs.map((e3, t2) => [t2]);
        return e2 = [].concat(e2), e2 = e2.reverse(), this._cache && (this._cache = this._cache.reverse()), this.update(e2);
      }, sort: function(e2) {
        const { docs: t2, pointer: n2 } = this;
        if (this.uncache(), "function" == typeof e2) return (function(e3, t3) {
          let n3 = e3.fullPointer;
          return n3 = n3.sort((n4, r3) => (n4 = e3.update([n4]), r3 = e3.update([r3]), t3(n4, r3))), e3.ptrs = n3, e3;
        })(this, e2);
        e2 || (e2 = "alpha");
        const r2 = n2 || t2.map((e3, t3) => [t3]);
        let o2 = t2.map((e3, t3) => ({ index: t3, words: e3.length, normal: e3.map((e4) => e4.machine || e4.normal || "").join(" "), pointer: r2[t3] }));
        return D.has(e2) && (e2 = "sequential"), z.has(e2) && (e2 = "alpha"), T.has(e2) ? (o2 = V.byFreq(o2), this.update(o2.map((e3) => e3.pointer))) : "function" == typeof V[e2] ? (o2 = o2.sort(V[e2]), this.update(o2.map((e3) => e3.pointer))) : this;
      } };
      const _ = function(e2, t2) {
        if (e2.length > 0) {
          const t3 = e2.at(-1).at(-1);
          false === / /.test(t3.post) && (t3.post += " ");
        }
        return e2.concat(t2);
      };
      var S = { concat: function(e2) {
        if ("string" == typeof e2) {
          const t2 = this.fromText(e2);
          if (this.found && this.ptrs) {
            const e3 = this.fullPointer.at(-1)[0];
            this.document.splice(e3, 0, ...t2.document);
          } else this.document = this.document.concat(t2.document);
          return this.all().compute("index");
        }
        if ("object" == typeof e2 && e2.isView) return (function(e3, t2) {
          if (e3.document === t2.document) {
            const n2 = e3.fullPointer.concat(t2.fullPointer);
            return e3.toView(n2).compute("index");
          }
          return t2.fullPointer.forEach((t3) => {
            t3[0] += e3.document.length;
          }), e3.document = _(e3.document, t2.docs), e3.all();
        })(this, e2);
        if (Array.isArray(e2)) {
          const t2 = _(this.document, e2);
          return this.document = t2, this.all();
        }
        return this;
      } };
      const M = { toLowerCase: function() {
        return this.termList().forEach((e2) => {
          e2.text = e2.text.toLowerCase();
        }), this;
      }, toUpperCase: function() {
        return this.termList().forEach((e2) => {
          e2.text = e2.text.toUpperCase();
        }), this;
      }, toTitleCase: function() {
        return this.termList().forEach((e2) => {
          e2.text = e2.text.replace(/^ *[a-z\u00C0-\u00FF]/, (e3) => e3.toUpperCase());
        }), this;
      }, toCamelCase: function() {
        return this.docs.forEach((e2) => {
          e2.forEach((t2, n2) => {
            0 !== n2 && (t2.text = t2.text.replace(/^ *[a-z\u00C0-\u00FF]/, (e3) => e3.toUpperCase())), n2 !== e2.length - 1 && (t2.post = "");
          });
        }), this;
      }, ...C, ...G, ...I, ...F, ...B, ...S, harden: function() {
        return this.ptrs = this.fullPointer, this;
      }, soften: function() {
        let e2 = this.ptrs;
        return e2 && 0 !== e2.length ? (e2 = e2.map((e3) => e3.slice(0, 3)), this.ptrs = e2, this) : this;
      } }, K = { id: function(e2) {
        const t2 = e2.docs;
        for (let e3 = 0; e3 < t2.length; e3 += 1) for (let n2 = 0; n2 < t2[e3].length; n2 += 1) {
          const r2 = t2[e3][n2];
          r2.id || (r2.id = N(r2));
        }
      } };
      var L = { api: function(e2) {
        Object.assign(e2.prototype, M);
      }, compute: K };
      const q = true;
      var W = { one: { contractions: [{ word: "@", out: ["at"] }, { word: "arent", out: ["are", "not"] }, { word: "alot", out: ["a", "lot"] }, { word: "brb", out: ["be", "right", "back"] }, { word: "cannot", out: ["can", "not"] }, { word: "dun", out: ["do", "not"] }, { word: "can't", out: ["can", "not"] }, { word: "shan't", out: ["should", "not"] }, { word: "won't", out: ["will", "not"] }, { word: "that's", out: ["that", "is"] }, { word: "what's", out: ["what", "is"] }, { word: "let's", out: ["let", "us"] }, { word: "dunno", out: ["do", "not", "know"] }, { word: "gonna", out: ["going", "to"] }, { word: "gotta", out: ["have", "got", "to"] }, { word: "gimme", out: ["give", "me"] }, { word: "outta", out: ["out", "of"] }, { word: "tryna", out: ["trying", "to"] }, { word: "gtg", out: ["got", "to", "go"] }, { word: "im", out: ["i", "am"] }, { word: "imma", out: ["I", "will"] }, { word: "imo", out: ["in", "my", "opinion"] }, { word: "irl", out: ["in", "real", "life"] }, { word: "ive", out: ["i", "have"] }, { word: "rn", out: ["right", "now"] }, { word: "tbh", out: ["to", "be", "honest"] }, { word: "wanna", out: ["want", "to"] }, { word: "c'mere", out: ["come", "here"] }, { word: "c'mon", out: ["come", "on"] }, { word: "shoulda", out: ["should", "have"] }, { word: "coulda", out: ["coulda", "have"] }, { word: "woulda", out: ["woulda", "have"] }, { word: "musta", out: ["must", "have"] }, { word: "tis", out: ["it", "is"] }, { word: "twas", out: ["it", "was"] }, { word: "y'know", out: ["you", "know"] }, { word: "ne'er", out: ["never"] }, { word: "o'er", out: ["over"] }, { after: "ll", out: ["will"] }, { after: "ve", out: ["have"] }, { after: "re", out: ["are"] }, { after: "m", out: ["am"] }, { before: "c", out: ["ce"] }, { before: "m", out: ["me"] }, { before: "n", out: ["ne"] }, { before: "qu", out: ["que"] }, { before: "s", out: ["se"] }, { before: "t", out: ["tu"] }, { word: "shouldnt", out: ["should", "not"] }, { word: "couldnt", out: ["could", "not"] }, { word: "wouldnt", out: ["would", "not"] }, { word: "hasnt", out: ["has", "not"] }, { word: "wasnt", out: ["was", "not"] }, { word: "isnt", out: ["is", "not"] }, { word: "cant", out: ["can", "not"] }, { word: "dont", out: ["do", "not"] }, { word: "wont", out: ["will", "not"] }, { word: "howd", out: ["how", "did"] }, { word: "whatd", out: ["what", "did"] }, { word: "whend", out: ["when", "did"] }, { word: "whered", out: ["where", "did"] }], numberSuffixes: { st: q, nd: q, rd: q, th: q, am: q, pm: q, max: q, "\xB0": q, s: q, e: q, er: q, "\xE8re": q, "\xE8me": q } } };
      const J = function(e2, t2, n2) {
        const [r2, o2] = t2;
        n2 && 0 !== n2.length && (n2 = n2.map((e3, t3) => (e3.implicit = e3.text, e3.machine = e3.text, e3.pre = "", e3.post = "", e3.text = "", e3.normal = "", e3.index = [r2, o2 + t3], e3)), n2[0] && (n2[0].pre = e2[r2][o2].pre, n2[n2.length - 1].post = e2[r2][o2].post, n2[0].text = e2[r2][o2].text, n2[0].normal = e2[r2][o2].normal), e2[r2].splice(o2, 1, ...n2));
      }, U = /'/, R = /* @__PURE__ */ new Set(["what", "how", "when", "where", "why"]), Q = /* @__PURE__ */ new Set(["be", "go", "start", "think", "need"]), Z = /* @__PURE__ */ new Set(["been", "gone"]), Y = /'/, X = /(e|é|aison|sion|tion)$/, ee = /(age|isme|acle|ege|oire)$/;
      const te = /^([0-9.]{1,4}[a-z]{0,2}) ?[-–—] ?([0-9]{1,4}[a-z]{0,2})$/i, ne = /^([0-9]{1,2}(:[0-9][0-9])?(am|pm)?) ?[-–—] ?([0-9]{1,2}(:[0-9][0-9])?(am|pm)?)$/i, re = /^[0-9]{3}-[0-9]{4}$/, oe = function(e2, t2) {
        const n2 = e2[t2];
        let r2 = n2.text.match(te);
        return null !== r2 ? true === n2.tags.has("PhoneNumber") || re.test(n2.text) ? null : [r2[1], "to", r2[2]] : (r2 = n2.text.match(ne), null !== r2 ? [r2[1], "to", r2[4]] : null);
      }, ae = /^([+-]?[0-9][.,0-9]*)([a-z°²³µ/]+)$/, se = function(e2, t2, n2) {
        const r2 = n2.model.one.numberSuffixes || {}, o2 = e2[t2].text.match(ae);
        if (null !== o2) {
          const e3 = o2[2].toLowerCase().trim();
          return Object.hasOwn(r2, e3) ? null : [o2[1], e3];
        }
        return null;
      }, ie = /'/, le = /^[0-9][^-–—]*[-–—].*?[0-9]/, ue = function(e2, t2, n2, r2) {
        const o2 = t2.update();
        o2.document = [e2];
        let a2 = n2 + r2;
        n2 > 0 && (n2 -= 1), e2[a2] && (a2 += 1), o2.ptrs = [[0, n2, a2]];
      }, ce = { t: (e2, t2) => (function(e3, t3) {
        return "ain't" === e3[t3].normal || "aint" === e3[t3].normal ? null : [e3[t3].normal.replace(/n't/, ""), "not"];
      })(e2, t2), d: (e2, t2) => (function(e3, t3) {
        const n2 = e3[t3].normal.split(U)[0];
        if (R.has(n2)) return [n2, "did"];
        if (e3[t3 + 1]) {
          if (Z.has(e3[t3 + 1].normal)) return [n2, "had"];
          if (Q.has(e3[t3 + 1].normal)) return [n2, "would"];
        }
        return null;
      })(e2, t2) }, he = { j: (e2, t2) => ((e3, t3) => ["je", e3[t3].normal.split(Y)[1]])(e2, t2), l: (e2, t2) => ((e3, t3) => {
        const n2 = e3[t3].normal.split(Y)[1];
        return n2 && n2.endsWith("e") ? ["la", n2] : ["le", n2];
      })(e2, t2), d: (e2, t2) => ((e3, t3) => {
        const n2 = e3[t3].normal.split(Y)[1];
        return n2 && X.test(n2) && !ee.test(n2) ? ["du", n2] : n2 && n2.endsWith("s") ? ["des", n2] : ["de", n2];
      })(e2, t2) }, de = function(e2, t2, n2, r2) {
        for (let o2 = 0; o2 < e2.length; o2 += 1) {
          const a2 = e2[o2];
          if (a2.word === t2.normal) return a2.out;
          if (null !== r2 && r2 === a2.after) return [n2].concat(a2.out);
          if (null !== n2 && n2 === a2.before && r2 && r2.length > 2) return a2.out.concat(r2);
        }
        return null;
      }, me = function(e2, t2) {
        const n2 = t2.fromText(e2.join(" "));
        return n2.compute(["id", "alias"]), n2.docs[0];
      }, pe = function(e2, t2) {
        for (let n2 = t2 + 1; n2 < 5 && e2[n2]; n2 += 1) if ("been" === e2[n2].normal) return ["there", "has"];
        return ["there", "is"];
      };
      var fe = { contractions: (e2) => {
        const { world: t2, document: n2 } = e2, { model: r2, methods: o2 } = t2, a2 = r2.one.contractions || [];
        n2.forEach((r3, s2) => {
          for (let i3 = r3.length - 1; i3 >= 0; i3 -= 1) {
            let l2 = null, u2 = null;
            if (true === ie.test(r3[i3].normal)) {
              const e3 = r3[i3].normal.split(ie);
              l2 = e3[0], u2 = e3[1];
            }
            let c2 = de(a2, r3[i3], l2, u2);
            !c2 && Object.hasOwn(ce, u2) && (c2 = ce[u2](r3, i3, t2)), !c2 && Object.hasOwn(he, l2) && (c2 = he[l2](r3, i3)), "there" === l2 && "s" === u2 && (c2 = pe(r3, i3)), c2 ? (c2 = me(c2, e2), J(n2, [s2, i3], c2), ue(n2[s2], e2, i3, c2.length)) : le.test(r3[i3].normal) ? (c2 = oe(r3, i3), c2 && (c2 = me(c2, e2), J(n2, [s2, i3], c2), o2.one.setTag(c2, "NumberRange", t2), c2[2] && c2[2].tags.has("Time") && o2.one.setTag([c2[0]], "Time", t2, null, "time-range"), ue(n2[s2], e2, i3, c2.length))) : (c2 = se(r3, i3, t2), c2 && (c2 = me(c2, e2), J(n2, [s2, i3], c2), o2.one.setTag([c2[1]], "Unit", t2, null, "contraction-unit")));
          }
        });
      } };
      const ge = { model: W, compute: fe, hooks: ["contractions"] }, be = function(e2) {
        const t2 = e2.world, { model: n2, methods: r2 } = e2.world, o2 = r2.one.setTag, { frozenLex: a2 } = n2.one, s2 = n2.one._multiCache || {};
        e2.docs.forEach((e3) => {
          for (let n3 = 0; n3 < e3.length; n3 += 1) {
            const r3 = e3[n3], i3 = r3.machine || r3.normal;
            if (void 0 !== s2[i3] && e3[n3 + 1]) for (let r4 = n3 + s2[i3] - 1; r4 > n3; r4 -= 1) {
              const s3 = e3.slice(n3, r4 + 1), i4 = s3.map((e4) => e4.machine || e4.normal).join(" ");
              true !== Object.hasOwn(a2, i4) || (o2(s3, a2[i4], t2, false, "1-frozen-multi-lexicon"), s3.forEach((e4) => e4.frozen = true));
            }
            void 0 !== a2[i3] && Object.hasOwn(a2, i3) && (o2([r3], a2[i3], t2, false, "1-freeze-lexicon"), r3.frozen = true);
          }
        });
      }, ve = (e2) => "\x1B[34m" + e2 + "\x1B[0m", we = (e2) => "\x1B[3m\x1B[2m" + e2 + "\x1B[0m", ye = function(e2) {
        e2.docs.forEach((e3) => {
          console.log(ve("\n  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500")), e3.forEach((e4) => {
            let t2 = `  ${we("\u2502")}  `;
            const n2 = e4.implicit || e4.text || "-";
            true === e4.frozen ? t2 += `${ve(n2)} \u2744\uFE0F` : t2 += we(n2), console.log(t2);
          });
        });
      };
      var Pe = { compute: { frozen: be, freeze: be, unfreeze: function(e2) {
        return e2.docs.forEach((e3) => {
          e3.forEach((e4) => {
            delete e4.frozen;
          });
        }), e2;
      } }, mutate: (e2) => {
        const t2 = e2.methods.one;
        t2.termMethods.isFrozen = (e3) => true === e3.frozen, t2.debug.freeze = ye, t2.debug.frozen = ye;
      }, api: function(e2) {
        e2.prototype.freeze = function() {
          return this.docs.forEach((e3) => {
            e3.forEach((e4) => {
              e4.frozen = true;
            });
          }), this;
        }, e2.prototype.unfreeze = function() {
          this.compute("unfreeze");
        }, e2.prototype.isFrozen = function() {
          return this.match("@isFrozen+");
        };
      }, hooks: ["freeze"] };
      const ke = function(e2, t2, n2) {
        const { model: r2, methods: o2 } = n2, a2 = o2.one.setTag, s2 = r2.one._multiCache || {}, { lexicon: i3 } = r2.one || {}, l2 = e2[t2], u2 = l2.machine || l2.normal;
        if (void 0 !== s2[u2] && e2[t2 + 1]) {
          for (let r3 = t2 + s2[u2] - 1; r3 > t2; r3 -= 1) {
            const o3 = e2.slice(t2, r3 + 1);
            if (o3.length <= 1) return false;
            const s3 = o3.map((e3) => e3.machine || e3.normal).join(" ");
            if (true === Object.hasOwn(i3, s3)) {
              const e3 = i3[s3];
              if (e3 && e3.includes("PhrasalVerb") && "-" === o3[o3.length - 1].post) continue;
              return a2(o3, e3, n2, false, "1-multi-lexicon"), !e3 || 2 !== e3.length || "PhrasalVerb" !== e3[0] && "PhrasalVerb" !== e3[1] || a2([o3[1]], "Particle", n2, false, "1-phrasal-particle"), true;
            }
          }
          return false;
        }
        return null;
      }, Ne = /^(under|over|mis|re|un|dis|semi|pre|post)-?/, Ae = /* @__PURE__ */ new Set(["Verb", "Infinitive", "PastTense", "Gerund", "PresentTense", "Adjective", "Participle"]), $e = function(e2, t2, n2) {
        const { model: r2, methods: o2 } = n2, a2 = o2.one.setTag, { lexicon: s2 } = r2.one, i3 = e2[t2], l2 = i3.machine || i3.normal;
        if (void 0 !== s2[l2] && Object.hasOwn(s2, l2)) return a2([i3], s2[l2], n2, false, "1-lexicon"), true;
        if (i3.alias) {
          const e3 = i3.alias.find((e4) => Object.hasOwn(s2, e4));
          if (e3) return a2([i3], s2[e3], n2, false, "1-lexicon-alias"), true;
        }
        if (true === Ne.test(l2)) {
          const e3 = l2.replace(Ne, "");
          if (Object.hasOwn(s2, e3) && e3.length > 3 && Ae.has(s2[e3])) return a2([i3], s2[e3], n2, false, "1-lexicon-prefix"), true;
        }
        return null;
      };
      var je = { lexicon: function(e2) {
        const t2 = e2.world;
        e2.docs.forEach((e3) => {
          for (let n2 = 0; n2 < e3.length; n2 += 1) if (0 === e3[n2].tags.size) {
            let r2 = null;
            r2 || (r2 = ke(e3, n2, t2)), r2 || (r2 = $e(e3, n2, t2));
          }
        });
      } }, Ce = { one: { expandLexicon: function(e2) {
        const t2 = {}, n2 = {};
        return Object.keys(e2).forEach((r2) => {
          const o2 = e2[r2], a2 = (r2 = (r2 = r2.toLowerCase().trim()).replace(/'s\b/, "")).split(/ /);
          a2.length > 1 && (void 0 === n2[a2[0]] || a2.length > n2[a2[0]]) && (n2[a2[0]] = a2.length), t2[r2] || (t2[r2] = o2);
        }), delete t2[""], delete t2.null, delete t2[" "], { lex: t2, _multi: n2 };
      } } }, xe = { addWords: function(e2, t2 = false) {
        const n2 = this.world(), { methods: r2, model: o2 } = n2;
        if (!e2) return;
        if (Object.keys(e2).forEach((t3) => {
          "string" == typeof e2[t3] && e2[t3].startsWith("#") && (e2[t3] = e2[t3].replace(/^#/, ""));
        }), true === t2) {
          const { lex: t3, _multi: a3 } = r2.one.expandLexicon(e2, n2);
          return Object.assign(o2.one._multiCache, a3), void Object.assign(o2.one.frozenLex, t3);
        }
        if (r2.two.expandLexicon) {
          const { lex: t3, _multi: a3 } = r2.two.expandLexicon(e2, n2);
          Object.assign(o2.one.lexicon, t3), Object.assign(o2.one._multiCache, a3);
        }
        const { lex: a2, _multi: s2 } = r2.one.expandLexicon(e2, n2);
        Object.assign(o2.one.lexicon, a2), Object.assign(o2.one._multiCache, s2);
      } }, Ge = { model: { one: { lexicon: {}, _multiCache: {}, frozenLex: {} } }, methods: Ce, compute: je, lib: xe, hooks: ["lexicon"] };
      const He = function(e2, t2) {
        const n2 = [{}], r2 = [null], o2 = [0], a2 = [];
        let s2 = 0;
        e2.forEach(function(e3) {
          let o3 = 0;
          const a3 = (function(e4, t3) {
            const { methods: n3, model: r3 } = t3, o4 = n3.one.tokenize.splitTerms(e4, r3).map((e5) => n3.one.tokenize.splitWhitespace(e5, r3));
            return o4.map((e5) => e5.text.toLowerCase());
          })(e3, t2);
          for (let e4 = 0; e4 < a3.length; e4++) {
            const t3 = a3[e4];
            n2[o3] && Object.hasOwn(n2[o3], t3) ? o3 = n2[o3][t3] : (s2++, n2[o3][t3] = s2, n2[s2] = {}, o3 = s2, r2[s2] = null);
          }
          r2[o3] = [a3.length];
        });
        for (const e3 in n2[0]) s2 = n2[0][e3], o2[s2] = 0, a2.push(s2);
        for (; a2.length > 0; ) {
          const e3 = a2.shift(), t3 = Object.keys(n2[e3]);
          for (let i3 = 0; i3 < t3.length; i3 += 1) {
            const l2 = t3[i3], u2 = n2[e3][l2];
            for (a2.push(u2), s2 = o2[e3]; s2 > 0 && !Object.hasOwn(n2[s2], l2); ) s2 = o2[s2];
            if (Object.hasOwn(n2, s2)) {
              const e4 = n2[s2][l2];
              o2[u2] = e4, r2[e4] && (r2[u2] || (r2[u2] = []), r2[u2] = r2[u2].concat(r2[e4]));
            } else o2[u2] = 0;
          }
        }
        return { goNext: n2, endAs: r2, failTo: o2 };
      }, Oe = function(e2, t2, n2) {
        let r2 = 0;
        const o2 = [];
        for (let a2 = 0; a2 < e2.length; a2++) {
          const s2 = e2[a2][n2.form] || e2[a2].normal;
          for (; r2 > 0 && (void 0 === t2.goNext[r2] || !Object.hasOwn(t2.goNext[r2], s2)); ) r2 = t2.failTo[r2] || 0;
          if (Object.hasOwn(t2.goNext[r2], s2) && (r2 = t2.goNext[r2][s2], t2.endAs[r2])) {
            const n3 = t2.endAs[r2];
            for (let t3 = 0; t3 < n3.length; t3++) {
              const r3 = n3[t3], s3 = e2[a2 - r3 + 1], [i3, l2] = s3.index;
              o2.push([i3, l2, l2 + r3, s3.id]);
            }
          }
        }
        return o2;
      }, Ee = function(e2, t2) {
        for (let n2 = 0; n2 < e2.length; n2 += 1) if (true === t2.has(e2[n2])) return false;
        return true;
      }, Ie = (e2, t2) => {
        for (let n2 = e2.length - 1; n2 >= 0; n2 -= 1) if (e2[n2] !== t2) return e2.slice(0, n2 + 1);
        return e2;
      }, Fe = { buildTrie: function(e2) {
        return (t2 = He(e2, this.world())).goNext = t2.goNext.map((e3) => {
          if (0 !== Object.keys(e3).length) return e3;
        }), t2.goNext = Ie(t2.goNext, void 0), t2.failTo = Ie(t2.failTo, 0), t2.endAs = Ie(t2.endAs, null), t2;
        var t2;
      } };
      Fe.compile = Fe.buildTrie;
      var Ve = { api: function(e2) {
        e2.prototype.lookup = function(e3, t2 = {}) {
          if (!e3) return this.none();
          var n2;
          "string" == typeof e3 && (e3 = [e3]);
          let r2 = (function(e4, t3, n3) {
            let r3 = [];
            n3.form || (n3.form = "normal");
            const o2 = e4.docs;
            if (!t3.goNext || !t3.goNext[0]) return console.error("Compromise invalid lookup trie"), e4.none();
            const a2 = Object.keys(t3.goNext[0]);
            for (let s2 = 0; s2 < o2.length; s2++) {
              if (e4._cache && e4._cache[s2] && true === Ee(a2, e4._cache[s2])) continue;
              const i3 = o2[s2], l2 = Oe(i3, t3, n3);
              l2.length > 0 && (r3 = r3.concat(l2));
            }
            return e4.update(r3);
          })(this, (n2 = e3, "[object Object]" === Object.prototype.toString.call(n2) ? e3 : He(e3, this.world)), t2);
          return r2 = r2.settle(), r2;
        };
      }, lib: Fe };
      const De = function(e2, t2) {
        return t2 ? (e2.forEach((e3) => {
          const n2 = e3[0];
          t2[n2] && (e3[0] = t2[n2][0], e3[1] += t2[n2][1], e3[2] += t2[n2][1]);
        }), e2) : e2;
      }, Te = function(e2, t2) {
        let { ptrs: n2 } = e2;
        const { byGroup: r2 } = e2;
        return n2 = De(n2, t2), Object.keys(r2).forEach((e3) => {
          r2[e3] = De(r2[e3], t2);
        }), { ptrs: n2, byGroup: r2 };
      }, ze = function(e2, t2, n2) {
        const r2 = n2.methods.one;
        return "number" == typeof e2 && (e2 = String(e2)), "string" == typeof e2 && (e2 = r2.killUnicode(e2, n2), e2 = r2.parseMatch(e2, t2, n2)), e2;
      }, Be = (e2) => "[object Object]" === Object.prototype.toString.call(e2), _e = (e2) => e2 && Be(e2) && true === e2.isView, Se = (e2) => e2 && Be(e2) && true === e2.isNet;
      var Me = { matchOne: function(e2, t2, n2) {
        const r2 = this.methods.one;
        if (_e(e2)) return this.intersection(e2).eq(0);
        if (Se(e2)) return this.sweep(e2, { tagger: false, matchOne: true }).view;
        const o2 = { regs: e2 = ze(e2, n2, this.world), group: t2, justOne: true }, a2 = r2.match(this.docs, o2, this._cache), { ptrs: s2, byGroup: i3 } = Te(a2, this.fullPointer), l2 = this.toView(s2);
        return l2._groups = i3, l2;
      }, match: function(e2, t2, n2) {
        const r2 = this.methods.one;
        if (_e(e2)) return this.intersection(e2);
        if (Se(e2)) return this.sweep(e2, { tagger: false }).view.settle();
        const o2 = { regs: e2 = ze(e2, n2, this.world), group: t2 }, a2 = r2.match(this.docs, o2, this._cache), { ptrs: s2, byGroup: i3 } = Te(a2, this.fullPointer), l2 = this.toView(s2);
        return l2._groups = i3, l2;
      }, has: function(e2, t2, n2) {
        const r2 = this.methods.one;
        if (_e(e2)) return this.intersection(e2).fullPointer.length > 0;
        if (Se(e2)) return this.sweep(e2, { tagger: false }).view.found;
        const o2 = { regs: e2 = ze(e2, n2, this.world), group: t2, justOne: true };
        return r2.match(this.docs, o2, this._cache).ptrs.length > 0;
      }, if: function(e2, t2, n2) {
        const r2 = this.methods.one;
        if (_e(e2)) return this.filter((t3) => t3.intersection(e2).found);
        if (Se(e2)) {
          const t3 = this.sweep(e2, { tagger: false }).view.settle();
          return this.if(t3);
        }
        const o2 = { regs: e2 = ze(e2, n2, this.world), group: t2, justOne: true };
        let a2 = this.fullPointer;
        const s2 = this._cache || [];
        a2 = a2.filter((e3, t3) => {
          const n3 = this.update([e3]);
          return r2.match(n3.docs, o2, s2[t3]).ptrs.length > 0;
        });
        const i3 = this.update(a2);
        return this._cache && (i3._cache = a2.map((e3) => s2[e3[0]])), i3;
      }, ifNo: function(e2, t2, n2) {
        const { methods: r2 } = this, o2 = r2.one;
        if (_e(e2)) return this.filter((t3) => !t3.intersection(e2).found);
        if (Se(e2)) {
          const t3 = this.sweep(e2, { tagger: false }).view.settle();
          return this.ifNo(t3);
        }
        e2 = ze(e2, n2, this.world);
        const a2 = this._cache || [], s2 = this.filter((n3, r3) => {
          const s3 = { regs: e2, group: t2, justOne: true };
          return 0 === o2.match(n3.docs, s3, a2[r3]).ptrs.length;
        });
        return this._cache && (s2._cache = s2.ptrs.map((e3) => a2[e3[0]])), s2;
      } }, Ke = { before: function(e2, t2, n2) {
        const { indexN: r2 } = this.methods.one.pointer, o2 = [], a2 = r2(this.fullPointer);
        Object.keys(a2).forEach((e3) => {
          const t3 = a2[e3].sort((e4, t4) => e4[1] > t4[1] ? 1 : -1)[0];
          t3[1] > 0 && o2.push([t3[0], 0, t3[1]]);
        });
        const s2 = this.toView(o2);
        return e2 ? s2.match(e2, t2, n2) : s2;
      }, after: function(e2, t2, n2) {
        const { indexN: r2 } = this.methods.one.pointer, o2 = [], a2 = r2(this.fullPointer), s2 = this.document;
        Object.keys(a2).forEach((e3) => {
          const t3 = a2[e3].sort((e4, t4) => e4[1] > t4[1] ? -1 : 1)[0], [n3, , r3] = t3;
          r3 < s2[n3].length && o2.push([n3, r3, s2[n3].length]);
        });
        const i3 = this.toView(o2);
        return e2 ? i3.match(e2, t2, n2) : i3;
      }, growLeft: function(e2, t2, n2) {
        "string" == typeof e2 && (e2 = this.world.methods.one.parseMatch(e2, n2, this.world)), e2[e2.length - 1].end = true;
        const r2 = this.fullPointer;
        return this.forEach((n3, o2) => {
          const a2 = n3.before(e2, t2);
          if (a2.found) {
            const e3 = a2.terms();
            r2[o2][1] -= e3.length, r2[o2][3] = e3.docs[0][0].id;
          }
        }), this.update(r2);
      }, growRight: function(e2, t2, n2) {
        "string" == typeof e2 && (e2 = this.world.methods.one.parseMatch(e2, n2, this.world)), e2[0].start = true;
        const r2 = this.fullPointer;
        return this.forEach((n3, o2) => {
          const a2 = n3.after(e2, t2);
          if (a2.found) {
            const e3 = a2.terms();
            r2[o2][2] += e3.length, r2[o2][4] = null;
          }
        }), this.update(r2);
      }, grow: function(e2, t2, n2) {
        return this.growRight(e2, t2, n2).growLeft(e2, t2, n2);
      } };
      const Le = function(e2, t2) {
        return [e2[0], e2[1], t2[2]];
      }, qe = (e2, t2, n2) => "string" == typeof e2 || Array.isArray(e2) ? t2.match(e2, n2) : e2 || t2.none(), We = function(e2, t2) {
        const [n2, r2, o2] = e2;
        return t2.document[n2]?.[r2] && (e2[3] || (e2[3] = t2.document[n2][r2].id), t2.document[n2][o2 - 1] && (e2[4] || (e2[4] = t2.document[n2][o2 - 1].id))), e2;
      }, Je = { splitOn: function(e2, t2) {
        const { splitAll: n2 } = this.methods.one.pointer, r2 = qe(e2, this, t2).fullPointer, o2 = n2(this.fullPointer, r2);
        let a2 = [];
        return o2.forEach((e3) => {
          a2.push(e3.passthrough), a2.push(e3.before), a2.push(e3.match), a2.push(e3.after);
        }), a2 = a2.filter((e3) => e3), a2 = a2.map((e3) => We(e3, this)), this.update(a2);
      }, splitBefore: function(e2, t2) {
        const { splitAll: n2 } = this.methods.one.pointer, r2 = qe(e2, this, t2).fullPointer, o2 = n2(this.fullPointer, r2);
        for (let e3 = 0; e3 < o2.length; e3 += 1) !o2[e3].after && o2[e3 + 1]?.before && o2[e3].match && o2[e3].match[0] === o2[e3 + 1].before[0] && (o2[e3].after = o2[e3 + 1].before, delete o2[e3 + 1].before);
        let a2 = [];
        return o2.forEach((e3) => {
          a2.push(e3.passthrough), a2.push(e3.before), e3.match && e3.after ? a2.push(Le(e3.match, e3.after)) : a2.push(e3.match);
        }), a2 = a2.filter((e3) => e3), a2 = a2.map((e3) => We(e3, this)), this.update(a2);
      }, splitAfter: function(e2, t2) {
        const { splitAll: n2 } = this.methods.one.pointer, r2 = qe(e2, this, t2).fullPointer, o2 = n2(this.fullPointer, r2);
        let a2 = [];
        return o2.forEach((e3) => {
          a2.push(e3.passthrough), e3.before && e3.match ? a2.push(Le(e3.before, e3.match)) : (a2.push(e3.before), a2.push(e3.match)), a2.push(e3.after);
        }), a2 = a2.filter((e3) => e3), a2 = a2.map((e3) => We(e3, this)), this.update(a2);
      } };
      Je.split = Je.splitAfter;
      const Ue = function(e2, t2) {
        return !(!e2 || !t2) && e2[0] === t2[0] && e2[2] === t2[1];
      }, Re = function(e2, t2, n2) {
        const r2 = e2.world, o2 = r2.methods.one.parseMatch;
        t2 || (t2 = ".$"), n2 || (n2 = "^.");
        const a2 = o2(t2, {}, r2), s2 = o2(n2, {}, r2);
        a2[a2.length - 1].end = true, s2[0].start = true;
        const i3 = e2.fullPointer, l2 = [i3[0]];
        for (let t3 = 1; t3 < i3.length; t3 += 1) {
          const n3 = l2[l2.length - 1], r3 = i3[t3], o3 = e2.update([n3]), u2 = e2.update([r3]);
          Ue(n3, r3) && o3.has(a2) && u2.has(s2) ? l2[l2.length - 1] = [n3[0], n3[1], r3[2], n3[3], r3[4]] : l2.push(r3);
        }
        return e2.update(l2);
      }, Qe = { joinIf: function(e2, t2) {
        return Re(this, e2, t2);
      }, join: function() {
        return Re(this);
      } }, Ze = { ...Me, ...Ke, ...Je, ...Qe };
      Ze.lookBehind = Ze.before, Ze.lookBefore = Ze.before, Ze.lookAhead = Ze.after, Ze.lookAfter = Ze.after, Ze.notIf = Ze.ifNo;
      const Ye = new Set("!~[^"), Xe = new Set("?]+*$~"), et2 = /\s/, tt = /(?:^|\s)([![^]*(?:<[^<]*>)?\/.*?[^\\/]\/[?\]+*$~]*)(?:\s|$)/, nt = / /g, rt = (e2) => /^[![^]*(<[^<]*>)?\//.test(e2) && /\/[?\]+*$~]*$/.test(e2), ot = function(e2) {
        return (e2 = e2.map((e3) => e3.trim())).filter((e3) => e3);
      }, at = /\{([0-9]+)?(, *[0-9]*)?\}/, st = /&&/, it = /^<\s*([^\s>]+)\s*>/, lt = (e2) => e2.charAt(0).toUpperCase() + e2.substring(1), ut = (e2) => e2.charAt(e2.length - 1), ct = (e2) => e2.charAt(0), ht = (e2) => e2.substring(1), dt = (e2) => e2.substring(0, e2.length - 1), mt = function(e2) {
        return e2 = ht(e2), dt(e2);
      }, pt = function(e2, t2) {
        const n2 = {};
        for (let r2 = 0; r2 < 2; r2 += 1) {
          if ("$" === ut(e2) && (n2.end = true, e2 = dt(e2)), "^" === ct(e2) && (n2.start = true, e2 = ht(e2)), "?" === ut(e2) && (n2.optional = true, e2 = dt(e2)), ("[" === ct(e2) || "]" === ut(e2)) && (n2.group = null, "[" === ct(e2) && (n2.groupStart = true), "]" === ut(e2) && (n2.groupEnd = true), e2 = (e2 = e2.replace(/^\[/, "")).replace(/\]$/, ""), "<" === ct(e2))) {
            const t3 = it.exec(e2);
            if (!t3) throw new SyntaxError("Invalid named capture: expected [<name> ...]");
            t3.length >= 2 && (n2.group = t3[1], e2 = e2.replace(t3[0], ""));
          }
          if ("+" === ut(e2) && (n2.greedy = true, e2 = dt(e2)), "*" !== e2 && "*" === ut(e2) && "\\*" !== e2 && (n2.greedy = true, e2 = dt(e2)), "!" === ct(e2) && (n2.negative = true, e2 = ht(e2)), "~" === ct(e2) && "~" === ut(e2) && e2.length > 2 && (e2 = mt(e2), n2.fuzzy = true, n2.min = t2.fuzzy ?? 0.85, false === /\(/.test(e2))) return n2.word = e2, n2;
          if ("/" === ct(e2) && "/" === ut(e2)) return e2 = mt(e2), t2.caseSensitive && (n2.use = "text"), n2.regex = new RegExp(e2), n2;
          if (true === at.test(e2) && (e2 = e2.replace(at, (e3, t3, r3) => (void 0 === r3 ? (n2.min = Number(t3), n2.max = Number(t3)) : (r3 = r3.replace(/, */, ""), void 0 === t3 ? (n2.min = 0, n2.max = Number(r3)) : (n2.min = Number(t3), n2.max = Number(r3 || 999))), n2.greedy = true, n2.min || (n2.optional = true), ""))), "(" === ct(e2) && ")" === ut(e2)) {
            st.test(e2) ? (n2.choices = e2.split(st), n2.operator = "and") : (n2.choices = e2.split("|"), n2.operator = "or"), n2.choices[0] = ht(n2.choices[0]);
            const r3 = n2.choices.length - 1;
            n2.choices[r3] = dt(n2.choices[r3]), n2.choices = n2.choices.map((e3) => e3.trim()), n2.choices = n2.choices.filter((e3) => e3), n2.choices = n2.choices.map((e3) => e3.split(/ /g).map((e4) => pt(e4, t2))), e2 = "";
          }
          if ("{" === ct(e2) && "}" === ut(e2)) {
            if (e2 = mt(e2), n2.root = e2, /\//.test(e2)) {
              const e3 = n2.root.split(/\//);
              n2.root = e3[0], n2.pos = e3[1], "adj" === n2.pos && (n2.pos = "Adjective"), n2.pos = n2.pos.charAt(0).toUpperCase() + n2.pos.substr(1).toLowerCase(), void 0 !== e3[2] && (n2.sense = e3[2]);
            }
            return n2;
          }
          if ("<" === ct(e2) && ">" === ut(e2)) return e2 = mt(e2), n2.chunk = lt(e2), n2.greedy = true, n2;
          if ("%" === ct(e2) && "%" === ut(e2)) return e2 = mt(e2), n2.switch = e2, n2;
        }
        return "#" === ct(e2) ? (n2.tag = ht(e2), n2.tag = lt(n2.tag), n2) : "@" === ct(e2) ? (n2.method = ht(e2), n2) : "." === e2 ? (n2.anything = true, n2) : "*" === e2 ? (n2.anything = true, n2.greedy = true, n2.optional = true, n2) : (e2 && (e2 = (e2 = e2.replace("\\*", "*")).replace("\\.", "."), t2.caseSensitive ? n2.use = "text" : e2 = e2.toLowerCase(), n2.word = e2), n2);
      }, ft = /[a-z0-9][-–—][a-z]/i, gt = function(e2, t2) {
        const { all: n2 } = t2.methods.two.transform.verb || {}, r2 = e2.root;
        return n2 ? n2(r2, t2.model) : [];
      }, bt = function(e2, t2) {
        const { all: n2 } = t2.methods.two.transform.noun || {};
        return n2 ? n2(e2.root, t2.model) : [e2.root];
      }, vt = function(e2, t2) {
        const { all: n2 } = t2.methods.two.transform.adjective || {};
        return n2 ? n2(e2.root, t2.model) : [e2.root];
      }, wt = function(e2, t2) {
        for (const n2 of t2) if (e2.has(n2)) return true;
        return false;
      }, yt = function(e2, t2) {
        for (let n2 = 0; n2 < e2.length; n2 += 1) {
          const r2 = e2[n2];
          if (true !== r2.optional && true !== r2.negative && true !== r2.fuzzy) {
            if (void 0 !== r2.word && false === t2.has(r2.word)) return true;
            if (void 0 !== r2.tag && false === t2.has("#" + r2.tag)) return true;
            if (void 0 !== r2.fastOr && false === wt(r2.fastOr, t2)) return true;
          }
        }
        return false;
      }, Pt = /([\u0022\uFF02\u0027\u201C\u2018\u201F\u201B\u201E\u2E42\u201A\u00AB\u2039\u2035\u2036\u2037\u301D\u0060\u301F])/, kt = /([\u0022\uFF02\u0027\u201D\u2019\u00BB\u203A\u2032\u2033\u2034\u301E\u00B4])/, Nt = /^[-–—]$/, At = / [-–—]{1,3} /, $t = (e2, t2) => -1 !== e2.post.indexOf(t2), jt = { hasQuote: (e2) => Pt.test(e2.pre) || kt.test(e2.post), hasComma: (e2) => $t(e2, ","), hasPeriod: (e2) => true === $t(e2, ".") && false === $t(e2, "..."), hasExclamation: (e2) => $t(e2, "!"), hasQuestionMark: (e2) => $t(e2, "?") || $t(e2, "\xBF"), hasEllipses: (e2) => $t(e2, "..") || $t(e2, "\u2026"), hasSemicolon: (e2) => $t(e2, ";"), hasColon: (e2) => $t(e2, ":"), hasSlash: (e2) => /\//.test(e2.text), hasHyphen: (e2) => Nt.test(e2.post) || Nt.test(e2.pre), hasDash: (e2) => At.test(e2.post) || At.test(e2.pre), hasContraction: (e2) => Boolean(e2.implicit), isAcronym: (e2) => e2.tags.has("Acronym"), isKnown: (e2) => e2.tags.size > 0, isTitleCase: (e2) => /^\p{Lu}[a-z'\u00C0-\u00FF]/u.test(e2.text), isUpperCase: (e2) => /^\p{Lu}+$/u.test(e2.text) };
      jt.hasQuotation = jt.hasQuote;
      let Ct = function() {
      };
      Ct = function(e2, t2, n2, r2) {
        const o2 = (function(e3, t3, n3, r3) {
          if (true === t3.anything) return true;
          if (true === t3.start && 0 !== n3) return false;
          if (true === t3.end && n3 !== r3 - 1) return false;
          if (void 0 !== t3.id && t3.id === e3.id) return true;
          if (void 0 !== t3.word) {
            if (t3.use) return t3.word === e3[t3.use];
            if (null !== e3.machine && e3.machine === t3.word) return true;
            if (true === t3.fuzzy) {
              if (t3.word === e3.root) return true;
              if ((function(e4, t4, n4 = 3) {
                if (e4 === t4) return 1;
                if (e4.length < n4 || t4.length < n4) return 0;
                const r4 = (function(e5, t5) {
                  const n5 = e5.length, r5 = t5.length;
                  if (0 === n5) return r5;
                  if (0 === r5) return n5;
                  const o4 = (r5 > n5 ? r5 : n5) + 1;
                  if (Math.abs(n5 - r5) > (o4 || 100)) return o4 || 100;
                  const a2 = [];
                  for (let e6 = 0; e6 < o4; e6++) a2[e6] = [e6], a2[e6].length = o4;
                  for (let e6 = 0; e6 < o4; e6++) a2[0][e6] = e6;
                  let s2, i3, l2, u2, c2, h2;
                  for (let o5 = 1; o5 <= n5; ++o5) for (i3 = e5[o5 - 1], s2 = 1; s2 <= r5; ++s2) {
                    if (o5 === s2 && a2[o5][s2] > 4) return n5;
                    l2 = t5[s2 - 1], u2 = i3 === l2 ? 0 : 1, c2 = a2[o5 - 1][s2] + 1, (h2 = a2[o5][s2 - 1] + 1) < c2 && (c2 = h2), (h2 = a2[o5 - 1][s2 - 1] + u2) < c2 && (c2 = h2);
                    const r6 = o5 > 1 && s2 > 1 && i3 === t5[s2 - 2] && e5[o5 - 2] === l2 && (h2 = a2[o5 - 2][s2 - 2] + u2) < c2;
                    a2[o5][s2] = r6 ? h2 : c2;
                  }
                  return a2[n5][r5];
                })(e4, t4), o3 = Math.max(e4.length, t4.length);
                return 1 - (0 === o3 ? 0 : r4 / o3);
              })(t3.word, e3.normal) >= t3.min) return true;
            }
            return !(!e3.alias || !e3.alias.some((e4) => e4 === t3.word)) || t3.word === e3.text || t3.word === e3.normal;
          }
          if (void 0 !== t3.tag) return true === e3.tags.has(t3.tag);
          if (void 0 !== t3.method) return "function" == typeof jt[t3.method] && true === jt[t3.method](e3);
          if (void 0 !== t3.pre) return e3.pre && e3.pre.includes(t3.pre);
          if (void 0 !== t3.post) return e3.post && e3.post.includes(t3.post);
          if (void 0 !== t3.regex) {
            let n4 = e3.normal;
            if (t3.use && (n4 = e3[t3.use]), t3.regex.global || t3.regex.sticky) {
              const e4 = t3.regex.lastIndex;
              try {
                return t3.regex.lastIndex = 0, t3.regex.test(n4);
              } finally {
                t3.regex.lastIndex = e4;
              }
            }
            return t3.regex.test(n4);
          }
          if (void 0 !== t3.chunk) return e3.chunk === t3.chunk;
          if (void 0 !== t3.switch) return e3.switch === t3.switch;
          if (void 0 !== t3.machine) return e3.normal === t3.machine || e3.machine === t3.machine || e3.root === t3.machine;
          if (void 0 !== t3.sense) return e3.sense === t3.sense;
          if (void 0 !== t3.fastOr) {
            if (t3.pos && !e3.tags.has(t3.pos)) return null;
            const n4 = e3.root || e3.implicit || e3.machine || e3.normal;
            return t3.fastOr.has(n4) || t3.fastOr.has(e3.text);
          }
          return void 0 !== t3.choices && ("and" === t3.operator ? t3.choices.every((t4) => Ct(e3, t4, n3, r3)) : t3.choices.some((t4) => Ct(e3, t4, n3, r3)));
        })(e2, t2, n2, r2);
        return true === t2.negative ? !o2 : o2;
      };
      const xt = function(e2, t2) {
        if (true === e2.end && true === e2.greedy && t2.start_i + t2.t < t2.phrase_length - 1) {
          const n2 = { ...e2, end: false };
          if (true === Ct(t2.terms[t2.t], n2, t2.start_i + t2.t, t2.phrase_length)) return true;
        }
        return false;
      }, Gt = function(e2, t2) {
        return e2.groups || (e2.groups = {}), e2.groups[e2.inGroup] || (e2.groups[e2.inGroup] = { start: t2, length: 0 }), e2.groups[e2.inGroup];
      }, Ht = function(e2) {
        const { regs: t2 } = e2, n2 = t2[e2.r], r2 = (function(e3, t3) {
          let n3 = e3.t;
          if (!t3) return e3.terms.length;
          for (; n3 < e3.terms.length; n3 += 1) if (true === Ct(e3.terms[n3], t3, e3.start_i + n3, e3.phrase_length)) return n3;
          return null;
        })(e2, t2[e2.r + 1]);
        return null === r2 || r2 === e2.offset || void 0 !== n2.min && r2 - e2.t < n2.min ? null : void 0 !== n2.max && r2 - e2.t > n2.max ? (e2.t = e2.t + n2.max, true) : (true === e2.hasGroup && (Gt(e2, e2.t).length += r2 - e2.t), e2.t = r2, true);
      }, Ot = function(e2, t2, n2) {
        let r2 = 0;
        for (let o2 = 0; o2 < t2.length; o2 += 1) {
          const a2 = t2[o2], s2 = e2.t + n2 + r2;
          if (void 0 === e2.terms[s2]) return 0;
          if (true !== Ct(e2.terms[s2], a2, e2.start_i + s2, e2.phrase_length)) return 0;
          if (r2 += 1, true === a2.greedy) {
            const t3 = { ...a2, start: false, end: false };
            for (let n3 = s2 + 1; n3 < e2.terms.length && true === Ct(e2.terms[n3], t3, e2.start_i + n3, e2.phrase_length); n3 += 1) r2 += 1;
          }
        }
        return r2;
      }, Et = function(e2, t2) {
        const n2 = e2.regs[e2.r];
        for (let r2 = 0; r2 < n2.choices.length; r2 += 1) {
          const o2 = n2.choices[r2];
          if (!Array.isArray(o2)) return 0;
          const a2 = Ot(e2, o2, t2);
          if (a2 > 0) return a2;
        }
        return 0;
      }, It = function(e2) {
        const { regs: t2 } = e2, n2 = t2[e2.r], r2 = (function(e3) {
          const t3 = e3.regs[e3.r];
          let n3 = Et(e3, 0);
          if (0 === n3) return 0;
          if (true === t3.greedy) {
            let t4 = Et(e3, n3);
            for (; t4 > 0; ) n3 += t4, t4 = Et(e3, n3);
          }
          return n3;
        })(e2);
        if (r2) {
          if (true === n2.negative) return null;
          if (true === e2.hasGroup && (Gt(e2, e2.t).length += r2), true === n2.end) {
            const t3 = e2.phrase_length;
            if (e2.t + e2.start_i + r2 !== t3) return null;
          }
          return e2.t += r2, true;
        }
        return true === n2.negative ? (n2.optional || (e2.t += 1), true) : !!n2.optional || null;
      }, Ft = function(e2) {
        const { regs: t2 } = e2, n2 = t2[e2.r], r2 = (function(e3) {
          let t3 = 0;
          return true === e3.regs[e3.r].choices.every((n3) => {
            const r3 = n3.every((t4, n4) => {
              const r4 = e3.t + n4;
              return void 0 !== e3.terms[r4] && Ct(e3.terms[r4], t4, e3.start_i + r4, e3.phrase_length);
            });
            return true === r3 && n3.length > t3 && (t3 = n3.length), r3;
          }) && t3;
        })(e2);
        if (r2) {
          if (true === n2.negative) return null;
          if (true === e2.hasGroup && (Gt(e2, e2.t).length += r2), true === n2.end) {
            const t3 = e2.phrase_length;
            if (e2.t + e2.start_i + r2 !== t3) return null;
          }
          return e2.t += r2, true;
        }
        return true === n2.negative ? (n2.optional || (e2.t += 1), true) : !!n2.optional || null;
      }, Vt = function(e2) {
        const { regs: t2 } = e2, n2 = t2[e2.r], r2 = { ...n2 };
        if (r2.negative = false, Ct(e2.terms[e2.t], r2, e2.start_i + e2.t, e2.phrase_length)) return false;
        if (n2.optional) {
          const n3 = t2[e2.r + 1];
          n3 && (Ct(e2.terms[e2.t], n3, e2.start_i + e2.t, e2.phrase_length) ? e2.r += 1 : n3.optional && t2[e2.r + 2] && Ct(e2.terms[e2.t], t2[e2.r + 2], e2.start_i + e2.t, e2.phrase_length) && (e2.r += 2));
        }
        return n2.greedy ? (function(e3, t3, n3) {
          let r3 = 0;
          for (let o2 = e3.t; o2 < e3.terms.length; o2 += 1) {
            let a2 = Ct(e3.terms[o2], t3, e3.start_i + o2, e3.phrase_length);
            if (a2) break;
            if (n3 && (a2 = Ct(e3.terms[o2], n3, e3.start_i + o2, e3.phrase_length), a2)) break;
            if (r3 += 1, void 0 !== t3.max && r3 === t3.max) break;
          }
          return !(0 === r3 || t3.min && t3.min > r3 || (e3.t += r3, 0));
        })(e2, r2, t2[e2.r + 1]) : (e2.t += 1, true);
      }, Dt = function(e2) {
        const { regs: t2 } = e2, n2 = t2[e2.r], r2 = e2.terms[e2.t], o2 = e2.t;
        return !!(n2.optional && t2[e2.r + 1] && n2.negative) || (n2.optional && t2[e2.r + 1] && (function(e3) {
          const { regs: t3 } = e3, n3 = t3[e3.r], r3 = e3.terms[e3.t], o3 = Ct(r3, t3[e3.r + 1], e3.start_i + e3.t, e3.phrase_length);
          if (n3.negative || o3) {
            const n4 = e3.terms[e3.t + 1];
            n4 && Ct(n4, t3[e3.r + 1], e3.start_i + e3.t + 1, e3.phrase_length) || (e3.r += 1);
          }
        })(e2), r2.implicit && e2.terms[e2.t + 1] && (function(e3) {
          const t3 = e3.terms[e3.t], n3 = e3.regs[e3.r];
          if (t3.implicit && e3.terms[e3.t + 1]) {
            if (!e3.terms[e3.t + 1].implicit) return;
            n3.word === t3.normal && (e3.t += 1), "hasContraction" === n3.method && (e3.t += 1);
          }
        })(e2), e2.t += 1, true === n2.end && e2.t !== e2.terms.length && true !== n2.greedy ? null : true !== n2.greedy || (function(e3) {
          const { regs: t3, phrase_length: n3 } = e3, r3 = t3[e3.r];
          return e3.t = (function(e4, t4) {
            const n4 = { ...e4.regs[e4.r], start: false, end: false }, r4 = e4.t;
            for (; e4.t < e4.terms.length; e4.t += 1) {
              const o3 = e4.t - r4 + 1;
              if (t4 && Ct(e4.terms[e4.t], t4, e4.start_i + e4.t, e4.phrase_length) && (void 0 === n4.min || o3 >= n4.min)) return e4.t;
              if (void 0 !== n4.max && o3 === n4.max) return e4.t;
              if (false === Ct(e4.terms[e4.t], n4, e4.start_i + e4.t, e4.phrase_length)) return void 0 !== n4.min && o3 < n4.min ? null : e4.t;
            }
            return void 0 !== n4.min && e4.t - r4 + 1 < n4.min ? null : e4.t;
          })(e3, t3[e3.r + 1]), null === e3.t ? null : true !== r3.end || e3.start_i + e3.t === n3 || null;
        })(e2) ? (true === e2.hasGroup && (function(e3, t3) {
          const n3 = e3.regs[e3.r], r3 = Gt(e3, t3);
          e3.t - e3.offset > 1 && n3.greedy ? r3.length += e3.t - t3 : r3.length++;
        })(e2, o2), true) : null);
      }, Tt = function(e2, t2, n2, r2, o2 = 0) {
        if (o2 >= e2.length || 0 === t2.length) return null;
        const a2 = n2 - o2, s2 = { t: o2, offset: o2, terms: e2, r: 0, regs: t2, groups: null, start_i: a2, phrase_length: r2, inGroup: null };
        for (; s2.r < t2.length; s2.r += 1) {
          const e3 = t2[s2.r];
          if (s2.hasGroup = Boolean(e3.group), true === s2.hasGroup ? s2.inGroup = e3.group : s2.inGroup = null, !s2.terms[s2.t]) {
            if (false === t2.slice(s2.r).some((e4) => !e4.optional)) break;
            return null;
          }
          if (true !== e3.anything || true !== e3.greedy) {
            if (void 0 === e3.choices || "or" !== e3.operator) {
              if (void 0 === e3.choices || "and" !== e3.operator) if (true !== e3.anything) {
                if (true !== xt(e3, s2)) {
                  if (e3.negative) {
                    if (!Vt(s2)) return null;
                  } else if (true !== Ct(s2.terms[s2.t], e3, s2.start_i + s2.t, s2.phrase_length)) {
                    if (true !== e3.optional) return null;
                  } else if (!Dt(s2)) return null;
                } else if (!Dt(s2)) return null;
              } else {
                if (e3.negative && e3.anything) return null;
                if (!Dt(s2)) return null;
              }
              else if (!Ft(s2)) return null;
            } else if (!It(s2)) return null;
          } else if (!Ht(s2)) return null;
        }
        const i3 = [null, n2, s2.t + a2];
        if (i3[1] === i3[2]) return null;
        const l2 = {};
        return s2.groups && Object.keys(s2.groups).forEach((e3) => {
          const t3 = s2.groups[e3], n3 = a2 + t3.start;
          l2[e3] = [null, n3, n3 + t3.length];
        }), { pointer: i3, groups: l2 };
      }, zt = (e2) => e2.every((e3) => !(e3.optional || e3.greedy || e3.negative || e3.choices || e3.anything || void 0 === e3.word && void 0 === e3.tag && void 0 === e3.switch && void 0 === e3.fastOr)), Bt = (e2, t2, n2, r2, o2 = 0) => {
        if (o2 + t2.length > e2.length) return null;
        for (let a3 = 0; a3 < t2.length; a3 += 1) {
          const s2 = e2[o2 + a3];
          if (s2.implicit) return Tt(e2, t2, n2, r2, o2);
          if (true !== Ct(s2, t2[a3], n2 + a3, r2)) return null;
        }
        const a2 = {};
        for (let e3 = 0; e3 < t2.length; e3 += 1) {
          const r3 = t2[e3].group;
          r3 && (a2[r3] || (a2[r3] = [null, n2 + e3, n2 + e3]), a2[r3][2] += 1);
        }
        return { pointer: [null, n2, n2 + t2.length], groups: a2 };
      }, _t = function(e2, t2) {
        return e2.pointer[0] = t2, Object.keys(e2.groups).forEach((n2) => {
          e2.groups[n2][0] = t2;
        }), e2;
      }, St = function(e2, t2, n2, r2) {
        let o2 = r2(e2, t2, 0, e2.length);
        return o2 ? (o2 = _t(o2, n2), o2) : null;
      }, Mt = { one: { termMethods: jt, parseMatch: function(e2, t2, n2) {
        if (null == e2 || "" === e2) return [];
        t2 || (t2 = {}), "number" == typeof e2 && (e2 = String(e2));
        let r2 = (function(e3) {
          const t3 = e3.split(tt);
          let n3 = [];
          t3.forEach((e4) => {
            rt(e4) ? n3.push(e4) : n3 = n3.concat(((e5) => {
              if (!e5.includes("(") || !e5.includes(")")) return [e5];
              const t4 = e5.length, n4 = new Uint32Array(t4 + 1), r4 = new Uint32Array(t4), o3 = new Uint32Array(t4);
              n4[t4] = t4;
              let a2 = -1, s2 = 0;
              for (let i4 = t4 - 1; i4 >= 0; i4--) {
                if (n4[i4] = Xe.has(e5[i4]) ? n4[i4 + 1] : i4, ")" === e5[i4] && (a2 = i4), "(" === e5[i4] && a2 >= i4 + 3 && "\\" !== e5[a2 - 1]) {
                  const o4 = n4[a2 + 1];
                  (o4 === t4 || et2.test(e5[o4])) && (r4[i4] = o4);
                }
                "<" === e5[i4] ? (o3[i4] = s2, s2 = 0) : ">" === e5[i4] && !s2 && r4[i4 + 1] && (s2 = r4[i4 + 1]);
              }
              const i3 = [];
              let l2 = 0, u2 = 0;
              for (; u2 < t4; ) {
                const n5 = u2;
                for (; u2 < t4 && Ye.has(e5[u2]); ) u2++;
                const a3 = "<" === e5[u2] ? o3[u2] : r4[u2];
                a3 ? (i3.push(e5.slice(l2, n5), e5.slice(n5, a3)), u2 = a3 < t4 ? a3 + 1 : a3, l2 = u2) : u2 === n5 && u2++;
              }
              return i3.push(e5.slice(l2)), i3;
            })(e4));
          }), n3 = ot(n3);
          let r3 = [];
          return n3.forEach((e4) => {
            ((e5) => /^[![^]*(<[^<]*>)?\(/.test(e5) && /\)[?\]+*$~]*$/.test(e5))(e4) || rt(e4) ? r3.push(e4) : r3 = r3.concat(e4.split(nt));
          }), r3 = ot(r3), r3;
        })(e2);
        return r2 = r2.map((e3) => pt(e3, t2)), r2 = (function(e3, t3) {
          const n3 = t3.model.one.prefixes;
          for (let t4 = e3.length - 1; t4 >= 0; t4 -= 1) {
            const r3 = e3[t4];
            if (r3.word && ft.test(r3.word)) {
              let o3 = r3.word.split(/[-–—]/g);
              if (Object.hasOwn(n3, o3[0])) continue;
              o3 = o3.filter((e4) => e4).reverse(), e3.splice(t4, 1), o3.forEach((n4) => {
                const o4 = { ...r3 };
                o4.word = n4, e3.splice(t4, 0, o4);
              });
            }
          }
          return e3;
        })(r2, n2), r2 = (function(e3, t3) {
          return e3.map((e4) => {
            if (e4.root) if (t3.methods.two && t3.methods.two.transform) {
              let n3 = [];
              e4.pos ? "Verb" === e4.pos ? n3 = n3.concat(gt(e4, t3)) : "Noun" === e4.pos ? n3 = n3.concat(bt(e4, t3)) : "Adjective" === e4.pos && (n3 = n3.concat(vt(e4, t3))) : (n3 = n3.concat(gt(e4, t3)), n3 = n3.concat(bt(e4, t3)), n3 = n3.concat(vt(e4, t3))), n3 = n3.filter((e5) => e5), n3.length > 0 && (e4.operator = "or", e4.fastOr = new Set(n3));
            } else e4.machine = e4.root, delete e4.id, delete e4.root;
            return e4;
          });
        })(r2, n2), o2 = (function(e3) {
          let t3 = 0, n3 = null;
          for (let r3 = 0; r3 < e3.length; r3++) {
            const o3 = e3[r3];
            true === o3.groupStart && (n3 = o3.group, null === n3 && (n3 = String(t3), t3 += 1)), null !== n3 && (o3.group = n3), true === o3.groupEnd && (n3 = null);
          }
          return e3;
        })(o2 = r2), o2 = (function(e3) {
          return e3.map((e4) => (e4.fuzzy && e4.choices && e4.choices.forEach((t3) => {
            1 === t3.length && t3[0].word && (t3[0].fuzzy = true, t3[0].min = e4.min);
          }), e4));
        })(o2 = o2.map((e3) => {
          if (void 0 !== e3.choices) {
            if ("or" !== e3.operator) return e3;
            if (true === e3.fuzzy) return e3;
            true === e3.choices.every((e4) => {
              if (1 !== e4.length) return false;
              const t3 = e4[0];
              return true !== t3.fuzzy && !t3.start && !t3.end && void 0 !== t3.word && true !== t3.negative && true !== t3.optional && true !== t3.method;
            }) && (e3.fastOr = /* @__PURE__ */ new Set(), e3.choices.forEach((t3) => {
              e3.fastOr.add(t3[0].word);
            }), delete e3.choices);
          }
          return e3;
        })), r2 = o2, r2;
        var o2;
      }, match: function(e2, t2, n2) {
        n2 || (n2 = []);
        const { regs: r2, group: o2, justOne: a2, checkFirst: s2 } = t2;
        let i3 = [];
        if (!r2 || 0 === r2.length) return { ptrs: [], byGroup: {} };
        const l2 = t2.fixed ?? zt(r2) ? Bt : Tt;
        let u2 = t2.minLength;
        if (void 0 === u2) {
          u2 = 0;
          for (let e3 = 0; e3 < r2.length; e3 += 1) {
            const t3 = r2[e3];
            true !== t3.optional && true !== t3.negative && (u2 += 1);
          }
        }
        e: for (let t3 = 0; t3 < e2.length; t3 += 1) {
          const o3 = e2[t3];
          if (!n2[t3] || !yt(r2, n2[t3])) {
            if (true === r2[0].start) {
              const e3 = St(o3, r2, t3, l2);
              e3 && i3.push(e3);
              continue;
            }
            for (let e3 = 0; e3 < o3.length && !(o3.length - e3 < u2); e3 += 1) {
              if (s2 && !Ct(o3[e3], r2[0], e3, o3.length)) continue;
              let n3 = l2(o3, r2, e3, o3.length, e3);
              if (n3) {
                if (n3 = _t(n3, t3), i3.push(n3), true === a2) break e;
                const r3 = n3.pointer[2];
                Math.abs(r3 - 1) > e3 && (e3 = Math.abs(r3 - 1));
              }
            }
          }
        }
        return true === r2[r2.length - 1].end && (i3 = i3.filter((t3) => {
          const n3 = t3.pointer[0];
          return e2[n3].length === t3.pointer[2];
        })), t2.notIf && (i3 = (function(e3, t3, n3) {
          return e3 = e3.filter((e4) => {
            const [r3, o3, a3] = e4.pointer, s3 = n3[r3].slice(o3, a3);
            for (let e5 = 0; e5 < s3.length; e5 += 1) if (null !== Tt(s3, t3, e5, s3.length, e5)) return false;
            return true;
          }), e3;
        })(i3, t2.notIf, e2)), i3 = (function(e3, t3) {
          const n3 = [], r3 = {};
          return 0 === e3.length || ("number" == typeof t3 && (t3 = String(t3)), t3 ? e3.forEach((e4) => {
            e4.groups[t3] && n3.push(e4.groups[t3]);
          }) : e3.forEach((e4) => {
            n3.push(e4.pointer), Object.keys(e4.groups).forEach((t4) => {
              r3[t4] || (r3[t4] = []), r3[t4].push(e4.groups[t4]);
            });
          })), { ptrs: n3, byGroup: r3 };
        })(i3, o2), i3.ptrs.forEach((t3) => {
          const [n3, r3, o3] = t3;
          t3[3] = e2[n3][r3].id, t3[4] = e2[n3][o3 - 1].id;
        }), i3;
      } } };
      var Kt = { api: function(e2) {
        Object.assign(e2.prototype, Ze);
      }, methods: Mt, lib: { parseMatch: function(e2, t2) {
        const n2 = this.world(), r2 = n2.methods.one.killUnicode;
        return r2 && (e2 = r2(e2, n2)), n2.methods.one.parseMatch(e2, t2, n2);
      } } };
      const Lt = /^\../, qt = /^#./;
      var Wt = { html: function(e2) {
        const { starts: t2, ends: n2 } = (function(e3, t3) {
          const n3 = {}, r3 = {};
          return Object.keys(t3).forEach((o2) => {
            let a2 = t3[o2];
            const s2 = (function(e4) {
              let t4 = "", n4 = "</span>";
              return e4 = e4.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;"), Lt.test(e4) ? t4 = `<span class="${e4.replace(/^\./, "")}"` : qt.test(e4) ? t4 = `<span id="${e4.replace(/^#/, "")}"` : (t4 = `<${e4}`, n4 = `</${e4}>`), t4 += ">", { start: t4, end: n4 };
            })(o2);
            "string" == typeof a2 && (a2 = e3.match(a2)), a2.docs.forEach((e4) => {
              if (e4.every((e5) => e5.implicit)) return;
              const t4 = e4[0].id;
              n3[t4] || (n3[t4] = []), n3[t4].push(s2.start);
              const o3 = e4.at(-1).id;
              r3[o3] || (r3[o3] = []), r3[o3].push(s2.end);
            });
          }), { starts: n3, ends: r3 };
        })(this, e2);
        let r2 = "";
        return this.docs.forEach((e3) => {
          for (let o2 = 0; o2 < e3.length; o2 += 1) {
            const a2 = e3[o2];
            Object.hasOwn(t2, a2.id) && (r2 += t2[a2.id].join("")), r2 += a2.pre || "", r2 += a2.text || "", Object.hasOwn(n2, a2.id) && (r2 += n2[a2.id].join("")), r2 += a2.post || "";
          }
        }), r2;
      } };
      const Jt = /[,:;)\]*.?~!\u0022\uFF02\u201D\u2019\u00BB\u203A\u2032\u2033\u2034\u301E\u00B4—-]/, Ut = (e2) => {
        let t2 = e2.length;
        for (; t2 > 0 && Jt.test(e2[t2 - 1]); ) t2--;
        return e2.slice(0, t2);
      }, Rt = /^[(['"*~\uFF02\u201C\u2018\u201F\u201B\u201E\u2E42\u201A\u00AB\u2039\u2035\u2036\u2037\u301D\u0060\u301F]+/, Qt = /[,:;)('"\u201D\]]/, Zt = /^[-–—]$/, Yt = / /, Xt = function(e2, t2, n2 = true) {
        let r2 = "";
        return e2.forEach((e3) => {
          let n3 = e3.pre || "", o2 = e3.post || "";
          "some" === t2.punctuation && (n3 = n3.replace(Rt, ""), Zt.test(o2) && (o2 = " "), o2 = o2.replace(Qt, ""), o2 = o2.replace(/\?!+/, "?"), o2 = o2.replace(/!+/, "!"), o2 = o2.replace(/\?+/, "?"), o2 = o2.replace(/\.{2,}/, ""), e3.tags.has("Abbreviation") && (o2 = o2.replace(/\./, ""))), "some" === t2.whitespace && (n3 = n3.replace(/\s/, ""), o2 = o2.replace(/\s+/, " ")), t2.keepPunct || (n3 = n3.replace(Rt, ""), o2 = "-" === o2 ? " " : Ut(o2));
          let a2 = e3[t2.form || "text"] || e3.normal || "";
          "implicit" === t2.form && (a2 = e3.implicit || e3.text), "root" === t2.form && e3.implicit && (a2 = e3.root || e3.implicit || e3.normal), "machine" !== t2.form && "implicit" !== t2.form && "root" !== t2.form || !e3.implicit || o2 && Yt.test(o2) || (o2 += " "), r2 += n3 + a2 + o2;
        }), false === n2 && (r2 = r2.trim()), true === t2.lowerCase && (r2 = r2.toLowerCase()), r2;
      }, en = { text: { form: "text" }, normal: { whitespace: "some", punctuation: "some", case: "some", unicode: "some", form: "normal" }, machine: { keepSpace: false, whitespace: "some", punctuation: "some", case: "none", unicode: "some", form: "machine" }, root: { keepSpace: false, whitespace: "some", punctuation: "some", case: "some", unicode: "some", form: "root" }, implicit: { form: "implicit" } };
      en.clean = en.normal, en.reduced = en.root;
      const tn = [];
      let nn = 0;
      for (; nn < 64; nn++) tn[nn] = 0 | 4294967296 * Math.sin((nn + 1) % Math.PI);
      const rn = function(e2) {
        let t2, n2, r2, o2 = decodeURI(encodeURI(e2)) + "\x80", a2 = o2.length;
        const s2 = [t2 = 1732584193, n2 = 4023233417, ~t2, ~n2], i3 = [];
        for (e2 = --a2 / 4 + 2 | 15, i3[--e2] = 8 * a2; ~a2; ) i3[a2 >> 2] |= o2.charCodeAt(a2) << 8 * a2--;
        for (nn = o2 = 0; nn < e2; nn += 16) {
          for (a2 = s2; o2 < 64; a2 = [r2 = a2[3], t2 + ((r2 = a2[0] + [t2 & n2 | ~t2 & r2, r2 & t2 | ~r2 & n2, t2 ^ n2 ^ r2, n2 ^ (t2 | ~r2)][a2 = o2 >> 4] + tn[o2] + ~~i3[nn | 15 & [o2, 5 * o2 + 1, 3 * o2 + 5, 7 * o2][a2]]) << (a2 = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21][4 * a2 + o2++ % 4]) | r2 >>> -a2), t2, n2]) t2 = 0 | a2[1], n2 = a2[2];
          for (o2 = 4; o2; ) s2[--o2] += a2[o2];
        }
        for (e2 = ""; o2 < 32; ) e2 += (s2[o2 >> 3] >> 4 * (1 ^ o2++) & 15).toString(16);
        return e2;
      }, on = { text: true, terms: true }, an = { case: "none", unicode: "some", form: "machine", punctuation: "some" }, sn = function(e2, t2) {
        return { ...e2, ...t2 };
      }, ln = { text: (e2) => Xt(e2, { keepPunct: true }, false), normal: (e2) => Xt(e2, sn(en.normal, { keepPunct: true }), false), implicit: (e2) => Xt(e2, sn(en.implicit, { keepPunct: true }), false), machine: (e2) => Xt(e2, an, false), root: (e2) => Xt(e2, sn(an, { form: "root" }), false), hash: (e2) => rn(Xt(e2, { keepPunct: true }, false)), offset: (e2) => {
        const t2 = ln.text(e2).length;
        return { index: e2[0].offset.index, start: e2[0].offset.start, length: t2 };
      }, terms: (e2) => e2.map((e3) => ({ ...e3, tags: [...e3.tags] })), confidence: (e2, t2, n2) => t2.eq(n2).confidence(), syllables: (e2, t2, n2) => t2.eq(n2).syllables(), sentence: (e2, t2, n2) => t2.eq(n2).fullSentence().text(), dirty: (e2) => e2.some((e3) => true === e3.dirty) };
      ln.sentences = ln.sentence, ln.clean = ln.normal, ln.reduced = ln.root;
      const un = { json: function(e2) {
        const t2 = (n2 = this, r2 = e2, r2 || (r2 = {}), "string" == typeof r2 && (r2 = {}), (r2 = { ...on, ...r2 }).offset && n2.compute("offset"), n2.docs.map((e3, t3) => {
          const o2 = {};
          return Object.keys(r2).forEach((a2) => {
            r2[a2] && ln[a2] && (o2[a2] = ln[a2](e3, n2, t3));
          }), o2;
        }));
        var n2, r2;
        return "number" == typeof e2 ? t2[e2] : t2;
      } };
      un.data = un.json;
      const cn = function(e2) {
        const t2 = e2.pre || "", n2 = e2.post || "";
        return t2 + e2.text + n2;
      }, hn = function(e2, t2) {
        const n2 = (function(e3, t3) {
          const n3 = {};
          return Object.keys(t3).forEach((r3) => {
            e3.match(r3).fullPointer.forEach((e4) => {
              n3[e4[3]] = { fn: t3[r3], end: e4[2] };
            });
          }), n3;
        })(e2, t2);
        let r2 = "";
        return e2.docs.forEach((t3, o2) => {
          for (let a2 = 0; a2 < t3.length; a2 += 1) {
            const s2 = t3[a2];
            if (Object.hasOwn(n2, s2.id)) {
              const { fn: i3, end: l2 } = n2[s2.id], u2 = e2.update([[o2, a2, l2]]);
              r2 += t3[a2].pre || "", r2 += i3(u2), a2 = l2 - 1, r2 += t3[a2].post || "";
            } else r2 += cn(s2);
          }
        }), r2;
      }, dn = /* @__PURE__ */ new Set(["Hyphenated", "Prefix", "SlashedTerm"]), mn = function(e2, t2) {
        const n2 = t2[e2];
        if (!n2 || !n2.parents || 0 === n2.parents.length) return e2;
        for (let e3 = 0; e3 < n2.parents.length; e3 += 1) {
          const r2 = n2.parents[e3];
          if (t2[r2] && (!t2[r2].parents || 0 === t2[r2].parents.length)) return r2;
        }
        return n2.parents.at(-1);
      }, pn = { debug: function(e2) {
        const t2 = this.methods.one.debug || {};
        return e2 && Object.hasOwn(t2, e2) ? (t2[e2](this), this) : "undefined" != typeof window && window.document ? (t2.clientSide(this), this) : (t2.tags(this), this);
      }, out: function(e2) {
        if (t2 = e2, "[object Object]" === Object.prototype.toString.call(t2)) return hn(this, e2);
        var t2;
        if ("text" === e2) return this.text();
        if ("normal" === e2) return this.text("normal");
        if ("root" === e2) return this.text("root");
        if ("machine" === e2 || "reduced" === e2) return this.text("machine");
        if ("hash" === e2 || "md5" === e2) return rn(this.text());
        if ("spec" === e2) return (function(e3, t3) {
          const n2 = t3.model.one.tagSet, r2 = (function(e4) {
            const t4 = {};
            for (const n3 in e4) {
              const r3 = e4[n3];
              r3.alias && (t4[n3] = r3.alias);
            }
            return t4;
          })(n2);
          return e3.docs.map((e4) => {
            const t4 = e4.reduce((e5, t5) => e5 + t5.pre + t5.text + t5.post, "").trim(), o2 = e4.map((e5) => {
              const t5 = (function(e6, t6) {
                const n3 = Array.from(e6.tags || []);
                if (0 === n3.length) return "-";
                const r3 = n3.find((e7) => !dn.has(mn(e7, t6))) || n3[0];
                return mn(r3, t6);
              })(e5, n2);
              return r2[t5] || t5;
            }).join(",");
            return `${t4} {${o2}}`;
          }).join("\n");
        })(this, this.world);
        if ("json" === e2) return this.json();
        if ("offset" === e2 || "offsets" === e2) return this.compute("offset"), this.json({ offset: true });
        if ("array" === e2) {
          const e3 = this.docs.map((e4) => e4.reduce((e5, t3) => e5 + t3.pre + t3.text + t3.post, "").trim());
          return e3.filter((e4) => e4);
        }
        return "freq" === e2 || "frequency" === e2 || "topk" === e2 ? (function(e3) {
          const t3 = /* @__PURE__ */ new Map();
          return e3.forEach((e4) => {
            t3.set(e4, (t3.get(e4) ?? 0) + 1);
          }), Array.from(t3, ([e4, t4]) => ({ normal: e4, count: t4 })).sort((e4, t4) => t4.count - e4.count);
        })(this.json({ normal: true }).map((e3) => e3.normal)) : "terms" === e2 ? this.docs.flatMap((e3) => e3.map((e4) => e4.text).filter(Boolean)) : "tags" === e2 ? this.docs.map((e3) => e3.reduce((e4, t3) => (e4[t3.implicit || t3.normal] = Array.from(t3.tags), e4), {})) : "best-tag" === e2 ? (this.compute("tagRank"), this.docs.map((e3) => e3.map((e4) => e4.tagRank?.[0] ? `#${e4.tagRank[0]}` : "").join(" ")).join("\n")) : "debug" === e2 ? this.debug() : this.text();
      }, wrap: function(e2) {
        return hn(this, e2);
      } };
      var fn = { text: function(e2) {
        let t2 = {};
        var n2;
        if (e2 && "string" == typeof e2 && Object.hasOwn(en, e2) ? t2 = { ...en[e2] } : e2 && (n2 = e2, "[object Object]" === Object.prototype.toString.call(n2)) && (t2 = { ...e2 }), void 0 !== t2.keepSpace || this.isFull() || (t2.keepSpace = false), void 0 === t2.keepEndPunct && this.pointer) {
          const e3 = this.pointer[0];
          t2.keepEndPunct = !e3?.[1];
        }
        return void 0 === t2.keepPunct && (t2.keepPunct = true), void 0 === t2.keepSpace && (t2.keepSpace = true), (function(e3, t3) {
          let n3 = "";
          if (!e3 || !e3[0] || !e3[0][0]) return n3;
          for (let r2 = 0; r2 < e3.length; r2 += 1) n3 += Xt(e3[r2], t3, true);
          return t3.keepSpace || (n3 = n3.trim()), false === t3.keepEndPunct && (e3[0][0].tags.has("Emoticon") || (n3 = n3.replace(Rt, "")), e3.at(-1).at(-1).tags.has("Emoticon") || (n3 = Ut(n3)), n3.endsWith("'") && !n3.endsWith("s'") && (n3 = n3.replace(/'/, ""))), true === t3.cleanWhitespace && (n3 = n3.trim()), n3;
        })(this.docs, t2);
      } };
      const gn = { ...pn, ...fn, ...un, ...Wt }, bn = "\x1B[0m", vn = { green: (e2) => "\x1B[32m" + e2 + bn, red: (e2) => "\x1B[31m" + e2 + bn, blue: (e2) => "\x1B[34m" + e2 + bn, magenta: (e2) => "\x1B[35m" + e2 + bn, cyan: (e2) => "\x1B[36m" + e2 + bn, yellow: (e2) => "\x1B[33m" + e2 + bn, black: (e2) => "\x1B[30m" + e2 + bn, dim: (e2) => "\x1B[2m" + e2 + bn, i: (e2) => "\x1B[3m" + e2 + bn }, wn = { tags: function(e2) {
        const { docs: t2, model: n2 } = e2;
        0 === t2.length && console.log(vn.blue("\n     \u2500\u2500\u2500\u2500\u2500\u2500")), t2.forEach((t3) => {
          console.log(vn.blue("\n  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500")), t3.forEach((t4) => {
            const r2 = [...t4.tags || []];
            let o2 = t4.text || "-";
            t4.sense && (o2 = `{${t4.normal}/${t4.sense}}`), t4.implicit && (o2 = "[" + t4.implicit + "]"), o2 = vn.yellow(o2);
            let a2 = "'" + o2 + "'";
            if (t4.reference) {
              const n3 = e2.update([t4.reference]).text("normal");
              a2 += ` - ${vn.dim(vn.i("[" + n3 + "]"))}`;
            }
            a2 = a2.padEnd(18);
            const s2 = vn.blue("  \u2502 ") + vn.i(a2) + "  - " + (function(e3, t5) {
              return t5.one.tagSet && (e3 = e3.map((e4) => {
                if (!Object.hasOwn(t5.one.tagSet, e4)) return e4;
                const n3 = t5.one.tagSet[e4].color || "blue";
                return vn[n3](e4);
              })), e3.join(", ");
            })(r2, n2);
            console.log(s2);
          });
        }), console.log("\n");
      }, clientSide: function(e2) {
        console.log("%c -=-=- ", "background-color:#6699cc;"), e2.forEach((e3) => {
          console.groupCollapsed(e3.text());
          const t2 = e3.docs[0].map((e4) => {
            let t3 = e4.text || "-";
            return e4.implicit && (t3 = "[" + e4.implicit + "]"), { text: t3, tags: "[" + Array.from(e4.tags).join(", ") + "]" };
          });
          console.table(t2, ["text", "tags"]), console.groupEnd();
        });
      }, chunks: function(e2) {
        const { docs: t2 } = e2;
        console.log(""), t2.forEach((e3) => {
          const t3 = [];
          e3.forEach((e4) => {
            "Noun" === e4.chunk ? t3.push(vn.blue(e4.implicit || e4.normal)) : "Verb" === e4.chunk ? t3.push(vn.green(e4.implicit || e4.normal)) : "Adjective" === e4.chunk ? t3.push(vn.yellow(e4.implicit || e4.normal)) : "Pivot" === e4.chunk ? t3.push(vn.red(e4.implicit || e4.normal)) : t3.push(e4.implicit || e4.normal);
          }), console.log(t3.join(" "), "\n");
        }), console.log("\n");
      }, highlight: function(e2) {
        if (!e2.found) return;
        const t2 = {};
        e2.fullPointer.forEach((e3) => {
          var _a3;
          t2[_a3 = e3[0]] || (t2[_a3] = []), t2[e3[0]].push(e3);
        }), Object.keys(t2).forEach((n2) => {
          let r2 = e2.update([[Number(n2)]]).text();
          e2.update(t2[n2]).json({ offset: true }).forEach((e3, t3) => {
            r2 = (function(e4, t4, n3) {
              const r3 = ((e5, t5, n4) => {
                const r4 = 9 * n4, o2 = t5.start + r4, a2 = o2 + t5.length;
                return [e5.substring(0, o2), e5.substring(o2, a2), e5.substring(a2, e5.length)];
              })(e4, t4, n3);
              return `${r3[0]}${vn.blue(r3[1])}${r3[2]}`;
            })(r2, e3.offset, t3);
          }), console.log(r2);
        }), console.log("\n");
      } }, yn = /\{(?=[^{]*$)/, Pn = /\}[ \t]*#.*$/, kn = (e2) => "\x1B[32m" + e2 + "\x1B[0m", Nn = (e2) => "\x1B[31m" + e2 + "\x1B[0m", An = (e2) => "\x1B[2m" + e2 + "\x1B[0m", $n = function(e2 = "") {
        let [t2, n2] = e2.split(yn);
        if (void 0 === n2) return { text: t2.replace(/\s#.*$/, "").trimEnd(), tags: null };
        n2 = n2.replace(Pn, "}"), n2 = n2.split(",").map((e3) => e3.trim());
        const r2 = n2[n2.length - 1];
        return n2[n2.length - 1] = r2.replace(/\}$/, ""), n2 = n2.map((e3) => e3.split("|").map((e4) => e4.trim())), n2 = n2.filter((e3) => e3.some((e4) => "" !== e4)), { text: t2, tags: n2 };
      }, jn = function(e2) {
        const t2 = e2.map((e3) => e3.join("|"));
        return An(`{${t2.join(",")}}`);
      };
      var Cn = { lib: { fromSpec: function(e2) {
        return this(e2.split("\n").filter((e3) => e3.trim() && !/^\s*#/.test(e3)).map((e3) => $n(e3).text).join("\n"));
      }, testSpec: function(e2, t2 = true, n2 = false) {
        const r2 = this, o2 = r2.world(), a2 = {}, s2 = o2.model.one.tagSet;
        Object.keys(s2).forEach((e3) => {
          s2[e3].alias && (a2[s2[e3].alias] = e3);
        });
        const i3 = e2.split("\n").filter((e3) => e3.trim() && !/^\s*#/.test(e3)).map((e3) => {
          const { text: o3, tags: s3 } = $n(e3);
          if (null === s3) return false !== t2 && console.log(`${kn("\u2713")} ${kn(An(o3))}`), o3;
          const i4 = r2(o3), l2 = (function(e4, t3) {
            return e4.map((e5) => (e5 = e5.map((e6) => "#" + (t3[e6] || e6))).length > 1 ? `(${e5.join(" && ")})` : e5[0]).join(" ");
          })(s3, a2), u2 = i4.has(l2);
          if (false !== t2) if (true === u2) console.log(`${kn("\u2713")} ${kn(An(o3))} ${jn(s3)}`);
          else {
            const e4 = l2.split(" ");
            let t3 = "";
            const n3 = i4.terms().find((t4, n4) => !t4.has(e4[n4]));
            if (n3.found) {
              t3 = `'${n3.text("normal")}'`;
              const e5 = n3.out("best-tag");
              e5 && (t3 += ` = ${e5}`);
            }
            console.log(`${Nn("\u2717")} ${o3} ${jn(s3)} - ${Nn(t3)}`);
          }
          if (false === u2 && true === n2) throw new Error(`\u274C ${o3} ${jn(s3)}`);
          return u2 ? null : o3;
        }).filter(Boolean).join("\n");
        return r2(i3);
      } }, api: function(e2) {
        Object.assign(e2.prototype, gn);
      }, methods: { one: { hash: rn, debug: wn } } };
      const xn = function(e2, t2) {
        if (e2[0] !== t2[0]) return false;
        const [, n2, r2] = e2, [, o2, a2] = t2;
        return n2 <= o2 && r2 > o2 || o2 <= n2 && a2 > n2;
      }, Gn = function(e2) {
        const t2 = {};
        return e2.forEach((e3) => {
          var _a3;
          t2[_a3 = e3[0]] || (t2[_a3] = []), t2[e3[0]].push(e3);
        }), t2;
      }, Hn = function(e2, t2) {
        const n2 = Gn(t2), r2 = [];
        return e2.forEach((e3) => {
          const [t3] = e3;
          let o2 = n2[t3] || [];
          if (o2 = o2.filter((t4) => (function(e4, t5) {
            return e4[1] <= t5[1] && t5[2] <= e4[2];
          })(e3, t4)), 0 === o2.length) return void r2.push({ passthrough: e3 });
          o2 = o2.sort((e4, t4) => e4[1] - t4[1]);
          let a2 = e3;
          o2.forEach((e4, t4) => {
            const n3 = (function(e5, t5) {
              const [n4, r3] = e5, o3 = t5[1], a3 = t5[2], s2 = {};
              if (r3 < o3) {
                const t6 = o3 < e5[2] ? o3 : e5[2];
                s2.before = [n4, r3, t6];
              }
              return s2.match = t5, e5[2] > a3 && (s2.after = [n4, a3, e5[2]]), s2;
            })(a2, e4);
            o2[t4 + 1] ? (r2.push({ before: n3.before, match: n3.match }), n3.after && (a2 = n3.after)) : r2.push(n3);
          });
        }), r2;
      };
      var On = { one: { termList: function(e2) {
        const t2 = [];
        for (let n2 = 0; n2 < e2.length; n2 += 1) for (let r2 = 0; r2 < e2[n2].length; r2 += 1) t2.push(e2[n2][r2]);
        return t2;
      }, getDoc: function(e2, t2) {
        let n2 = [];
        return e2.forEach((r2, o2) => {
          if (!r2) return;
          let [a2, s2, i3, l2, u2] = r2, c2 = t2[a2] || [];
          if (void 0 === s2 && (s2 = 0), void 0 === i3 && (i3 = c2.length), !l2 || c2[s2] && c2[s2].id === l2) c2 = c2.slice(s2, i3);
          else {
            const n3 = (function(e3, t3, n4) {
              for (let r3 = 0; r3 < 20; r3 += 1) {
                if (t3[n4 - r3]) {
                  const o3 = t3[n4 - r3].findIndex((t4) => t4.id === e3);
                  if (-1 !== o3) return [n4 - r3, o3];
                }
                if (t3[n4 + r3]) {
                  const o3 = t3[n4 + r3].findIndex((t4) => t4.id === e3);
                  if (-1 !== o3) return [n4 + r3, o3];
                }
              }
              return null;
            })(l2, t2, a2);
            if (null !== n3) {
              const r3 = i3 - s2;
              c2 = t2[n3[0]].slice(n3[1], n3[1] + r3);
              const a3 = c2[0] ? c2[0].id : null;
              e2[o2] = [n3[0], n3[1], n3[1] + r3, a3];
            }
          }
          0 !== c2.length && s2 !== i3 && (u2 && c2[c2.length - 1].id !== u2 && (c2 = (function(e3, t3) {
            const [n3, r3, , , o3] = e3, a3 = t3[n3], s3 = a3.findIndex((e4) => e4.id === o3);
            return -1 === s3 ? (e3[2] = t3[n3].length, e3[4] = a3.length > 0 ? a3[a3.length - 1].id : null) : e3[2] = s3, t3[n3].slice(r3, e3[2] + 1);
          })(r2, t2)), n2.push(c2));
        }), n2 = n2.filter((e3) => e3.length > 0), n2;
      }, pointer: { indexN: Gn, splitAll: Hn } } };
      const En = function(e2, t2) {
        const n2 = e2.concat(t2), r2 = Gn(n2);
        let o2 = [];
        return n2.forEach((e3) => {
          const [t3] = e3;
          if (1 === r2[t3].length) return void o2.push(e3);
          const n3 = r2[t3].filter((t4) => xn(e3, t4));
          n3.push(e3);
          const a2 = (function(e4) {
            let t4 = e4[0][1], n4 = e4[0][2];
            return e4.forEach((e5) => {
              e5[1] < t4 && (t4 = e5[1]), e5[2] > n4 && (n4 = e5[2]);
            }), [e4[0][0], t4, n4];
          })(n3);
          o2.push(a2);
        }), o2 = (function(e3) {
          const t3 = {};
          for (let n3 = 0; n3 < e3.length; n3 += 1) t3[e3[n3].join(",")] = e3[n3];
          return Object.values(t3);
        })(o2), o2;
      }, In = function(e2, t2) {
        const n2 = [];
        return Hn(e2, t2).forEach((e3) => {
          e3.passthrough && n2.push(e3.passthrough), e3.before && n2.push(e3.before), e3.after && n2.push(e3.after);
        }), n2;
      }, Fn = (e2, t2) => "string" == typeof e2 || Array.isArray(e2) ? t2.match(e2) : e2 || t2.none(), Vn = function(e2, t2) {
        return e2.map((e3) => {
          const [n2, r2] = e3;
          return t2[n2] && t2[n2][r2] && (e3[3] = t2[n2][r2].id), e3;
        });
      }, Dn = { union: function(e2) {
        e2 = Fn(e2, this);
        let t2 = En(this.fullPointer, e2.fullPointer);
        return t2 = Vn(t2, this.document), this.toView(t2);
      } };
      Dn.and = Dn.union, Dn.intersection = function(e2) {
        e2 = Fn(e2, this);
        let t2 = (function(e3, t3) {
          const n2 = Gn(t3), r2 = [];
          return e3.forEach((e4) => {
            let t4 = n2[e4[0]] || [];
            t4 = t4.filter((t5) => xn(e4, t5)), 0 !== t4.length && t4.forEach((t5) => {
              const n3 = (function(e5, t6) {
                const n4 = e5[1] < t6[1] ? t6[1] : e5[1], r3 = e5[2] > t6[2] ? t6[2] : e5[2];
                return n4 < r3 ? [e5[0], n4, r3] : null;
              })(e4, t5);
              n3 && r2.push(n3);
            });
          }), r2;
        })(this.fullPointer, e2.fullPointer);
        return t2 = Vn(t2, this.document), this.toView(t2);
      }, Dn.not = function(e2) {
        e2 = Fn(e2, this);
        let t2 = In(this.fullPointer, e2.fullPointer);
        return t2 = Vn(t2, this.document), this.toView(t2);
      }, Dn.difference = Dn.not, Dn.complement = function() {
        const e2 = this.all();
        let t2 = In(e2.fullPointer, this.fullPointer);
        return t2 = Vn(t2, this.document), this.toView(t2);
      }, Dn.settle = function() {
        let e2 = this.fullPointer;
        return e2.forEach((t2) => {
          e2 = En(e2, [t2]);
        }), e2 = Vn(e2, this.document), this.update(e2);
      };
      var Tn = { methods: On, api: function(e2) {
        Object.assign(e2.prototype, Dn);
      } };
      const zn = (e2) => Boolean(e2 && !e2.optional && !e2.negative && !e2.greedy && !e2.choices && !e2.anything && !e2.regex && !e2.method), Bn = (e2, t2) => zn(e2) && e2[t2] ? e2 : null, _n = function(e2) {
        return true === e2.optional || true === e2.negative ? null : e2.tag ? "#" + e2.tag : e2.word ? e2.word : e2.switch ? `%${e2.switch}%` : null;
      }, Sn = function(e2, t2) {
        return e2.some((e3) => !e3.optional && !e3.negative && (_n(e3) === t2 || "and" === e3.operator && e3.choices && e3.choices.some((e4) => Sn(e4, t2))));
      }, Mn = function(e2, t2, n2) {
        const r2 = /* @__PURE__ */ Object.create(null), o2 = /* @__PURE__ */ new Set(), a2 = Object.keys(t2).length;
        return e2.forEach((e3, s2) => {
          if (o2.has(e3)) return;
          o2.add(e3);
          let i3 = null, l2 = a2;
          for (let r3 = 0; r3 < e3.needs.length; r3 += 1) {
            const o3 = e3.needs[r3];
            (null === i3 || t2[o3].length < t2[i3].length) && (i3 = o3), l2 = Math.min(l2, n2[o3]);
          }
          void 0 !== e3.hook && (i3 = e3.hook);
          const u2 = [...new Set(e3.wants)].filter((e4) => n2[e4] < l2).sort((e4, t3) => n2[e4] - n2[t3]), c2 = null === i3 ? [...new Set(e3.wants)] : [i3], h2 = [...new Set(e3.needs)].filter((e4) => e4 !== i3), d2 = { rule: e3, order: s2, rank: l2, earlier: u2, needs: h2, single: 1 === c2.length };
          for (let e4 = 0; e4 < c2.length; e4 += 1) {
            const t3 = c2[e4];
            r2[t3] || (r2[t3] = []), r2[t3].push(d2);
          }
        }), r2;
      }, Kn = (e2, t2, n2, r2 = e2.needs) => {
        const o2 = n2.length;
        if (!(o2 >= e2.minWords)) return false;
        for (let e3 = 0; e3 < r2.length; e3 += 1) if (!t2.has(r2[e3])) return false;
        if (void 0 !== e2.ifNo) {
          for (let n3 = 0; n3 < e2.ifNo.length; n3 += 1) if (t2.has(e2.ifNo[n3])) return false;
        }
        if (e2.wants.length > 0) {
          let n3 = 0;
          for (let r3 = 0; r3 < e2.wants.length && !(t2.has(e2.wants[r3]) && (n3 += 1, n3 >= e2.minWant)); r3 += 1) ;
          if (!(n3 >= e2.minWant)) return false;
        }
        return !(o2 && e2.startTerm && !Ct(n2[0], e2.startTerm, 0, o2) || o2 && e2.endTerm && !Ct(n2[o2 - 1], e2.endTerm, o2 - 1, o2));
      }, Ln = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new Set(), Wn = (e2) => {
        if (!e2 || 0 === e2.length) return qn;
        let t2 = Ln.get(e2);
        return t2 || (t2 = new Set(e2), Ln.set(e2, t2)), t2;
      };
      var Jn = { buildNet: function(e2, t2) {
        e2 = (function(e3, t3) {
          const n3 = t3.methods.one.parseMatch;
          return e3.forEach((e4) => {
            if (e4.regs = n3(e4.match, {}, t3), e4.fixed = zt(e4.regs), e4.checkFirst = zn(e4.regs[0]), e4.startTerm = Bn(e4.regs[0], "start"), e4.endTerm = Bn(e4.regs[e4.regs.length - 1], "end"), "string" == typeof e4.ifNo && (e4.ifNo = [e4.ifNo]), e4.notIf && (e4.notIf = n3(e4.notIf, {}, t3)), e4.needs = (function(e5) {
              const t4 = [];
              return e5.forEach((e6) => {
                t4.push(_n(e6)), "and" === e6.operator && e6.choices && e6.choices.forEach((e7) => {
                  e7.forEach((e8) => {
                    t4.push(_n(e8));
                  });
                });
              }), t4.filter((e6) => e6);
            })(e4.regs), !(void 0 === e4.hook || "string" == typeof e4.hook && e4.needs.includes(e4.hook) && Sn(e4.regs, e4.hook))) throw new Error(`Invalid hook "${e4.hook}" for match "${e4.match}": use a required word, #Tag, or %Switch%.`);
            const { wants: r3, count: o3 } = (function(e5) {
              const t4 = [];
              let n4 = 0;
              return e5.forEach((e6) => {
                "or" !== e6.operator || e6.optional || e6.negative || (e6.fastOr && Array.from(e6.fastOr).forEach((e7) => {
                  t4.push(e7);
                }), e6.choices && e6.choices.forEach((e7) => {
                  e7.forEach((e8) => {
                    const n5 = _n(e8);
                    n5 && t4.push(n5);
                  });
                }), n4 += 1);
              }), { wants: t4, count: n4 };
            })(e4.regs);
            e4.wants = r3, e4.minWant = o3, e4.minWords = e4.regs.filter((e5) => !e5.optional).length, e4.minLength = e4.regs.filter((e5) => true !== e5.optional && true !== e5.negative).length;
          }), e3;
        })(e2, t2);
        const n2 = {};
        e2.forEach((e3) => {
          e3.needs.forEach((t3) => {
            n2[t3] = Array.isArray(n2[t3]) ? n2[t3] : [], n2[t3].push(e3);
          }), e3.wants.forEach((t3) => {
            n2[t3] = Array.isArray(n2[t3]) ? n2[t3] : [], n2[t3].push(e3);
          });
        });
        const r2 = /* @__PURE__ */ Object.create(null);
        Object.keys(n2).forEach((e3, t3) => {
          r2[e3] = t3;
          const o3 = /* @__PURE__ */ new Set();
          n2[e3] = n2[e3].filter((e4) => !o3.has(e4) && (o3.add(e4), true));
        });
        const o2 = e2.filter((e3) => 0 === e3.needs.length && 0 === e3.wants.length);
        return { hooks: n2, hookOrder: r2, index: Mn(e2, n2, r2), always: o2 };
      }, bulkMatch: function(e2, t2, n2, r2 = {}) {
        const o2 = (function(e3, t3, n3, r3, o3) {
          const a2 = [];
          for (let n4 = 0; n4 < e3.length; n4 += 1) {
            const s2 = [t3[n4]];
            for (let t4 = 0; t4 < e3[n4].length; t4 += 1) {
              const i3 = e3[n4][t4], l2 = r3.one.match(s2, i3);
              if (l2.ptrs.length > 0 && (l2.ptrs.forEach((e4) => {
                e4[0] = n4;
                const t5 = { ...i3, pointer: e4 };
                void 0 !== i3.unTag && (t5.unTag = i3.unTag), a2.push(t5);
              }), true === o3.matchOne)) return [a2[0]];
            }
          }
          return a2;
        })((function(e3, t3, n3) {
          const { hooks: r3, index: o3, always: a2 } = t3;
          let { hookOrder: s2 } = t3;
          s2 || (s2 = /* @__PURE__ */ Object.create(null), Object.keys(r3).forEach((e4, t4) => {
            s2[e4] = t4;
          }));
          const i3 = e3.map((e4, t4) => {
            if (o3) return (function(e5, t5, n4, r4) {
              const o4 = [], a4 = /* @__PURE__ */ new Set();
              return e5.forEach((s3) => {
                const i5 = t5[s3];
                if (Array.isArray(i5)) for (let t6 = 0; t6 < i5.length; t6 += 1) {
                  const s4 = i5[t6];
                  if (true !== s4.single) {
                    if (a4.has(s4)) continue;
                    a4.add(s4);
                  }
                  if (!Kn(s4.rule, e5, r4, s4.needs)) continue;
                  let l3 = s4.rank;
                  for (let t7 = 0; t7 < s4.earlier.length; t7 += 1) {
                    const r5 = s4.earlier[t7];
                    if (e5.has(r5)) {
                      l3 = n4[r5];
                      break;
                    }
                  }
                  l3 === s4.rank ? o4.push(s4) : o4.push({ rule: s4.rule, rank: l3, order: s4.order });
                }
              }), o4.sort((e6, t6) => e6.rank - t6.rank || e6.order - t6.order), o4.map((e6) => e6.rule);
            })(e4, o3, s2, n3[t4]);
            const a3 = [];
            e4.forEach((e5) => {
              "number" == typeof s2[e5] && a3.push(e5);
            }), a3.sort((e5, t5) => s2[e5] - s2[t5]);
            const i4 = [], l2 = /* @__PURE__ */ new Set();
            for (let o4 = 0; o4 < a3.length; o4 += 1) {
              const s3 = r3[a3[o4]];
              for (let r4 = 0; r4 < s3.length; r4 += 1) {
                const o5 = s3[r4];
                l2.has(o5) || (l2.add(o5), Kn(o5, e4, n3[t4]) && i4.push(o5));
              }
            }
            return i4;
          });
          return i3.forEach((e4, t4) => {
            const r4 = n3[t4].length;
            for (let t5 = 0; t5 < a2.length; t5 += 1) r4 >= a2[t5].minWords && e4.push(a2[t5]);
          }), i3;
        })(n2.one.cacheDoc(e2), t2, e2), e2, 0, n2, r2);
        return o2;
      }, bulkTagger: function(e2, t2, n2) {
        const { model: r2, methods: o2 } = n2, { getDoc: a2, setTag: s2, unTag: i3 } = o2.one, l2 = o2.two.looksPlural;
        return 0 === e2.length ? e2 : (c.tags && console.log(`

  \x1B[32m\u2192 ${e2.length} post-tagger:\x1B[0m`), e2.map((e3) => {
          if (!e3.tag && !e3.chunk && !e3.unTag) return;
          const o3 = e3.reason || e3.match, u2 = a2([e3.pointer], t2)[0];
          let c2;
          if (true === e3.safe) {
            if (false === (function(e4, t3, n3) {
              const r3 = n3.one.tagSet;
              if (!Object.hasOwn(r3, t3)) return true;
              const o4 = Wn(r3[t3].not);
              if (0 === o4.size) return true;
              for (let t4 = 0; t4 < e4.length; t4 += 1) {
                const n4 = e4[t4];
                for (const e5 of n4.tags) if (o4.has(e5)) return false;
              }
              return true;
            })(u2, e3.tag, r2)) return;
            if ("-" === u2[u2.length - 1].post) return;
            "string" == typeof e3.tag && Object.hasOwn(r2.one.tagSet, e3.tag) && (c2 = r2.one.tagSet[e3.tag]);
          }
          if (void 0 !== e3.tag) {
            if (s2(u2, e3.tag, n2, e3.safe, `[post] '${o3}'`, c2), "Noun" === e3.tag && l2) {
              const t3 = u2[u2.length - 1];
              l2(t3.text) ? s2([t3], "Plural", n2, e3.safe, "quick-plural") : s2([t3], "Singular", n2, e3.safe, "quick-singular");
            }
            true === e3.freeze && u2.forEach((e4) => e4.frozen = true);
          }
          void 0 !== e3.unTag && i3(u2, e3.unTag, n2, e3.safe, o3), e3.chunk && u2.forEach((t3) => t3.chunk = e3.chunk);
        }));
      } }, Un = { lib: { buildNet: function(e2) {
        const t2 = this.methods().one.buildNet(e2, this.world());
        return t2.isNet = true, t2;
      } }, api: function(e2) {
        e2.prototype.sweep = function(e3, t2 = {}) {
          const { world: n2, docs: r2 } = this, { methods: o2 } = n2;
          let a2 = o2.one.bulkMatch(r2, e3, this.methods, t2);
          false !== t2.tagger && o2.one.bulkTagger(a2, r2, this.world), a2 = a2.map((e4) => {
            const t3 = e4.pointer, n3 = r2[t3[0]][t3[1]], o3 = t3[2] - t3[1];
            return n3.index && (e4.pointer = [n3.index[0], n3.index[1], t3[1] + o3]), e4;
          });
          const s2 = a2.map((e4) => e4.pointer);
          return a2 = a2.map((e4) => (e4.view = this.update([e4.pointer]), delete e4.regs, delete e4.needs, delete e4.pointer, delete e4._expanded, e4)), { view: this.update(s2), found: a2 };
        };
      }, methods: { one: Jn } };
      const Rn = / /, Qn = function(e2, t2) {
        "Noun" === t2 && (e2.chunk = t2), "Verb" === t2 && (e2.chunk = t2);
      }, Zn = function(e2, t2, n2, r2, o2) {
        if (true === e2.tags.has(t2)) return null;
        if ("." === t2) return null;
        true === e2.frozen && (r2 = true);
        const a2 = n2[t2];
        if (a2) {
          if (a2 !== o2 && a2.not && a2.not.length > 0) {
            const t3 = Wn(a2.not);
            for (const n3 of e2.tags) if (t3.has(n3)) {
              if (true === r2) return null;
              e2.tags.delete(n3);
            }
          }
          if (a2.parents && a2.parents.length > 0) for (let t3 = 0; t3 < a2.parents.length; t3 += 1) e2.tags.add(a2.parents[t3]), Qn(e2, a2.parents[t3]);
        }
        return e2.tags.add(t2), e2.dirty = true, Qn(e2, t2), true;
      }, Yn = function(e2, t2, n2 = {}, r2, o2, a2) {
        const s2 = n2.model.one.tagSet || {};
        if (t2) if (c.tags && ((e3, t3, n3 = "") => {
          const r3 = e3.map((e4) => e4.text || "[" + e4.implicit + "]").join(" ");
          var o3;
          "string" != typeof t3 && t3.length > 2 && (t3 = t3.slice(0, 2).join(", #") + " +"), t3 = "string" != typeof t3 ? t3.join(", #") : t3, console.log(` ${(o3 = r3, "\x1B[33m\x1B[3m" + o3 + "\x1B[0m").padEnd(24)} \x1B[32m\u2192\x1B[0m #${t3.padEnd(22)}  ${((e4) => "\x1B[3m" + e4 + "\x1B[0m")(n3)}`);
        })(e2, t2, o2), true !== Array.isArray(t2)) if ("string" == typeof t2) if (t2 = t2.trim(), Rn.test(t2)) !(function(e3, t3, n3, r3) {
          const o3 = t3.split(Rn);
          e3.forEach((e4, t4) => {
            let a3 = o3[t4];
            a3 && (a3 = a3.replace(/^#/, ""), Zn(e4, a3, n3, r3));
          });
        })(e2, t2, s2, r2);
        else {
          t2 = t2.replace(/^#/, "");
          for (let n3 = 0; n3 < e2.length; n3 += 1) Zn(e2[n3], t2, s2, r2, a2);
        }
        else console.warn(`compromise: Invalid tag '${t2}'`);
        else t2.forEach((t3) => Yn(e2, t3, n2, r2));
      }, Xn = function(e2) {
        return e2.children = e2.children || [], e2._cache = e2._cache || {}, e2.props = e2.props || {}, e2._cache.parents = e2._cache.parents || [], e2._cache.children = e2._cache.children || [], e2;
      }, er = /^[ \t]*(#|\/\/)/, tr = (e2) => {
        const t2 = /* @__PURE__ */ new Map(), n2 = e2.map((e3) => [e3, false]);
        for (; n2.length > 0; ) {
          const [e3, r2] = n2.pop();
          if (r2) t2.set(e3, 2);
          else {
            if (1 === t2.get(e3)) throw new Error("[Grad] - cyclic input");
            if (!t2.has(e3)) {
              t2.set(e3, 1), n2.push([e3, true]);
              for (const t3 of e3.children || []) n2.push([t3, false]);
            }
          }
        }
        return t2.keys();
      }, nr = (e2) => e2 && "object" == typeof e2 && !Array.isArray(e2), rr = Array.isArray, or = (e2) => e2 instanceof Set, ar = (e2) => (e2 = e2 || "").trim(), sr = (e2, t2, n2 = true) => {
        const r2 = n2 ? [] : null, o2 = [e2];
        for (; o2.length > 0; ) {
          const e3 = o2.pop();
          if (n2 && r2.push(e3), e3.children) for (let n3 = e3.children.length - 1; n3 >= 0; n3 -= 1) {
            const r3 = e3.children[n3];
            t2 && t2(e3, r3), o2.push(r3);
          }
        }
        return r2;
      }, ir = "\x1B[0m", lr = function(e2, t2) {
        let n2 = "-> ";
        t2 && (n2 = "\x1B[2m\u2192 " + ir);
        let r2 = "";
        return sr(e2).forEach((e3, o2) => {
          let a2 = e3.id || "";
          if (t2 && (a2 = "\x1B[31m" + a2 + ir), 0 === o2 && !e3.id) return;
          const s2 = e3._cache.parents.length;
          r2 += "    ".repeat(s2) + n2 + a2 + "\n";
        }), r2;
      }, ur = function(e2) {
        let t2 = sr(e2);
        t2 = t2.map((e3, t3) => {
          const { children: n3, ...r2 } = e3, o2 = r2._cache.parents;
          return r2.parent = t3 > 0 && o2.length > 0 ? o2[o2.length - 1] : null, r2;
        });
        const n2 = t2[0];
        return n2 && !n2.id && 0 === Object.keys(n2.props).length && t2.shift(), t2;
      }, cr = { text: lr, txt: lr, array: ur, flat: ur }, hr = function(e2, t2) {
        return "nested" === t2 || "json" === t2 ? e2 : "debug" === t2 ? (console.log(lr(e2, true)), null) : cr.hasOwnProperty(t2) ? cr[t2](e2) : e2;
      }, dr = (e2) => {
        sr(e2, (e3, t2) => {
          e3.id && (e3._cache.parents = e3._cache.parents || [], t2._cache.parents = e3._cache.parents.concat([e3.id]));
        }, false);
      }, mr = (e2) => or(e2) ? "set" : rr(e2) ? "array" : nr(e2) ? "object" : "scalar";
      class j {
        constructor(e2 = Xn({})) {
          Object.defineProperty(this, "json", { enumerable: false, value: e2, writable: true });
        }
        get children() {
          return this.json.children;
        }
        get id() {
          return this.json.id;
        }
        get found() {
          return Boolean(this.json.id || this.json.children.length > 0);
        }
        props(e2 = {}) {
          const t2 = this.json.props || {};
          return "string" == typeof e2 && (e2 = { [e2]: true }), this.json.props = Object.assign(t2, e2), this;
        }
        get(e2) {
          e2 = ar(e2);
          const t2 = ((e3, t3) => {
            const n2 = ((e4) => "string" != typeof e4 ? e4 : (e4 = e4.replace(/^\//, "")).split(/\//))(t3 = t3 || "");
            for (let t4 = 0; t4 < n2.length; t4 += 1) {
              const r2 = e3.children.find((e4) => e4.id === n2[t4]);
              if (!r2) return null;
              e3 = r2;
            }
            return e3;
          })(this.json, e2) || Xn({});
          return new j(t2);
        }
        add(e2, t2 = {}) {
          if (rr(e2)) return e2.forEach((e3) => this.add(ar(e3), t2)), this;
          e2 = ar(e2);
          const n2 = Xn({ id: e2, props: { ...t2 } });
          return this.json.children.push(n2), new j(n2);
        }
        remove(e2) {
          return e2 = ar(e2), this.json.children = this.json.children.filter((t2) => t2.id !== e2), this;
        }
        nodes() {
          return sr(this.json).map((e2) => {
            const { children: t2, ...n2 } = e2;
            return n2;
          });
        }
        cache() {
          return ((e2) => {
            const t2 = sr(e2), n2 = /* @__PURE__ */ new Map();
            t2.forEach((e3) => {
              e3._cache.parents = [], e3._cache.children = [], e3.id && n2.set(e3.id, e3);
            }), dr(e2), t2.forEach((e3) => {
              e3._cache.parents.forEach((t3) => {
                n2.has(t3) && n2.get(t3)._cache.children.push(e3.id);
              });
            }), e2._cache.children = [...n2.keys()];
          })(this.json), this;
        }
        list() {
          return sr(this.json);
        }
        fillDown() {
          return e2 = this.json, sr(e2, (e3, t2) => {
            t2.props = ((e4, t3) => (Object.keys(t3).forEach((n2) => {
              if (void 0 === e4[n2] || mr(e4[n2]) === mr(t3[n2])) {
                if (or(t3[n2])) {
                  const r2 = e4[n2] || /* @__PURE__ */ new Set();
                  return void (e4[n2] = /* @__PURE__ */ new Set([...r2, ...t3[n2]]));
                }
                if (nr(t3[n2])) {
                  const r2 = e4[n2] || {};
                  return void (e4[n2] = Object.assign({}, t3[n2], r2));
                }
                rr(t3[n2]) ? e4[n2] = t3[n2].concat(e4[n2] || []) : void 0 === e4[n2] && (e4[n2] = t3[n2]);
              }
            }), e4))(t2.props, e3.props);
          }, false), this;
          var e2;
        }
        depth() {
          let e2 = this.id ? 1 : 0;
          const t2 = /* @__PURE__ */ new Map([[this.json, e2]]);
          return sr(this.json, (n2, r2) => {
            const o2 = t2.get(n2) + 1;
            t2.set(r2, o2), e2 = Math.max(e2, o2);
          }, false), e2;
        }
        out(e2) {
          return dr(this.json), hr(this.json, e2);
        }
        debug() {
          return dr(this.json), hr(this.json, "debug"), this;
        }
      }
      const pr = { Noun: "blue", Verb: "green", Negative: "green", Date: "red", Value: "red", Adjective: "magenta", Connector: "cyan", Determiner: "cyan", Hyphenated: "cyan", Adverb: "cyan" }, fr = function(e2) {
        if (Object.hasOwn(pr, e2.id)) return pr[e2.id];
        if (Object.hasOwn(pr, e2.is)) return pr[e2.is];
        const t2 = e2._cache.parents.find((e3) => pr[e3]);
        return pr[t2];
      }, gr = function(e2) {
        return e2 ? "string" == typeof e2 ? [e2] : e2.slice() : [];
      };
      var br = { one: { setTag: Yn, unTag: function(e2, t2, n2) {
        t2 = t2.trim().replace(/^#/, "");
        const r2 = Wn(n2[t2]?.children);
        for (let n3 = 0; n3 < e2.length; n3 += 1) {
          const o2 = e2[n3];
          if (true !== o2.frozen) if ("*" !== t2) {
            if (r2.size > 0) for (const e3 of o2.tags) r2.has(e3) && o2.tags.delete(e3);
            o2.tags.delete(t2);
          } else o2.tags.clear();
        }
      }, addTags: function(e2, t2) {
        e2 = Object.fromEntries(Object.entries(e2).map(([e3, t3]) => [e3, { ...t3 }])), Object.keys(t2).length > 0 && (e2 = (function(e3) {
          return Object.keys(e3).forEach((t3) => {
            e3[t3] = { ...e3[t3] }, e3[t3].novel = true;
          }), e3;
        })(e2)), e2 = (function(e3, t3) {
          return e3 = Object.fromEntries(Object.entries({ ...t3, ...e3 }).map(([e4, t4]) => [e4, { ...t4 }])), e3 = (function(e4) {
            return Object.keys(e4).forEach((t4) => {
              e4[t4].isA && (e4[t4].is = e4[t4].isA), e4[t4].notA && (e4[t4].not = e4[t4].notA), e4[t4].is && "string" == typeof e4[t4].is && (Object.hasOwn(e4, e4[t4].is) || (e4[e4[t4].is] = {})), gr(e4[t4].also).forEach((t5) => {
                Object.hasOwn(e4, t5) || (e4[t5] = {});
              }), gr(e4[t4].not).forEach((t5) => {
                Object.hasOwn(e4, t5) || (e4[t5] = {});
              });
            }), e4;
          })(e3), Object.keys(e3).forEach((t4) => {
            e3[t4].children = gr(e3[t4].children), e3[t4].not = gr(e3[t4].not), e3[t4].also && (e3[t4].also = gr(e3[t4].also));
          }), Object.keys(e3).forEach((t4) => {
            (e3[t4].not || []).forEach((n3) => {
              e3[n3] && e3[n3].not && !e3[n3].not.includes(t4) && e3[n3].not.push(t4);
            });
          }), e3;
        })(e2, t2);
        const n2 = (function(e3) {
          const t3 = {};
          e3.forEach((e4) => {
            const { not: n4, also: r3, is: o3, novel: a3 } = e4.props;
            let s2 = e4._cache.parents;
            r3 && (s2 = s2.concat(r3)), t3[e4.id] = { is: o3, not: n4, novel: a3, also: r3, parents: s2, children: [], color: fr(e4), alias: e4.alias };
          });
          const n3 = /* @__PURE__ */ new Set(), r2 = /* @__PURE__ */ new Set(), o2 = function(e4) {
            if (n3.has(e4)) return t3[e4].parents;
            if (r2.has(e4)) throw new Error(`compromise: cyclic tag inheritance at '${e4}'`);
            r2.add(e4);
            const a3 = /* @__PURE__ */ new Set();
            return t3[e4].parents.forEach((e5) => {
              t3[e5] && o2(e5).forEach((e6) => a3.add(e6)), a3.add(e5);
            }), t3[e4].parents = Array.from(a3), r2.delete(e4), n3.add(e4), t3[e4].parents;
          };
          Object.keys(t3).forEach((e4) => o2(e4)), Object.keys(t3).forEach((e4) => {
            t3[e4].parents.forEach((n4) => {
              t3[n4] && t3[n4].children.push(e4);
            });
          });
          const a2 = {};
          return Object.keys(t3).forEach((e4) => {
            a2[e4] = t3[e4].not;
          }), Object.keys(t3).forEach((e4) => {
            const n4 = new Set(a2[e4]);
            t3[e4].parents.forEach((e5) => {
              for (const t4 of a2[e5] || []) n4.add(t4);
            }), Array.from(n4).forEach((e5) => {
              t3[e5] && t3[e5].children.forEach((e6) => n4.add(e6));
            }), t3[e4].not = Array.from(n4), Wn(t3[e4].not), Wn(t3[e4].children);
            const r3 = [e4, ...t3[e4].parents].filter((e5) => n4.has(e5));
            if (r3.length > 0) {
              const t4 = r3.map((e5) => `#${e5}`).join(", ");
              console.warn(`compromise: contradictory tag '#${e4}' requires and excludes: ${t4}`);
            }
          }), t3;
        })((function(e3) {
          const t3 = Object.keys(e3).map((t4) => {
            const n4 = e3[t4], r2 = { not: new Set(n4.not), also: n4.also, is: n4.is, novel: n4.novel };
            return { id: t4, parent: n4.is, props: r2, children: [], alias: n4.alias };
          }), n3 = (function(e4) {
            const t4 = (function(e5 = []) {
              return "string" == typeof e5 ? (function(e6) {
                const t5 = e6.split(/\r?\n/), n4 = [];
                t5.forEach((e7) => {
                  if (!e7.trim() || er.test(e7)) return;
                  const t6 = ((e8) => {
                    const t7 = /^( {2}|\t)/;
                    let n5 = 0;
                    for (; t7.test(e8); ) e8 = e8.replace(t7, ""), n5 += 1;
                    return n5;
                  })(e7), r3 = (function(e8) {
                    const t7 = e8.trim().split(/->/);
                    let n5 = [];
                    t7.forEach((e9) => {
                      n5 = n5.concat((function(e10) {
                        if (!(e10 = e10.trim())) return null;
                        if (/^\[/.test(e10) && /\]$/.test(e10)) {
                          let t8 = (e10 = (e10 = e10.replace(/^\[/, "")).replace(/\]$/, "")).split(/,/);
                          return t8 = t8.map((e11) => e11.trim()).filter(Boolean), t8 = t8.map((e11) => Xn({ id: e11 })), t8;
                        }
                        return [Xn({ id: e10 })];
                      })(e9));
                    }), n5 = n5.filter(Boolean);
                    let r4 = n5[0];
                    for (let e9 = 1; e9 < n5.length; e9 += 1) r4.children.push(n5[e9]), r4 = n5[e9];
                    return n5[0];
                  })(e7);
                  r3 && n4.push({ indent: t6, node: r3 });
                });
                const r2 = n4.reduce((e7, t6) => Math.min(e7, t6.indent), 1 / 0);
                n4.forEach((e7) => {
                  e7.indent -= r2;
                });
                let o2 = (function(e7) {
                  const t6 = { children: [] };
                  return e7.forEach((n5, r3) => {
                    if (0 === n5.indent) t6.children = t6.children.concat(n5.node);
                    else if (e7[r3 - 1]) {
                      const t7 = (function(e8, t8) {
                        const n6 = e8[t8].indent;
                        for (; t8 >= 0; t8 -= 1) if (e8[t8].indent < n6) return e8[t8];
                        return e8[0];
                      })(e7, r3);
                      t7.node.children.push(n5.node);
                    }
                  }), t6;
                })(n4);
                return o2 = Xn(o2), o2;
              })(e5) : rr(e5) ? (function(e6) {
                const t5 = /* @__PURE__ */ new Map();
                (e6 = e6.map((e7) => Xn({ ...e7, children: [] }))).forEach((e7) => {
                  t5.set(e7.id, e7);
                });
                const n4 = Xn({});
                return e6.forEach((e7) => {
                  if (e7.parent) if (t5.has(e7.parent)) {
                    const n5 = t5.get(e7.parent);
                    delete e7.parent, n5.children.push(e7);
                  } else console.warn(`[Grad] - missing node '${e7.parent}'`);
                  else n4.children.push(e7);
                }), tr(e6), n4;
              })(e5) : ((e6) => {
                for (const t5 of tr([e6])) Xn(t5);
                return e6;
              })(e5);
            })(e4);
            return new j(t4);
          })(t3).cache().fillDown();
          return n3.out("array");
        })(e2));
        return n2;
      }, canBe: function(e2, t2, n2) {
        if (!Object.hasOwn(n2, t2)) return true;
        const r2 = Wn(n2[t2].not);
        if (0 === r2.size) return true;
        for (const t3 of e2.tags) if (r2.has(t3)) return false;
        return true;
      } } };
      const vr = { tag: function(e2, t2 = "", n2) {
        if (!this.found || !e2) return this;
        const r2 = this.termList();
        if (0 === r2.length) return this;
        const { methods: o2, verbose: a2, world: s2 } = this;
        return true === a2 && console.log(" +  ", e2, t2 || ""), Array.isArray(e2) ? e2.forEach((e3) => o2.one.setTag(r2, e3, s2, n2, t2)) : o2.one.setTag(r2, e2, s2, n2, t2), this.uncache(), this;
      }, tagSafe: function(e2, t2 = "") {
        return this.tag(e2, t2, true);
      }, unTag: function(e2, t2) {
        if (!this.found || !e2) return this;
        const n2 = this.termList();
        if (0 === n2.length) return this;
        const { methods: r2, verbose: o2, model: a2 } = this;
        true === o2 && console.log(" -  ", e2, t2 || "");
        const s2 = a2.one.tagSet;
        return Array.isArray(e2) ? e2.forEach((e3) => r2.one.unTag(n2, e3, s2)) : r2.one.unTag(n2, e2, s2), this.uncache(), this;
      }, canBe: function(e2) {
        e2 = e2.replace(/^#/, "");
        const t2 = this.model.one.tagSet, n2 = this.methods.one.canBe, r2 = [];
        this.document.forEach((o3, a2) => {
          o3.forEach((o4, s2) => {
            n2(o4, e2, t2) || r2.push([a2, s2, s2 + 1]);
          });
        });
        const o2 = this.update(r2);
        return this.difference(o2);
      } };
      const wr = /* @__PURE__ */ new Set(["Auxiliary", "Possessive"]);
      var yr = { model: { one: { tagSet: {} } }, compute: { tagRank: function(e2) {
        const { document: t2, world: n2 } = e2, r2 = n2.model.one.tagSet;
        t2.forEach((e3) => {
          e3.forEach((e4) => {
            const t3 = Array.from(e4.tags);
            e4.tagRank = (function(e5, t4) {
              return e5 = e5.sort((e6, n3) => {
                if (wr.has(e6) || !Object.hasOwn(t4, n3)) return 1;
                if (wr.has(n3) || !Object.hasOwn(t4, e6)) return -1;
                let r3 = t4[e6].children || [];
                const o2 = r3.length;
                return r3 = t4[n3].children || [], o2 - r3.length;
              }), e5;
            })(t3, r2);
          });
        });
      } }, methods: br, api: function(e2) {
        Object.assign(e2.prototype, vr);
      }, lib: { addTags: function(e2) {
        const { model: t2, methods: n2 } = this.world(), r2 = t2.one.tagSet, o2 = (0, n2.one.addTags)(e2, r2);
        return t2.one.tagSet = o2, this;
      } } };
      const Pr = new Set(".!?\u203D\u2E18\u203C\u2047\u2048\u2049\u0964\u0965\u061F\u06D4\u0589\u1362\u1367\u104B\u17D4\u3002"), kr = new Set("\u3002\uFF01\uFF1F\uFF61"), Nr = new Set("\u300C\u300E\uFF08\u3010\u3014\u300A\u3008\u201C"), Ar = new Set("\u300D\u300F\uFF09\u3011\u3015\u300B\u3009\u201D"), $r = /\s/, jr = /^[.!?‽⸘‼\u2047-\u2049।॥؟۔։።፧။។。]+\s$/, Cr = /^(?:[.!?‽⸘‼\u2047-\u2049।॥؟۔։።፧။។。！？｡]+\s|[。！？｡]+[」』）】〕》〉”]*)$/, xr = /((?:\r?\n|\r)+)/, Gr = /[\p{L}\p{N}\p{So}]/u, Hr = /\S/, Or = function(e2) {
        return Boolean(/\n$/.test(e2));
      }, Er = { '"': '"', "\uFF02": "\uFF02", "\u201C": "\u201D", "\u201F": "\u201D", "\u201E": "\u201D", "\u2E42": "\u201D", "\u201A": "\u2019", "\xAB": "\xBB", "\u2039": "\u203A", "\u2035": "\u2032", "\u2036": "\u2033", "\u2037": "\u2034", "\u301D": "\u301E", "\u301F": "\u301E", "\u300C": "\u300D", "\u300E": "\u300F" }, Ir = RegExp("[" + Object.keys(Er).join("") + "]", "g"), Fr = RegExp("[" + Object.values(Er).join("") + "]", "g"), Vr = function(e2) {
        if (!e2) return false;
        const t2 = e2.match(Fr);
        return null !== t2 && 1 === t2.length;
      }, Dr = /[(\uFF08]/g, Tr = /[)\uFF09]/g, zr = /\S/, Br = /^\s+/, _r = /^[\w.!#$%&'*+/=?^`{|}~-]+@(?:[\w-]+\.)+[a-z]{2,}$/i, Sr = /^(?:https?:(?:\/\/)?|www\.)(?:[a-z0-9-]+\.)+[a-z]{2,}(?::[0-9]+)?(?:[/?#]\S*)?$/i, Mr = /^(?:[a-z0-9-]+\.)+(?:com|net|gov|org|ly|edu|info|biz|dev|ru|jp|de|in|uk|br|io|ai)(?::[0-9]+)?(?:[/?#]\S*)?$/i, Kr = function(e2, t2) {
        const n2 = e2.split(/[-–—]/);
        if (n2.length <= 1) return false;
        if ((function(e3) {
          if (!e3.includes(".")) return false;
          let t3 = 0, n3 = e3.length;
          for (; t3 < n3 && /[\s("'“‘<]/.test(e3[t3]); ) t3++;
          for (; n3 > t3 && /[\s).,!?:;"'”’>]/.test(e3[n3 - 1]); ) n3--;
          const r3 = e3.slice(t3, n3);
          return _r.test(r3) || Sr.test(r3) || Mr.test(r3);
        })(e2)) return false;
        const { prefixes: r2, suffixes: o2 } = t2.one;
        return (1 !== n2[0].length || !/[a-z]/i.test(n2[0])) && (!Object.hasOwn(r2, n2[0]) && (n2[1] = n2[1].trim().replace(/[.?!]$/, ""), !Object.hasOwn(o2, n2[1]) && (true === /^([a-z\u00C0-\u00FF`"'/]+)[-–—]([a-z0-9\u00C0-\u00FF].*)/i.test(e2) || true === /^[('"]?([0-9]{1,4})[-–—]([a-z\u00C0-\u00FF`"'/-]+[)'"]?$)/i.test(e2))));
      }, Lr = function(e2) {
        const t2 = [], n2 = e2.split(/[-–—]/);
        let r2 = "-";
        const o2 = e2.match(/[-–—]/);
        o2 && o2[0] && (r2 = o2);
        for (let e3 = 0; e3 < n2.length; e3++) e3 === n2.length - 1 ? t2.push(n2[e3]) : t2.push(n2[e3] + r2);
        return t2;
      }, qr = /\p{L} ?\/ ?\p{L}+$/u, Wr = /\S/, Jr = /^[!?.]+$/, Ur = /(\S+)/;
      let Rr = [".", "?", "!", ":", ";", "-", "\u2013", "\u2014", "--", "...", "(", ")", "[", "]", '"', "'", "`", "\xAB", "\xBB", "*", "\u2022"];
      Rr = Rr.reduce((e2, t2) => (e2[t2] = true, e2), {});
      const Qr = /\p{Letter}/u, Zr = /[\p{Number}\p{Currency_Symbol}]/u, Yr = /^[a-z]\.([a-z]\.)+/i, Xr = /[sn]['’]$/, eo = /^[(+\-]?\d+(th|st|nd|rd)?[)+\-]?$/, to = (e2, t2) => {
        let n2 = e2.length;
        for (; n2 > 0 && t2.test(e2[n2 - 1]); ) n2--;
        return e2.slice(0, n2);
      }, no = /^([A-Z]\.)+[A-Z]?,?$/, ro = /^[A-Z]\.,?$/, oo = /^[A-Z]{2,}('s|,)?$/, ao = /^([a-z]\.)+[a-z]\.?$/, so = function(e2, t2) {
        const n2 = t2.methods.one.killUnicode;
        let r2 = e2.text || "";
        r2 = (function(e3) {
          e3 || (e3 = "");
          const t3 = e3 = (e3 = e3.toLowerCase()).trim();
          return e3 = (e3 = (e3 = to(e3, /[,;.!?]/)).replaceAll("\u2026", "...")).replaceAll("\u2013", "-"), false === /^[:;]/.test(e3) && (e3 = (e3 = to(e3, /[",.!:;?)]/)).replace(/^['"(]+/g, "")), "" === (e3 = (e3 = e3.replace(/[\u200B-\u200D\uFEFF]/g, "")).trim()) && (e3 = t3), e3.replace(/([0-9]),([0-9])/g, "$1$2");
        })(r2), r2 = n2(r2, t2), r2 = (function(e3) {
          return (function(e4) {
            return true === no.test(e4) || true === ao.test(e4) || true === ro.test(e4) || true === oo.test(e4);
          })(e3) && (e3 = e3.replace(/\./g, "")), e3;
        })(r2), e2.normal = r2;
      }, io = /[ .][A-Z]\.? *$/i, lo = /(?:\u2026|\.{2}) *$/, uo = /\p{L}/u, co = /\. *$/, ho = /^[A-Z]\. $/;
      var mo = { one: { killUnicode: function(e2, t2) {
        const n2 = t2.model.one.unicode || {};
        e2 || (e2 = "");
        const r2 = e2.split("");
        return r2.forEach((e3, t3) => {
          n2[e3] && (r2[t3] = n2[e3]);
        }), r2.join("");
      }, tokenize: { splitSentences: function(e2, t2) {
        if (e2 || (e2 = ""), !(e2 = String(e2)) || "string" != typeof e2 || false === zr.test(e2)) return [];
        const n2 = (function(e3) {
          const t3 = [], n3 = /[。！？｡]/.test(e3), r3 = n3 ? /* @__PURE__ */ new Set([...Pr, ...kr]) : Pr;
          for (const o2 of e3.split(xr)) {
            let e4 = 0;
            const a2 = [], s2 = (t4, n4) => {
              a2.push(o2.slice(e4, t4), o2.slice(t4, n4)), e4 = n4;
            };
            let i3 = 0;
            for (; i3 < o2.length; ) {
              if (!r3.has(o2[i3])) {
                i3++;
                continue;
              }
              const e5 = i3;
              for (; i3 < o2.length && r3.has(o2[i3]); ) i3++;
              if (i3 < o2.length && $r.test(o2[i3])) {
                s2(e5, i3 + 1), i3++;
                continue;
              }
              if (!n3) continue;
              let t4 = e5;
              for (; t4 < i3; ) {
                if (!kr.has(o2[t4])) {
                  t4++;
                  continue;
                }
                const e6 = t4;
                for (; t4 < i3 && kr.has(o2[t4]); ) t4++;
                let n4 = t4;
                for (; n4 < o2.length && Ar.has(o2[n4]); ) n4++;
                (n4 === t4 || n4 === o2.length || $r.test(o2[n4]) || Nr.has(o2[n4])) && (s2(e6, n4), n4 > i3 && (i3 = n4));
              }
            }
            a2.push(o2.slice(e4));
            for (let e5 = 0; e5 < a2.length; e5++) {
              const r4 = a2[e5 + 1];
              r4 && (n3 ? Cr : jr).test(r4) && (a2[e5] += r4, a2[e5 + 1] = ""), a2[e5] && t3.push(a2[e5]);
            }
          }
          return t3;
        })(e2);
        let r2 = (function(e3) {
          const t3 = [];
          for (let n3 = 0; n3 < e3.length; n3++) {
            const r3 = e3[n3];
            if (void 0 !== r3 && "" !== r3) {
              if (false === Hr.test(r3) || false === Gr.test(r3)) {
                if (t3[t3.length - 1]) {
                  t3[t3.length - 1] += r3;
                  continue;
                }
                if (e3[n3 + 1]) {
                  e3[n3 + 1] = r3 + e3[n3 + 1];
                  continue;
                }
              }
              t3.push(r3);
            }
          }
          return t3;
        })(n2);
        if (r2 = (function(e3, t3) {
          const n3 = t3.methods.one.tokenize.isSentence, r3 = t3.model.one.abbreviations || /* @__PURE__ */ new Set(), o2 = [];
          for (let t4 = 0; t4 < e3.length; t4++) {
            const a2 = e3[t4];
            !e3[t4 + 1] || n3(a2, r3) || Or(a2) ? a2 && a2.length > 0 && (o2.push(a2), e3[t4] = "") : e3[t4 + 1] = a2 + (e3[t4 + 1] || "");
          }
          return o2;
        })(r2, t2), r2 = (function(e3) {
          const t3 = [];
          for (let n3 = 0; n3 < e3.length; n3 += 1) {
            const r3 = e3[n3], o2 = r3.match(Ir);
            if (null !== o2 && 1 === o2.length) {
              const a2 = r3.match(Fr);
              if (null !== a2 && a2[0] !== o2[0]) {
                t3.push(r3);
                continue;
              }
              if (Vr(e3[n3 + 1]) && e3[n3 + 1].length < 280) {
                e3[n3] += e3[n3 + 1], t3.push(e3[n3]), e3[n3 + 1] = "", n3 += 1;
                continue;
              }
              if (Vr(e3[n3 + 2])) {
                const r4 = e3[n3 + 1] + e3[n3 + 2];
                if (r4.length < 280) {
                  e3[n3] += r4, t3.push(e3[n3]), e3[n3 + 1] = "", e3[n3 + 2] = "", n3 += 2;
                  continue;
                }
              }
            }
            t3.push(e3[n3]);
          }
          return t3;
        })(r2), r2 = (function(e3) {
          const t3 = [];
          for (let n3 = 0; n3 < e3.length; n3 += 1) {
            const r3 = e3[n3].match(Dr);
            null !== r3 && 1 === r3.length && e3[n3 + 1] && e3[n3 + 1].length < 250 && null !== e3[n3 + 1].match(Tr) && 1 === r3.length && !Dr.test(e3[n3 + 1]) ? (e3[n3] += e3[n3 + 1], t3.push(e3[n3]), e3[n3 + 1] = "", n3 += 1) : t3.push(e3[n3]);
          }
          return t3;
        })(r2), 0 === r2.length) return [e2];
        for (let e3 = 1; e3 < r2.length; e3 += 1) {
          const t3 = r2[e3].match(Br);
          null !== t3 && (r2[e3 - 1] += t3[0], r2[e3] = r2[e3].replace(Br, ""));
        }
        return r2;
      }, isSentence: function(e2, t2) {
        if (false === uo.test(e2)) return false;
        if (true === io.test(e2)) return false;
        if (3 === e2.length && ho.test(e2)) return false;
        if (true === lo.test(e2)) return false;
        const n2 = e2.replace(/[.!?\u203D\u2E18\u203C\u2047-\u2049] *$/, "").split(" "), r2 = n2[n2.length - 1].toLowerCase();
        return true !== Object.hasOwn(t2, r2) || true !== co.test(e2);
      }, splitTerms: function(e2, t2) {
        let n2 = [], r2 = [];
        if (e2 || (e2 = ""), "number" == typeof e2 && (e2 = String(e2)), Array.isArray(e2)) return e2;
        const o2 = e2.split(Ur);
        for (let e3 = 0; e3 < o2.length; e3++) true !== Kr(o2[e3], t2) ? r2.push(o2[e3]) : r2 = r2.concat(Lr(o2[e3]));
        let a2 = "";
        for (let e3 = 0; e3 < r2.length; e3++) {
          const t3 = r2[e3];
          true === Wr.test(t3) && false === Object.hasOwn(Rr, t3) && false === Jr.test(t3) ? (n2.length > 0 ? (n2[n2.length - 1] += a2, n2.push(t3)) : n2.push(a2 + t3), a2 = "") : a2 += t3;
        }
        return a2 && (0 === n2.length && (n2[0] = ""), n2[n2.length - 1] += a2), n2 = (function(e3) {
          for (let t3 = 1; t3 < e3.length - 1; t3++) qr.test(e3[t3]) && (e3[t3 - 1] += e3[t3] + e3[t3 + 1], e3[t3] = null, e3[t3 + 1] = null);
          return e3;
        })(n2), n2 = (function(e3) {
          const t3 = /^[0-9]{1,4}(:[0-9][0-9])?([a-z]{1,2})? ?[-–—] ?$/, n3 = /^[0-9]{1,4}([a-z]{1,2})? ?$/;
          for (let r3 = 0; r3 < e3.length - 1; r3 += 1) e3[r3 + 1] && t3.test(e3[r3]) && n3.test(e3[r3 + 1]) && (e3[r3] = e3[r3] + e3[r3 + 1], e3[r3 + 1] = null);
          return e3;
        })(n2), n2 = n2.filter((e3) => e3), n2;
      }, splitWhitespace: (e2, t2) => {
        const { str: n2, pre: r2, post: o2 } = (function(e3, t3) {
          const { prePunctuation: n3, postPunctuation: r3, emoticons: o3 } = t3.one, a2 = e3;
          let s2 = "", i3 = "";
          const l2 = Array.from(e3);
          let u2 = 0, c2 = l2.length;
          if (Object.hasOwn(o3, e3.trim())) return { str: e3.trim(), pre: s2, post: " " };
          for (; u2 < c2; ) {
            const t4 = l2[u2];
            if (true === n3[t4]) break;
            if (("+" === t4 || "-" === t4 || "(" === t4) && eo.test(e3.trim())) break;
            if ("'" === t4 && 3 === t4.length && Zr.test(l2[u2 + 1])) break;
            if (Qr.test(t4) || Zr.test(t4)) break;
            u2++;
          }
          for (; c2 > u2; ) {
            const t4 = l2[c2 - 1];
            if (true === r3[t4]) break;
            if (Qr.test(t4) || Zr.test(t4)) break;
            if ("." === t4 && true === Yr.test(a2)) break;
            if ("'" === t4 && true === Xr.test(a2)) break;
            if (("+" === t4 || ")" === t4) && eo.test(e3.trim())) break;
            c2--;
          }
          if (s2 = l2.slice(0, u2).join(""), i3 = l2.slice(c2).join(""), "" === (e3 = l2.slice(u2, c2).join(""))) {
            let t4 = a2.length;
            for (; t4 > 0 && " " === a2[t4 - 1]; ) t4--;
            i3 = a2.slice(t4), e3 = a2.slice(0, t4), s2 = "";
          }
          return { str: e3, pre: s2, post: i3 };
        })(e2, t2);
        return { text: n2, pre: r2, post: o2, tags: /* @__PURE__ */ new Set() };
      }, fromString: function(e2, t2) {
        const { methods: n2, model: r2 } = t2, { splitSentences: o2, splitTerms: a2, splitWhitespace: s2 } = n2.one.tokenize;
        return e2 || (e2 = ""), e2 = o2(e2, t2).map((e3) => {
          let n3 = a2(e3, r2);
          return n3 = n3.map((e4) => s2(e4, r2)), n3.forEach((e4) => {
            so(e4, t2);
          }), n3;
        }), e2;
      } } } };
      const po = {}, fo = {};
      [[["approx", "apt", "bc", "cyn", "eg", "esp", "est", "etc", "ex", "exp", "prob", "pron", "gal", "min", "pseud", "fig", "jd", "lat", "lng", "vol", "fm", "def", "misc", "plz", "ea", "ps", "sec", "pt", "pref", "pl", "pp", "qt", "fr", "sq", "nee", "ss", "tel", "temp", "vet", "ver", "fem", "masc", "eng", "adj", "vb", "rb", "inf", "situ", "vivo", "vitro", "wr"]], [["dl", "ml", "gal", "qt", "pt", "tbl", "tsp", "tbsp", "km", "dm", "cm", "mm", "mi", "td", "hr", "hrs", "kg", "hg", "dg", "cg", "mg", "\xB5g", "lb", "oz", "sq ft", "hz", "mps", "mph", "kmph", "kb", "mb", "tb", "lx", "lm", "fl oz", "yb"], "Unit"], [["ad", "al", "arc", "ba", "bl", "ca", "cca", "col", "corp", "ft", "fy", "ie", "lit", "ma", "md", "pd", "tce"], "Noun"], [["adj", "adm", "adv", "asst", "atty", "bldg", "brig", "capt", "cmdr", "comdr", "cpl", "det", "dr", "esq", "gen", "gov", "hon", "jr", "llb", "lt", "maj", "messrs", "mlle", "mme", "mr", "mrs", "ms", "mstr", "phd", "prof", "pvt", "rep", "reps", "res", "rev", "sen", "sens", "sfc", "sgt", "sir", "sr", "supt", "surg"], "Honorific"], [["jan", "feb", "mar", "apr", "jun", "jul", "aug", "sep", "sept", "oct", "nov", "dec"], "Month"], [["dept", "univ", "assn", "bros", "inc", "ltd", "co"], "Organization"], [["rd", "st", "dist", "mt", "ave", "blvd", "cl", "cres", "hwy", "ariz", "cal", "calif", "colo", "conn", "fla", "fl", "ga", "ida", "ia", "kan", "kans", "minn", "neb", "nebr", "okla", "penna", "penn", "pa", "dak", "tenn", "tex", "ut", "vt", "va", "wis", "wisc", "wy", "wyo", "usafa", "alta", "ont", "que", "sask"], "Place"]].forEach((e2) => {
        e2[0].forEach((t2) => {
          po[t2] = true, fo[t2] = "Abbreviation", void 0 !== e2[1] && (fo[t2] = [fo[t2], e2[1]]);
        });
      });
      var go = ["anti", "bi", "co", "contra", "de", "extra", "infra", "inter", "intra", "macro", "micro", "mis", "mono", "multi", "peri", "pre", "pro", "proto", "pseudo", "re", "sub", "supra", "trans", "tri", "un", "out", "ex"].reduce((e2, t2) => (e2[t2] = true, e2), {});
      const bo = { "!": "\xA1", "?": "\xBF\u0241", '"': '\u201C\u201D"\u275D\u275E', "'": "\u2018\u201B\u275B\u275C\u2019", "-": "\u2014\u2013", a: "\xAA\xC0\xC1\xC2\xC3\xC4\xC5\xE0\xE1\xE2\xE3\xE4\xE5\u0100\u0101\u0102\u0103\u0104\u0105\u01CD\u01CE\u01DE\u01DF\u01E0\u01E1\u01FA\u01FB\u0200\u0201\u0202\u0203\u0226\u0227\u023A\u0386\u0391\u0394\u039B\u03AC\u03B1\u03BB\u0410\u0430\u0466\u0467\u04D0\u04D1\u04D2\u04D3\u019B\xE6", b: "\xDF\xFE\u0180\u0181\u0182\u0183\u0184\u0185\u0243\u0392\u03B2\u03D0\u03E6\u0411\u0412\u042A\u042C\u0432\u044A\u044C\u0462\u0463\u048C\u048D", c: "\xA2\xA9\xC7\xE7\u0106\u0107\u0108\u0109\u010A\u010B\u010C\u010D\u0186\u0187\u0188\u023B\u023C\u037B\u037C\u03F2\u03F9\u03FD\u03FE\u0421\u0441\u0454\u0480\u0481\u04AA\u04AB", d: "\xD0\u010E\u010F\u0110\u0111\u0189\u018A\u0221\u018B\u018C", e: "\xC8\xC9\xCA\xCB\xE8\xE9\xEA\xEB\u0112\u0113\u0114\u0115\u0116\u0117\u0118\u0119\u011A\u011B\u0190\u0204\u0205\u0206\u0207\u0228\u0229\u0246\u0247\u0388\u0395\u039E\u03A3\u03AD\u03B5\u03BE\u03F5\u0400\u0401\u0415\u0435\u0450\u0451\u04BC\u04BD\u04BE\u04BF\u04D6\u04D7\u1EC5", f: "\u0191\u0192\u03DC\u03DD\u04FA\u04FB\u0492\u0493\u017F", g: "\u011C\u011D\u011E\u011F\u0120\u0121\u0122\u0123\u0193\u01E4\u01E5\u01E6\u01E7\u01F4\u01F5", h: "\u0124\u0125\u0126\u0127\u0195\u01F6\u021E\u021F\u0389\u0397\u0402\u040A\u040B\u041D\u043D\u0452\u045B\u04A2\u04A3\u04A4\u04A5\u04BA\u04BB\u04C9\u04CA", I: "\xCC\xCD\xCE\xCF", i: "\xEC\xED\xEE\xEF\u0128\u0129\u012A\u012B\u012C\u012D\u012E\u012F\u0130\u0131\u0196\u0197\u0208\u0209\u020A\u020B\u038A\u0390\u03AA\u03AF\u03B9\u03CA\u0406\u0407\u0456\u0457i\u0307", j: "\u0134\u0135\u01F0\u0237\u0248\u0249\u03F3\u0408\u0458", k: "\u0136\u0137\u0138\u0198\u0199\u01E8\u01E9\u039A\u03BA\u040C\u0416\u041A\u0436\u043A\u045C\u049A\u049B\u049C\u049D\u049E\u049F\u04A0\u04A1", l: "\u0139\u013A\u013B\u013C\u013D\u013E\u013F\u0140\u0141\u0142\u019A\u01AA\u01C0\u01CF\u01D0\u0234\u023D\u0399\u04C0\u04CF", m: "\u039C\u03FA\u03FB\u041C\u043C\u04CD\u04CE", n: "\xD1\xF1\u0143\u0144\u0145\u0146\u0147\u0148\u0149\u014A\u014B\u019D\u019E\u01F8\u01F9\u0220\u0235\u039D\u03A0\u03AE\u03B7\u03DE\u040D\u0418\u0419\u041B\u041F\u0438\u0439\u043B\u043F\u045D\u048A\u048B\u04C5\u04C6\u04E2\u04E3\u04E4\u04E5\u03C0", o: "\xD2\xD3\xD4\xD5\xD6\xD8\xF0\xF2\xF3\xF4\xF5\xF6\xF8\u014C\u014D\u014E\u014F\u0150\u0151\u019F\u01A0\u01A1\u01D1\u01D2\u01EA\u01EB\u01EC\u01ED\u01FE\u01FF\u020C\u020D\u020E\u020F\u022A\u022B\u022C\u022D\u022E\u022F\u0230\u0231\u038C\u0398\u039F\u03B8\u03BF\u03C3\u03CC\u03D5\u03D8\u03D9\u03EC\u03F4\u041E\u0424\u043E\u0472\u0473\u04E6\u04E7\u04E8\u04E9\u04EA\u04EB", p: "\u01A4\u03A1\u03C1\u03F7\u03F8\u03FC\u0420\u0440\u048E\u048F\xDE", q: "\u024A\u024B", r: "\u0154\u0155\u0156\u0157\u0158\u0159\u01A6\u0210\u0211\u0212\u0213\u024C\u024D\u0403\u0413\u042F\u0433\u044F\u0453\u0490\u0491", s: "\u015A\u015B\u015C\u015D\u015E\u015F\u0160\u0161\u01A7\u01A8\u0218\u0219\u023F\u0405\u0455", t: "\u0162\u0163\u0164\u0165\u0166\u0167\u01AB\u01AC\u01AD\u01AE\u021A\u021B\u0236\u023E\u0393\u03A4\u03C4\u03EE\u0422\u0442", u: "\xD9\xDA\xDB\xDC\xF9\xFA\xFB\xFC\u0168\u0169\u016A\u016B\u016C\u016D\u016E\u016F\u0170\u0171\u0172\u0173\u01AF\u01B0\u01B1\u01B2\u01D3\u01D4\u01D5\u01D6\u01D7\u01D8\u01D9\u01DA\u01DB\u01DC\u0214\u0215\u0216\u0217\u0244\u03B0\u03C5\u03CB\u03CD", v: "\u03BD\u0474\u0475\u0476\u0477", w: "\u0174\u0175\u019C\u03C9\u03CE\u03D6\u03E2\u03E3\u0428\u0429\u0448\u0449\u0461\u047F", x: "\xD7\u03A7\u03C7\u03D7\u03F0\u0425\u0445\u04B2\u04B3\u04FC\u04FD\u04FE\u04FF", y: "\xDD\xFD\xFF\u0176\u0177\u0178\u01B3\u01B4\u0232\u0233\u024E\u024F\u038E\u03A5\u03AB\u03B3\u03C8\u03D2\u03D3\u03D4\u040E\u0423\u0443\u0447\u045E\u0470\u0471\u04AE\u04AF\u04B0\u04B1\u04EE\u04EF\u04F0\u04F1\u04F2\u04F3", z: "\u0179\u017A\u017B\u017C\u017D\u017E\u01B5\u01B6\u0224\u0225\u0240\u0396" }, vo = {};
      Object.keys(bo).forEach(function(e2) {
        bo[e2].split("").forEach(function(t2) {
          vo[t2] = e2;
        });
      });
      for (let e2 = 33; e2 <= 126; e2 += 1) vo[String.fromCharCode(e2 + 65248)] = String.fromCharCode(e2);
      const wo = /\//, yo = /[a-z]\.[a-z]/i, Po = /[0-9]/, ko = function(e2, t2) {
        const n2 = e2.normal || e2.text || e2.machine, r2 = t2.model.one.aliases;
        if (Object.hasOwn(r2, n2) && (e2.alias || (e2.alias = []), e2.alias.push(r2[n2])), wo.test(n2) && !yo.test(n2) && !Po.test(n2)) {
          const t3 = n2.split(wo);
          t3.length <= 3 && t3.forEach((t4) => {
            "" !== (t4 = t4.trim()) && (e2.alias || (e2.alias = []), e2.alias.push(t4));
          });
        }
        return e2;
      }, No = /^\p{Letter}+-\p{Letter}+$/u, Ao = function(e2) {
        let t2 = e2.implicit || e2.normal || e2.text;
        t2 = t2.replace(/['’]s$/, ""), t2 = t2.replace(/s['’]$/, "s"), t2 = t2.replace(/([aeiou][ktrp])in'$/, "$1ing"), No.test(t2) && (t2 = t2.replace(/-/g, "")), t2 = t2.replace(/^[#@]/, ""), t2 !== e2.normal && (e2.machine = t2);
      }, $o = function(e2, t2) {
        const n2 = e2.docs;
        for (let r2 = 0; r2 < n2.length; r2 += 1) for (let o2 = 0; o2 < n2[r2].length; o2 += 1) t2(n2[r2][o2], e2.world);
      }, jo = { alias: (e2) => $o(e2, ko), machine: (e2) => $o(e2, Ao), normal: (e2) => $o(e2, so), freq: function(e2) {
        const t2 = e2.docs, n2 = /* @__PURE__ */ Object.create(null);
        for (let e3 = 0; e3 < t2.length; e3 += 1) for (let r2 = 0; r2 < t2[e3].length; r2 += 1) {
          const o2 = t2[e3][r2], a2 = o2.machine || o2.normal;
          n2[a2] ?? (n2[a2] = 0), n2[a2] += 1;
        }
        for (let e3 = 0; e3 < t2.length; e3 += 1) for (let r2 = 0; r2 < t2[e3].length; r2 += 1) {
          const o2 = t2[e3][r2], a2 = o2.machine || o2.normal;
          o2.freq = n2[a2];
        }
      }, offset: function(e2) {
        let t2 = 0, n2 = 0;
        const r2 = e2.document;
        for (let e3 = 0; e3 < r2.length; e3 += 1) for (let o2 = 0; o2 < r2[e3].length; o2 += 1) {
          const a2 = r2[e3][o2];
          a2.offset = { index: n2, start: t2 + a2.pre.length, length: a2.text.length }, t2 += a2.pre.length + a2.text.length + a2.post.length, n2 += 1;
        }
      }, index: function(e2) {
        const t2 = e2.document;
        for (let e3 = 0; e3 < t2.length; e3 += 1) for (let n2 = 0; n2 < t2[e3].length; n2 += 1) t2[e3][n2].index = [e3, n2];
      }, wordCount: function(e2) {
        let t2 = 0;
        const n2 = e2.docs;
        for (let e3 = 0; e3 < n2.length; e3 += 1) for (let r2 = 0; r2 < n2[e3].length; r2 += 1) "" !== n2[e3][r2].normal && (t2 += 1, n2[e3][r2].wordCount = t2);
      } };
      var Co = { compute: jo, methods: mo, model: { one: { aliases: { "&": "and", "@": "at", "%": "percent", plz: "please", bein: "being" }, abbreviations: po, prefixes: go, suffixes: { like: true, ish: true, less: true, able: true, elect: true, type: true, designate: true }, prePunctuation: { "#": true, "@": true, _: true, "\xB0": true, "\u200B": true, "\u200C": true, "\u200D": true, "\uFEFF": true }, postPunctuation: { "%": true, _: true, "\xB0": true, "\u200B": true, "\u200C": true, "\u200D": true, "\uFEFF": true }, lexicon: fo, unicode: vo, emoticons: { "<3": true, "</3": true, "<\\3": true, ":^P": true, ":^p": true, ":^O": true, ":^3": true } } }, hooks: ["alias", "machine", "index", "id"] }, xo = { typeahead: function(e2) {
        const t2 = e2.model.one.typeahead, n2 = e2.docs;
        if (0 === n2.length || 0 === Object.keys(t2).length) return;
        const r2 = n2.at(-1)?.at(-1);
        if (r2 && !r2.post && Object.hasOwn(t2, r2.normal)) {
          const n3 = t2[r2.normal];
          r2.implicit = n3, r2.machine = n3, r2.typeahead = true, e2.compute.preTagger && e2.last().unTag("*").compute(["lexicon", "preTagger"]);
        }
      } };
      const Go = function() {
        const e2 = this.docs;
        if (0 === e2.length) return this;
        const t2 = e2.at(-1)?.at(-1);
        return true === t2?.typeahead && t2.machine && (t2.text = t2.machine, t2.normal = t2.machine), this;
      }, Ho = { safe: true, min: 3 };
      var Oo = { typeahead: function(e2 = [], t2 = {}) {
        const n2 = this.model();
        var r2;
        t2 = { ...Ho, ...t2 }, r2 = e2, "[object Object]" === Object.prototype.toString.call(r2) && (Object.assign(n2.one.lexicon, e2), e2 = Object.keys(e2));
        const o2 = (function(e3, t3, n3) {
          let r3 = {};
          const o3 = [], a2 = n3.prefixes || {};
          return e3.forEach((e4) => {
            let s2 = (e4 = e4.toLowerCase().trim()).length;
            t3.max && s2 > t3.max && (s2 = t3.max);
            for (let i3 = t3.min; i3 < s2; i3 += 1) {
              const s3 = e4.substring(0, i3);
              t3.safe && Object.hasOwn(n3.model.one.lexicon, s3) || (true !== Object.hasOwn(a2, s3) && true !== Object.hasOwn(r3, s3) ? r3[s3] = e4 : o3.push(s3));
            }
          }), r3 = { ...a2, ...r3 }, o3.forEach((e4) => {
            delete r3[e4];
          }), r3;
        })(e2, t2, this.world());
        return Object.keys(o2).forEach((e3) => {
          Object.hasOwn(n2.one.typeahead, e3) ? delete n2.one.typeahead[e3] : n2.one.typeahead[e3] = o2[e3];
        }), this;
      } }, Eo = { model: { one: { typeahead: {} } }, api: function(e2) {
        e2.prototype.autoFill = Go;
      }, lib: Oo, compute: xo, hooks: ["typeahead"] };
      m.extend(L), m.extend(Cn), m.extend(Kt), m.extend(Tn), m.extend(yr), m.plugin(ge), m.extend(Co), m.extend(Pe), m.plugin(g), m.extend(Ve), m.extend(Eo), m.extend(Ge), m.extend(Un);
      var Io = { addendum: "addenda", corpus: "corpora", criterion: "criteria", curriculum: "curricula", genus: "genera", memorandum: "memoranda", opus: "opera", ovum: "ova", phenomenon: "phenomena", referendum: "referenda", alga: "algae", alumna: "alumnae", antenna: "antennae", formula: "formulae", larva: "larvae", nebula: "nebulae", vertebra: "vertebrae", analysis: "analyses", axis: "axes", diagnosis: "diagnoses", parenthesis: "parentheses", prognosis: "prognoses", synopsis: "synopses", thesis: "theses", neurosis: "neuroses", appendix: "appendices", index: "indices", matrix: "matrices", ox: "oxen", sex: "sexes", alumnus: "alumni", bacillus: "bacilli", cactus: "cacti", fungus: "fungi", hippopotamus: "hippopotami", libretto: "libretti", modulus: "moduli", nucleus: "nuclei", octopus: "octopi", radius: "radii", stimulus: "stimuli", syllabus: "syllabi", cookie: "cookies", calorie: "calories", auntie: "aunties", movie: "movies", pie: "pies", rookie: "rookies", tie: "ties", zombie: "zombies", leaf: "leaves", loaf: "loaves", thief: "thieves", foot: "feet", goose: "geese", tooth: "teeth", beau: "beaux", chateau: "chateaux", tableau: "tableaux", bus: "buses", gas: "gases", circus: "circuses", crisis: "crises", virus: "viruses", database: "databases", excuse: "excuses", abuse: "abuses", avocado: "avocados", barracks: "barracks", child: "children", clothes: "clothes", echo: "echoes", embargo: "embargoes", epoch: "epochs", deer: "deer", halo: "halos", man: "men", woman: "women", mosquito: "mosquitoes", mouse: "mice", person: "people", quiz: "quizzes", rodeo: "rodeos", shoe: "shoes", sombrero: "sombreros", stomach: "stomachs", tornado: "tornados", tuxedo: "tuxedos", volcano: "volcanoes" }, Fo = { Comparative: "true\xA6bett1f0;arth0ew0in0;er", Superlative: "true\xA6earlier", PresentTense: "true\xA6bests,sounds", Condition: "true\xA6lest,unless", PastTense: "true\xA6:d1emac,nageb,tn0;aem,ew;ah,e1i0;as,d;gsm,il,leenk,pael", Participle: "true\xA6:e02gnu00knuZmuws,n2t0;hguos,li0maerd;ps,ub;e8ials,ro7ugeb,w0;ard5e4o0;hs,l2r0s;g0htN;!tZ;b,f;rFs;!htiw;t,ws;ddiLeIkDlBs9t3v0;i1o0;rp,w;g2rd;ae4sah,t0;i1og0;!rG;b,rw0;!er;!b;ir0ohc;!a,pu;laf,o0;ts;a1o0;ps,w1;hs,sr6t1w0;!a;!reD;b,s0;!r0;eAof;br0h,r;of;rhs,s;lc,r0s;!w;no0vod;d1g0hs;!rednu;nu,re1t0;uo;vo", Gerund: "true\xA6accord0be0doin,go0result0stain0;ing", Expression: "true\xA6a0Yb0Uc0Sd0Oe0Mfarew0Lg0FhZjeez,lWmVnToOpLsJtIuFvEw7y0;a5e3i1u0;ck,p;kes,p0;ee,pee;a0p,s;!h;!a,h,y;a5h2o1t0;af,f;rd up,w;atsoever,e1o0;a,ops;e,w;hoo,t;ery w06oila;gh,h0;! 0h,m;huh,oh;here nPsk,ut tut;h0ic;eesh,hh,it,oo;ff,h1l0ow,sst;ease,s,z;ew,ooey;h1i,mg,o0uch,w,y;h,o,ps;! 0h;hTmy go0wT;d,sh;a7evertheless,o0;!pe;eh,mm;ah,eh,m1ol0;!s;ao,fao;aCeBi9o2u0;h,mph,rra0zzC;h,y;l1o0;r6y9;la,y0;! 0;c1moCsmok0;es;ow;!p hip hoor0;ay;ck,e,llo,y;ha1i,lleluj0;ah;!ha;ah,ee4o1r0;eat scott,r;l1od0sh; grief,bye;ly;! whiz;ell;e0h,t cetera,ureka,ww,xcuse me;k,p;'oh,a0rat,uh;m0ng;mit,n0;!it;mon,o0;ngratulations,wabunga;a2oo1r0tw,ye;avo,r;!ya;h,m; 1h0ka,las,men,rgh,ye;!a,em,h,oy;la", Negative: "true\xA6n0;ever,o0;n,t", QuestionWord: "true\xA6how3wh0;at,e1ich,o0y;!m,se;n,re; come,'s", Reflexive: "true\xA6h4it5my5o1the0your2;ir1m1;ne3ur0;sel0;f,ves;er0im0;self", Plural: "true\xA6dick0gre0ones,records;ens", "Unit|Noun": "true\xA6cEfDgChBinchAk9lb,m6newt5oz,p4qt,t1y0;ardEd;able1b0ea1sp;!l,sp;spo1;a,t,x;on9;!b,g,i1l,m,p0;h,s;!les;!b,elvin,g,m;!es;g,z;al,b;eet,oot,t;m,up0;!s", Value: "true\xA6a few", Imperative: "true\xA6bewa0come he0;re", "Plural|Verb": "true\xA6leaves", Demonym: "true\xA6:!1:#$%&()*:na,ra,ni,ro,il,ne,or;cid#leci,d$i#ps,e0Nh0Ki0Ek0Dn2o1ssiws,t0ysagF;aCiU;al,%p(if;a1e0;ireg2mkrC;buc,c04d#03e01hgfa,i5l4m2omas,rudnoh,uga$c1xet,y0;auga$p,bM)k;in;hsi0rQ;lg),ri;ametaug,euze)v,og#;a#hg,bSdPgMlJnBpoihte,r6s3t1v0;(Btal,urep;a0iah,pyge;*c;a,enod%,in1sur,u$lKy0;al9;ut;ag3e1o0t0Hys;dauce,vi;b8g0;in,la;lub,nuh;a4em$,i3o1&f(Fs0;ob;dec0*emDtse;am;arku,tselQ;bla,d&j,m1ri,uht0;(;anN*;a1iza0ognH;rb;mos,rt02ti;ew&n,l1&0;eg;eb;a0%,obm1;di%rt,hc,n0;ac;iman,m0rR;a0olP;g,z;liJp*ue,&0wbabmiz;k,pag%s;gu,wr;c*2i0;amH%mod,r0xem; otreup,ema,fa;om;avols,eerg;aht,d3hsedalg#b,learsi,#1qari,$taq,t0;arime,iawuk;mo,tsik0;ap;%h,u0;as;c1kazak,s0;ittocs,lew;ezc,)rf,tud;deCisBn8se0;l4manteiv,n0ugut&p;a1i0;hc;bel,dus,p0wiat;aj;agen1ogn0;oc;es;ad,i0;pp(ihp,t)g0;$;sua;ws", Organization: "true\xA6!1:#$%&()*+-.<=>?@[]^_`~:on,er,an,le,ar,re,da,st,il,e ,in,en,te,ca,na,al,to,li,or,de,s ;0:4Q;a3Tb3Bc2Od2He2Df27g1Zh1Ti1Pj1Nk1Ll1Gm12n0Po0Mp0Cqu0Br02sTtHuCv9w3xiaomi,y1;amaha,m?,ou1w?;gov,tube;a4e2iki1_ld trad._g%izati#;&aRpedia;ll~f(go,+1;field,<ghouse;l1rn$ bros;g)=s,l +)et jour@l,m1E;% h[O$iz#,isa,o1;*f#e,l1;kswagMvo;b4kip,n2ps,s1;a ]*y,ps;esco,i1;&v$,>d @ti#s;$,s; mobi&,aco beRd bOe9gi fri*ys,h3im h_t#s,mz,o1witt$;shiba,y1;ota,~r us;.1< ^zzy;b3c(p=3J*-y ma-,gues~w2hol^0s1w2;mash<g pumpk<s,up)m0;ho;ea1lack eyed peas,yrds;ch boys,tl0;l2n3Qs1xa~<+rum=ts;co,la m1F;ef#i?,us;a8ci=]logy,e5iem=s,mirnoff,np,o3pic.gir6qu(e0Ata1ub(u;rbuc1]-;ks;ny,undg(d1;=;a2x pi+o1;ls;g1Wrs;feway,<sburys,&sf_ce,msung;adiohead,b8e4o1y%air;m% empi),y[ 1;b1dutch she4;%k;a3d 1max,vl#;bu1c2Ahot ch-i pepp$s,lob+$;ll;d$~dige+,l madrid;c,s;%tas,iznos;a8bs,e5fiz$,h-ip4i3r1;emi$ 1ud=ti[;&agTo-;nk floyd,zza hut; m_rBs;psi2tro1ugeot;bras,ch<a,@s;!co;l%tir,n1yp[; 2as#ic,*2P;ld @vy,pec,r%g.ju^2xf1;am;us;aAb9e6fl,h5i4o1sa,vid3wa;k2t) *me,v(t1;is;ia;ke,nt=do,ss%,vZ;l,s;c,+&,tf^x,w1; 1sweek;kid~# th.block,y_k0D;a,c;ndos,s2t1;i#[ a?2Po,we+;a,c(,*q;aDcd#[Ce9i6lb,o3tv,y1;spa1;ce;b-,ns%],ody blu0t1;&y cr1_0T;ue;c2t1;as,subisO;hel<,rosoft;di?2rce`~b=z,t[^1;?;id,);ds;c~m-k,t>l,z*;a3e1g,itt& ?es(s; o)[,novo,x1;is,m(k,us; 1bour p(ty;p)sse,z boy;atv,fc,kk,lm,m1o*k;(t;iffy lube,oy divisi#,pm_g%1sa;! chase;bm,hop,k3n1tv;g,>1;l,rpol;ea;a5ew&tt pack1Vi3o1sbc,yun*i;m.`p1n*;ot;tac1zbollah;hi;l^burt#,sbro;=$[ 6hq,ithub,l5mb,o2)= *y,u1;cci,n~n ros0;ldm% sachs,o1;dye1g&;(;axo smith kl<e,=coW;e&ctric,m1;o]rs;a5bi,c b(celo4*,e`x,i2&etwood mac,o1ri] lay;rd,xcY;at,fa,n%ci[1)+oZ; tim0;@;cebook,nni.mae;bay,sa,u3xx#1; m1m1;ob-;!rosceptics;aiml$,e5isney,o4u1;nk< d#u2p#t,r% dur1;%;ts;j,w j#0;a,f &pp12ll,pech.mo`,r spiegel,+<y'~chi1;ld;aJbc,hFiDloudflaCnn,o3r1;aigs^5eed=c.c&(wat$ )viv1ossra-;[;c7<ba6l4m1_s,+co;?2p1;aq;+;dplSg1;a>;se;a c1o ch%Q;ola;);a,sco1tigroup;! sy+ems;ev2i1;ck f- a,@ *-y;r1y;#;d2pit[ o1rl~jr;ne;bury,-l1;ac;aEbc,eBf9l5mw,ni,o1p,)xi>eU;ei3mb(diI+# 1;glo1pizza;be;ng;o2u.c1;roV;ckbu+$ vi`o,om<g*1;&; g1g1;oodriL;cht2.ge0rkshi) hathaw1;ay;el;c(di,idu,n%a )publ3s1xt5y5;f,k< robbi1;ns;ic;bYcTdidS$osmith,iRlKmEnheus$ busDol,pp&Ar6s4u3v2y1;$;is,#;di,]`sk;hl%d o1socia>d E;-;b3g2m1;co;os;ys; compu1be0;>1;rs;ch;c,d,$ic%3t1;!r1;ak; ex1;p)1;ss; 5?>l2ta1;ir;! lu1;ce1;nt;jaze$a,qae1;*;g,rbnb;as;/dc,a3$,tivisi#1;! b^zz1;(d;`my of sci=c0;es;ba", Possessive: "true\xA6its,my,our0thy;!s", "Noun|Verb": "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:ts,er,ps,rt,ed,hc,hs,ra,oc,ni,rc,xe,ca,ar,lf,na,el,ne,ro,us,op,rp;0:AN;1:AB;2:8S;3:AV;4:AI;bB7ci@p,dA3e60f5Xg5Oh50iks,k4Cl3Rm3In2Zo2Yp2Er1Ks19tRwNxKy7z5;tilb,z5;aj,u7X;aFbbol,dEeCl9p8r7spoib,t6v5;[,];ip,+p;c,f,^w;-,s;f,la6p5;$,p_;r,t;k5~,vr_;!nom;em1u#;l5p,r%,#;(,p8J;a6(.,i5ob;f,m;t,w;alc,e6o5;*,l6Vns,rht,v;iv5/s;!$,ret.;a0Jbuod,c0Ce0Af07hgi05iZlYnMoKpmetta,rFs6t-yob,u5<t;b(,c;aBe9i8o7u5;ah<,b,l,r5;!ht,t;c,ob,p,rf;l,ssa,wt;gid,r5t7Iuq1v+h;!et.;c5o3Rr2X;!daorb,$of;a8e7o5u0;fm0p5s1;$,p_,<;s6Rvn0;d,),p,#4;ir,o5%,&,vip;b,l,r;aEe9i8u5;ah,h,o5;c5m;!=;ap,h,`,~;c=,i^,m6r,sn0t5;ap,.;[p5g>f,i8Am0ucod;m5p_;i,-;lp,r5;!+w;eb,_1;aw,b9d$c,f8h,l7m6p,rem,s5_;iv,`(;il,m0ov,rep;%,s;!e]b;!ih<,^;f,l5;(,hgih;>6i5;g,*,l,rd;c,d;b,g5k+m,n,p,rg1s;dub,+t;aAe6i?n0u5;dn0r#n0;f7j5lgen,%1;b5$,o3;o,_;(,fe;!pmi,&<,tn0;bm0e6m^f,o5r;c,?;b,f(,h2Qp1&,s,ws;aEs6u5;cof,ovz(n1;apBe7i6o5uf;lg,/,t;k,m;c7m,n+h,r5ug;d5go3p,#;!da;=,o3;!revo,yb;g,ib;aWeDiaCo9u5;lb,o5%;b6l0m+,n9t,va5;f,?;al,+h;bal,)Al0n6rrim,sno%,t5va?;=f1inom;oh;!),p4;dKeJfHgGhtaew,mmah,n@m,pEtAv8w5;o6s5;@;?,p;i5-;*,uq;aw,l7n6s5tam;am,ig1;ec,u-];a,e*,if;m5s55;et;gi&,@;f5s@&;o,ub;),p,#;now,r5;o5um;!b,$;b,cs,e5#,w;b,f,g,t,w2;aMeKiElDmAo5s>g;h7m,o6p,r5t2;c,d,p;p,#;!s5;!k^w;a6u5;b,d,j,l7Op;c,#;eh,ug;d,h8l7r6s5t,z;!sog;!d,g,t;c,f,s;c,s5w;!^w;e5#;ls,/;c,[,l,m,ns,r5;!t,w;d1)e;aMeKgisJiEo9r7u6w5;ay,orf;g,r;e2Lu5;b,t4;it6ri,s5;a1i`;c6is5]m,seuq,uac;@&,`;nuf,ua;a6-,p2ur,w5;!t;g6),r5#;!d,t2;!+b;!(;dr5$cs,p;ub;b,cs,lp,ol,p2;aBe#,i9lif,ooz,r6u5;s,u=v;a6o5;f4#;!f,h0Cla;a5&;!lc;$5h,j,%,r3C;d,#;aMeGiDl7o5ruc;`,r5;tn0;a9e8i6o5;p,r2Tt;k,%,r5;d,g;ms,%,t,y;beye,c4f,#;a6c]p,o5;!f;b,f,m,s,t(;b9c<,dom,e8nn7snu0u6v5;a&,[;d,f;a),ut;f,hw,k,p,r;al;e5ngis,ri%,tot;d,p5s,v1;$,pa;aeRcI$t,lGnDooCr8s5;a6i5;hw,r;!m;a7ims,ow5;!t5;en;b,m1p2;b,h,l;a6i5;!l05rd,s,#;b,r;a5im;t2w;aAe9i7o5uf;d,*,l5m,nk,r;!b,f;k,l5p,&,t2w;!c;),rw;b,h2l,p,r6s,t5;s,ta;!c,t;l,p,rb;cHguGp>gotohp,s9t5;r7u6wo5;rg;om;ow;a9e?,i7u5;p,r5;!b,c;d,f,l5.f,w;$,`;b,c,h,l5m2/,w;f,%;al,-;aCe[,nA+9t6uo5ysp;ls,t;a6$#,i5;b,d,#,ws;c,h,l,m,p2L/s,w;!es;>b,u5;al,p;e5o~pa;l,r5;!b;aCn8o6u5;h,lp;b,f,l5;!atac;a7i5;k1Mr5w2;!%,#;b,g;g,?,rd,t;e6f5oor;a#,u#;eb;b35c2Id2De2Bg1Y)a,i1Wk1Ql14m0Xn0Ro@c,p0Kr07sStGuEv7y6z5;ag,eens,is,oo;d,e;aAi8los1o7r5;es5uc;!$44;l,m;d,)5rd;+;c,*,w;c,l5ssi;av,g;a9i8o7sa6u5;bi&,mm0or,%id;p,t,w;n,v;b,%;b(,cAd9g8h,icos7mi#e,.d^0r5#;!emolgn0t]5;cn0;sa;![W;!nMpu;ilpud,ovda;aGiB]A`,pall0r9u5;a7ba,c<,f1oh5;!$5;aw;c,p;ev1oh,un;cil,s;a8cre<,)@Imo~2Ur6u5;gsid,rb;!pr5;_;p,r3A;b,e6h5;crup,p;l4/U;aFiDoCt]c,u6vueon5;am;c,gif,sa9t5;aef,c6]v,pKr5;ot;a5[;rf;em;c2*,p,#;f,h,s5t,w;(;c2d,*,l5#,uqs;f,g;a7i6o5yt;h,r;p,w2;c6*,r5;!cs;se;ac;i7o6u5;~,t;b,hp,rd,t,z;bm0l5m,p;!c5tuo;(,.;a9it,m>8-l7u5yhr;fr5s1;ep;ew;go3;g,l5n,rf;b,f;aPbKcric,dnJffu*,gHiDkAoh,p9t6u5yT;dehNr;s6t5;ab,ob;ihw;aOmas,u0;c6.r5;%,w;iDub;f7ms,p5t;!k5;coI;!o3;gurGn5;at;ah;b7mu6uo5;&;rg,#;ir5ub;cs;cs,h.;a8i6o5;j,ms,r6;b,h,lsYr5;#;c,?,m1ns,r,#5;!im;l,t;=;aGdDn9r5;a6em,u2;!s;b,)5;!sO;a6[la5ulp;);)5r;!<;e6i5od;rb;!h;!k=p,mad,r,#;p,t5;!@+ug;a6i5-;r0Zs,t,vC;*,r5;g5t;!pu;aNiIlp,n9^7u5;do3r5;%;f,v5;id;a9e5;f,i6l5ref1tnDu?K;is;rep5;<;d,l7n6v5;da;if;ab;fi/Ol8ov7~,t6uj,vr5;es;=3on;!.;`,s;!f5l0Cr;!r5;et5_;.;i5o3uc;rb,v;a01eYiXlTnJoHr7uo6wo5;/;lc;a6-5;=,$;c,g1ob9ug7w5;a,$,r5;of;!ef5;as;!eta5;ks;$;n,o5;?;aBeAi9ob,u5;f4o5;p5rg,s,w;!m0;!$;b,m,rg,w;!b,lb,&;b,h,l,m5rb,#;(,m0;-;ei7ie6o5;f,h,m;*;f,y;a,b,k,ov;e5*;co3f,n,%,rb,s,w;~;e7ol5;!nw5pu;od;h,l6r5;ht,%;!p;ap;ad,m7os,r6u5;d,lc,r,s;uc;ob", Actor: "true\xA6!1:#$%&()*+-./<=>?@[]^_`~:st,er,en,on,re,ar,ess,it,nt,ri,te,ss,ti,an,in,le,ce,de,is,or,ch,at;0:7B;1:7G;2:6A;3:7F;4:7O;5:7K;a6Nb62c4Ud4Be41f3Sg3Bh30i2Uj2Qk?2Pl2Km26n1Zo1Sp0Vqu0Tr0JsQtJuHvEw8yo6;gi,ut6;h,ub0;aAe9i8o7r6;e#l0+0;m2rk0;fe,nn0t`,z)d;~h$m2ld0;ge e)n0+0nd$0r.1;et$7i6oyF;ll5Qoli55p,s3Z;>,?a2U;n6s0;c@,d$03;ao^ea`,e9h$api5iktok0o8r6ut1yco&;a6%dseLo43;d0mp,nsc.0Bvel0;ddl0u1G;a0Q`n7%6na4#0;ag0;i3Oo0D;aiXcUeRhPiMki0mu26oJpGquaFtBu7wee6;p0the)t;lt2p$7r6;f0ge&,viv1;h6i-%0I#),v^1;$o,um2;a8ep7r6;>g0eam0;bro2Nc2Ofa2Nmo2Nsi20;ff0/sm2;tt0;ec7ir+,o6;kesp59use;ia5Jt3;l7me6An,rc$e6ul;r,<;di0oi5;n7s6;sy,t0;g0n0;am2eph$d,ow6;girl,m2r2Q;c(tIni_ c+3Fr6;gea4v6;a4+1;hol),i7(%6ulpt1;wr2C;e01&;l1-;aEe9o8u6;l0nn6;$ up,?gE;gue,@ mo]l,of0;a4Zc8fugee,po32se)Qv6;$%d,olu=&6;)y;e6luYru22;p=o3T;bbi,dical,pp0;)t$6e%;back;aYeWhSiRlOoKr8sy`o7u6;nk,pil;logi5;aGeDiBo6;d9f*1g7phet,s6;pe2Kt+u/;%6ramm0;+1y;igy,uc0;e#4Nme m?i0Un[6s3E;!<;a7si6;]4;`0;ct+i39nk0P;dca0Oet,li6pula50rn#);c2I=c6;al scie6i2;-i5;a6umb0;nn0y6;$,ma/,w.ght;lg.m,&e0;a8iloso7otogra7ra6ysi1V;se;ph0;-om,rmaci5;r6<i1T;f_m0s&;i3El,nel3Yr8#1tr6wn;i6&;)Wot;%tal,iah,tn0;ccupa4ffBp8r7ut6;ca5law;ac@,g>iz0ig2Fph2;$3t6;i1Jomet6;.5;ic0sp.ng;aBe9ie[,o7u6;n,rs$3J;b6mad,vi[;@2Vody;i6mes^,phew;[,ghb1;nny,rr3t1X;aEeDiAo7u6y#ic;m8si16;d$3gul,m7n6th0;)Dk;!my;ni7s6;f+,sus,t0;&,#0;`>ic,-1r`a4;gi9k0n8rtyr,t6y1;e,.)6;`;ag0iac;ci2#ra/;a7e2Aieut%a4o6;rd,s0v0;b_0d7ndlo6<,u(a/,wy0ym2;rd;!y;!s28;e8o7u6;ggl0;gg0urna2U;#0;c&,dol,llu3Ummigra4n6; l9[l,fa4habi42nov3s7ve6;-1#ig3;pe0Nt6;a1Fig3ru0M;aw;airFeBi#oAo8u6ygie1K;m>6sb>d;!+a8;bo,#6usekN;age,*;.2;ir,r6;m7o6;!?e;+;d(<0#y2C;aLeIho#Girl26ladi3oCr>d7u6;e5ru;c9daug0Jfa8m7pa6s&;!(4;a,o6;th0;hild;al7d6lf0;!d*;ie,k6/26;eep0;!wr6;+0;^ha,n6;i6tl04;us;mbl0rd%0;aDella,iAo7r6;eela2Ni%d;e,(6#$ pa(4;be),m2r6#0;unn0;>[,gZlmm17n>ci0r6tt0;e6# lady; m)shal,figXm2;rm0th0;c&oEdD@ct.Cm8n7x6;am?0[ll%cy,i@;emy,t(pr%eur,vir&m%ta1J;c8p6;$1loye6;e,r;ee;ci2;+1;mi5;aKeBi8_k,.7u6we02;],t`*;ft0v0;ct3e=7plom~,(6va;ct1;ci2=2;aDc_3f%cC+y,nAput9s7/ctLvel6;op0;[1Ge6ign0;rt0;ee,y;iz6;%;em2;c&,l0;d8nc0(]v7ug6;ht0;il;!dy;a06e04fo,hX+iz%WlToBr9u6;r3#om$6;! (p(s%t~6;ive;e3+6;ic;lJmGnA_d9rp_al,u7w6;boy,_k0;n6.0;ciTt*;?3;fida-Ag(<Ss9t6;e0Kr6;ibut1o6;ll0;tab@,ul1O;!e;edi2m6pos0ra];a0EeQi<i6;&0;@ag8&7um6;ni5;el;ue;e6own;>0r6;ic,k;!s;a9e7i6um;ld;$@6f;ad0;ir7n[6plFract0;ll1;m2wI;@b.6o;ty;dBptAr6shi0;e7pe6;-0;r,t6;ak0;a?;et;aMeLiJlogg0oErBu6;dd0Fild0rgl9s?*6;m2p7w6;om2;$s&;);i7o6;!k0th0;cklay0],gadi0;hemi2oge8y6;!f.e6;nd;ym2;>;cyc6sR;li5;~box0?gs;by,nk0r6;b0&7/6;nd0;!*;c04dWge4nQpLrHsFtAu7y~ull6;ah;-7t6;h1oG;!ie;h8t6;e6_ney;nda4;ie5@6;/;s^00tr&6;aut,om0;`b^8i#o7=s6;>,t;crU;hop;o#9p6;)i6r%=S;=6;&;@;a9[#1im3nou8y6;bo6;dy;nc0;ly5rc6;hi5;mi8v6;%tur0^1;$;ni7r6;al;#r3;~1;_;counBquai->Arob9t6;ivi5_,(6;<;#;~;[;ta4;-", "Adj|Noun": "true\xA6:!1:#$%&()*+-.:re,er,ar,oi,al,ra,ni,oc,tn,ts;(linav,b%a,ci1Bd15e0Hf0Fg*0Dhs0Ck0BlVmRnMoLrHsEt2woll6xelNy0;bbF)0;n&siv,ropme-+;aA$cGhgil,lu9n5#4s0;ap,eb,i0;c%,laicJn0ror01;im0&ss$pmi,#dom,u04;ef;la,pxe;a2e0;bmucPc0dis$,itN-+,uti.n+,vlE;onOselo1;i)v,.N;da;f,uqs;ioegruFria.pu,se0tun,u&nO;cxe,lem0;oh;a$,e2iaf,&0;n0#pus;es;dle,imeKtt(,vlis;obat,rp;a3e2gie#v1&na0;pm+;os;et,kot;cilbupWidem,t;i#t7ott2u0;i0rdmuh;dem,meB;ob;a2e0lews;bQll%0von;ap;cid&#p,edi,i8n5pic*6r2t1udivid0vo;*;nMrY;e0om;bil,n0;eg;im1&ssefo0;rp;#t;c1r0-etop;es,t;iE#0;mmR;c(s,n(b,r2;%,ibbur,ul;ggan,lr0nnuc;ad;ei0lah;hc,rb;ci.Mdurc,gas,lF*ErutDt7v0;%g,i0;sne4t0;a1iguf,uce0;xe;l0n#tla,#poF-es$p0virU;$;ffo;a3$cnCi0urb;le,r0soppo;ov0uov0;af;*drob0ud%gE;us;ai*m,uf;f,)m,tuor;am5ba2i0os;b0nev5;om;irHt0;#vn0s;+;!ef;uj;ehs#taw,iu3log,n0)dna.;obagBuor0;!g0;#dnu;lf,q0;il;hp%g4m3pe,rt2ss(c,t0;c)0s(p;!-a;em;edaca,+;!om0;ed;av", "Adj|Past": "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:er,ts,oc,rp,re,cs,ro,uo,la,ne,mi,ar,es,ed,ra,xe,ni,el,ol,us,ht,ps;0:4Q;1:3C;2:3W;3:4S;4:45;d8n6t5;=pu,f],nrub,s^,uhs;e5*w,wonk;korb,zoX;e5n+b,oo$(dnu;br4Qc4Gd45ffu4g3Th3Ii2Wk2Ml27m20n1Op1Jr0Ys0KtHvDwCxiByaAz5;a8i5;disb_,-5mo$uc,nag*,*`ua;ice~,rt.c5;!>;d,ma;c2l2;f,m;en0^ley;iec0lov1o6(s5;bo,#;l,m0&5;!/;aSb>1cMeg?t,fiKhgil2iJlem,nEoDpC*Bs8t6u5;as,m;if,o5;nk,~,r;ap,e6i5ujda;l,wt;gg_,r2Ruq0;p/,$3;ecca,oda;n,uq,v2;ahc.,emg7i6+5;)3m;ap,op,&;a5ua;rf;c@,/l,nu,v1;g,l5;pu;e5ir$0;f8j0l7p5r3to&;s5@;#,_;=,gen;fa,[,(p;cHdGeFiDlA/9[8picit9r7$,vit5;l5om;uc;b]ec,egga@,g26%2t.cn%,u1Y;)af,mulli;na;e6f1osi,u5;c-c,g0/s;!r;c5ruf1;aF#ppa,o0Q;h,p0s;!ilo04pu;i5ude;d2lpm%,xot1;aFiuE.cDoBs6u5;!cof,fn%;<?b8e5ip;co&,lb,r5;p5$3;!>,po;me;lc,p5;o&,@;il;rb;b,e5ib;l5rc1t;#,p;aOb1eFiEoDrBu5;c9j1o8s6tca5;funam,rf;a5.,sa;em;l%,vaG;!=;efe5i4;d,&;b,l%,$0vaC;~1t,uq0;dB`Ummah,t6v%5;!#,nu;-,s7t5;a5ulc;b,);ig0u5;lf;i5liweb;snZ;),ef,hs,p#p;a)e,ir4m7^ev2p5?w,yto#e4;<t,i5;r4uqe;<c,u5;p,$;eEi9n7o6ru5;b,t;dnaba,saZ;a5u4;lp,t;a6bmNfe5lpi1Cm(t2oj;d,r;r6$5;!_;!d,t;#),`gn#4k5pmad,ta#`;aew;aAlehwU/Or6u5;ssa;a6of5;>,[;!h5-;!c;e4rf,t;aIbGcyc0eEffab,iCk[rw,l8t6zz5;ad,up;nurgs3t5;=,ob;i6ortn5;%;hc,r5;g,`;a5ob;f,t2;l-?p,v5;];as3muh,+5;rt;=;aDc9iZo6?5;m,p;ms,o5$;c,h,l5;(vo;a6ip,o5;hs,l;p,r5;c,t;b,os;f9l7pucco6r5t;av,d,f,*w;!#p;-r,p5;/,pa;i6si5;tas;ceIdHlFnErDs9t5;<7r6s5;uj,ym;ec;!g;n6sa5;lc;et1;[;ev,*h;g3u;auq,pm5;is;e,om;~;cCs5;aw,i5uR;l8n5r+n;i6r5;at;f,m3;bat5op;se;*6ta5+t;r5w;);aBd9]-,g7n5?hc;<2^oT;>;a5ulp;j,n;]wonk5uj;ca;!c,gSm7n6r+5;)3;am;ad;$;aEeDiug,n8%,r6wo5;rc;a5%0;ug,wa;apFe6ilb,u5;ow;mm%0~6t5;[,@;_;en;f,hs,^;alp0n6(ip,ud5;#,o6;a7ei(p6+no5;&;@;h7l6v5;da;ab;.;#;os6u$3;id;ba", Singular: "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:re,oc,ra,ni,er,ts,ta,na,am,ht,ir,ro,or,ot,oh,it,ip,ed,ci,ne,od,ac;0:5T;1:52;2:5I;3:3I;4:5C;^5Id4Xe2Rf2Qg2Kh29k26l1Im1En0Zoy oy,pu 0Xr0Ks0Jt03u01vt,wZx( t,y5;aWdVgQlKmJnnIppHrAs6t5;ei%v,ic;p7s5;abme,u5;h,p;>ua,yg;a6o*5;ngis,<bal,v#3H;l8+7t5;i5_muc`,on,u1P;lim,ng1;c,rg;as,grDub~ov;op,up;arg,ub;mut,on$e;-o+,f8i7l5oponom,po+p;a,e5of,ug;b,j;maf,`;dag,(if,nogaH#tt5y-;ub;e*r),g8iffe,&.,#5;l6n5;e,ys;c,la;[,`;egart,ob;r5w; x,%;eiv3Ho5;hs vt,r;_m,r. evi5;rd;cFeEhg/ +muh,_7%) 36s5u+ep;af1Gi5;aw,eh;csAd8i7lat,r6t5ve;n$s1xe;ef0#t4;^ffe$,lc,pic0touq;ic5=,u);ca,&;!a;k%m e(f,v;e6i5;d#v,r)1;l6ps5s2B;a,=p;a1let&;e^d&,#.o,ucu3;aDe5o`;bmun,faw,i6m<f0n5yH;n1wo;calg,da_Yh3l]+2p8r6ss`,t5;!em,n=f;d,%5;b,c;!$5ucco;!>Z;c,ewr2Fl5&mes,w livic;l5pmexe;ec,[#t3o5;c,d su;gel,y5;al;aHeAi9o6rut( xat,ur5w=b hsah; em?,(;@5tn3;^d(p,isop5;(p,s1;su$,*leg;g?*p,iAk9t7v5;a5o;eh,h,r;eleks,ti5;k,m;^2opstuo;la,pas;e5ol tn]u);b,co;a6e5o=,ume.+syr2;lb=p,&m? da,)ys;et,ls d+5;rg;aAebal dr$0l8o6ufd+h,wob5;! #pus;?cs5%c s-)/2;! h1H;~ en5iW;?p;binn3cLdeKeJiHmGnErAt6u5;rcca,t/;eIi6>bus,<p,s]ep,t5;iuqca,ub0;c0p5;~,s?;de.3en7r5um;efe5$;d,r;im,uf;~,es%,/u,ruoj,u5;b/t;ic4m-;n4pus%m,r5;e*m,>ut,ub;d<,m*o,#c;m,p;],i*bbI;c6%m noi)e5;uq;iDurt pmud;cDgu=Asi6t5;a4olc;m6n%5%p,tef;g,v;elb,ri5;ks;.5ob,t;kae5;rb;iwdn5nZ;as;ge,[,&5;ddup,.8k+b,l6n5;eve,&,<m;b5iec;is;!on;eihcsEfo &ps;b/t,dis17gat11[,k$,l0Qm0Kn0Es06tFuqEv6z5;ah;i5#s tfos;ssAt5;a8ce6_c&5om;!s1;j5ps#p;bo,da;go#rp,@iAr1S;im;aHe2inumm$,<t,som;aHiCo8u5;lf,t5;a),i)5;&;d6nyek,y5;ep,$;ce5@5;+;csibe8dd7n5ps0r,s,teppa,us;!ab5>;ru;ul;lp;b0^f@rHgG[o,lDmi)(Tng-,p,r8t5;e6s5;e,oN;ca; tluaf4bet#v8dyhobr3>c6t5;in,sbH;ele,`;~;!&;$o2p6u5;sn$;!met;/f,=rA;ec;ael( sseBi6opr5;up;dar8me9r5;h6n5p#t_;us;gih;ap;rp;~,o5;em8hp7m<h,t5;r5s;]nu;daeh;os;ag o]iv,i8o5;h,s5;e(5ruof;.;l,t5;#vo;ahw,b6pma5;xe;a7i5;cuOdn5;-;ll9t5;e6nr5;ut;g5m@;ev;ys;l9n6<hs,t5;$;av6ecr5;ep;da;ov;nw5pu;`;rt;eFiEluHn8r5;a5ow;c tide5ug yt/ucM;rc;e5uo% yI;div1g7if,kc6piNtno5;rf;ab;el;id;leye,maryp,pil,rg;b7p6*&d<$5;nu;om;aAh*4#6t5;?;t6v5;/;aw;];es;dK.e,lHmGnEpoDrBt5;!c9$8si5*;#tca%2*5;);hc;%n;at;b5>ehr;af;ib,t;c[,i5ut;lc;!][e;bup0$,r5;ag;(;em", "Person|Noun": "true\xA6:a0Cbreh,d0Ae02ffilc,gZhtiaf,jd,kXlSmRnKoJrFsDtBxAy0;a8bur,d6ks,l4nn3oj,s2t0ug;i0tik;nirt,raM;iHtap;af,ep,os;il,lo0;d,h;d0naQolem;ap,e;j,r;am,er;a0cidenOeloiv,ra;m,n;dle8kn4rebmaBt0unev;am,tW;e0ime;k1mmus,t0;nuh,top;ab;b,derfTel,lf;a3i2n1ref,w0;ad;if;bGhc;e1itsir0v;hc;d,j;ac,ron;atsyrc,e3iag,l1op,rae0;!p;ah,i0;b,g,h;wej,zah;c9oo0;rb;n1r0;eb;aw,ik;d6g5i3n2s1v0;e,ilo;or;al,eg,ims3;loj,x0;id;ap;aj;eer,or,r0ub;aw;jed,l1m0yam;la;o0ue;iv", "Actor|Verb": "true\xA6:dren,eDfoog,hcaCkBloof,mooFn9pm8r3ss2t0yll6;c0iurcer,nerap,olip,pircsnBsoh,uocs;etihcra,idda;ent5ob;e0otcod,ueffu6;e2h0;ct0su;ub;nigne,tnulov;iw;am,oipm0;ahc;eeg,o0;oc;diug,gduj,mim,ta0;iliffa,uda0;rg", MaleName: "true\xA6!1:#$%&()*+-./<=>?@[]^_`~:an,ri,en,on,el,er,ar,ha,in,al,ie,is,nd,st,as,or,us,es,ne,lo,to,il;0:H6;1:FZ;2:DS;3:GQ;4:CZ;5:FV;6:GM;7:FP;8:GW;9:ET;A:C2;B:GD;aF8bE1cCQdBMeASfA1g8Yh88i7Uj6Sk6Bl5Mm48n3So3Ip33qu31r26s1Et0Ru0Ov0CwTxSyHzC;aC@0;cChid,ka$a,nAT;!hDkC;!*y;!*7C)y;aJevg%BSoEuC;%,rFVsCuma,v.;if,uf;nDsef,[C;ouf,sef;aCg;s,tC;#,h0;hli,nCrosE1ss09;<,nC;!ick;avi2ho5;aPeNiDoCyatt;jc/ch,lfg#g,odrFutR;lFnC;f8TsC;lCt1;ow;bGey,frEh(m,lC;*d,iCy;am,e,s;ed8iC;d,ed;eAur;i,=(l,rn2sC;!l9t1;lDyC;l1^;lDtC;!);ace,y;aK)nDAiFladDoC;jtech,_dymyr;!iC;mir,sDB;cF+0kt@,nceDrg~,vC;a0ek;!nC;t,zo;!e4St@;lCnce,s~y;!%tC;-9J;ghur,lCm70nax,$,sm0;$Cyss];ch,k;aWeRhNiLoGrEuDyC;!l2r&e,s1;n6rki;av<,eC<t0oy,um0;ntCRv@,y;bFdAWmCny;!?DmCoh*u;?o,/,y;!z;i?,y;mCt4;!my,othy;adEeoDiago,omC;!?;!d@91;!de4;dFrC;%ce,rC;#ce,eCy;ll,nce;!dy;dgh,+,iCnn2req,tsuki;chi,ka;aYcotWeThPiM_bod0oKp%c2tEurDv%AEyCzym1;ed,lve>2;aj,]h;#FeDuC;!aA;f#17phEQvCwaA;e77/;!<laCl9;v,w;_m1rBuC;leym#e,ta;dDgmu=,lCm1yab&ga;?,vio;!dh*t+,n9;aEeC_mo;lCrm0;d1t1;hid,^,qu1Jun,wn,y^;aDba>iEDkou,lim,pp,rgCth,ymour;e1Dio;m4n;!tC;!/,y;eed,lFmEnCqib,`shi,ul;dCjay,t-o;eep,ro;!iATk(o,mC4u5;!ik,vat@e;aZeUhett,iRoGuDyC;#,ou;b99dDf4peAssC;!(EG;ol00y;#,bLcco,dJ(,geIh0lHmGnEry,sDyC;!ce;a$o,coe,s;!aCnBU;ld,n;#,eo;a7Ef;lio,r;e3Eg2n9olfo,$C;go;bBNeDH;cCl9;*do,c86h54kCo;!ey,/,y;cFece,gDid,ubByCza;#sh,n06;g/,iC;n.d,s;ep;chid,fa5hH-2j]h,lGmF=EoHp+5sDul,wi$,yC;#,m&d;+d,m4;.DSolph;iro,&;f,ph;ul;e9C-C;cy,t1;aOeLh~JiFrCyoG;aDeC;m,>1;k?h,vit;eDoC;tr;rre,tC;),ro;!ipClip;!p6U;dro,rcy,tC;*,e9JrC;!o7;b_,draig,o_,sc.,t$62ulCv8I;!/,o7;ctavio,i2lImH=rej,rGsDtCum6wB;<,`;aDc6k6m0vCw.d;.do;ma;i,vR;*,);aDeks#dr,ivC;),i2;f,v;aNeLguyBiFoCuka;aD(,j4l0ma0rC;beAm0;h,m;cF(s,g5i_,kDlC;],s;!au,h~,l?,olaC;!i,y;hCkCol?;ol?;.,d,~,ls1vC;~le;hom,tC;e,hC;#Cy;!a5i5;aYeViLoGuDyC;l],r1;+mDrad,>aC;fa,p+;ed,mG;dibo,e,+mE<],ntD$tz,sC[sa;],he;e,y;ad,ed,mC;ad,ed;cGgu5+i,kFlEnDtchC;!(l;a`,ik;ho[e,o7t1;a)e,eC3+~,olaj;ah,hDkC;!ey,y;aDeC;.,l;(,l;hDlv3rC;le,$ll,v4T;di,met;ay0c00gn4hWjd,ksim,lTmadZnSrKsXtDu$c7VxC;im~BKw(l;eHhEi?,tC[,y?;!eo,hCia7;ew,i?;eDiC;?,eu,s;[,w;j,o;cHiGkFlEqu<,s+ll,tCv3;iCy;!m,n;-,&;(,o7[;#o,o7[;!(C-,o7[;!l8o;fred,<h,ny,u5;achDcoCik;lm;ai,y;amDdi,]h,mC;oud;adCmad;ou;aulC/j;ay;aWeOiM_yd,oJuDyC;le,=1;cFdEiDkCth2uk;a7e;gi,s,z;ovic,vig,wig;!?,iC;#o,%;g0nn/,r%DuCvro,w(l;!iS;!zo;am,n4oC;n5r;a9Yevi,l#d,nHoF>2t+EvC;eCi;nte;bo;nCpold;!a82(,id;!nC;aAy;mE=1rDsz_,ur%Cwr6K;ce,t;ry,s;*,beA&t;aOeI+lHiFla4&rad,rDu5SylC;e,s;<tCzysz`f;i0oph2;)0ngsl9p,rC;~A9k,ol_s;ed,id;%0iGnDrmCv4Z;it;!dDnCt1;eth,y;$ck;r,th;cp2j4mEnata,rDsp6them,uC;$;im,l;.,~;a03eXiVoFuC;#,lC>3;%,iC;#,%,o,[;aQeOhKkub?,nIrGsDzC;ef;eDhCiah,ue;!ua;!f,ph;dCge;i,&;!aCny;h,s,th6J;#DnC;!ath6H/,n72;!nC;!];!l,sCy;ph;o,qu3;#,mC;!i,m6V;d,ffFns,rCs4;.d,emDma-e,oCry;me,nimo;iah,y;!)y,rC;ey,y;cKdBkImHrEsDvi2yC;dBs1;&,p2;ed,oDrCv<;ett,od;d,s61;.,]5W<1;a,e,oCub;b,v;ob,qu];aTbNchiMgLke53lija,nuK&ut,rIsEtCv0;ai,suC;ki;aD+0iah,maCsac;(,~;ac,iaC;h,s;a,v-Cw3;!g;k,nnguaq;nacio,@;ka;ai,rahC;im;aReLoIuCyd6;beAgGmFsC;eyDsC;a3e3;-,n;b)`;h,o;m2raDsse3wC;*d,/;c49tio;ath,ct@,iGnDrC;beAm#08;d$k,rC;iCy2N;!k,que;n0Tt@;bKlJmza,nIo,rEsDyC;a`,dB;#,s0;lEold,r2IuCv9;hi`,ki,tC;a,o;#,ey;k,s;!im;ib;a08e00iUl%ToQrMuCy@gy;iHnFsC;!taC;f,vC;!e,o;n6tC;),h2;do,lC;h)DlC;auC)Q;me;aEegCov2;!g,@C;!io,y;dy,+m;dfr9nz.o,rDttfC;$ed;#,d47;!n;acoGlEno,oC[eppe;rgiCv#ni;!o,s;be6I],lC;];mo;oFrC;aDh*d,rCt;it,y;ld,rd8;ffErgC;!e7iCy;!os;!r9;bElBrCv3;eCl#d,r4Hth,y;th;e,rC;e.,i(C;!i4;aXeSiQlO@re>,rCyod@;aHedFiC;edDtC;s,z;$ch;!d42e$11$C;ck,k;nCs2;cEkC;/,lC;-,yn;]L<C;!co,zek;etch2oC;$0yd;d5lC&n;ip;de$FliEng,rC;d-aCg4n#do;=8;pe,x;co;bCdi,hd;iE$C;ce,zC;io;#,%,o;b%ez2dZfrYit0lTmMnJo3rF>eb0th0ug%EvCymBzra;#,eCg%y;ns,rett;!e;gi,iDnCrol,v3w3;e>8/,>;cCk;!h,k;och,$Czo;co,qC;ue;aH)GiDmC;aGett;lCrh0;!iC;#o,o,s;s1y;nu5;beAd1iEliDm2t1viCwood;n,s;ot28s;!?,jah,ot,sC;+;a3%;!dGg6mFoDua2QwC;a2P-;*C;do;oZuZ;/;a04eTiOmitrNoFrag0uEwDylC;#,l0;ay^,ight;#e,dl9nc0>3;m-FnD$0ugCvydGyle;!lF;!.d,nCov0;(l,/,y;go,iDykC;?;cCk;!k;i,y;*muFetDll1mit$7^C&,rk;sh;),m6$C;ch;id;#dLepak,j0lbeAmet$4nI&,rGsEvDwCxt2;ay^,ey;%,-;+wn,moC;=;ek,$C;ck;<,nC;<,y;rt;re;#,le,mKnIrEvC;e,iC;!d;%,iEn(l,rCyl;eC-,yl;l45n;n,o,[;!iCny;(,_;iC&;#,%,&;a0Fe0Ch03i*0lRoJrFuDyrC;~,[;rtC;!<;aE<tC;iaCob.;no;ig;dy,lInErC;ey,n(iCy;s,[;nE@,rD>aC;nt3;ad;@;by,e,-,l3t1;aHeEiCyde;fCnt,ve;f@d,t1;m%Dt4;[;s,t;rFuDyC;!t1;dCs;e,io;%C;ce;aHeG$sC;!`C;phCs;!eC;!r;>2t;d,rCs;b5leC;s,y;cDdrCs6;ic;~;lHmFrC;ey,lDroCy;ll;!o7t1;)1iC;_;!eb,v3;a09eZiVj@n,laUoSrEuCyr1;ddy,rtK>2;);aKeFiEuDyC;#,ce,&;ce,no;#,ce;nDtC;!t;dDtC;!&;#,&;dFnC;dD<C;lav;%,&;!foOl9y;bby,gd0rCyd;<;-e,ke;bElDshC;.;.,lL;ek;nIrCshoi;at,nEtC;!raC;m,=;aD+C/;rd;rd8;!iDjam3nCs1;/,y;`;kaMlazs,nHrC;n9rDtC;!ho_mew;eCy;tt;ey;dCeD;*,iC;le;*1Nb1Dd16f&so,gu>3hm12i0Zj#i,l0Bm07nTputsiSrGsaFugu>EveDyCziz;a0kh0;ry;o,[;hi;aMchiKiJjun,mHnE&,tCy0;em,hC/,ur8;ur;aDoC;!ld;ud,v;aC-;#,=8;!(,ki;baCe;ld;ta;aq;aMdHg(8tCw6;hoFoC;iDnC;!i8y;^;ny;)7rCy;eDzC;ej;!?,i,j,s,w;!s;s,`lC;iCy;!y;*,iEmaCos;nu5r;(;^,r,t;aVbSdBeJfHiGl01&Fph&sEt1vC;aP-;&;e,o;so,zo;!sR;!&ZrC;ed;c,jaHksFssaHxC;!#dC;),rC;e,os,u;#dCei;*,),r;=C;ro;%;eDrecC;ht;rt8;dd3-,n,sC;taC;ir;ni;dDm6;*;#,%;ad,eC;d,t;-;so;aGi,olErDvC;ik;i#8;f8ph;!o;mCn;!a;dGeFraDuC;!bakr,lfazl;hCm;am;!l;.lF(,oulaye,ulC;!lDrahm0;#;ah,o;ah;av,&", Uncountable: "true\xA6!1:#$%&()*+-./<=>?@[]^_`~:er,te,ic,en,ar,th,se,is,ne,ur,ce,or,in,re,ta,ti,na,le,us,ss,an,li;0:2F;1:34;a2Ub2Lc29d22e1Rf1Ng1Eh16i11j0Yk0Wl0Rm0Hn0Do0Cp03rZsJt7.`^,v5w2you guys;(m9h+ky,i3oo2;d,l;ld~fe,-;ap<,#[cul(,i2;-g(,ol1P?e;eChAi9o7r3un2yr`ny;a,gs$n;aff%,ea1Lo3ue n<2;);ops,u2;b]shoot2Ps#s,t;nAo)pas$,wn2;foFsfoF;me off,n;#2und#;e,mod2T;a,nn+;aEcDeChBiAki9o8p7t5u2weeps?k0;g(,n2shi;l2shi-;ight;a@07e2;am,el;a/2Jeci0;ap,cc#,me)2B;n,ttl0;lk;eep,=gl0<ts;lf,[$,ri0;&#y,+s<s;d0Vfe1l3nd,t2;+h,.n;mon,t;abi0e3%2;e,kets;c2=s,laxa10*(ch;ogni0Z>a0Z;a8e7hys6luto,o4>2ut1;amb],m+0s2$n*;&*,s0K;l2rk;i27l&,yG; ed,%s;a/,trol;nt2@0L;i0s;bs$tr%s,v#crowd1Pxyg&;a4e3owada2u$lla;ys;ptu-,ws;il po~Y@o[l *c.i1;a9e7o4u2;m2s%;ps;n2o*;ey,o2;gamy;a2cha0Dl`choly,rch`di*,?ll.gy;sl0t;chi-2g%,j1Grs,)ema1P; ](n1Bry;aught#,e5i4ogi3u2;ck,g11;c,s1L;/,ghtn17ngu+1Kt#atVv#;a)#,+U_;(a$,=d#g(tOn2;%k#s,ow]dge;e2upit#;a2llyfiFwelry;ns;/,gn<5mp4n2;f<maZt#2;-t,s?$;a@R<t2rov;`/;a6e5+t<y,o2ung#;ckey,mew<k,-3o2rs#adi7spi?~1u* (>st;ky;s1y;adqu($W>;ir,~but,ppiGs2;hi2$;sh;&e7l5o4r2um,ym[s10;a2eY;niT_;lf,>;ut2y/0E;&; 2t%s;edit0Gpo2;ol;aM%Elo.,o3.nit2;.e;od,rgive2.iZwl;-_;(Bcono0KducaA]ctr8n6quip7)%s,v#y5x2;+t3p#2;@*;&/;body,o-,)06;joy2t#?=2;m&t;%i1o2;n%s;@R;n=gs,);emi*,i5o3raugh2y[s1;ts;pe,ugh,wns?i2;rs;abet0/,s2;honY>pu2;$;aCelciBh9iv%s,l7o2.r&cy;al,ld w5mm&?4n2ral,ttH^coA;f^iGt 2;ed;ry;(;a_%s,o)0;es;aos,e2;eLwJ;^;d,rN;a7i5lood,owlG>ad4u2;ntFtt2;#;!);l~(Is2;on;g2_;ga2;ge;cJdviI#oFirEmAn5ppeal co.t,r3spi2)]K;r=;i)met2s&2;%;i5y2;o3)2;=g;-;*;&4n2;es1;ty;ds;craft;bi7d2[u6;y[2;mi5;/;id,o^2;@2;cs", Infinitive: "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:er,ni,ed,rep,ts,oc,uq,xe,mi,rt,la,ne,lp,ar,ra,me,il,ps,or,ae,na,ir;0:AI;1:AP;2:9K;3:9V;4:9N;5:A0;6:AR;7:9B;8:AG;9:9D;A:8E;B:AS;C:AJ;D:AB;E:AQ;bB0ciAYdA8e53f4Zg4Vh47k3Ul3Gm36n2Co2Ap23r1Gs17tYwSxRyF;aNdob@,eMfKlInHoGpucco6RrF;av,c3ub;j4=3n`;ap64%;#,pF;itlum,m96pa;eFsitas;d,*[;bo,vn2;lG.Fs,ws;eb,rop;],s;e=&,i9Y;>dhtiw,eJoF;dHl/Gm,nk,rFs,(C;g9Orob;!ws;ahs8L<;hcse,n0rBs;a63c0Ee0Cfi0Bi06l05nXoWpUrNsGuF;cr9Z^;eJiG)9uF;bm2jE.4;l4oh,sG+F;!);b6e96n8M&;f7gFlom,tta,v2V;g6$;aJeHoFuh;ba,hApF(1;%,-,rup,s2E;ssa,vF+;a,b6#,id,$;pFwht; ekat,%,-;aEec9lucs,@t,oEurFyrc17;e,rWs1;l/,ob0r;aLeHiopG^67uF;ad,omr6;$p,pa;l0mHs#GvF;e5mucric,$;!p0;gua,ref;usrup,w;aAu51;awa,bHc[os,de,efDfo.0mGo=A],sF*,+;iv0ybab;b6da,[3o;ahFih7T;$,);=u,s;ba,#g,gDmmu=,rprF;et7;aKeIiHuF;dFr1Z;ba,%;de5p3r5L;lFpA;e,f0l2;d0#,<,rFs1J;et7f0tF;ta;sGuF;cof0$m;aKeFucs1;fIrpHsF;bo,sF;a,op;-,p6;n2o5;pr6?h;_ppa,eGoliat,ucF;co,n2;bmXdSfQgOhMpKtH*n2vFwop@;es,[3)F;#,nu,s1;ac,/f,<,sGtaF;hs,lf;e*es,i$mElob;maFso5;h,p,t;pic3tF;ag,iw,ob;gaBnF;ad4[;e5fF;id,us;iIliwCnF;aGeFih,ual;g4r;*s,w;^b@,sn2;em0uF;c4n7G;aKeewJi*e,mav0oHrihc,uF;#,oF;c0rg0;hc,levF;%,<;!s;#,lr69ndik;d8gF;eDr7N;_07eWgiViP@4NoNrGuhs,wF;a],^d;aIeHoEuF;oFtr63;jEm;cs1t7vog;eGwF;!eD;!l;d`ba,isFkc0mm6s~p-;iv4simm4M;aFgCoj;=Am0.HtF;bo,nFta;iam,);<,sF;#,n2;/,s4X;dN#ac,fMhKkrJpIsHtFv[;a#ht,eews,hgieh,rohs,sF;af;row,sel;e3~,mFpah,?hs;ad;guot,tg<F;l,rB;a3fiB;a^b,dFiw;as;lg,m3;aNees,iKlIo(uc9rF;as1i3HofF;%,n5I&,sF;`.;ab@,ehwreF;d8vo;aFws;lcFm;#,o5s1+;ls,^;_QeNiJlHoFunR;rFtA;<,tap;aFi6X^4;(7;aHev8fluf,oG&-,(F;id,$;],rb@;r3ssa,truc,ve5;enk,pGuf0vF;>8#,~N;#,m2+;cn2nF(;`;_QcNeMluLnIrF;aFi,ul;bFm?e;%,@;aG~Fub3;hs;ht;ac;es;ajih,iGoF;l8(0;ffa.,-m;ns,rw;cVsGtF;_*C?e8;aS#f0iF;bruf0lOnLrJuFv>;gnGqF;$l0s;al,itF;s1+;eFuon;hc,p,vop-;av,e=0im1otGrFup;at,uf;sa;bGoFp12;ba,m3;a(e,up;el8*;aH~4<GtF;aRe;.4*;eHoGtF;%,ta;p,rc4;rp,t;eb,id,$GuF;b3=8;lFrw,(;c,f;e~b3fGlug4ooF;];iFub0;ns;c3Yd3He3Dg2Xht2Ui2Tk2Pl21m1Zn1Vr1Hs0Pt04uZvIwo,zF;aGiF;/0ng29sahp@;ma,rg;aTeiRiNloJoHrF;aBesF;bo,n2;m0rpF;!-,pa,s1;sHvF;eF$;!d,r;!ba,s1;aw,ecHgDl0rGvF;#,r6;%,ht,?,(;e3Rn2&;h9leF.0;b,r;ew,hCp,rF;c,g4;b-,gH/vr4A$Mrc9sF;<,rF;up;n>F?;ah;aMepm2iKoIuF;b~GllFtitW;op;tn2;mo5nF*;%,n2;cFdepA;!$;ciQdKeJiti7l0mFpicitS&o,u/ve,vit9;ag/ma,iGotF;ua;c3lF`;b6c9;m&,rc;iGnu7omF;m)9;cuTlG-t7*F;[;av,oF;sn2;d7xot7;a02iYnWoPpaOrKuHy/F;`,rF;ap;c9fn29ma,oFr21;pF?;se;aHeGod4ubF;-0s1;m-,]1;eh0;le;lcKnga1oJpF;atxuj,mHo5pFs1+;o,usF;!e5;i,)3;hc;eD<,s1;_lc,eF;dn2]1;>G/0?F;!mm6;dnFpJ;uf;eGrF;e,hp0;c,=s1pFt;pa;alc3eveRiLoJuF;co5d4giHjn1JsGtcurF;(0;nKsa;fn2;=Fngi;%,+;fkcab,pHt0*F;ca,#,nF;e,i;sF+;a,nF;aTi,);r,s&;evn2iGoF;dn2;d,fe1Ohs,mFpo;aAret%e5;)CuF;hAsn2;a01bWcVd$wd,fTgPiNkcMpHtF;`ms1?Bs#w,tF;>,[C;maIpGuF;)3;aF~c,ot;rg;.;at;cnFpm2ugC;)0;gGnF;>Bim;ig,uF;j,ms;fFiB;ab;ric4yc0;a06mF;eGuF;rc,t;.,sF;#,sa;hApU;aH[,ovFup;eF$,o5;!r;rb,sD;t8v;aGoF;os;b,#b;aRdPelOluNnJrF;al4eFof;mGvF;id,n2;b6e;>?,evaHipGupA;+;-;cs;d7v1;/;eFols1;lwonk9rd;g4nGru)Fsiv4;<,s1;am;lf,rHsF;eDrF;evo;c3ga;aRiMoLuF;lG.F+;$,o5;cGe,lF;a,);e5nF+;i,);c3rr2;bIcHfn2lGsFvo5;b6#;l2s;%,$2;!a;usGvF;$,rG;rFs1;ep;aTiRnLrJseHudF;#,o.7;$;i*9/2;ca;e2ofnF;e,i0;aJemm2iHuonF;eF`,o5;d,r;m,vn2;);h4$f0;ff6oj0t4;<;fJ=HpGrbF;@;tuo;#,siF;d,m;%,rus0;a01eWiUlRnLo5rGu>f3;%;aGoF;ffa;bmFcs1;ob;rp;aIeHoFuoG;csF]0;ba;~fCl,];bs1(rF;%8;eGohF;eb,pu;iw;bDova,r;rof;dnuof8eFw;cGf(_F;rb;c6+;nu;ehCol0;#;eb;l^f,mF;im;aBmucc6rF;osEuF;(1;id;da;us;(", Person: "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:ni,na,ar,re,el,ir,ra,or, n,ad,li,w ,no,la,lo,en,er,al,hs,am, a,ht;a27c25d1Oe10f0Xg0Whg0Ui0Sk0Pl0Mm0Ln00oSpp)t,rMsFtCuBvok*m,y1z0; yPe#,$rf;_`se&~,b8dd. ffup,e3l1r&0sk$b;b (>h,p;l0uj .$r5;@,i[,ut;l/[,n2r1s0;?<>#drQs)rom;f#<h%po,h6;m+ tt0sid t>w;im;om,s+c gn8;hlu~c,l,oleg$`y_,rh@ >l*hawE;d$rbm[,e=m,ibizx,?b #asu,$yrb ebok,*0se<ey$k,tahb;ehfeeb #atpJgob y[h0wets d+;pmuh;a5doo<&git,e1in$ig,k$b %yt,m.a y.s@dew,$Ttaek,u0;]c`1JicufnYm.%tson;demihc*,m2ta0vy;g ll0rcos;ib;aj-+b(,?h kcol&^;gIi/,n,t=hacop;a/p,e1o0*ts og#r,uka^ caput;~,lyat;cuahc,dav ~*d,hctuk-ot^a,ltih,m>p2p0;ip,p) e~ kc0;aj;!-osr5;d>6h5i?Mk~+,l/m4n2t0y @;a0tuhb rizaneb;lp,vol im9;_+ y%,icap0Go0; Fb;ac;#d>n+,<rotcod;n+,v);aDeAi6o0;(opan,ops&~i<ese[,s3t0;g#^a<lezn1l0#lc,sag;.,ih s)ap;ed;_,i0Lr0s$hoj tt(*cs,ug&f;ac,effej;as2lr5pohc0wdoT;! ci&de0;rf;suh m.das,uh;aiss1ik?t rrj,= 0rrB;okoy;em;goh kl5m1n0vy;oc; 1&0w@;d1pus;eh,n+i,&d0;ips;uh;%flXe#Kutat;e1itrZl[&f l/w,ohr0uapur;aw;ikeze,seid-A;c1e0fj;potaz (iF*bum;eb,oC;duc dik,ff%,^akat,juy,m0n$y,*h`tFss+ o#tn(2;aws,ur;og-0uabmil ^ur;av;(o,god po8iwdT#lw+ kj;fo#$mhc%,?0uoeb]`iC;o<ai#gr0<kcid;iv;cKdH(,iFk%d,lCnAop,r6ssag] /&5t1yt0;og;ih<w2n0;.,o0;rb;ons;me;aepseka2eil1iat?v,om(kc0;_;om;^;%c s(in,giv] l)va,opac0; >;a1ep,totsi0;*;b $its)Wg#thgin ecn[olf;ffe,ss]es (iMtt0;@;l1o0;ow;ih;a1=y0;eb;&bil,tsue;abnFe)fgeFiD?9n4ooh #b3rof 0;=si1yrn0;eh;rrB;+;a0omm9;l0r-ya;abm1&~us &fe0;ik;it;gi1h#0;[;tn0;as;^6m0;ah;is;iveso/m $dobols,md-0;ur;fi>hk zCgag yd],^Bma8n3ro,s0yne,zr;(a<hc1i0;%;(;ayt3$h2od%_ oge1y0;hc;id;);at;bo kc%1l i]0;.;ab;ek;iw", Adjective: "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:ni,re,ra,ne,et,er,no,os,ts,ps,el,or,la,ae,il,ro,on,ar,se,dn,na,lo;0:AQ;1:A1;2:9F;3:BM;4:9W;5:BJ;6:BH;7:89;8:7K;9:B3;A:AN;aBSbBQcB6d8Ee5Df58g4Sh4Li4Kk4Il3Lm3Kn32o2Yp2Tr2Gs2Ct0Dutis 1w0Cxuaf,yB;a0Ab%en,d08lYnXoc,peeWrFsDtCweOzB;oow,t#N;f]c,ippu,liug,#op,s(;a)g,_ah,(uc,kl8tBwoR;`,%;aKeHiah,oC.,rB;em,+;sEtB;a_5cCiBlus4uta7;bih1dua;afsitas,id]tn2;ivBElupm2&s;eCif,p8BtBwolf;aw,tij;hc;_GeFit$t,mEoh,rBs^cen;(?,oCtB;ib%,n2;*h,pm(;i3o-N;rd;eg/,oces;ls,rc;am,r31;d#k,(al,ht*m,iad,kJlirf,mees,nHrCthgiBur0;n,s0;aEeCobhgien,uB;oh,s;dBt%uq;le,@;ey,~hcs;amow,oegdumrB;uc;eew,%.;dum,ee.,lB`h;eiw0om;dy$ve,ko,wr9X;en _]b,oleb;>b18c13e12fih^k5hg0Zi0Wluciff9nPoom,pNrKsFuBxen;oBpak; B-,v4;dBgnur7;ekcahw,l+;aDeC?upop,#aga,omBub<;!$ttu;dom,*h,wht1W;eBfd>7;!ht1Urba;aw=7eB;#,p,voB;!c;a,eBirc^d*n,urba;da,#;aZeDiojC<f B;#,pu;n2s9;b,cT_RgOiLnI.0%pHsba,uCvB;l+1$f;lfEqBrgn2;eBole;rf62sB;b6n2;!fa;pa,sn]t;am$p,iB;mBt$p;e,mi,o3;ciffCdeB;bo,pxe;e,us fles;lud1#r7oc,rB;eBu;me,v9;epedBo.4;!#,$t1;),^B;iuqca,@uB;lf;cR_uQgOhc&NiMlLmKnJpm],rGtDvBzing2;/)B$sbo;!ri;culAluxe,r3KsB;iBn2;d,sA;biv,eCgaB[gi,$ba,tic=cA;lf,rf,v;buxe,~t;imod,+A;ada,@d;ahc*n,igiv;debo,f4;rt;av]txe,eB<%;le;ba,dA;av,ifingis53;c?Bf<p*n;li,pB;mi,xe;iBu<wr8D;ewBnr8Cr=,tpu;$5Yt6N;)31iv+,l%cs,m0;aEeC?)4#B;cc6-9;f$pmi,jba,.mucric,rB;e,id1r34;r3It1xe;ffo,pu;>sr83d%wkcab,iDpeek r8uB;gob,o$gnB;ad;$&g i6t]g;aMeFiaf0oB;iCj5#m,odB;#,tuo;nuj,rB;ef1p;bm+,d0ehs,g>GhtFmr8n1pDss/,tCvoB;!cr7M;awr7Lsi4Buo;<p0Xpu,uB;d 8Bs;egot,o;!m;/c l3M?imaf,pb6;eeEotDu B;dBt&p;ef,%h; pit,s*n;d #ks,lR;hCrtiv 1tcaf B;ed,+pi; gnBc5;ug;aPeJgiIiGoFrCwoB;d edispu,nk0rg1;eBobbu7;dom,htB-ew;@n,u+; to.,t`w;aBtu=fhgih,w #w;m,t$c;)8&b;dFesEhDko.0rrCtt<,vB;]c,e0;ab;sa;)of0nu;~g,oow;bruCi=0Gpda4sit%pBt?op<tem;!ib;!b6;a)-#5id,$t0Wuti#f# da;aRivQlOoohcs62ufB;eHitu>b,#aGpleh,tB;buod,eEhgBsiw;iCuB;oht;l4r;gr8rf;g,p;caFg&v,maE%c,su,tB;aCsaB;t,w;h,rg;hs;ep,rg;aBi7;!r6F;ic;bolg,e$hte,gOht/,iH#f,$t?,sGuEvCyB;<;an,iB;hcKr;qe,su,tB;ca;$vi0sE;cEnDtB;i1&ulf1%pB;!mi;ol2;],ifBurc;e&b,itB;%;/16uB;jn2rf;ciBo,sirb;$v5s32;bajnup,#m,@irp a;ct[ pot,guo&,siEtB;>nCoB@n,u+;mm5;eb,r5K;bb[s,fles,lBm>uqs,tuol;lBo8y7;eh;#Bums;cO_LhKk@w1DlImHogG$bmul,tFwBylr5Fziteppa; tCoB;lbd#m,nk;fBhgir;/;aisuan,ce.4G&l48od,sixee3;)8*,ys>;oceb0ussa0;>ppa0lB;appa,es-eb;ca) %f,tacs;a-CeB;c^Nnu,pmi;g*l;a&m,#v*c0;fo DooB;=,rpB;_u+,$htaC;llB%f;ew;cafd~b,d23ew,ga20h1Zid1k1Wl1Am15n0Wr0Ps0DtJuGvCzB;alba,*rb;a3JiBoba;cB=,ss)gga,tc]tta;$2uB;_2;dCqiB;nu,t`;!nu,r4U;aMeJiEuB;ca,l+C< &,tB;i-4sa;ba,);d*cAlE#fDrtCsiuqBtep,us &;xe;!n2;!ed18#;opmi;lCrB;cs9;+bo,pmG;bQc?4d ot pu,iPmiMnGrBuqeda13vi3;a.9eCi,opr2uB;cca11s&mm2;disnC&g4pBt?L;m(,s4;oc1;iE#,oiB$t=,utr8;ssapCtB;ceffa,@po3;!m2;d@Bm$ted1;bus1#;tBxo3;ig/Blu;!li;demLrp<ppa0O;/B<pA;ec;ebo,iJ=f,&Hotam2rEuB;fo3rB;-B;ba;a.,evB;da,id,rB;ep;mBt1;mi;cCwkcolcB;!$tnu2;e3n2;aGbac5coidem,eFit&,oD%zib,uB;m4tamB;e3mi;cBm [;d%h;c01m,-ua;b,wa;aIeGiDoCuB;mmiotua,yacip; * e*,d,=;lB#mP-i3;ak=,ffo,lB*,ucs5;a-yrc;csbo,rB;es;fo3muh,#,s1;as,)p6iB<hco*m;lb6tB; t0YgBir5;ib,nB;ol;aTbMgLiCoUpB;i1Mma;cIgaHhwF$7tBv;aCrBsoh;ef;~v,srB;ev;htrB-$;ow;!rf;od;#s;aBul+C;!bo3eeDtCu=vB;!#;[;rCs)8;of;ga;csCs/oB;hw;pu;aV?B;a,hsuB;rb;cuag,t?b;&C$B;d0va;(;am FiB%g t`va,un;fDsB;eb,#,tB;uo; anDanD;emB;oh;ob;>1Ye01iR~QnLoJ%B;_a-b6eh0obGug fOwB;kE@fB; tBtB;hgi]7;-;wa; Ba,*,r1U;*;hsBog;p?s;ahCiBoyYut<o;hXlb;fC$B;d0vo;fo;c eci,s0t0;aHbFcalp,dEoCprBug`l;ot;`Btamuehr,v4;%p;&l.,r+;],rB;om;lp,pCrB;fa;e3nu;c14d10g0Xh0Uirr0Wk0Sl0Lma0Kn0Hppat0r0Cs04tJudb6vHwEyolpme0zB;aCiB;ngocZ@htua0sr11;rc;ollCylwB;en;ah;l+UolB$sU;eb;aOce0AecafiMiJnGpurrF%C^BupY;rEt0;ehtBhc0;hgB;?;(Z;aCeB;dec)p0=t,mucod0;r%w0w0;eBri.,uqJvV;cn2;oc;tlB;um;ba0ci-ihp+,g?GlDrutasnuylCuqitB;`;op;eCugB;)0;b,r0;bo;>GiEoCpBu0;al;lcBppo0;sid0;cmucric0v$pB;us0;c4s9;ed;]f1cDomaCusB;#0;&;as;#;ialCoihsafBw[A; d~;pxe0;f,n0;bV/=%p0lCttes0zziB;rg;aCiB;ks;c CpB;pa;+;anBceG;! kcub;cBsi#f0;tBuot0;am0;a /ddC/ivirprG&l=B;hc0;im;aj,icD&tta0%B;tAug0;);ed0;ap -Cit[0`un;nu;af;hCr.edB;iw;a,rB;evo;aidrTiCoh B;da;fiNlJ`G$&g,tB;cad9nB;aCehtB;ua;gig,rf;id;gC.B;ih;@;bDoB;bmys,hocB;=;up;ceDrrCt&iB;cs;(,oh;.;ac;$p6;us;gFmi3rtDs$v ecCt&g5;am;iv;lu,xe;rp;em", Pronoun: "true\xA6elle,h3i2me,she,th0us,we,you;e0ou;e,m,y;!l,t;e,im", Preposition: "true\xA6:aZdWeTfSgnOhLlKmoJnFoDpCrAs7t1urNyb0zehc;!ereM;a4ceffe3pecxe,rap3s1uo0;!bVhI;di0gno0;ma; ni;!ht os;a0drPedisAiv a siv,nas,oporpa,sorca,usrev;! 0erehw;gnolKhcus;e0of;p,tfa;ota,u;/w,tn0;i,o;a7eewt2i1o0wod;!pu;!ht4;eb;hw ht2rf;itAlit;guor1t0;iw;ht;i1o0;la,ma;dnatshtiwton,r0;rab,ud;fo,o;cnis,kil1lohw a0tipsed; sa;nu;im1nuora,r0;awot;!a;cric,iv,uq", SportsTeam: "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:na,al,no,ra,er,ar,ot,ts,la,ro,et,ni, s, e,ti,c ,it, o,ap,lo,or,ne;$liv %+a,c1Se1O%i1Jomanyd 1Ir1Gs6t5xos 3y0zzaj hatu;?@0x$ag $;ek*s,ffidHre+e0sas#k g<t.ps;ciel,hc#m;d( 1A/ihw0;!]1L;aehVc^mi -(t%m;$-d cf,buc1Ic[15d11e0Kfeihc0Jg<k0Ik09l00m)=07nPoMpac/ihw revuoc#v,r7t2y0;a0obwoc0E;j>ulb7rF;e2_c=i_pGn0oirt^1A;aig 0iasV;k0Vocsic#rf0P;ggunIjXkc` 15m0Tn0; nylko`b,.h /tol&hc;aDe2o0ups]i%t#0M;ir&w /a+ ~d_g,tp)0; *%r*;bmi9c^ 8d7e#ccub6g2ht#p a<_1i-vacNk0lee+0E<&m00ppil@5v` nrubkc$b,w(02z$b li)9;$3c^ yab ~(g;&c;dod1[D#r 0&h@0D;k&p=~euq,saxH;! 0;seleg#=ol; yab ^mat;i)0PnuosS;a#id<;t d#lt.p;eb0Wugaj>lliv%skcaj;c%rb1r+a0;! 0N; revn3;a5ev)03i3o0us xi~ohp,w`b8;c-f Xil0+ip0; ?`t0;ed;hp_d0ksd(08l&m0wtS; imaS;cilep3id1?t>essenn0x/ 0F;/;<0&ug0; d#levelc;=#el.0E;a3l0;ib]-ffub,ub 0;d(0o0G; kW;g~bZn0y`E;id&@0o[anW;aAs0;iuol 0;+;c2wah0; Daes0;>lttaes;abd%maid3i1u0;b>ekuawl9;nkKrevam0;=$-d;! a0;%zi&; *~m)cCiv3; y?c=as#k;ek#yEiBkauqht&e>soj9l7rd^5t)ip4v0;)b 2_wrebm[0; atosenn0;im;at#lta; hgrubst?p;! 0;ogeid2;gae Moi.0; (om[-b; n0;as;kco6l0;lihp0zzirg=ihpmem;! G;! k0;.yD;(2ipa1&ziw0; %tg<hsaw;r]d)oI; [an<c<c;elhta2lec0;! 0;%+ob; d#lkao;ednuht y?@amoh$ko,upstoh mahn/t0;*;%+uoh;nu 2tu_v(0; d#lg~0; wen;aihpled$i0;hp;k$ t-s -(,rif0;]0;gaci0;hc;igam]d#l.,s w(c=ubmu0;_c", Unit: "true\xA6a07b04cXdWexVfTgRhePinYjoule0BkMlJmDnan08oCp9quart0Bsq ft,t7volts,w6y2ze3\xB01\xB50;g,s;c,f,n;dVear1o0;ttR; 0s 0;old;att,b;erNon0;!ne02;ascals,e1i0;cXnt00;rcent,tJ;hms,unceY;/s,e4i0m\xB2,\xB2,\xB3;/h,cro2l0;e0liK;!\xB2;grLsR;gCtJ;it1u0;menQx;erPreP;b5elvins,ilo1m0notO;/h,ph,\xB2;!byGgrEmCs;ct0rtzL;aJogrC;allonJb0ig3rB;ps;a0emtEl oz,t4;hrenheit,radG;aby9;eci3m1;aratDe1m0oulombD;\xB2,\xB3;lsius,nti0;gr2lit1m0;et0;er8;am7;b1y0;te5;l,ps;c2tt0;os0;econd1;re0;!s", "Noun|Gerund": "true\xA6:!1:#$%&()*+-./<=>?@[:er,oc,ts,ae,us,rt,il,ni,or,re,ra,lc,ro,rd,cs,dn,ps;g+0;b3Tc3Od37f34g2Xh2Ok2El1Vm1Qn17-ez,p0Xr0Is0BtCuBv8w5xal#,y1zi0;la(iv,n0F;a2du%,evr(,fi%uj,l1r0t/p;c,=w;!lub;lp,rp,s;a>,eiv.tYo0;ns,r0;!/h;eirg,i1r0;ac,es;d,>,vr(;g/,)cu08;aQbuod,cJeHfGhgif,iFluLnBov,plu?,rAs5t0uohs;a3e2i0;nk,s0;!ybab;b,s;hc,m4;a1e0*,-f;finam,t,v/h;c0t;!da-b,e0;=f;*f,op#;ahc2evFi1u0;h,$ca;ap,rp;!ne;aw,b,m*,rw;arc,*;e0gdub,k/m;m,rg;a3e2u0;@$,)0;sn$;ll$,[4rS;!r0;et2t0;b(,ta;bZc6d,e5g4itogen,ks,luvo,+?af,o3r1tidem,von0;+;!belec,e0$X%ulli;neg,po;b,c,lb;elUivan;!h,s;inumm$,ude;&5i3nec*,o07r2s0;e0-c;c-p,lb,>;&h#,un;c.7n0t.vda;ag=;l,t;&De6i5o2utc0;afunYu0;r%#;?,l0tinom;$,p0;xe;h,w;@5e4ff3htY[ihw,tac,v0;*C$0;!s0;id;o,(;hc,+gne,tnulov;#,ow;<,ws;ee7m6o4p0rub,yt;a1i0oO;hs,t;<,r0;!w;c,lev0;ed;ac,ud;k0ls;ec&p,koob;&HeCgis,i8n6o2/0way;e0w;l,y;@aba,it1<,ri,s0z;a#,i1;is0seuq;op;a0igeb,ur;lp,t;a0gami,m;l1),t+0;am;pm$;dr3#Gpo,t0;=1s0;*;hs;ag;<,m;a#3it,miws,o1r0(sa;af;c.0oz;vo;?,d;angHbbiGcycF@EeBgguAi9l6ooh5ruc,t3u2w0;a0oh;rc;deh2r;s#w,t0;ab;?;e1i0;f,k;[,ty=%,v3wd,y;as,f;j,rZ;d1ef,v0;a);om;ah;!#;>;is;a8c6ih,lat,+5o3r0;ap,ow0;!t0;en;ms,o0;b,c;ht,>;a0ik;b,);b,tU;c4gual,s2t0;&0o<;rb;aw,i0;f,lbup;a1t0;aw,#Bib;et,o0;c,rppa;a3d2goj,n0;is,ol0;eb;ol,uj;!kc1ss0%;em;ap;fu1o-,r0;(;%;aEdew,iDlBn5o2r0;aob0$5;etaks,wons;c,lp1o0;lf;mi;a3e1if,o[0uf;#;![,te0;rp;l,rb,%0;.@u;i0oh;ub;lg,r,ug;e0);nk,r;i,n0;a1ef,ivn0;$;d,n0;if;bu1m0;i0ob;<", PhrasalVerb: "true\xA6!1:#$%&()*+-./<=>?@[]^_`~:up,in,do,e ,t ,k ,ba,aw,p ,ck,l ,ar,d ,n ,for,h ,r ,ut,y ,ow ,nd,th;0:92;1:96;2:8H;3:8V;4:8A;5:83;6:85;7:98;8:90;9:8G;A:8X;B:8R;C:8U;D:8S;E:70;F:97;G:8Y;H:81;I:7H;J:79;a9Fb7Uc6Rd6Le6Jf5Ig50h4Biron0j47k40l3Em31n2Yo2Wp2Cquie(Hr1Xs0KtZuXvacuu6QwNyammerBzK;ero Di-LonK;e0k0;by,ov9#;aQeMhLiKor0Mrit19;mp0n3Fpe0r5s5;a.Aee/Di0S;aLiKn33;g@3Wrd0;>D[K;%1$,oJ;i(79k5l)Lrm 69s@Kt83v60;+3%1o7#;+3$,oC;rgeBsK;&2herE;a00eYhViRoQrMuKypP;.Er>K;%1$,oJ#;aLiKot0^30;.l7Z-F;c)HdK;&5Y;n7W-3Es5K;c)MdL&Kghte>6me0-o0Rre0;+3*4%1$,#;&I^2;by,oG;$)Lr_K;+3*4$,#;*4ov9#;aK&77ll62;m 2[5M;.Bk&Ll)K;ov9shit,u47;aK*4%1$,leave,o4D#;*4ft9p<t,w3;a0Vc0Te0Mh0Ii0Fl09m08n07o06p01qu<5GtQuOwK;e<MiK;ngLtc@K;+3*4o8K; by;cKi6Bm 2ss0;)64;aReQiPoNrKud35;aigh2Det75iK;k&7Sng K;al6Y#;-Krm2F;by,$,oG;c3Ln3L[2tc4O;-F;c3Jmp0n=LrKveA^2O;&H(2L;*4%1#;<3GeNiMlLrKurB;ead0$gBuc5;a49i(6H;c5l/o3C>2;a)Fe1Xll0;a3Bbe[2rt0un=like;a-5V_Duggl5;as@6Noke0;ee-NiK_6;cL-K;o6D#;&68;$,oK;ff,v9;de19g>4NnK(6Gz5;gKkE; al6Ale0;aMoKu5W;o(K]0w 7M;+3*4?,oC;c2WdeEk6EveA;&Pll1Nn=Orv5tK; Ktl5J;%1foL$,o7#K;!on;ot,r~;+3*4%1$,o33#;oCto;al66o]0rK;ap65ew 6J;ilAv5;aXeUiSoOuK;b 5Yle0>Kstl5;aL*4%1$Ko2I~4Nu5P;!to;c2Xr8w3;l/Mo(LpeAuK;g3I`17;a2W?,o7;<8$,o7#;ng 68-oKs5;ff,pen;aKelA$Ent0;c6H=K;o4D#;c27t0;aZeYiWlToQrOsyc35uK;l/Mn5K(K;aK*4%1$,oJto47#;p<t,w3;a3J%1$,o21to45#;attleBess KiNo-2;ah2Fon;iL-Kr4Zu1Gwe[6N;%1$,o6N#;nt0;aLuK;gEm-6;c&u20^6D;c)Kg0l&4A>6p5B;oJ#;e/5NncilE;c53i[39n0ss MtL^K;*4oG; Hc2R;+3*4$,oJ;pKw4Y;e4X(D;aLerd0oK;dAt53;i/Hrr_H;aTeQiPoLuK;ddl5l/I;c1FnkeyM-6]hAv&K;aK%1$,o4L#;l4Nw3; wi~;ss0x 2;asur5e3SlLss K;a21#;(6;k&L>6rKs2Ax0;)6ryA;%,fun,oCsure,#;a02eViQoLuK;.0s(I;aNc4Fg MoKse0;)Kse4D;aft9*4%1?w37$to,o0Zu46;$,oJ;=6;&NghtMnLsKv&00;te>F;&2)2; 2e46;<8%1$;aM(LvelK; oC;%1go,$,o7#;nEv&K;$,oK;pK];en;c5-2s@LtchBughA^K;%1o59;$to,o7;eMic)Lnoc)K;%1oC#;oC#;eL^K;$,#;/I-K;+3*4%1f04$,oJto,#;aMoLuK;ic5mpE;ke3S(H;c43zz 2;a01eWiToPuK;nLrrKs@6;^2;keL(K;<8%1;[H;lKneErse3K;=K&2;*4dKfast,o0C#;e<,o1;d&L(K;*4on,#;+3o7;aKlp0;=M/I[K(2;fKof;rom;?,$,o03uW;cPm 2nLsh0v&Kz2P;at,it,to;=Lg KkerP;%1$,o2T#;%1$,oK;],v9;)2;aZeTiv&Rloss IoMrLunK; ?;ab hold,$43_2U; Kof 2I;aMb1Mit,oLr8~1IuK;`9;ff,n,v9;bo7ft9hQw3;+3bK%1$,oJrise,#,w3;a4ir~;< 6ek0(K;aLb1F%1$,oKr8#;ff,n,],v9;cLhKl2Fr8t,w3;ead;ross;=aKng 2;bo7;a0Ee07iYlUoQrMuK;c)Ke2N;<8#;eLighte>KownB^2;+3oG;eKshe27; 2z5;g 2lMo/Kr)I;aKwi~;bo7r8;=6l_2;aLeKip0;sh0;g 6ke0mKrKtte>H;&F;gRlPnNrLsKzzle0;@F;&Km 2;+3*4#;d0isK;@2;&K/1T;+3fP$,o7;h(*4ure0;ePnLsK;s 2;cM=K;fKoG;or;&D;d04/2;cNl/Krm0t1G;aLbK%1$,o09short,~08victim;a4eh$d;p<t;&K;%1oG#;a(Kdge0n=12y5;$,o7#;aOi1HoNrK;aLess 6o-KuN;+3b03$,oC;gBwB; Ile0ubl1B;m 2;a0Ah05l02oOrLu(K;+3*4%1oC#;a.Bee-LoKy0;ss Dwd0;by,%1$,o0U#;m&NoLuntK; o2A;)6/K;%1oG;aRbQ?O$,oNtKu0O;hLoKrue;ge~9;rough;ff,],v9;~,wK;<d;a4y;paKr8w3;rt;eaLos&K;$,oC#;>6[F;aNeLiK;ll0pE;c)De[Kw F;on,#;(2;lRncel0rOsMtc@LveE; $;o1N#;@D(K;%ubt,oG;r^LvK;&08;+3oJ;/Km H;aL*4%1oJ#;ff,n,];r8w3;a0Ve0MiteAl0Fo04rQuK;bblN.l05il0Dl)6`l05rLsKtM^FzzA;(00;>0HsK;(D;&I;ov9;anWeaUiLus@K;oG#;ghQng K;aN*4%1?M$,oLuK;`9p;n,];~;bo7lKr8w3;ong;teK;>2;)K;%1$,o7#;ch0;<Tg 6iRn5oPrNssMttlLunc&Kx D;+3*4;&6; <8;&H;%1;)D(2;&2;/6;%1#;=2;aPeed0oKurt0;cMw K;+3*4%1o7#;.;)K;$,oC;.0nk0stA; oQaNef 2lt0n=K;%1ov9#;er;#;[L(K;%1$,oC#;%1o7;ff,nK;to;c)Pil0nMrgLsK;@D;a$B&D;g DkB; on;$,o7;+3%1$,oC#;ff,];ay;c(FdQir0s)MuctionA; oG;ff;<8o7;ouK;`; o7;=K;%1oK#;ff,n;wn;o7#;]", ProperNoun: "true\xA6:anilatHdGeEgniDitsirClAn5o4s3weivriaf,xaja,y0;brik,el0ssim;bmew,ekr0seAtn0;eb;edecrem,in;cn3mle,rue;ediam nori,o0;sduh,t0;e1lra4nih,pm0;arf;eb,lr7;eir,l0;ewhtor,igcm;hc;dlaps,lr3;cnerolf,i0nwodsdnal;brab,suohlad;iba,oowrehs,rofsog;ac", "Person|Place": "true\xA6:a5ebok,n2o0rodavl6tnek,yendys;dnalro,g0;aitn4eid;adroj,i1ot0;limah,suoh;tsua,wrad;i1ram0;as;nigr1r0;dnaxela,otc0;iv", LastName: "true\xA6!1:#$%&()*+-./<=>?@[]^_`~:er,an,ar,en,on,ch,in,is,ng,ri,ov,ll,as,el,na,ro,la,va,ta,al,ra,ne;0:BR;1:BF;2:B5;3:BH;4:AX;5:9Y;6:B6;7:BK;8:B0;9:AV;A:AL;B:8Q;C:8G;D:7K;E:BM;F:AH;aBDb9Zc8Wd88e81f7Kg6Wh64i60j5Lk4Vl4Dm39n2Wo2Op25qu+pe,r1Ls0Pt0Ev03wTxSyKzG;aIhGimm#m6A;aGou,u;-,o;kh%5ytsE;aKeun9BiHoGun;koyama,shida;!lG;diGmaz;.m,z;maG-;da,g52moto,sGzaC;aChi^;iao,u;aLeJiHoG.ght,u;jcik,lff,-;lGmm0nkl0sniewsC;kiB1liams33s3;bG+s,lt0;b,#,st0;age,gn0lHtG;$abe,s3;k0sh,tG;#s,(;aLeKiHoGukD;gt,lk5@by5;dH<_Gnogr3Kr1Css0]ldi;ba,obos;_,/4;l=Hs>8W;lJn dIrg=,sHzG;qu7;ilyEqu7siljE;& b6Aijk,yk;&zu>a,v#de;aPeix1VhKi2j8ka43oJrIsui,uG;om5UrG;c2n0un1;$,emb[y,yn+C;dorAMlstoy,m4rrAth;at)0i<,oG;mHrG;%e84[cius;ps3sG;&,(;hirDkah9M?ka,te,v%A;a06)01eYhUiRmOoMtIuHvGzabo;&9Jobod3N;%7bot4<iv2zuC;aIeHoG;ica,j4Ay$AB;>e,*2FpheBv&s25;l8rm0;kol5l/y5re7Tsa,to,uG;-,sa;iGyth;rn5tG;!h;l],mHnGrbu;at9c[ir,gh;moBo7M;aIeGimizu;hu,v)G;&ko,uk;[,rma;gu9*f>d,mGoh,pulveda,rr$o;jGyG;(5;evi6iltz,miH~id0@ed0uGw%z;b#t,lz;dHtG;!t,z;!t;%4Th8ito,ka4OlJnGr4saCto,und#s,v4;)7dHtGz;$a,e,os;b53#s;=,ihDm4Po0Y;aVeSiPoJuHyG;a6oo,u;bio,iz,sG;so,u;bK)a,d.gue67g#s,j=,mJosev>t,sItHux,wG;e,li6;%i,h;&b4Usi;$o,#o;#ts15i93;bei@,cHes,vGzzo;=,e9;ci,h%ds12;ag2es,iHut0yG;es,nolds;s,t0;dImHnGsmu97v6C;t$1;ir7os;ic,u;aUeOhMiJoHrGut8;=ad,ifti,o)azk27;l+hc2GpGrti72u10we<;e3A/51;cH#o,nG;=,to;=so,hl0;aGi<ips;k,m,n6I;a3Hde3Wet#s,?,rJtG;#sHr/Gt#s54;!a,ic;!&,(;eGic,kiBss3;i9`,tz,z;h86k,padopoulIrk0tHvG;ic,l4N;>,te39;os;bMc(nor,g2TlJ~i<,rHsbor~,weBzG;demir,turk;e<$a,tGwe<;ega,iz;iGof7Hs8I;vGynyk;ei9;aS.1;aPeNiJoGu~50ym2;rHvGwak;ak4Qik5otn66;odahl,r+;)olsZeHkolGls4Jx3;ic,/84;ls1miG;!n1;ils3mG;c/a,ec;gy,kaG`y2sh,v%@;jiGmu9shiG;ma;a07c04eZiWoMuHyeG;rs;lJnIrGssol*i;atGphy,`y;i,/4;oz,te58;d0l0;h2lOnNore,rHsGz%t;#,s;aKeJiIoz5r+HtG;e56(;!(;!n7K;au,i9no,tti;!lA;@e,tgom#y;*a,l0;c`cFhhail5kkeHlG;l0os64;ls1;hmeJiIjia,lHn3Krci0ssiGy#2N;!#;nyk,o;#,j0;dDti;c%tHlG;aughl8e2;hy;dQeda,gnu68i0j#us,kPmNnMrItHyG;#,r;ei,ic,su21thews;iHkDquA@qu8t*G;ez,s;$i,c,nG;!o;c*i,n;$i,mG;ad5;%5>a,*1;.g_,s1;aVeOiLoJuHyG;!n);k4nGo;d,gu;mb%Gpe3Fvr4we;di;!nGu,y$age;coln,dG;b21holm,st@m;bedEfeKhIitn0kaHn8rGw+;oy;!j;m11tG;*1(1;bvGvG;re;iGmmy,-,rs2Qu,voie,ws3;~,t1F;aZeYh2iWlU~z50oNrJuHv%2woG;k,n;c#Gm%68z~ts5;a,/a;aHem0+Gyeziu;h?,t3O;m0sniqi,us3KvG;)4O;bay57),rh0Usk16]Iw_Gzl5;czGsC;yk;cIlG;!cG&ko;huk;!ev4ic,s;e8uiveG;rt;eff0kGl4mu9nnun1;ucF;<0n~dy;hn,<Km*sC~,pIrHst`ti,to,ur,yGzl5;a,s0;j0Rls22;l2oG;or;oe;aP&Oha6im14oHuG;-,r4;e32hInHrge32u6vG;$D;es,ss3;$HnsG;&,(,t3;~sGs1R;&,s1;kiBn*gs,s1;cJkob4EnGrv0E;kDsG;&,sG;&0I(;ks3obs2A;b`himDglesi=,keda,l0Qnoue,(eIshikHto,v$oG;u,v54;awa;scu;aVeOiNj_^l8oIr+t50uG;!aGb0ghAynh;m2-;a6dz4fIjga%d,k,lHpUrGwe,xha;ak1G]t;mAt;#,fm3WmG;$n;ggiBt)cock;iJm*gway,nHrGss;n$d7re9;deG.ks1;rs3;kkiHnG;(1;[,n1;dz4g1lvoQmOns0ZqNrMsJuIwHyG;=Fes;kiB;g1-;$HhiG;moto;i,/0J;di6p0r+,t;ue;a[G;*1;rs1;aVeorgUheorghe,iSj(RoLrJuGw3;#rGnn%3Co,s^f3Cti#r7zm2;a,eG;@;ayli6e&e,g4iffithGub0;!s;lIme0UnHodGrba)E;e,m2;c_vAz_e0S;dGubE;bGs0E;#g;aj,i;bs3l,mGordaO;&7;iev3U;gnMlJmaIndFo,rGsFuthi0;cGdn0za;ia;ge;eaHlG;agh0i,o;no;e,(;aV#QiLj>dsted,lKoIrHuG;)s,&tAji^,<0;eem2iedm2;n^Grt8urni0wl0;?;emi6orA;lipIsHtzg#aG;ld;)0h0;/G;!ic;hatDn$IrG;%Gei9;a,i;deY;/4;b0rre<;dK*sJ.ksIsG]B;cob%,pGt`da;*oza,osiQ;&,s3;te8;#,+3w%G;ds;aXePiNjurhuMoKr+co<,uHvo`kG;!oT;%te,boHmitru,nn,rGt^;$d,ic;+;g2he0Om*gu7nErd1ItG;to;us;aGcki2Hmitr2Oss$ayake,x3;s,z; Jb?IlHmirGrv+Fvi,w2;!/4;gado,ic;th;bo0g@ot,jo6lHsilGv.A;];a cruz,e3uG;ca;hl,mcevsCnIt^,viG;dGes,s;/,s3;i>sGku[;!&;ki;a0Be06hRiobQl%kPoIrGunn*gham;awford,ivGuz;e<i;h1lKntJoIrGs^,x;byn,reG;a,ia;ke,p0;i,r#=;em2liB;ns;!e;$u;aOeMiu,oIr+tGu6we;eGiaG;ns1;i,-,p9uHwGy;!dH;dG-;huJ;!n,(Gu6;!g;kJnIpm2ttHudhGv7;ry;#jee,o14;!d,g;ma,`boG;rty;bJlik,-4rG;eghetHnG;a,y;ti;$,ot%i;c#Ald#3mpbeLrIstG]d*i;iG@;<o;doHl0Er,t0uG]lho;so;so,zo;<;a0Fe01hYiXlUoNrKuIyG;rLtyG;qi;)$2rG;ke,ns;$k5iem,oGy$t;oks,wG;~;gd$5nIruya,su,u)aHyKziG;c,n5;rd;d%Gik;&G;ko;/;aG(d_;nco,zG;ev4;$cFshw=;a08oGuiy2;umGwmG;ik;ckReth/1gu,ktPnNrG;gJ+InG;=coGds1;ni;ha;#,mG;$G;!n;gtGit7nP;ss3;=F;hi;#,hG;am;b4),ez,hRiley,kk0ldw8nMrIshHtAu0;es;ir;bInHtlGua;ett;es,i0;ieYosa;dGik;a9yoG;padhyG;ay;`;k,-;ic;bb=,cos^,d07g04kht%,lZnPrLsl2tJyG;aHd8;*;[;)+3kiG;ns3;aImst@6sl2;$;-;ujo,ya;dJg>HsaG;.;/G;!a;#sJ/,reG;aGjEws;ss1;&;&,(,s3;(;eksejEiyEmeiIvG;%7es;ez;da;ev;%wHuilG;%;_;ams,l0;#;^;=", Ordinal: "true\xA6eBf7nin5s3t0zeroE;enDhir1we0;lfCn7;d,t3;e0ixt8;cond,vent7;et0th;e6ie7;i2o0;r0urt3;tie4;ft1rst;ight0lev1;e0h,ie1;en0;th", Cardinal: "true\xA6bEeBf5mEnine7one,s4t0zero;en,h2rDw0;e0o;lve,n5;irt6ousands,ree;even2ix2;i3o0;r1ur0;!t2;ty;ft0ve;e2y;ight0lev1;!e0y;en;illions", Multiple: "true\xA6:d5noilli0;b,m,r2t0;ni2p0x0;es;da0t;uq;erdnuh,nasuoht", City: "true\xA6!1:#$%&()*+-./<=>?@[]^_`~:an,ra,la,en,al,ng,er,in,ha,ch,es,is,ar,ba,to,sa,sh,or,ta,ad,pe,hi;0:74;1:61;2:6G;3:6J;4:5S;a68b53c4Id48e44f3Wg3Hh39i31j2Wk2Fl23m1Mn1Co19p0Wq0Ur0Os05tRuQvLwDxiBy9z5;a7h5ibo,uri.;a5e5o)[0;)3H;greb,nzib=;#g2e5oko-ma,unfu;kat*+3Hrev0;a5n0Q;m&,n;=sBeAi6roclBu5;h0xi,zhou;c7n5;d5ni`g,t*th4;hoek,s];~^,klow;l63xf]d;aw;a8e6i5%divos?k,olgog$d;&3lnius;nice,r5;o3@ill/;l&cia,ncouv*,r3ughn;l# >?r,rumqi,tre.t;aFbil<i,eEheDiBo9r7u5;l@,n<,r5;+,ku;i5ondh62;/te,poli;kyo,msk,ron?,ulo5;n,uS;#5jua3l2Tm<oa$,$3;j+,[ui; -gue,ss(oniki;gucig(pa,hr0l aviv;briz,i6ll+n,mp*e,)5rtu,[k2R;i*,[0;#,.u1n0`i,yu0;aEeDh8kopje,owe?,t7u5;$5zhou;>ya,t;at& <55ockholm,$sbourg,uttg=t;#8e6i5;jiazhua1llo1m%,y0;f50n5;ya1zh&;g-i,?u;attle,oul,v44;c$m&?,+t ClBn5o paulo,pp]o,$jevo; 7aa,t5;a 5o domi)o;a3fe,m1M;#?nio,diego,fr#c<co,j5`dro,s(v_];o5u0;se;em,t %ke city,z25;lou<,`t*s24;a9e8i6o5;me,t59;ga,o5y_h;! de j#eiro;cife,ims,nn/,ykjavik;>t,ip4leigh,n.i,w(p+di;i)dao,u5;ez2i?;aFeEhDiCo9r7u6yo)5;ya1;eb%,ya1;a5e?ria;gue,?;rt5zn0; 5l#d,o;au pr+ce,elizabeth,@id;ls&,$eus,tts26;i%delp~a,nom p&h,o&ix;ki1^h tikva;dua,l*Ynaji,r<,t5;na,$s;ak44d/@,msk,r6s5t^wa;aka,lo;#,dos;a7ew5i)bo,ovosibirsk,yc; 5castle;del~,]le#s,^i`i;g8irobi,n5pl/,[v33v0;.6ji1t5;/,o1;a1o1;a6o5p4;ya;no,@ki;aEeCi9o6u5;m>i,ni.,scat;g_<hu,nt6s5;cow,ul;evideo,`lli*,re(;ami,l6nsk,s5;kolc,s<@uga;#,waukee;cca,d5lbourne,mph<,ndoza,ssi3;#,ell+,i3;cau,drAkass=,l9n8r5[-d;aca6ib5$k/h,se2L;];ibo,y;aus,.Fda%y,i%;mo;id;aDeAi8o6u5vSy2;#Mcknow,d~a3;n5s #gel/;d2g bea.;brev2Bege,ma5nz,sb2v*pool;!ssol; m#s,i5;c5pzig;/t*; p6g5h]e,n0Cus#ne;os;az,%^;aH-rFiC%i`Bo9$kow,u7y5;iv,o5;?;a% lump4n5;mi1[0;~ma,lka^,pavog4si5wlo2;ce;da;ev,n5rkuk;gst2s-5;@;k5?um;iv;bHdu3l%kuri.i,mpa%,n6ohsiu1$5unas,wagu.i;.i,j;d5o,p4;a-r,y;a7e6i5oh#n/V;l+,n0;ddah,rus(em;ip4k5;=^;>d0mph(,nArkutUs7^Xz5;mir,^pa%5;pa;fah0l6t#b5;ul;am2Zi2H;.e2d5;i#ap2M]e;aAe7o5yd*2W; .i mi5ms,nolulu;nh;f6ls+5$kli2;ki;ei;ifa,lifax,mCn5rb+,va3;g8nov*,oi;aFd#E&DhCiP%sgBo9$z,u5;a5j$t;d(6)5yaquil;zhou;aja$,u`;ld coast,th&5;burg;ow;&t;eva,oa;sk;lw7n5za;d~5g?k;nag=;ay;a<(29/,o8r6ukuya5;ma;#kfu5/no;rt;rt5[0; w]6(e5;za;th;d5+dhov&,l paso;+5mont2;bur5;gh;aBe8-ka,<p4o7r/d&,u5;b5/seld]f,nkirk,rb0[#be;ai,l+;-,)gu0rtmund;h$dSl6nv5troit;*;~;do)hIe6k=,l5mascus,r / @%am,ugavpiY;i0lU;gu,je2;aJebu,hAleve0Vo5$iova,uriti>;lo7n6p&-g&,r5;do>,k;akKst0V;gUm5;bo;aB&8i6o)qi1r<t.ur5;.;#g m7ca5t^go1;go;g6n5;ai;du,zho1;)5t?g$m;.8s-,zhou;gli=i,i9lga8may&Jn6` ?wn,r5t#O;acCdiff;b*$,c5;un;ry;ro;aWeNhKirmi)-m,oJr9u5;c-reTda`T&os air7r5s0tu0;g5@;as;/;a9<6usse5;ls;>6t5;ol;ne;sil8t<%7zzav5;il5;le;va;ia;goZst2;op6ub#/hw5;=;(;iCl9)8r5;g6l5n;+;&;(uru,-zi;fa6g$de,o h]izon5;te;st;ji1rut;ghd_,kFn9ot8r7s6y# n4;ur;el,$h;celo3i,r#quil%;ou;du1g6ja lu5;ka;(o6k5;ok;re;);*s5u;field;a05b02cc$,dd< a>>,g=^ZhmedXizawl,lSmPnHqa>,rEsBt7uck5;%5;nd;he7l5;#5;^;ns;h5unci2;dod,gab5;at;li5;)t2;on;a8c5kaOtw*p;ho$6o3;na;ge;h7p5;ol5;<;eim;a$vati,m0s5;t*d5;am; 7buqu*q6eppo,gi*s,ma5;ty;ue;>s$h ( q_im5mawsil ( j_id5;ah;ab5;_;%;>;$;idj0u d-5;bi;#;lbo6rh5;us;rg", Region: "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:na,ra,at,ah,hc,ro,ar,al,ni,re,la,sa,ac,an,ss,oc,im,si,tn,is,en,rb;0:2U;a1Abajnup,c16d#0Ye0Ign0Eh08i04k00lZmXnPoKrHsBt6u5xe?4y1zurca8;&ca$k,d#m)n,e2kcu^ek,lic_,n1r^ev@;=sut,oxas;rrZs.j0H;e,us;d> l[%,ohziug,s#g;a$jug,e3i$y>,nom2u1;citc`n@,v>K;.v;hlys,sr1;emos,od;a3d2e^ei/c<uga,i1ole)m,ttesu(a?0;*eg <-m,o-lli;eel,#ld[;cet=az,p2s#k1xet;!$;ai(,iluam%;&ib,o2up1;gnOin0;d*b+ d# d#ld0Jg#les;&#r0c3da)l@,g2hadi,i1-d$bak,or a#t-uq,$te.uq,taujaV;ho,$^o;/dP#rud;ixemXs1ubm>.p;ab%,i/j;a3eme~,_n@]w,o1;el ove1ge),k5t0I;un;cao4gi4ht<jEijuf,nuh,t1u(_,we(tak<s;=2#lek,s1;egad,ot)kh<b,$t%;uy;([;a1ikk_;)z[,s<;agneb1Ie ir0;a3ciwsnu~Klof1rJ;f1)n;us;.p,wa$s;a3ep,h&sj2iaw&,mok,ppi?i1ruo1sotop ]ul #s,xg#ij;?[;*;hg-q,t/;a5$g]tt&(,sed*p 1;a3l&ca1rW;m1nu$;ih;rhd#,yhd0;dek,tu;a3[oyw,odg1;#1;ug;hap,nep;e?`net,(epF-0r3t%s kr1uq<b;oy1; w`;aw+Bihs1;=#l,d)f9egdi~Bk6m&g-5n4pm&3.tsec1ybrA;i1uolg;el;! w`;l@-l,otpma4;kcub,tton;ciwrH)y1;! 1;ht)n;f%s,t.h,xo;ed;m=;hk6l1;ag4d3s1yr0;i 1nee7;d$wde ec-rp,edohr;nuofw`;>;*1$hj;%tu;d not2ebe1;uq;g-hs1;aw;botin0c0Id0Ge0Fh]do,iSkQlNmLn9o8r6t3uhauhi(,v2woi,y1;+&gem,n(e(;ut;o1.bJ;kad9s`n1;[;a1on9th<$h0upirt;ec,p;g,/nU;a7i2luRozi1;$;lo$c2$t= %n1;as; ht1;rHu1;os;g#l4i3r2^Dyr1;&;ap;dE]uol;et;aba1ilYoh+ko;/;a1iuhaW;cx+t,r1;ek;%>rL<1;/,~Q;bmul@ h]tiMg)eg,hKkymlJlerJnCr9?7t2vodr1;om;ayr4e2@s av1rumdu,ukay;on;hsug1?o;-;ub;aka1ek.E;hk;a2bmuc,eb1;_;kl3v3;a4igriv3)fi/c1;! aj1;ab; tsew;ms2vlysnn1;ep;%;ak;ab,<vu1;(;~;gyda,mirc;av1i)lf;`;axao,c+0_r1;@;am", Place: "true\xA6:!1:#$%&()*+-./<=>?@[]^_`~:ni,ra,ir,na,al,ah,rb,ne,or,ts,er,oc,ro,la,re,el,hc,en,il,ih,eb, e;0:46;1:4U;a4Ubxd,c4Td3Me2Uffulb stt<s,g2Qh2Gi2Ek24l1Um1In0Eo0Apeew+voh,r01sQtCuBwAx8y2zyy;auq=t,b6@4>ti @tt^,r2tnu<~g&=;rHub2;dus,hg_;d#l,gn2>vTma*,sn$b,xo;(,ib;gid,sm%g,t2H;a2hp,no*K;i,l;fd,gl,-$h;b^0[cip u[0;c%.id EeCf-chsa,lc,noAo9r5s2; C/c3i,ruh2;dnyl,+varg;e#p,ll_;op3u<2;#ga,sl$e;nov2w];ed;hs?d>,ogizut;mkao,rf2;ek(,r3P;/. 2k$mw];#0;g#ppohs,>ic&#f;aBd&l9e6g#.),kae*5ll3ma,notpm)2s]?v#;~ht;af3_ 2;tesnus,yl?v`; r24;d(g?ve,g&g,%fmud,k(0Em)t,r2w@;ca2oza; n1T;hg_,si #griv,wo2;daem,l;c%ema,l;ataab&(u,e2hl,ia l`,oomt$d,yda&;+[tik,t4v2;%~c+rw( t#as,od2;!&;aw$@c,exe,s2;acn3e[2;l<,#w,-,rB;a2od;!l;c3fs,hos,les~oks$st,r2tnot;=ma1urt;f,m,o#2;=;aZcYeWiRo8r7wot2ylk1N; dlo,a5dMe4n2pu;apaj,w2;od;g14ttol$1;/ok,#1;evl0iactip,ubk0I;dI+ht$p,t2y&c snwo*;aes,cGgnChg%b,kco*,lBnAp6r3s2tud;^>,ue;e2ub^);b>,v2;e,it;m2u;a2<;h2*;!t2L;^ge,uat;am,ob;(,i2;l2n+p,s+k;l2$d;im;a,ip;eew,g#2y-c;ba,tnuh;a4e.&w[su],l2;)k2m/k &zak;as;lp oz%$c,t%b2; ta/g;d2v)riaf;!yrd;b,i;cauhitoet,dag0eco 2tt)n0;ci2&id#;ficap,t2;c$2&lta;!t2;&;a4@$h,u2;essol<,l2;ut;h2ntup;g7k6lep,+2rud,s?vac,ta1w];d4t2;le1t2;ot;!ys;cIr0;%b,#2;kcub,ll`,tton,w;a9hp,l2oopk8ta,uk;a5ew4_2;d/,g#rps,n=2x`;ht;d>c,kco.;hxuav,w2;k2nr<;c(b;ham jE%omem nl<n2;^;c6ep,gc,kb,>wd$ob,o4r3s2uu1;$yonsark,tukR;aw],oy;o*woll2.ov;iw;iw3o2;r y]mi1.doow;r3s2;ek;aw,`;iepmop,ktapuw,$vadog,t_2;at;c7gi@yar,pleug,t2;`m(,r2;ep,o2;faJ+g3wtn2;ew;diV;iw3ru[t2;_w;loTn2=n,spi;e/g;dc,kh,n2;i3ok2;em;kOppe,?kcIs&l;arsSbQc&znPdJff^cd/,gEhpmo%t~d c$,koCl9n5p-ue,=mit>b,v-g 3ztgn2;ay;@p0r2;ad7;i4o.2;di0k2;ooG;es;ba.n3in,liv?tn2s^rW;ec;ud;o*?2*mE;hs;(liv y5d%2; ]3b2;do8eca7mPxu;ip;ag;is2&rg o%; 00a5do4k2rY;oo2$p;*;ow;@;ep;m<yw,un2;ad;ok;ae.pm),lZnNoowF=3u-Ev2;oh;!f2;d`,/DfaBgnAl8r7s6t3x2;e,o;a3r2;ad,eh;r7w;@ya,mle1tobba;),etXo;i,l`pm2;ac;(;.;@7g#4k3y2;eh;ao,$p;ll3r2;ps;<;gTp0;am;(9e2h,om[4; 4br2;ev2;%;ht3.2;ae,ew;r2u8;on;g+ w4hg3?dn2si~kCwol;us;_;];eif3owhtu2;os;ek6+4sn2;am,<a2;`;!e2;rg;aw;);ida%da,um;c%fa,e7i6#[od5r3uhac%i1zti +[i1;[;bm)2f;>;#;sa;kaukomua&hap5s2; d3?tt2;ab;/;ap", Country: "true\xA6!1:#$%&()*+-./<=>?@[]^_`~:an,ar,in,er,ra,na,ma,al,ri,en,st,ba,el,ti,ca,te,or,ia,ne,ng,is,d ;0:38;1:2L;2:3B;a2Xb2Ec22d1Ye1Sf1Mg1Ch1Ai14j12k0Zl0Um0Gn05om2pZqat$,rXsKtCu7v5w+4yemTz3;a25im<bwe;es,l` #~futu);a3.ezu=a,iet)m;nuatu,>c# city;gTk6ni@~4ruXs3zbeE; 2Ca,sr;$ab emi(@s,k%gdom,/a@s3;! of am2Y;!(iV;a8haCim[ le/e,o7r%ida~5u3;n`0rk3v+u;ey,me2Zs #~?ic1V;#~t3t3;o<go;go,k=au,_a;iw2ji3nz2T;ki2V;aDcotl1eCi9lov8o6pa%,- l#ka,u5w3yr0;az3edAitz&l1;il1;d2r%ame;lomon1X*l0uth 3;afr2KkMsud2;ak0.0;&( leoFn3;gap[e,t *$t3;.;^gLrb0ych=lZ;%t 3moa,n m$%o,udi $ab0;h=e),luc0m$t%;epublic of ir0Eom2Euss0w3;#da;a4eIhilipp%Uit?irn1Mo3u&to -N;l1rtugF;ki2Dl4)*,pua ^w0V(3;gu7;au,e/i3;^;aBe9i7[3;folk1Ith4w3;ay; k3&n m$i#a1D;[ea;c$agua,g&3ue;!];p3th&1Aw ze+1;+;mib0u3;ru;a7exi6icro0Bo3y#m$;ldova,n3roc5zambA;a4gol0t3;.egro,s&(t;co;cAdagasc$,l7r5u-t4yot3;@;#0ius;sh+l0Xt%3;ique;a4div3i,ta;es;wi,ys0;ao,ed02;a6e5i3uxembourg;b3echt./e%,thu1G;&0ya;b#on,sotho;os,tv0;azakh1Fe4i-<>,o3uwait,yrgyz1F;rXsovo;=%g0Knya;a3&G;*16p2;c7nd6r4s3t+y,v[y coa/;le of m2(=;a3=1;n,q;],oJ;=1;aiTon3u_$y;du(s,g ko_;aB&m#y,h#a,ib(ltAre8u3;a6&n5%ea3y#a;! b`s3;au;sey;d=oupe,m,@*la;e3)da;ce,nl1;$;bUmb0;a7i6r3;#ce,.ch 3;gui#a,poly3;^s0;ji,nl1;lkl#dUroeU;a/ >m7cu6gypt,l s+v6_l1quato-+4-tr5/3thiop0;on0; gu%3;ea;ad3;[;.m$k,jibou5om%i?4r con3;go;!n C;>;aB.t(l af-c# Ah8o5roat0u4yprRzech3; 9];<,(?o;c4lo3m[Q_o b(zzaville,okG/a r04@ de ivoiL;mb0;osE;i3-/*sG;le,);republic;m3)Upe v&de,ym#A;bod0&o3;on;aGeDhut2o9r5u3;lg$0r3;k%a faso,*,undi;azil,i>sh 3u^i;virg%3; `3;l#ds;liv0)i5sn] #~h&zegoviHtswaHuvet3; `l1;#d;re;l3n8rmuG;$3gium,ize;us;h4_ladesh,r<d3;os;am4(3;%;as;fghaGlDmBn6r4u/r3z&<ij2;+0];g.>3m.0u<;);d[(,g5t3;$ct7igua #~b$bu3;da;o3uil3;la;&3;i?;b3g&0;#0;];ni3;/2;#", FirstName: "true\xA6:aRdys,eJfiel,holiIiHlGnBo9rialb,s6timus,y0;aHb4crad,dissac,e0rrSttU;r2s0;a0lQ;c,k;bua,dS;ag,leC;dOi0ok3;o0rk,xeI;cnarf,la;c0k0lrL;in;a1eirda,niuq,o0wahsal;irIv1;g1rik,v0;ed;er,rom;em,ladnC;ak,dFexe8ttDva;hs;duj,i3l2mi1n0;er,neye4;aj,x9;eirbag,hukolem;f2j,lra1m0ssej;aj,maj;hc;la;cul,e4ian3nim,r2t0yli;anih,tayn0;ek;d2ika;am;hs,rd0;na", WeekDay: "true\xA6fri2mon2s1t0wednesd3;hurs1ues1;aturd1und1;!d0;ay0;!s", Month: "true\xA6dec0february,july,nov0octo1sept0;em0;ber", Date: "true\xA6ago,on4som4t1week0yesterd5; end,ends;mr1o0;d2morrow;!w;ed0;ay", Duration: "true\xA6centurAd8h7m5q4se3w1y0;ear8r8;eek0k7;!end,s;ason,c5;tr,uarter;i0onth3;llisecond2nute2;our1r1;ay0ecade0;!s;ies,y", FemaleName: "true\xA6!1:#$%&()*+-./<=>?@[]^_`~:an,el,na,in,en,ri,ie,is,le,da,et,ma,ya,ra,on,la,sa,ia,er,ne,yn,ey;0:J7;1:JB;2:IJ;3:IK;4:J1;5:IO;6:JS;7:JO;8:HB;9:JK;A:H4;B:I2;C:IT;D:JH;E:IX;F:BA;G:I4;aGTbFLcDRdD0eBMfB4gADh9Ti9Gj8Dk7Cl5Wm48n3Lo3Hp33qu32r29s15t0Eu0Cv02wVxiTyOzH;aLeI&eb,oHsof3;e3Sf3@,>;h2iKlI%,`H;ab,ep;.,<;.,h2iH>;%b;aKeJ&g,olB7uIvH;/8?DP;i0%;-0s(3;$,gmur,n,r&,s8W;aoHme0nyi;mei,y#;aM(dDZhiDGiH;d$e9lJnH;if48niHo0;e,f47;a,h$mi0lH<;a,ow;ka0nB;aNeKiHu[5;ck84kIl8o-AviH;#F(J4;ky,to)BK;.,l<,rHs0;a,nH?ica;a,ice;-H_sH9;nILrH;i1y;g9rHs6xue;su5te;aYeUhRiNoLrIuHy2;i,@;acJ3iHudy;c3%,sH;hFta;nHr0F;iF=;aJff#y,nHs6;a,gtiH;ng;!nFS>;aIeHo<si0;a,l<,o8Ares1;l3ndolw/hu;g#,o88rIssH;!a,*;eHi,)7;[,za;bOlMmKnIrHs6t]0wa0;a60`;iH=;a,ka,s6;arFe2iHm77>;!ka;a,iH;a,t6;at6it6;a0Ecar-tt,e0AhWiSkye,_za0oQ),tNuIyH;bil,lvi1;ha,<=h,niAsIzH;#3N/8*,y;#Hi7;!a,e,nH;aCe;aIeH;f#4l5Dph#6E;cI5r5;b3fiAAm0LnHphi1;d2],ja,=;^2lJm?1nIobh#,tH;a,i;dy;l&,v3;aMeIirHo0)sti,y5;a,lDM;ba,e0i5lJrH;iHr6Jyl;!d#,fa;],lDZ;hd,iMki2nJrIu0w0yH;@,<,%;i,-9?,r?,`;aI.,],nH?;a,?;!=;k6mH;!aa;lJrItayesh,vH;.,&j;e0ife;(1i0<;#vi,bLd5Ohar,iBkKlJmInd2rHs6v#%C;aCi0;#t6i2;lDO<,ome;ee0&eh,u2;&1)0;a05eZhXiUoHuthDM;bScRghQl8LnPsJwIxH;#B3*,y;#,e0;aIeH*,lD;#n7ll1<rDGtA;!lHnn1;iH`;e,nH;a,dF;.,i,%;ayyeh;h$67io;b&,^A`;a,cIkH<s,nFta,=;ki,o;h8Xki;ea,i#n?,oH;.,n1P;#0bJemFgi0iInHta,y0;a8Bee;h#eh,%;a,eH;cHkaC;a,ca;bi0chIe,i0mo0nHqu$,y0;di,];a$,$HiB;!e,-;e(4]0;aPeOhMiLoJrHute);iHud(ce;scil3L=mvaB;lHrt3;i0ly;a,paluk;ilome0oebe,ylH;+,l+;ggy,n$ope,r5t2;ige,m0VnKo5rvati,tIulH;a,/8&1;)cHt4T;a,e,];do2i07;ctav3dIfD3+6k[0lHphD3umou,yunbi-g;a,ga,iv3;eHval;l3t8;aWeUiMoIurHy5;!ay,ul;a,eJor,rIuH;f,r;aCeE<;ll1mi;aNcLha)ka,kK@J%,sHta,vi;#Hha;ur;!y;a,iDZki;hoGk9YolH;a,e4P;!mh;hir,lH%,)s[,sreE;!a,+a,lBV;asuMdLh3i<,l5nKomi7rges,tH;aHhal4;lHs6;i1=;cy,/8;e9iF0=;nnguaq;a0Ack(z4e02iMoJ)g%y#i,u)$,yH;a,rH;a,iOlN%,tG;bi0i2llBJnH;a,iH;ca,ka,que;a,cUdo),kaTlOmi,nMrItzi,yH;ar;aJiIlH;#de;am;!l,nB;dy,eHh,n4;nhGrva;aKdJe0ica,lH;iHy;c(t,e;red;!gros;!e5;ae5hH;ae5$3Z;ag#,gNi,lKrH;edith,iIjem,?,yH;em,l;em,s[;#4iHl+a;nHsCJ;a,.;!#,h#;b09cASd07e,g05ha,i04ja,l02n00rLsoumeh,tKuIv+,xBKyHz4;b$l,>,soun;d7rH;a,eE;h8Gild1t4;a,cUgQiKjor4l7Un4s6tJwa,yH;!aHb/h,ja9lou;m,nBL;a,ha,&1;!aJb$,eIja,lD%,sHtza;!a,ol,[;!l1D;!h,mInH;!a,e,n1;!awit,i;arJeI*,oHr48ue)8;!t;!ry;/46i3B;$4Xi7Cy;dH?,ue5;akr#Ay;ak,(,iHlory;a,ka,nB;a,re,s4te;.Hg4;!l3E;alDd4$Hge,+?,?0;ei9&1`;$,-;a0Ne0CiXoQuLyH;d3@,nH;!a,dIe2OnHs~;!a,e2N;a,s~;#n,cJ$0P+1lI%,pHz;e,iA;a,u,wa;iHy;a0Se,ja,l2NnB;+,l1UrItt1LuHv$4;$5+1;aKeIi7%,rH;aADi7;lHn1tA;ei;!&1;aTbb9HdSepa,lNnKsJvIzH;!a,b/h,/8z4;!];a,/8;!a,dH;a,sHy;ay,~,i,y;a,iJja,lH;iHy;aA8e;!aH;!nF;],=;!nH;!a,_;aP.,e0iNjY@,nMoKsJtHx93y5;iHt4;c3t3;edi,lCO;@,nH>;a,*,o2;a,or1;a,gh,@H;!ni;!h,nH;a,d2e,n5V;cOd?9DiNkes6mija,%,rMtJurIvHxmi,y5;^n1&3;a,e5A*,`;as6iIoH;n=,=;fa,s6;a,+A9;a,@;~,*,y;a04eZhXiO-a,oNrJyH;lH>;a,ee,*;+tHy6I;a,(,iIyH;!%;!e,n5F;nul,),urt_y;aO^N-y,mJrHzzy;a,stH;(,&;!b^lIm^nH;aq;eHi,y;e,y;a,stE;!%,>;aHei2?gordzol;dij1w5;$7UiKjsi,lJnIrH;a,i,);d2%,za;~,i,lBLs4y;>,s6;biAc~,d]tou,ede,iSlQmPn=ku<),rNss6NtKviAyH;!e,lH;a,eH;e,igh;!a6HeIhHi4TlD)0y;ar8H^8H*,-ErBAy;!l`8O)0;a,(,iHl5Xoli0`;!<,nFs[;a5il1;eigh,i,lH;e,*;a,tl6O;a0AeZiWoOuH;#MdLlHst88;es,iH;a8NeHs[;!n9tH;!a,te;e5Mith,y;a,iA;!#Nc$DdM$Gh#7V-Lni,sIva0yH;a,ce;eH*;fHlDph7Y;a,&1;(,n1;i7y;!a,e,n45;lHng;!i#,lH;!i#;#N-0nKrJsH;ica,sH;!e,ica;i,);!a,$Gif^,nH;a,/8iHy;!e,f^;a,eJiInH;a,eIiH;e,n1;!t8;cM.,mi,nIque4Ysm&Fv*2y9zH;m&7;a7eIiH;ce,e,n1s;!lHs[,t0F;e,-;&Ik6HlDqu$H;&1`;.,ta;.,lRmPnOo0rNsIvaHwo0zaro;!a0lu,%;aJiI@Hob$;!nde;do2;b$Hdo2;!a,e,l3B;ati,(1i0<;di2es,g)d,ji;a9$BogH;(1;a,e9iHo0se;a0%;aSeOiJoHus[,=c&th;.,ll4rt(se,snH;a,i=;lI<H;);aIdH@I;a,egard;ry;ath^,iJlIn)/Armi9sH;[,t^;(2Uga,mi;di;biba,i-y,lNnMrJsItHwa,y-y;ice,t4;%a,ti;iHm?y,)53;/H;!te;aC%C;a,~,l4;a02eWiRlPoNrKunJwH;(H`/h;!dolD;ay,$;ac*I/H+$B;a,chE;!@;ld1CogooH;sh;adys,(Hor3`+;a,.,%;aKgi,lI%,ov8Es$Hta;a,e,-;.,liH;#;!n0;mLnJorgIrH;ald5Si,m3Etrud7;/8i4X;a,eH%;s+,v*ve;<;bI-,mHrn/,yG;a@t,i5;iI)$H;a,l1;!ja;aTeQiPlorOoz3rH;#JeIiH;.,eB;.,ja;!cH;esIiHo+e;n1sca;!ca;a,(c3;(,o0;lIn0rnH;#B;ec3ic3;jr,nArKtHy7;emIiH<,ou<A;ha,<,n;eh;ah,iB>h,za0;cr&,d0Revi,i0Pk0Ol07mXnid,rUsOtNuMvHwa;aK$IiH;!e,ta;&F`;!a;!ng$4V;g(i1nice;h$,i(9ta;mLp^#KtH;eIhHr$5;^;l31r7;za;a,e>lB;iH<,_4L`;cHka,n;a,ka;aPeNiKmH;aHe21*,y;!li9nuH;$G;lHn1;e7iHy;a,e,ja;lH>ld;.,y;!nue5;aWeUiNlM<,no2oKsJvH;a,iH;%,>;a,*;iHuiH;se;a,(,*,y;a0c3.,e,f,nMsJzaH;!b/HveA;e,h;aHe,ka;!beH;th;!a,or;#or,nH;!a,i;!&1%;ate1Rta;-Es6;vi;eIiH%,wi0;e,th;l,n;aYeMh3iLj(eKoH;lores,m&ique,n3FrHtt4;a,eE+,@,othHthy;ea,y;ba;#09%C?9=;#QbPde,eOiMlJm/r3nHsiree;a,iH;ce,se;a,iI@,orHphi9;es,+;a,@h;dHrdH;re;!dee,%;!b2Fo>C>C;a,d2nH;!a,e;hl3i0@l,mNnLphn1rIvi1WyH;-,%;a,by,cI],lH;a,(1;~,*;a,/8iH;!ca,$1Aka,z;arH];+;a0Re0Nh04i02lUoJ)stI`H;di,th3;al,i0;lPnMrIurH;tn1D;aJd2OiHn2O)9;!nH;a,e,n1;!l4;cepci?,n4sH;t#Hu$o;ce,za;eH-E;(,t8;aJeoIotH;ilde;!pat2;ir7rJudH;/8iH;a,_;a,e,iH;ce,sZ;a2^2ndH;i,y;aReNloe,rH;+JyH;stH;al;sy,tH;a1S(,iHy;#1e,n1;deJlseIrH;!i7yl;a,y;li9;nMrH;+KlImH;ai9;a,eHot8;n1t8;![;d2$GtH;al,$G;cIlH;es8i47;$3ilH;e,],y;itlYlXmilWndVrMsKtHy5;aIeIhH)0;^1I-ErDy;)0;a38sH;a37*;a,iOlLmeJolIrH;*,ol;!e,&1`;lHn;!a,@;a,eI*,otHy;a,ta;_,y;%,s[;ace,ice;a,e,l1;+Al4;&,`;a0Ke02iZlXoUrH;#di7eRiJoIyH;#0nn;nwDoke;#3HdgMgiLtH;_y,tH;!aInH;~,i,y;ny;d,t8;/H;!t7;#0e,nH;.,%;bbi7g@rIlo07nH;iAn4;ka;#cHythe;a,he;#ca,lja0nHs<h;iAtH;ou;aWcVl&UniArPssOtJu@CvH;!^lH;~,y;hJsy,tH;e,iHy7;e,%;!#H;*,y;!*;nItHyl;ha,*;adIiH;ce;/8i9;ay,.;ca,ky;!t)H;ce,z;rbJ=H;rmH;aa;a2o2>;a2Ub2Od25g21i1Sj5l18m0Zn0Boi,r06sWtVuPvOwa,yIzH;>,u0;aKes6gJlIn,seH;!l;&;un;!nH;a,%;a,i2K;drLguJrIsteH;ja;$3;stH;&1;a,~,i,y;aahua,he0;hIi=,ja,miAsil,trH;id;aMlI>qHt?;at;eIi7yH;!n;e,iHy;gh;!nH;ti;iJ-Io6piA;ta;(,n1t8;aH$G;!n1J;a01dje5eZgViTjRnKohito,toH=;&/8nH;$5];te;!aKeIiHmJ;e,ka;!mHtt7;ar4;!b$IliHmU;[;!l1;a,$iH;ca;ka,sHta;a,[;$H*;a,iH;a,ca,n1qH;ue;!tH;a,te;!bImHstasiM=;ar3;$;aLb^K$iJiHy;e,l3%H;!ta;a,ja;!ly;hGiIl3nB;.;a,>;-;aWba,ePiMlKthJyH;a,c3sH;a,?,[;ea;iHys?;e,s?;a,cIn1sHza;a,e,ha,?,[;e,],ja;c3+6jaKk[K%,sJxH;aH];!nd2;],[H;nd2;>;];i0nIyH;ah,%;a,+,%Coud;@;c6.,-EmNnLsH;haClH;&HyY;g,n;!h;a,o,slH;~;ee;(;at6g4nIusH;ti0;es;*;aWdiT$MrH;eJiH;#M(H;a,e,_;#0;%;!aLeKiIyH;nn;a,n1;a,e;!_;!iH;de;e,lDsH;?;`;!lH;i9`;_;aKbIiHrL;!e,gaK;~,i7y;!e;gaH;il;dKliyJ>dhIs6;ha;=;ah;a,=", Honorific: "true\xA6director1field marsh2lieutenant1rear0sergeant major,vice0; admir1; gener0;al", "Adj|Gerund": "true\xA6:!1:#$%&()*+-./<=>?@[:er,ts,ra,uo,ir,ar,it,xe,la,ps,ed,re,lf,ht,us,im,ob;0:3B;1:32;2:3F;3:3J;gni4;b3Ic3Ed2Og2Gh2Ak24l1Rm1Kn1Cogt&,p1Ar0Ws0MtSuRvLwoKxIy9z4;ama,e#f,i4n5;g<2-5n4<msem;oga;rom0t4;iv#,nat;aBf6l5nap0Donna,r4zz3;av,t;l),t&;i4s*as;r5t4;)g,sym;r4tcele;et,oh;c0p;at,e4;lp<p,v;!=,rg;a8i7lov#,o6r4;a$,e4;nnu,s0;l,m;ec0l,r>;r,sefil;g(tXniCs2;aKcIeHfiGhgil0iFlEnDpmet,roCs6t4ub(B;es4if,uc;ffo,pu;a7#6i5u4;ah+,gs3rt;wt,+;!etQ%;l,r4;tn1;fm1pp?;ess3ioppas3uad;em,?L;c+,vK;lpu,rd;kcoryks,pm1v(;a4i=n1;r2F+;cixotFdCg*@,iBlumi$,nAoZr7t5v*4;om,pac;i4sav0;lib0rri;alih+,e5g,o4$urf;givAprocA;le8.a+;evuj#,@ulli;l@uh,ruf7;@*6om4;mo4;cca;ni;a#cCiAo8s5u4;fn1ma;)%bme,#4@;p4$3;!/;lc,p4;mi,po;-tiv#,morp4rpr?,urb;!m1;/,ni;aFe9i6[,ri$,u4;d2l-,ssaKt4;am,run;.4t;a,n4;i,oc;d7gga$,tta6wo4;=,p4;me,r16;=;li0Cna4;em;c,d,/2lg,o4;r,s;eews,ols,p4;alr0Z(g;aeAe6gi#,i4nuW<cn1;am#,f/4hs,lc0;!#;dda6t4vil2;a#Jhgi4%ehs3;rf;m,s;l,m0;a8l7o5%4;hc,-,s3wt%eh;c4[;eb,>07;ac,ehwr0M;e4=;lg,$;aeFbCeuLfBgg[,iAk%.,l5pp(c,t4w).,zzZ;%Gsub,tesnu;)>2e7i5or4;!tn1;fluf,hc,r4w;>;pm1t,uFws;av#p,ms,[;fab,i6;a2m4&5;),e4um;rt;h,ppa,vP;a6c5(4ovorp;$;al,ohs;#bdn&5os,t>ae4;rb;rg;c6s4toos;ad,#fHin4ur;otLup;a,e#cs,(2%rXt4&t;ef,i4;web;a8gal,n6r4;e4?;me;a4el-4ulp;hc;g2m5r4;!&c2;ad;aRdQeN(rMlKn7o5%w4;#;be4lpF;rof;aBe9i7o.#r1&4;f,rr5t4;sa;?;b4lb;!lleF;f4m,p;fo;m6p5$t4;&;+;/,m1;oc;eiy,of4;nu;evo;ce5e4;.;rp;ub;el,f,rg0;/;*2n4<ip;etnes,u4;[;ne;m7r4;osba,u4;$3;id;un", Comparable: "true\xA6:!1:#$%&()*+-./<=>?@[]:rg,ae,ar,ir,ol,ra,os,ee,il,er,ts,us,oo,ah,as,iw,lb,uo;0:3Q;b3Wcitnamor,d3Ce25f22g1Zh1Uk1Pl1Am18n12p0Zr0Usso#,t0Hw0Dy1;a0Bc09d02e01f=g,hs,kcul,lKmInEpp>,rBs8t3v2xes,z1;oc,t&,zid;$h,=#,v?;aMf4l3nacs,r1sriht;$h,i1;d,lf;?,uaf;eh,(;$,e0Sion,o2u1;b,(;n,r;a2dwat,+l,gn1@,ruf,w;a,uh;cs,ew,w;az,i2n1ohp,up;iks,uf;%,h1t;s,w;aof,-s,=1;lg,r;bbin,dGeDgu,htr$,iCkciBl8nev$h,r6s4t1w(;hg&ps,ni?,s1;>g,o1;c,hg;!a1i#;em;$,u1;b,c;ems,i1oj;h1s;!c;rp,s;o,w;k-,m2n(,ta0v1;-,(;it,oh;$d,duc,ne&f,)woc;c&p,gac,#;a5dig,+#,it,n4=3r2u1wab;ag,oS;>,en,u0;[,m;.t,@;e1hs;h,r,/;i1n]b;!ps,uj;g,#;%,en,(1;!l1;aYe1;m,y;aBc&0e8f7hgi6n2oh,)Xs1;av,iom;a1egell0Uia7;drev,i2ng.p,s$lp,tis1;eh;g,ll&b;%0ls,rb,t;i3*;e2i1;uq;ws;e1lf;n,#;a4e1=p;dne2ppad,ttib,ve1;lc;ls;e1Zf,gluv;a2+1m-,)EsiI;d,/;ehc;e4ia3mel*,o2re/1uf;!$;mmoc,*;lp,v;dd<,e1;k,#;i1odn%;ls,#;a8eu7i5l1;a3i1uf;!r1;hs;ms,t;aHl,uqna1ve;rt;rc;.6i2mro1yY;f,n;c2tn1;a/b<,esse;e1ifrep<,nanif,*;ps;!r<;$w,c3+2n1)0;ip,urd;ls,m;a[,i1;ht,s,uq;g3s1;%b,e1rZ;rf;ih,]1;r,t;ib,n1;o1]y;l,r0;a2f1;i0ub;ed;c03d02f?,gZ&+,lRmLnIpHrDs9t3u2v1;%b,ian;gav,[,rt;a4i2om.,u1;c,m;hw,l1;op;idemr1l,mit8;et7;@,ne3o2)1;oc;(;d,t;%,ev3id,*,u1;ces1p;ni;es;&;adnum,i1;unBv1;id;a5.txe,*1;dn3e1;u1wa;#;>;l,t;a0b6p5t1;b3n2t1;-;eg;<;mis,rup;+f,m1on;in,uh;n%1)l,uh;o,/;?;@,ur;in,r1;a2e1;if;cs;aIdo,eGiCl9n5r3]2w1;el;l,rp;>,i1<ba;ew;a3ik,o2]fo1;rp;f,[;[,#;ab,i2o1;!b,c;m,w;l3muh,p1;%,u0;/;*;gg1kc@,r;%;b,ed,lg,m,o1s;rb;-g,mu1;d,n", Adverb: "true\xA6:!1:#$%&()*: t,ni,na,lle,la,ra,ht;a0Nd0IeYfo Vg$Thcus,iroiretsopSk%lb#$op,&w,mRnOoMport ed,rGsEt8wo7y0;aw5daer(,l0rev;et3l1mod%r,no0tcerid,wen;!#R;a0uf;er,tot;amitlu,i$fY;a,yZ;h7nD;ah3hgirtuo,ib y$t,olJ)pa,s1u0;b3oba#suj;ae00eb#a,om0row#a,uj;#a,(;t0w2; l(;emit0%em on6pahMu*,yawZ;emG;af4e0;gnol C*2v0;e0oerom;!rof;ar,egotTrM; yb;ot,s0t A;!(;e1iaga0oos sa;! I;*,t9;aesuan da,odles; a;d%ts*iw#0kcD;on;sd)w1tr0;os;pu;byam,cGdisEg)ClAr3s0tiuq; 1iwekil,ruoc 0sam ne;fo;rep;om2u0;j 0sF;ed;! 2re*r1y0;%;uf;ecno;ihw0pmaxe9;a,%em;l 0;ta;a,gno0;(;iwt,n0;e0o;h,&cxe )p;a2eed3oog0)wkcab; r0;of;ets0orba;$;d$k,&h", Conjunction: "true\xA6:dna,eSfiOgnisoppus,hLlit,neHoEr9s5t3wo2y1z0;oc,uc;bePlnoI;h,n;aht 0ey,on ro,sliSub;dedivorp,rBwS;a 0oc,ulp;hcum sa1noos0raf0tsuj; sa;! L;e1o0;!n;ht1ttam Lve0;neJoJreJwoh;eIie;ht,t0;! r0;edro D;h0ve;t1w 0;fi,wD; fi;cumsa8guoht0;! 0la;n2sa;! 0;e1n0sa;eve;re4;cnis w4li3mit eht yb,rofe2s0;ac 0iwrehto,uaceb;ni;b,reht;hw;on", Currency: "true\xA6$,aud,bQcOdJeurIfHgbp,hkd,iGjpy,kElDp8r7s3usd,x2y1z0\xA2,\xA3,\xA5,\u0434\u0435\u043D,\u043B\u0432,\u0440\u0443\u0431,\u0E3F,\u20A1,\u20A8,\u20AC,\u20AD,\uFDFC;lotyQ\u0142;en,uanP;af,of;h0t5;e0il5;k0q0;elK;oubleJp,upeeJ;e2ound st0;er0;lingG;n0soF;ceEnies;empi7i7;n,r0wanzaCyatC;!onaBw;ls,nr;ori7ranc9;!os;en3i2kk,o0;b0ll2;ra5;me4n0rham4;ar3;e0ny;nt1;aht,itcoin0;!s", Determiner: "true\xA6aBboth,d9e6few,le5mu8neiDplenty,s4th2various,wh0;at0ich0;evC;a0e4is,ose;!t;everal,ome;!ast,s;a1l0very;!se;ch;e0u;!s;!n0;!o0y;th0;er", "Adj|Present": "true\xA6:eQgnPhtooms,kcOlNmLnIpmad,rGsserpFt4wo2y0;a0cnaf,rd,tpme;l,rts;l0rran;loh,s;ce8ew,hg6i5n4p1rohs,sa0;f,l;m1ur0;knab,rP;e6oW;eseViXulb;ciJefretnuM;i0uD;la,r;frep,lKpsus,r0;id,rI;xe;aeKe0uos;dnet,ttu,wol;ae0epo,iht,wo;l0m;!c;lac,r0;aw,if;lud,o9uof;auq,ils;orw;eHgniHkGlFmiErBs8t0vil;a0elpm5;cilper,d5gujn4lucitra,m3r0;ap4e1oba0;le;biled,dom;ixorppa,musn0;oc;es;o1uf0;ed,fid;lc;aps,u0;c0s,tam;es,sbo;rp;ap,buod,di;af;rf", "Person|Adj": "true\xA6b3du2earnest,frank,mi2r0san1woo1;an0ich,u1;dy;sty;ella,rown", Modal: "true\xA6:a5dluo4ll2nac,ot 5stel,t0;hg0na2sum;im,uo;a0iw;hs;c,hs,w;thguo", Verb: "true\xA6born,cannot,gonna,has,keep tabs,msg", "Person|Verb": "true\xA6b8ch7dr6foster,gra5ja9lan4ma2ni9ollie,p1rob,s0wade;kip,pike,t5ue;at,eg,ier2;ck,r0;k,shal;ce;ce,nt;ew;ase,u1;iff,l1ob,u0;ck;aze,ossom", "Person|Date": "true\xA6a2j0sep;an0une;!uary;p0ugust,v0;ril" };
      const Vo = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").reduce(function(e2, t2, n2) {
        return e2[t2] = n2, e2;
      }, {});
      var Do = function(e2) {
        if (void 0 !== Vo[e2]) return Vo[e2];
        let t2 = 0, n2 = 1, r2 = 36, o2 = 1;
        for (; n2 < e2.length; t2 += r2, n2++, r2 *= 36) ;
        for (let n3 = e2.length - 1; n3 >= 0; n3--, o2 *= 36) {
          let r3 = e2.charCodeAt(n3) - 48;
          r3 > 10 && (r3 -= 7), t2 += r3 * o2;
        }
        return t2;
      };
      const To = function(e2) {
        return e2.replace(/\\([\s\S]|$)/g, (e3, t2) => {
          if ("\\" === t2) return "\\";
          if (t2 >= "a" && t2 <= "j") return String(t2.charCodeAt(0) - 97);
          throw new SyntaxError("Invalid efrt packed data: label escape");
        });
      }, zo = function(e2, t2, n2) {
        const r2 = Do(t2), o2 = r2 < e2.symCount ? e2.syms[r2] : n2 + r2 + 1 - e2.symCount;
        if (!Number.isSafeInteger(o2) || o2 <= n2 || o2 >= e2.nodes.length) throw new SyntaxError("Invalid efrt packed data: node reference");
        return o2;
      }, Bo = function(e2, t2 = false) {
        const n2 = { nodes: e2.split(";"), syms: [], symCount: 0, versioned: t2 };
        return (function(e3) {
          if (!e3.nodes[0].startsWith("!1:")) return;
          const t3 = e3.nodes.shift().split(":"), n3 = Array.from(t3[1]), r2 = (t3[2] || "").split(",");
          if (3 !== t3.length || 0 === n3.length || n3.length !== r2.length || new Set(n3).size !== n3.length || 0 === e3.nodes.length || n3.some((t4) => 1 !== t4.length || t4.charCodeAt(0) < 33 || t4.charCodeAt(0) > 126 || /[A-Za-z0-9,;!:|]/.test(t4) || e3.versioned && "\\" === t4) || r2.some((e4) => !e4 || /[A-Z0-9,;!:|¦]/.test(e4))) throw new SyntaxError("Invalid efrt packed data: fragment dictionary");
          e3.dictionary = /* @__PURE__ */ Object.create(null);
          for (let t4 = 0; t4 < n3.length; t4++) e3.dictionary[n3[t4]] = e3.versioned ? To(r2[t4]) : r2[t4];
        })(n2), e2.match(":") && (function(e3) {
          const t3 = /^([0-9A-Z]+):([0-9A-Z]+)$/;
          for (let n3 = 0; n3 < e3.nodes.length && e3.nodes[n3].includes(":"); n3++) {
            const r2 = t3.exec(e3.nodes[n3]);
            if (!r2 || r2[0].length !== e3.nodes[n3].length || Do(r2[1]) !== n3) throw new SyntaxError("Invalid efrt packed data: symbol definition");
            e3.syms.push(Do(r2[2]));
          }
          if (e3.symCount = e3.syms.length, e3.nodes = e3.nodes.slice(e3.symCount), 0 === e3.nodes.length || e3.syms.some((t4) => !Number.isSafeInteger(t4) || t4 >= e3.nodes.length)) throw new SyntaxError("Invalid efrt packed data: symbol target");
        })(n2), (function(e3) {
          const t3 = (function(e4) {
            return e4.nodes.map((t4, n4) => {
              if ("" === t4 && 1 !== e4.nodes.length) throw new SyntaxError("Invalid efrt packed data: empty node");
              const r3 = "!" === t4[0], o2 = r3 ? t4.slice(1) : t4, a2 = [], s2 = /([^A-Z0-9,;!:|¦]+)([A-Z0-9]+|,|$)/y;
              for (let t5 = 0; t5 < o2.length; t5 = s2.lastIndex) {
                const r4 = s2.exec(o2);
                if (!r4 || r4.index !== t5 || "," === r4[2] && s2.lastIndex === o2.length) throw new SyntaxError("Invalid efrt packed data: node syntax");
                const i3 = r4[2], l2 = e4.versioned ? To(r4[1]) : r4[1], u2 = e4.dictionary ? Array.from(l2, (t6) => e4.dictionary[t6] || t6).join("") : l2;
                a2.push({ text: u2, target: "" === i3 || "," === i3 ? -1 : zo(e4, i3, n4) });
              }
              return { terminal: r3, edges: a2 };
            });
          })(e3), n3 = [], r2 = [{ index: 0, pref: "", edge: -1 }];
          for (; r2.length > 0; ) {
            const e4 = r2[r2.length - 1], o2 = t3[e4.index];
            if (-1 === e4.edge && (o2.terminal && n3.push(e4.pref), e4.edge = 0), e4.edge === o2.edges.length) {
              r2.pop();
              continue;
            }
            const a2 = o2.edges[e4.edge++], s2 = e4.pref + a2.text;
            -1 === a2.target ? n3.push(s2) : r2.push({ index: a2.target, pref: s2, edge: -1 });
          }
          return n3;
        })(n2);
      }, _o = "Noun", So = "Singular", Mo = "Plural", Ko = "ProperNoun", Lo = "Pronoun", qo = "Adjective", Wo = "Comparative", Jo = "Adverb", Uo = "Determiner", Ro = "Verb", Qo = "Infinitive", Zo = "PastTense", Yo = "Gerund", Xo = "PresentTense", ea = "FutureTense", ta = "Copula", na = "Conjunction", ra = "Preposition", oa = "Expression", aa = "QuestionWord", sa = "Person", ia = "Place", la = "Organization", ua = "FirstName", ca = "LastName", ha = "Uncountable", da = "SportsTeam", ma = "Country", pa = "Unit", fa = "Value", ga = "Cardinal", ba = "RomanNumeral", va = "Date", wa = "Year", ya = "FinancialQuarter", Pa = "Season", ka = "Time", Na = "Timezone", Aa = "Connector", $a = "Abbreviation", ja = "HashTag", Ca = "AtMention", xa = "Emoji", Ga = "Emoticon", Ha = "SlashedTerm", Oa = "PhoneNumber", Ea = ["Possessive", Lo];
      var Ia = { "excuse me": oa, "financial times": la, "guns n roses": la, "la z boy": la, "labour party": la, "new kids on the block": la, "new york times": la, "the guess who": la, "thin lizzy": la, "prime minister": "Actor", "free market": So, "lay up": So, "spin off": So, "appeal court": ha, "cold war": ha, "gene pool": ha, "machine learning": ha, "nail polish": ha, "time off": ha, "take part": Qo, "bill gates": sa, "doctor who": sa, "he man": sa, "iron man": sa, "kid cudi": sa, "run dmc": sa, "rush limbaugh": sa, "snow white": sa, "tiger woods": sa, "brand new": qo, "en route": qo, "left wing": qo, "off guard": qo, "on board": qo, "part time": qo, "right wing": qo, "so called": qo, "spot on": qo, "straight forward": qo, "super duper": qo, "tip top": qo, "top notch": qo, "up to date": qo, "win win": qo, "brooklyn nets": da, "chicago bears": da, "houston astros": da, "houston dynamo": da, "houston rockets": da, "houston texans": da, "minnesota twins": da, "orlando magic": da, "san antonio spurs": da, "san diego chargers": da, "san diego padres": da, "iron maiden": Ko, "isle of man": ma, "united states": ma, "united states of america": ma, "prince edward island": "Region", "cedar breaks": ia, "cedar falls": ia, "point blank": Jo, "tiny bit": Jo, "by the time": na, "no matter": na, "20th century fox": la, "7 eleven": la, "motel 6": la, "living room": So, "living rooms": Mo, "dr who": sa, "civil wars": Mo, "credit cards": Mo, "default rates": Mo, "free markets": Mo, "head starts": Mo, "home runs": Mo, "lay ups": Mo, "phone calls": Mo, "press releases": Mo, "record labels": Mo, "soft serves": Mo, "student loans": Mo, "tax returns": Mo, "tv shows": Mo, "video games": Mo, "took part": Zo, "takes part": Xo, "taking part": Yo, "taken part": "Participle", "light bulb": _o, "rush hour": _o, "fluid ounce": pa, "the rolling stones": la };
      const Fa = { a: [[/(antenn|formul|nebul|vertebr|vit)a$/i, "$1ae"], [/ia$/i, "ia"]], e: [[/(kn|l|w)ife$/i, "$1ives"], [/(hive)$/i, "$1s"], [/([ml])ouse$/i, "$1ice"], [/^([ml])ice$/i, "$1ice"]], f: [[/^(dwar|handkerchie|hoo|scar|whar)f$/i, "$1ves"], [/^((?:ca|e|ha|(?:our|them|your)?se|she|wo)l|lea|loa|shea|thie)f$/i, "$1ves"]], i: [[/(octop|vir)i$/i, "$1i"]], m: [[/([ti])um$/i, "$1a"]], n: [[/^(oxen)$/i, "$1"]], o: [[/(al|ad|at|er|et|ed)o$/i, "$1oes"]], s: [[/(ax|test)is$/i, "$1es"], [/(alias|status)$/i, "$1es"], [/sis$/i, "ses"], [/(bu)s$/i, "$1ses"], [/(sis)$/i, "ses"], [/^(?!talis|.*hu)(.*)man$/i, "$1men"], [/(octop|vir|radi|nucle|fung|cact|stimul)us$/i, "$1i"]], x: [[/(matr|vert|ind|cort)(ix|ex)$/i, "$1ices"], [/^(ox)$/i, "$1en"]], y: [[/([^aeiouy]|qu)y$/i, "$1ies"]], z: [[/(quiz)$/i, "$1zes"]] }, Va = /([xsz]|ch|sh)$/, Da = function(e2 = "", t2) {
        const { irregularPlurals: n2, uncountable: r2 } = t2.two;
        if (Object.hasOwn(r2, e2)) return e2;
        if (Object.hasOwn(n2, e2)) return n2[e2];
        const o2 = (function(e3) {
          const t3 = e3[e3.length - 1];
          if (true === Object.hasOwn(Fa, t3)) for (let n3 = 0; n3 < Fa[t3].length; n3 += 1) {
            const r3 = Fa[t3][n3][0];
            if (true === r3.test(e3)) return e3.replace(r3, Fa[t3][n3][1]);
          }
          return null;
        })(e2);
        return null !== o2 ? o2 : Va.test(e2) ? e2 + "es" : e2 + "s";
      }, Ta = /\|/, za = { "20th century fox": la, "7 eleven": la, "motel 6": la, "23andme": la, "4chan": la, "yahoo!": la, u2: la, g8: la, vh1: la, "76ers": da, "49ers": da, q1: va, q2: va, q3: va, q4: va, km2: pa, m2: pa, dm2: pa, cm2: pa, mm2: pa, mile2: pa, in2: pa, yd2: pa, ft2: pa, m3: pa, dm3: pa, cm3: pa, in3: pa, ft3: pa, yd3: pa, "at&t": la, "black & decker": la, "h & m": la, "johnson & johnson": la, "procter & gamble": la, "ben & jerry's": la, "&": na, was: [ta, Zo], is: [ta, Xo], are: [ta, Xo], am: [ta, Xo], were: [ta, Zo], her: Ea, his: Ea, hers: Ea, their: Ea, theirs: Ea, your: Ea, vs: [na, $a], closer: Wo, closest: "Superlative", may: "Modal", babysat: Zo, blew: Zo, drank: Zo, drove: Zo, forgave: Zo, skiied: Zo, stung: Zo, swam: Zo, swung: Zo, guaranteed: Zo, nears: Xo, nearing: Yo, neared: Zo }, Ba = {}, _a2 = { two: { irregularPlurals: Io, uncountable: {} } };
      Object.keys(Fo).forEach((e2) => {
        const t2 = (function(e3) {
          if ("" === e3 || null == e3) return {};
          if ("string" != typeof e3) throw new TypeError("efrt unpack expects a string");
          const t3 = e3.split("|").reduce((e4, t4) => {
            const n3 = t4.split("\xA6");
            if (2 !== n3.length || Object.prototype.hasOwnProperty.call(e4, n3[0])) throw new SyntaxError("Invalid efrt packed data: category separator or duplicate category");
            return e4[n3[0]] = n3[1], e4;
          }, /* @__PURE__ */ Object.create(null)), n2 = {};
          return Object.keys(t3).forEach(function(e4) {
            let r2 = t3[e4];
            const o2 = r2.startsWith("!2;");
            if (o2 && (r2 = r2.slice(3), !r2 || ":" === r2)) throw new SyntaxError("Invalid efrt packed data: missing versioned trie");
            const a2 = ":" === r2[0], s2 = Bo(a2 ? r2.slice(1) : r2, o2);
            "true" === e4 && (e4 = true);
            for (let t4 = 0; t4 < s2.length; t4++) {
              const r3 = a2 ? Array.from(s2[t4]).reverse().join("") : s2[t4];
              Object.prototype.hasOwnProperty.call(n2, r3) ? false === Array.isArray(n2[r3]) ? n2[r3] !== e4 && (n2[r3] = [n2[r3], e4]) : n2[r3].includes(e4) || n2[r3].push(e4) : Object.defineProperty(n2, r3, { value: e4, writable: true, enumerable: true, configurable: true });
            }
          }), n2;
        })(Fo[e2]);
        Ta.test(e2) ? Object.keys(t2).forEach((t3) => {
          if (Ba[t3] = e2, "Noun|Verb" === e2) {
            const e3 = Da(t3, _a2);
            e3 === t3 && Io[t3] !== t3 || (Ba[e3] = "Plural|Verb");
          }
        }) : Object.keys(t2).forEach((t3) => {
          za[t3] = e2;
        });
      }), za.if = ["Conjunction", "Condition"], [":(", ":)", ":P", ":p", ":O", ";(", ";)", ";P", ";p", ";O", ":3", ":|", ":/", ":\\", ":$", ":*", ":@", ":-(", ":-)", ":-P", ":-p", ":-O", ":-3", ":-|", ":-/", ":-\\", ":-$", ":-*", ":-@", ":^(", ":^)", ":^P", ":^p", ":^O", ":^3", ":^|", ":^/", ":^\\", ":^$", ":^*", ":^@", "):", "(:", "$:", "*:", ")-:", "(-:", "$-:", "*-:", ")^:", "(^:", "$^:", "*^:", "<3", "</3", "<\\3", "=("].forEach((e2) => za[e2] = "Emoticon"), delete za[""], delete za.null, delete za[" "];
      const Sa = "Singular";
      var Ma = { Determiner: Sa, Possessive: Sa, Acronym: Sa, Noun: Sa, Adjective: Sa, PresentTense: Sa, Gerund: Sa, PastTense: Sa, Infinitive: Sa, Date: Sa, Ordinal: Sa, Demonym: Sa }, Ka = { Value: Sa, Modal: Sa, Copula: Sa, PresentTense: Sa, PastTense: Sa, Demonym: Sa, Actor: Sa }, La = { the: Sa, with: Sa, without: Sa, of: Sa, for: Sa, any: Sa, all: Sa, on: Sa, cut: Sa, cuts: Sa, increase: Sa, decrease: Sa, raise: Sa, drop: Sa, save: Sa, saved: Sa, saves: Sa, make: Sa, makes: Sa, made: Sa, minus: Sa, plus: Sa, than: Sa, another: Sa, versus: Sa, neither: Sa, about: Sa, favorite: Sa, best: Sa, daily: Sa, weekly: Sa, linear: Sa, binary: Sa, mobile: Sa, lexical: Sa, technical: Sa, computer: Sa, scientific: Sa, security: Sa, government: Sa, popular: Sa, formal: Sa, no: Sa, more: Sa, one: Sa, let: Sa, her: Sa, his: Sa, their: Sa, our: Sa, sheer: Sa, monthly: Sa, yearly: Sa, current: Sa, previous: Sa, upcoming: Sa, last: Sa, next: Sa, main: Sa, initial: Sa, final: Sa, beginning: Sa, end: Sa, top: Sa, bottom: Sa, future: Sa, past: Sa, major: Sa, minor: Sa, side: Sa, central: Sa, peripheral: Sa, public: Sa, private: Sa }, qa = { of: Sa, system: Sa, aid: Sa, method: Sa, utility: Sa, tool: Sa, reform: Sa, therapy: Sa, philosophy: Sa, room: Sa, authority: Sa, says: Sa, said: Sa, wants: Sa, wanted: Sa, is: Sa, did: Sa, do: Sa, can: Sa, wise: Sa };
      const Wa = "Infinitive";
      var Ja = { Modal: Wa, Adverb: Wa, Negative: Wa, Plural: Wa }, Ua = { Determiner: Wa, Adverb: Wa, Possessive: Wa, Reflexive: Wa, Preposition: Wa, Cardinal: Wa, Comparative: Wa, Superlative: Wa }, Ra = { i: Wa, we: Wa, you: Wa, they: Wa, to: Wa, please: Wa, will: Wa, have: Wa, had: Wa, would: Wa, could: Wa, come: Wa, should: Wa, do: Wa, did: Wa, does: Wa, can: Wa, must: Wa, us: Wa, me: Wa, let: Wa, even: Wa, when: Wa, help: Wa, he: Wa, she: Wa, it: Wa, being: Wa, bi: Wa, co: Wa, contra: Wa, de: Wa, inter: Wa, intra: Wa, mis: Wa, pre: Wa, out: Wa, counter: Wa, nobody: Wa, somebody: Wa, anybody: Wa, everybody: Wa, now: Wa, go: Wa, said: Wa, says: Wa, say: Wa, who: Wa, what: Wa }, Qa = { the: Wa, me: Wa, you: Wa, him: Wa, us: Wa, her: Wa, his: Wa, them: Wa, they: Wa, it: Wa, himself: Wa, herself: Wa, itself: Wa, myself: Wa, ourselves: Wa, themselves: Wa, something: Wa, anything: Wa, a: Wa, an: Wa, up: Wa, down: Wa, by: Wa, out: Wa, off: Wa, under: Wa, what: Wa, all: Wa, to: Wa, because: Wa, although: Wa, how: Wa, otherwise: Wa, together: Wa, though: Wa, into: Wa, yet: Wa, more: Wa, here: Wa, there: Wa, away: Wa, now: Wa };
      const Za = { beforeTags: { ...Ja, ...Ma }, afterTags: { ...Ua, ...Ka }, beforeWords: { ...Ra, ...La }, afterWords: { ...Qa, ...qa } }, Ya = "Adjective";
      var Xa = { Determiner: Ya, Possessive: Ya, Hyphenated: Ya }, es = { Adjective: Ya }, ts = { seem: Ya, seemed: Ya, seems: Ya, feel: Ya, feels: Ya, felt: Ya, stay: Ya, appear: Ya, appears: Ya, appeared: Ya, also: Ya, over: Ya, under: Ya, too: Ya, it: Ya, but: Ya, still: Ya, really: Ya, quite: Ya, well: Ya, very: Ya, truly: Ya, how: Ya, deeply: Ya, hella: Ya, profoundly: Ya, extremely: Ya, so: Ya, badly: Ya, mostly: Ya, totally: Ya, awfully: Ya, rather: Ya, nothing: Ya, something: Ya, anything: Ya, not: Ya, me: Ya, is: Ya, face: Ya, faces: Ya, faced: Ya, look: Ya, looks: Ya, looked: Ya, reveal: Ya, reveals: Ya, revealed: Ya, sound: Ya, sounded: Ya, sounds: Ya, remains: Ya, remained: Ya, prove: Ya, proves: Ya, proved: Ya, becomes: Ya, stays: Ya, tastes: Ya, taste: Ya, smells: Ya, smell: Ya, gets: Ya, grows: Ya, as: Ya, rings: Ya, radiates: Ya, conveys: Ya, convey: Ya, conveyed: Ya, of: Ya }, ns = { too: Ya, also: Ya, or: Ya, enough: Ya, as: Ya };
      const rs = "Gerund";
      var os = { Adverb: rs, Connector: rs }, as = { Adverb: rs, Possessive: rs, Person: rs, Pronoun: rs, Determiner: rs, Copula: rs, Connector: rs, Comparative: rs }, ss = { been: rs, keep: rs, continue: rs, stop: rs, am: rs, be: rs, me: rs, began: rs, start: rs, starts: rs, started: rs, stops: rs, stopped: rs, help: rs, helps: rs, avoid: rs, avoids: rs, love: rs, loves: rs, loved: rs, hate: rs, hates: rs, hated: rs }, is = { you: rs, me: rs, her: rs, him: rs, his: rs, them: rs, their: rs, it: rs, this: rs, there: rs, on: rs, about: rs, for: rs, up: rs, down: rs };
      const ls = "Gerund", us = "Adjective", cs = { beforeTags: { ...Xa, ...os, Imperative: ls, Infinitive: us, Plural: ls }, afterTags: { ...es, ...as, Noun: us }, beforeWords: { ...ts, ...ss, is: us, are: ls, was: us, of: us, suggest: ls, suggests: ls, suggested: ls, recommend: ls, recommends: ls, recommended: ls, imagine: ls, imagines: ls, imagined: ls, consider: ls, considered: ls, considering: ls, resist: ls, resists: ls, resisted: ls, avoid: ls, avoided: ls, avoiding: ls, except: us, accept: us, assess: ls, explore: ls, fear: ls, fears: ls, appreciate: ls, question: ls, help: ls, embrace: ls, with: us }, afterWords: { ...ns, ...is, to: ls, not: ls, the: ls } }, hs = { beforeTags: { ...Xa, ...Ma, Determiner: void 0, Cardinal: "Noun", PhrasalVerb: "Adjective" }, afterTags: { ...es, ...Ka }, beforeWords: { ...ts, ...La, are: "Adjective", is: "Adjective", was: "Adjective", be: "Adjective", off: "Adjective", out: "Adjective" }, afterWords: { ...ns, ...qa } }, ds = "PastTense", ms = "Adjective", ps = { Adverb: ds, Pronoun: ds, ProperNoun: ds, Auxiliary: ds, Noun: ds }, fs = { Possessive: ds, Pronoun: ds, Determiner: ds, Adverb: ds, Comparative: ds, Date: ds, Gerund: ds }, gs = { be: ds, who: ds, get: ms, had: ds, has: ds, have: ds, been: ds, being: ds, it: ds, as: ds, for: ms, more: ms, always: ms }, bs = { by: ds, back: ds, out: ds, in: ds, up: ds, down: ds, before: ds, after: ds, for: ds, the: ds, with: ds, as: ds, on: ds, at: ds, between: ds, to: ds, into: ds, us: ds, them: ds, his: ds, her: ds, their: ds, our: ds, me: ds, about: ms };
      var vs = { beforeTags: { ...Xa, ...ps }, afterTags: { ...es, ...fs }, beforeWords: { ...ts, ...gs }, afterWords: { ...ns, ...bs } };
      const ws = { beforeTags: { ...Xa, ...Ja, Adverb: void 0, Negative: void 0 }, afterTags: { ...es, ...Ua, Noun: "Adjective", Conjunction: void 0 }, beforeWords: { ...ts, ...Ra, have: void 0, had: void 0, not: void 0, went: "Adjective", goes: "Adjective", got: "Adjective", be: "Adjective" }, afterWords: { ...ns, ...Qa, to: void 0, as: "Adjective" } }, ys = { beforeTags: { ...os, ...Ma, Copula: "Gerund", PastTense: "Gerund", PresentTense: "Gerund", Infinitive: "Gerund" }, afterTags: { ...as, ...Ka, Value: "Gerund" }, beforeWords: { ...ss, ...La, are: "Gerund", were: "Gerund", be: "Gerund", no: "Gerund", without: "Gerund", you: "Gerund", we: "Gerund", they: "Gerund", he: "Gerund", she: "Gerund", us: "Gerund", them: "Gerund" }, afterWords: { ...is, ...qa, the: "Gerund", this: "Gerund", that: "Gerund", me: "Gerund", us: "Gerund", them: "Gerund" } }, Ps = "Singular", ks = "Infinitive", Ns = { beforeTags: { ...Ja, ...Ma, Adjective: Ps, Particle: Ps }, afterTags: { ...Ua, ...Ka, ProperNoun: ks, Gerund: ks, Adjective: ks, Copula: Ps }, beforeWords: { ...Ra, ...La, is: Ps, was: Ps, of: Ps, have: null }, afterWords: { ...Qa, ...qa, instead: ks, about: ks, his: ks, her: ks, to: null, by: null, in: null } }, As = "Person";
      var $s = { Honorific: As, Person: As }, js = { Person: As, ProperNoun: As, Verb: As }, Cs = { hi: As, hey: As, yo: As, dear: As, hello: As }, xs = { said: As, says: As, told: As, tells: As, feels: As, felt: As, seems: As, thinks: As, thought: As, spends: As, spendt: As, plays: As, played: As, sing: As, sang: As, learn: As, learned: As, wants: As, wanted: As };
      const Gs = "Month", Hs = { Date: Gs, Value: Gs }, Os = { Date: Gs, Value: Gs }, Es = { by: Gs, in: Gs, on: Gs, during: Gs, after: Gs, before: Gs, between: Gs, until: Gs, til: Gs, sometime: Gs, of: Gs, this: Gs, next: Gs, last: Gs, previous: Gs, following: Gs, with: "Person" }, Is = { sometime: Gs, in: Gs, of: Gs, until: Gs, the: Gs };
      var Fs = { beforeTags: { ...$s, ...Hs }, afterTags: { ...js, ...Os }, beforeWords: { ...Cs, ...Es }, afterWords: { ...xs, ...Is } };
      const Vs = "Place", Ds = { Place: Vs, Abbreviation: Vs }, Ts = { in: Vs, by: Vs, near: Vs, from: Vs, to: Vs }, zs = { in: Vs, by: Vs, near: Vs, from: Vs, to: Vs, government: Vs, council: Vs, region: Vs, city: Vs }, Bs = "Unit", _s = { "Actor|Verb": Za, "Adj|Gerund": cs, "Adj|Noun": hs, "Adj|Past": vs, "Adj|Present": ws, "Noun|Verb": Ns, "Noun|Gerund": ys, "Person|Noun": { beforeTags: { ...Ma, ...$s }, afterTags: { ...Ka, ...js }, beforeWords: { ...La, ...Cs, i: "Infinitive", we: "Infinitive" }, afterWords: { ...qa, ...xs } }, "Person|Date": Fs, "Person|Verb": { beforeTags: { ...Ma, ...$s, ...Ja }, afterTags: { ...Ka, ...js, ...Ua }, beforeWords: { ...La, ...Cs, ...Ra }, afterWords: { ...qa, ...xs, ...Qa } }, "Person|Place": { beforeTags: { Place: Vs, ...$s }, afterTags: { ...Ds, ...js }, beforeWords: { ...Ts, ...Cs }, afterWords: { ...zs, ...xs } }, "Person|Adj": { beforeTags: { ...$s, ...Xa }, afterTags: { ...js, ...es }, beforeWords: { ...Cs, ...ts }, afterWords: { ...xs, ...ns } }, "Unit|Noun": { beforeTags: { Value: Bs }, afterTags: {}, beforeWords: { per: Bs, every: Bs, each: Bs, square: Bs, cubic: Bs, sq: Bs, metric: Bs }, afterWords: { per: Bs, squared: Bs, cubed: Bs, long: Bs } } }, Ss = (e2, t2) => {
        const n2 = Object.keys(e2).reduce((t3, n3) => (t3[n3] = "Infinitive" === e2[n3] ? "PresentTense" : "Plural", t3), {});
        return Object.assign(n2, t2);
      };
      _s["Plural|Verb"] = { beforeWords: Ss(_s["Noun|Verb"].beforeWords, { had: "Plural", have: "Plural" }), afterWords: Ss(_s["Noun|Verb"].afterWords, { his: "PresentTense", her: "PresentTense", its: "PresentTense", in: null, to: null, is: "PresentTense", by: "PresentTense" }), beforeTags: Ss(_s["Noun|Verb"].beforeTags, { Conjunction: "PresentTense", Noun: void 0, ProperNoun: "PresentTense" }), afterTags: Ss(_s["Noun|Verb"].afterTags, { Gerund: "Plural", Noun: "PresentTense", Value: "PresentTense" }) };
      const Ms = "Adjective", Ks = "Infinitive", Ls = "PresentTense", qs = "Singular", Ws = "PastTense", Js = "Adverb", Us = "Plural", Rs = "Actor", Qs = "Verb", Zs = "Noun", Ys = "LastName", Xs = "Modal", ei = "Place", ti = "Participle";
      var ni = [null, null, { ea: qs, ia: Zs, ic: Ms, ly: Js, "'n": Qs, "'t": Qs }, { oed: Ws, ued: Ws, xed: Ws, " so": Js, "'ll": Xs, "'re": "Copula", azy: Ms, eer: Zs, end: Qs, ped: Ws, ffy: Ms, ify: Ks, ing: "Gerund", ize: Ks, ibe: Ks, lar: Ms, mum: Ms, nes: Ls, nny: Ms, ous: Ms, que: Ms, ger: Zs, ber: Zs, rol: qs, sis: qs, ogy: qs, oid: qs, ian: qs, zes: Ls, eld: Ws, ken: ti, ven: ti, ten: ti, ect: Ks, ict: Ks, ign: Ks, oze: Ks, ful: Ms, bal: Ms, ton: Zs, pur: ei }, { amed: Ws, aped: Ws, ched: Ws, lked: Ws, rked: Ws, reed: Ws, nded: Ws, mned: Ms, cted: Ws, dged: Ws, ield: qs, akis: Ys, cede: Ks, chuk: Ys, czyk: Ys, ects: Ls, iend: qs, ends: Qs, enko: Ys, ette: qs, iary: qs, wner: qs, fies: Ls, fore: Js, gate: Ks, gone: Ms, ices: Us, ints: Us, ruct: Ks, ines: Us, ions: Us, ners: Us, pers: Us, lers: Us, less: Ms, llen: Ms, made: Ms, nsen: Ys, oses: Ls, ould: Xs, some: Ms, sson: Ys, ians: Us, tion: qs, tage: Zs, ique: qs, tive: Ms, tors: Zs, vice: qs, lier: qs, fier: qs, wned: Ws, gent: qs, tist: Rs, pist: Rs, rist: Rs, mist: Rs, yist: Rs, vist: Rs, ists: Rs, lite: qs, site: qs, rite: qs, mite: qs, bite: qs, mate: qs, date: qs, ndal: qs, vent: qs, uist: Rs, gist: Rs, note: qs, cide: qs, ence: qs, wide: Ms, vide: Ks, ract: Ks, duce: Ks, pose: Ks, eive: Ks, lyze: Ks, lyse: Ks, iant: Ms, nary: Ms, ghty: Ms, uent: Ms, erer: Rs, bury: ei, dorf: Zs, esty: Zs, wych: ei, dale: ei, folk: ei, vale: ei, abad: ei, sham: ei, wick: ei, view: ei }, { elist: Rs, holic: qs, phite: qs, tized: Ws, urned: Ws, eased: Ws, ances: Us, bound: Ms, ettes: Us, fully: Js, ishes: Ls, ities: Us, marek: Ys, nssen: Ys, ology: Zs, osome: qs, tment: qs, ports: Us, rough: Ms, tches: Ls, tieth: "Ordinal", tures: Us, wards: Js, where: Js, archy: Zs, pathy: Zs, opoly: Zs, embly: Zs, phate: Zs, ndent: qs, scent: qs, onist: Rs, anist: Rs, alist: Rs, olist: Rs, icist: Rs, ounce: Ks, iable: Ms, borne: Ms, gnant: Ms, inant: Ms, igent: Ms, atory: Ms, rient: qs, dient: qs, maker: Rs, burgh: ei, mouth: ei, ceter: ei, ville: ei, hurst: ei, stead: ei, endon: ei, brook: ei, shire: ei, worth: Zs, field: "ProperNoun", ridge: ei }, { auskas: Ys, parent: qs, cedent: qs, ionary: qs, cklist: qs, brooke: ei, keeper: Rs, logist: Rs, teenth: "Value", worker: Rs, master: Rs, writer: Rs, brough: ei, cester: ei, ington: ei, cliffe: ei, ingham: ei }, { chester: ei, logists: Rs, opoulos: Ys, borough: ei, sdottir: Ys }];
      const ri = "Adjective", oi = "Noun", ai = "Verb";
      var si = [null, null, {}, { neo: oi, bio: oi, "de-": ai, "re-": ai, "un-": ai, "ex-": oi }, { anti: oi, auto: oi, faux: ri, hexa: oi, kilo: oi, mono: oi, nano: oi, octa: oi, poly: oi, semi: ri, tele: oi, "pro-": ri, "mis-": ai, "dis-": ai, "pre-": ri }, { anglo: oi, centi: oi, ethno: oi, ferro: oi, grand: oi, hepta: oi, hydro: oi, intro: oi, macro: oi, micro: oi, milli: oi, nitro: oi, penta: oi, quasi: ri, radio: oi, tetra: oi, "omni-": ri, "post-": ri }, { pseudo: ri, "extra-": ri, "hyper-": ri, "inter-": ri, "intra-": ri, "deca-": ri }, { electro: oi }];
      const ii = "Adjective", li = "Infinitive", ui = "PresentTense", ci = "Singular", hi = "PastTense", di = "Adverb", mi = "Expression", pi = "Actor", fi = "Verb", gi = "Noun", bi = "LastName";
      var vi = { a: [[/.[aeiou]na$/, gi, "tuna"], [/.[oau][wvl]ska$/, bi], [/.[^aeiou]ica$/, ci, "harmonica"], [/^([hyj]a+)+$/, mi, "haha"]], c: [[/.[^aeiou]ic$/, ii]], d: [[/[aeiou](pp|ll|ss|ff|gg|tt|rr|bb|nn|mm)ed$/, hi, "popped"], [/.[aeo]{2}[bdgmnprvz]ed$/, hi, "rammed"], [/.[aeiou][sg]hed$/, hi, "gushed"], [/.[aeiou]red$/, hi, "hired"], [/.[aeiou]r?ried$/, hi, "hurried"], [/[^aeiou]ard$/, ci, "steward"], [/[aeiou][^aeiou]id$/, ii, ""], [/.[vrl]id$/, ii, "livid"], [/..led$/, hi, "hurled"], [/.[iao]sed$/, hi, ""], [/[aeiou]n?[cs]ed$/, hi, ""], [/[aeiou][rl]?[mnf]ed$/, hi, ""], [/[aeiou][ns]?c?ked$/, hi, "bunked"], [/[aeiou]gned$/, hi], [/[aeiou][nl]?ged$/, hi], [/.[tdbwxyz]ed$/, hi], [/[^aeiou][aeiou][tvx]ed$/, hi], [/.[cdflmnprstv]ied$/, hi, "emptied"]], e: [[/.[lnr]ize$/, li, "antagonize"], [/.[^aeiou]ise$/, li, "antagonise"], [/.[aeiou]te$/, li, "bite"], [/.[^aeiou][ai]ble$/, ii, "fixable"], [/.[^aeiou]eable$/, ii, "maleable"], [/.[ts]ive$/, ii, "festive"], [/[a-z]-like$/, ii, "woman-like"]], h: [[/.[^aeiouf]ish$/, ii, "cornish"], [/.v[iy]ch$/, bi, "..ovich"], [/^ug?h+$/, mi, "ughh"], [/^uh[ -]?oh$/, mi, "uhoh"], [/[a-z]-ish$/, ii, "cartoon-ish"]], i: [[/.[oau][wvl]ski$/, bi, "polish-male"]], k: [[/^(k){2}$/, mi, "kkkk"]], l: [[/.[gl]ial$/, ii, "familial"], [/.[^aeiou]ful$/, ii, "fitful"], [/.[nrtumcd]al$/, ii, "natal"], [/.[^aeiou][ei]al$/, ii, "familial"]], m: [[/.[^aeiou]ium$/, ci, "magnesium"], [/[^aeiou]ism$/, ci, "schism"], [/^[hu]m+$/, mi, "hmm"], [/^\d+ ?[ap]m$/, "Date", "3am"]], n: [[/.[lsrnpb]ian$/, ii, "republican"], [/[^aeiou]ician$/, pi, "musician"], [/[aeiou][ktrp]in'$/, "Gerund", "cookin'"]], o: [[/^no+$/, mi, "noooo"], [/^(yo)+$/, mi, "yoo"], [/^wo{2,}[pt]?$/, mi, "woop"]], r: [[/.[bdfklmst]ler$/, "Noun"], [/[aeiou][pns]er$/, ci], [/[^i]fer$/, li], [/.[^aeiou][ao]pher$/, pi], [/.[lk]er$/, "Noun"], [/.ier$/, "Comparative"]], t: [[/.[di]est$/, "Superlative"], [/.[icldtgrv]ent$/, ii], [/[aeiou][^aeiou\r\n\u2028\u2029]*ist$/, ii], [/^[a-z]et$/, fi]], s: [[/.[^aeiou]ises$/, ui], [/.[rln]ates$/, ui], [/.[^z]ens$/, fi], [/.[lstrn]us$/, ci], [/.[aeiou]sks$/, ui], [/.[aeiou]kes$/, ui], [/[aeiou][^aeiou]is$/, ci], [/[a-z]'s$/, gi], [/^yes+$/, mi]], v: [[/.[^aeiou][ai][kln]ov$/, bi]], y: [[/.[cts]hy$/, ii], [/.[st]ty$/, ii], [/.[tnl]ary$/, ii], [/.[oe]ry$/, ci], [/[rdntkbhs]ly$/, di], [/.(gg|bb|zz)ly$/, ii], [/...lly$/, di], [/.[gk]y$/, ii], [/[bszmp]{2}y$/, ii], [/.[ai]my$/, ii], [/[ea]{2}zy$/, ii], [/.[^aeiou]ity$/, ci]] };
      const wi = "Verb", yi = "Noun";
      var Pi = { leftTags: [["Adjective", yi], ["Possessive", yi], ["Determiner", yi], ["Adverb", wi], ["Pronoun", wi], ["Value", yi], ["Ordinal", yi], ["Modal", wi], ["Superlative", yi], ["Demonym", yi], ["Honorific", "Person"]], leftWords: [["i", wi], ["first", yi], ["it", wi], ["there", wi], ["not", wi], ["because", yi], ["if", yi], ["but", yi], ["who", wi], ["this", yi], ["his", yi], ["when", yi], ["you", wi], ["very", "Adjective"], ["old", yi], ["never", wi], ["before", yi], ["a", yi], ["the", yi], ["been", wi]], rightTags: [["Copula", yi], ["PastTense", yi], ["Conjunction", yi], ["Modal", yi]], rightWords: [["there", wi], ["me", wi], ["man", "Adjective"], ["him", wi], ["it", wi], ["were", yi], ["took", yi], ["himself", wi], ["went", yi], ["who", yi], ["jr", "Person"]] };
      const ki = ["fwd", "both", "rev", "ex"], Ni = /[~|:,{}0-9]/, Ai = function(e2 = "", t2 = {}) {
        const { ex: n2 = {}, fwd: r2 = {}, both: o2 = {} } = t2;
        if (Object.hasOwn(n2, e2)) return n2[e2];
        for (let t3 = e2.length; t3 >= 0; t3 -= 1) {
          const n3 = e2.slice(e2.length - t3), a2 = e2.slice(0, e2.length - t3);
          if (Object.hasOwn(r2, n3)) return a2 + r2[n3];
          if (Object.hasOwn(o2, n3)) return a2 + o2[n3];
        }
        return e2;
      }, $i = function(e2 = {}) {
        return Object.fromEntries(Object.entries(e2).map(([e3, t2]) => [t2, e3]));
      }, ji = function(e2 = {}) {
        return { reversed: true, both: $i(e2.both), ex: $i(e2.ex), fwd: e2.rev || {}, rev: e2.fwd || {} };
      }, Ci = function() {
        throw new Error("suffix-thumb: invalid packed model");
      }, xi = function(e2, t2 = "", n2 = []) {
        let r2 = 0;
        do {
          let o2 = "";
          for (; r2 < e2.length && "," !== e2[r2] && "{" !== e2[r2]; ) o2 += e2[r2], r2 += 1;
          if (Ni.test(o2) && Ci(), "{" === e2[r2]) {
            let a2 = 1, s2 = r2 + 1;
            for (; a2 > 0 && s2 < e2.length; ) "{" === e2[s2] ? a2 += 1 : "}" === e2[s2] && (a2 -= 1), s2 += 1;
            (0 !== a2 || s2 < e2.length && "," !== e2[s2]) && Ci(), xi(e2.slice(r2 + 1, s2 - 1), o2 + t2, n2), r2 = s2;
          } else n2.push(o2 + t2);
          r2 += 1;
        } while (r2 <= e2.length);
        return n2;
      }, Gi = function(e2 = "") {
        if ("string" != typeof e2 || "{" === e2[0]) throw new Error("suffix-thumb: uncompress expects a packed string. Models made before v6 must be learned again.");
        const t2 = e2.split("~");
        "" !== e2 && t2.length !== ki.length && Ci();
        const n2 = {};
        return ki.forEach((e3, r2) => {
          n2[e3] = (function(e4 = "") {
            const t3 = /* @__PURE__ */ Object.create(null);
            return e4 ? (e4.split("|").forEach((e5) => {
              const n3 = e5.indexOf(":"), r3 = e5.slice(0, n3), o2 = r3.match(/^[0-9]+/);
              (n3 < 0 || !o2 || Ni.test(r3.slice(o2[0].length))) && Ci(), xi(e5.slice(n3 + 1)).forEach((e6) => {
                Number(o2[0]) > e6.length && Ci(), t3[e6] = (function(e7, t4) {
                  const n4 = t4.match(/^[0-9]+/), r4 = n4 ? Number(n4[0]) : 0, o3 = n4 ? t4.slice(n4[0].length) : t4;
                  return e7.slice(0, e7.length - r4) + o3;
                })(e6, r3);
              });
            }), { ...t3 }) : { ...t3 };
          })(t2[r2]);
        }), n2;
      }, Hi = Gi("0:,eat|1e:lost|2it:at|1d:nt,lt|1:ant,alt,apt,d{e{n{o{b,l,h,p,t,z},i,u,ve,ca,wa},t{a{,cre,ne,me},as{b,t,w},u,ompe,le,cre,o},ath,d{a,e,i,lu,ru,o},g,v,b,s,nti,m{co,i,u,a,ram,y},r{,dhe,eve,rfe,o{sh,b,pl,c,st,gn,p}},c,e,dy,z,l{,a{b,p,h,c}},u,k{a,i,o,u},p{o,a,i,y}},r}|4tch:ught|2et:ot|2ave:ft|1ve:had|2:ed{iven,t{cot,ici,ebu,lo},wing,ocus,ss,ias,ki,tz,zz,l{l,strol,a,ai,oi,ei,o,r,e,ou,au,w},eak,oak,ook}|3:ed{nn,tt,dd,all,pp}|0e:id|2y:aid|3old:eld|3and:ood|2ose:se|3eat:ate|3eak:oke,uck|3ear:ore|4are:were|3ive:ove,ave|2ke:de|3id:bade|3ide:ode|3ine:one|3eal:ole|2in:an,un,on|2ow:ew|2ay:slew|2ee:aw|3ing:ang|2ig:ug|3ink:ank,unk|3ake:ook|2im:am|2ie:ay~2:ed{,t{lle,ou,oo,io,ea,oa},d{ea,oa,ai,oi,ee,oo},in{a,o,e,u},rb,mb,aim,eam,oam,r{e,ai,o,ea,oa,eu,ou,mu},ll{a{c,r,st,w},e{w,qu,h,sm,y}},bang,ong,sg,p{ea,velo,oo,si}}|1et:met|1ot:hot|5ight:fought|1ad:sled|0:bid|4ind:ound|1ed:bred|2un:ran|3ite:ote|0e:bit|1:ited{c,ped,n,v,p}|3eave:wove|3ise:rose|3eeze:oze|3ome:ame|3ake:woke|3ike:ruck|5each:taught|3:ed{bb,gass,mm,rr,ll{nu,lfi,e,tro,xto},gg,ick{m,n,f}}|3is:was|3y:ied|2y:flew|5uy:ought|2aw:drew|3all:ell|3ell:old|2el:elt|3ick:tuck|5ink:hought|5eek:sought|3ang:hung|3ing:ung|5ing:rought|2ep:pt|2o:did|4go:went~0:t{se,be,le,s{ca,hru,co,r},u,hi,li,hur,bea},read,hed|2ot:get|0ed:t{arge,pre,debu,imi,ilo},d{rea{b,h},min,cin},ean,oan,oy,ay,ey,m{o,r,ee,l},ffer,rr,rrow,l{pel,e{an,pe,re,ab,ev,l}},gg,seep|0ted:t{re,ne,bu,i{qu,m,ref,n},o,a}|2at:ysit,pit|0ded:d{a,i,e,o}|2ade:orbid|1t:bend,send,ild|3ood:tand|2d:eed{l,f,p}|3eld:hold|0ned:in,an,un|2an:gin|2un:spin|0t:mean,deal,leap|0d:e{,prid,ris{p,o},ueez,lcom}|1:ide{sl,h}|3ode:ride|3ove:ive{dr,tr,d}|3ave:give|3ft:eave|3se:oose|1d:lee|2aw:see|3one:shine|3ook:ake{s,t,h}|2de:make|2ay:rlie|3ught:catch|1id:pay|2am:wim|0red:deter,fer|3ore:ear{b,w,t}|2ew:ow{bl,r,n}|3ole:teal|0led:al{iti,h,v}|3ank:ink{r,s}|3unk:tink|3oke:eak{br,sp}|3uck:neak|3ang:ing{pr,s}|3ung:wring|2ug:dig|0ped:p{a,o,te,i}~1:d{e{ach,i{d,l,p,t,v},ey,ow,rout,stak,wak},hear},pent|2:ed{add,egg,wing,err,sever,model,spell}|3eat:ate|1ed:ed{bl,f,sp}|3:ed{donn,pitt,vett,upp}|0:fit,quit,shed|1e:fled,lost|1ve:had|2y:aid{l,s}|1ad:led|1d:ent{l,r,sp}|1ght:lit|3ing:rang|2it:sat|4are:were|2in:won"), Oi = Gi("1ve:as|1:es{beli,rli,th}|2:hes~1:s|3is:are|2:es{ocus,ss,ias,o,x,zz}|3:gasses|3y:ies~0s:io,oo,y{a,o,u,e}|0es:sh,ch~1ve:has|1:ies{l,d,t,v}"), Ei = Gi("3:ing{s{ocu,ucu,ia,s},k{ea,oa,ya,oo},nap,sip,lot,icit,iven,iphon,ing,ong,og,isc,l{l{,e{s,t,w,f,m,y},fa,ca,sta},ia,ai,ei,oi,e,o,au,ou,r,w},au,gram,zz,tz}|4:ing{kk,pp,tt,nn,nsell}|3e:ing{t{a,crea,nea,le,ompe,cre,as{t,w,p},o,u,erou,i{wr,v,ped,c,n}},r{rfe,rseve,dhe,o{st,pl,c,gn,sh,d}},th{rea,nba,wa,i,e}}|4ie:rlying~3:ing{,elop,oop,eap,d{r,ea,oa,ee,l,n,oi,ai,w,oo,ou,au},t{lle,ou,ea,mba,oa,oo,ivo},in{a,rg,o,e,u},al{e,n,u,v},aim,eam,oam,r{e,o,ou,eu,ea,oa,ga,ai},mb,rb}|3e:ing{d,s,ak,ik,ok,v,r,g{,in{fr,p,h}},c,n{i,u,ve,o{l,p,b,h,z},la,wa},u,m{co,u,a,i},z,l,b,p{a,o,y,i}}|5is:being|4:ing{gass,dd,ll{a,e,isti,ci,ntro,atro,xto},mm,rr,gg,bb,ick{m,f},izz}~1ing:te,we,he|0ing:inge,ssip,dnap,dd,t{e{e,arg,dg,k,pr,m,c,i,mp},imi,nefi,ofi,ilo},an{e,h,g,o},l{dia,e{nrav,d,e,rc,l,k}},m{r,ee,l,o},fer{f,m},ng,alog,gg|2ying:ie|0king:rek|0ping:p{o,te,i,a}|0ting:t{e,i{ys,m,qu,f,h,l,n,p},u,a,o}|0ning:in,an,un|0ring:fer,deter~3e:ing{ow,bor,bit,ach}|3:ing{add,hang,egg,spell,cue,program}|4:ing{itt{s,b},donn,penn}|4ie:ying{d,t,l,v}"), Ii = Gi("0:|3e:den|2:ne|1:d~1:n,mt|3ose:osen|4ake:woken|2:en{be,t,l},ned|3e:tten|4eave:woven|4eeze:ozen|3ine:hone|5et:otten|2in:un|0:run|4eak:oken|3ink:unk|5eek:ought|1d:t|3:bidden|3ing:ung|2im:um|1l:pilt|4eal:olen|2y:in|3y:flown|3ear:orn~0:me|0d:dive|1den:de|0ne:o~"), Fi = ji(Hi), Vi = ji(Oi), Di = ji(Ei), Ti = ji(Ii), zi = Gi("0er:shy,ray,oad,ead|0r:e|0:er~0er:,eat,ver|1ier:y|0der:ad|0ger:ig|2urther:far|0ter:at,wet,ot|4better:good|0mer:im|0ner:hin|0ber:ib|3worse:bad~1:er{eri,wid,rud,g,fak,u,uch,v,t{u,a,o,i},saf,som,am,ip,in,r,s,l{b,pa,ta,t,p},c,e}|0:emier,esser|2:er{ng,ain,ear,air,oor,ss}~"), Bi = Gi("4best:good|0:est|0st:e|1t:orse|0est:shy,gay,ey|2iest:cey~0est:,reat|0gest:ig|2urthest:far|0test:t{o,we,i,a}|1iest:y|0lest:ful|0nest:hin|0:east|3worst:bad|0most:ner,uter~2:est{g,ang,t{a,u,o,i},r{ra,ua,so,di,u,seve,ce},eri,wid,rud,s,l{p,b,t,pa},fin,fak,ip,af,som,am,c,u,v}|3:est{ng,ss}|0:hwest|4ey:riciest~4best:good|0est:full");
      var _i = { fromPast: Hi, fromPresent: Oi, fromGerund: Ei, fromParticiple: Ii, toPast: Fi, toPresent: Vi, toGerund: Di, toParticiple: Ti, toComparative: zi, toSuperlative: Bi, fromComparative: ji(zi), fromSuperlative: ji(Bi), adjToNoun: Gi("0ness:,ant{s,p},ied,red,e{tiv{rac,ta,isi},nabl},adic,msical,oy,ay|0ion:ect|1ce:nt|1cy:nt{a{vagr,br,li,n,h},icie,ete}|2tion:vant,reet|5tiquity:cient|3or:ent{rd,v}|0y:est|1s:ost|1m:fist|2eat:ot|0itude:pt|2n:ious{bit,ut,ic}|3ty:acious{d,n,v}|2sity:ous{curi,ner,umin}|4y:rious{fu,xu,te,t},etic,tiful|4ur:lamorous|3:ous{umor,gor,e,al,d,y},nate,ortive,ing{st,w,k},atic,ful{orce,ace,se,wer,ight,ct,oy,l,s}|4:ltuous,able{rt,ect,e}|3sy:teous|3ity:ous{ne,ol,il,m}|3inousness:umous|1ment:ed|2ment:hed|2ion:ted{a,o}|2:nted,cused,ical{g,us},tty|2ation:ized,mined|1:ed{is,lin,c}|0ity:id,tund,tic,al,ar|0edness:and|2cy:ate|1ion:erate,lute|2nce:mperate|3e:unate,pensive,ing{ar,ov}|2on:ive{t{c,a,i,rcep},gress,sess,as}|1ity:e{tiv{ac,ea,si},il,r,n,im}|4ce:fensive|0ty:aive,yal,ain|0ry:ave|2ility:ble|3lity:pitable|3tion:irable|4e:uable|3ility:mble|1icity:imple|0ties:btle|1dom:wise|0dom:ee|6fulness:begone|3ement:ing{s,g,t}|3edom:ring|3ance:uring|3ation:iring|4sion:nding|0:anding|3eness:ving|1ess:ning|3ength:ong|2th:ung|2y:ic,estic|3m:stic|5:tistic|3y:tastic|2ry:antic|3ce:mantic|1on:omatic|1sm:ic{gmat,m,o}|0ism:otic,conic,ional|2ism:stical|1iness:y|0th:rm|0liness:an|2pth:ep|3arity:ear|2verty:or~~~") }, Si = [[_r, "Email"], [Sr, "Url", "http.."], [Mr, "Url", ".com"], [/^[PMCE]ST$/i, "Timezone", "EST"], [/^ma?c'[a-z]{3}/, "LastName", "mc'neil"], [/^o'[a-z]{3}/, "LastName", "o'connor"], [/^ma?cd[aeiou][a-z]{3}/, "LastName", "mcdonald"], [/^(lol)+[sz]$/, "Expression", "lol"], [/^wo{2,}a*h?$/, "Expression", "wooah"], [/^(hee?){2,}h?$/, "Expression", "hehe"], [/^(un|de|re)-[a-z\u00C0-\u00FF]{2}/, "Verb", "un-vite"], [/^(m|k|cm|km)\/(s|h|hr)$/, "Unit", "5 k/m"], [/^(ug|ng|mg)\/(l|m3|ft3)$/, "Unit", "ug/L"], [/[^:/]\/\p{Letter}/u, "SlashedTerm", "love/hate"]], Mi = ["academy", "administration", "agence", "agences", "agencies", "agency", "airlines", "airways", "army", "assoc", "associates", "association", "assurance", "authority", "autorite", "aviation", "bank", "banque", "board", "boys", "brands", "brewery", "brotherhood", "brothers", "bureau", "cafe", "co", "caisse", "capital", "care", "cathedral", "center", "centre", "chemicals", "choir", "chronicle", "church", "circus", "clinic", "clinique", "club", "co", "coalition", "coffee", "collective", "college", "commission", "committee", "communications", "community", "company", "comprehensive", "computers", "confederation", "conference", "conseil", "consulting", "containers", "corporation", "corps", "corp", "council", "crew", "data", "departement", "department", "departments", "design", "development", "directorate", "division", "drilling", "education", "eglise", "electric", "electricity", "energy", "ensemble", "enterprise", "enterprises", "entertainment", "estate", "etat", "faculty", "faction", "federation", "financial", "fm", "foundation", "fund", "gas", "gazette", "girls", "government", "group", "guild", "herald", "holdings", "hospital", "hotel", "hotels", "inc", "industries", "institut", "institute", "institutes", "insurance", "international", "interstate", "investment", "investments", "investors", "journal", "laboratory", "labs", "llc", "ltd", "limited", "machines", "magazine", "management", "marine", "marketing", "markets", "media", "memorial", "ministere", "ministry", "military", "mobile", "motor", "motors", "musee", "museum", "news", "observatory", "office", "oil", "optical", "orchestra", "organization", "partners", "partnership", "petrol", "petroleum", "pharmacare", "pharmaceutical", "pharmaceuticals", "pizza", "plc", "police", "politburo", "polytechnic", "post", "power", "press", "productions", "quartet", "radio", "reserve", "resources", "restaurant", "restaurants", "savings", "school", "securities", "service", "services", "societe", "subsidiary", "society", "sons", "subcommittee", "syndicat", "systems", "telecommunications", "telegraph", "television", "times", "tribunal", "tv", "union", "university", "utilities", "workers"].reduce((e2, t2) => (e2[t2] = true, e2), {}), Ki = ["atoll", "basin", "bay", "beach", "bluff", "bog", "camp", "canyon", "canyons", "cape", "cave", "caves", "cliffs", "coast", "cove", "coves", "crater", "crossing", "creek", "desert", "dune", "dunes", "downs", "estates", "escarpment", "estuary", "falls", "fjord", "fjords", "forest", "forests", "glacier", "gorge", "gorges", "grove", "gulf", "gully", "highland", "heights", "hollow", "hill", "hills", "inlet", "island", "islands", "isthmus", "junction", "knoll", "lagoon", "lake", "lakeshore", "marsh", "marshes", "mount", "mountain", "mountains", "narrows", "peninsula", "plains", "plateau", "pond", "rapids", "ravine", "reef", "reefs", "ridge", "river", "rivers", "sandhill", "shoal", "shore", "shoreline", "shores", "strait", "straits", "springs", "stream", "swamp", "tombolo", "trail", "trails", "trench", "valley", "vallies", "village", "volcano", "waterfall", "watershed", "wetland", "woods", "acres", "burough", "county", "district", "municipality", "prefecture", "province", "region", "reservation", "state", "territory", "borough", "metropolis", "downtown", "uptown", "midtown", "city", "town", "township", "hamlet", "country", "kingdom", "enclave", "neighbourhood", "neighborhood", "kingdom", "ward", "zone", "airport", "amphitheater", "arch", "arena", "auditorium", "bar", "barn", "basilica", "battlefield", "bridge", "building", "castle", "centre", "coliseum", "cineplex", "complex", "dam", "farm", "field", "fort", "garden", "gardens", "gymnasium", "hall", "house", "levee", "library", "manor", "memorial", "monument", "museum", "gallery", "palace", "pillar", "pits", "plantation", "playhouse", "quarry", "sportsfield", "sportsplex", "stadium", "terrace", "terraces", "theater", "tower", "park", "parks", "site", "ranch", "raceway", "sportsplex", "ave", "st", "street", "rd", "road", "lane", "landing", "crescent", "cr", "way", "tr", "terrace", "avenue"].reduce((e2, t2) => (e2[t2] = true, e2), {}), Li = [[/([^v])ies$/i, "$1y"], [/(ise)s$/i, "$1"], [/(kn|[^o]l|w)ives$/i, "$1ife"], [/^((?:ca|e|ha|(?:our|them|your)?se|she|wo)l|lea|loa|shea|thie)ves$/i, "$1f"], [/^(dwar|handkerchie|hoo|scar|whar)ves$/i, "$1f"], [/(antenn|formul|nebul|vertebr|vit)ae$/i, "$1a"], [/(octop|vir|radi|nucle|fung|cact|stimul)(i)$/i, "$1us"], [/(buffal|tomat|tornad)(oes)$/i, "$1o"], [/(ause)s$/i, "$1"], [/(ease)s$/i, "$1"], [/(ious)es$/i, "$1"], [/(ouse)s$/i, "$1"], [/(ose)s$/i, "$1"], [/(..ase)s$/i, "$1"], [/(..[aeiu]s)es$/i, "$1"], [/(vert|ind|cort)(ices)$/i, "$1ex"], [/(matr|append)(ices)$/i, "$1ix"], [/([xo]|ch|ss|sh)es$/i, "$1"], [/men$/i, "man"], [/(n)ews$/i, "$1ews"], [/([ti])a$/i, "$1um"], [/([^aeiouy]|qu)ies$/i, "$1y"], [/(s)eries$/i, "$1eries"], [/(m)ovies$/i, "$1ovie"], [/(cris|ax|test)es$/i, "$1is"], [/(alias|status)es$/i, "$1"], [/(ss)$/i, "$1"], [/(ic)s$/i, "$1"], [/s$/i, ""]];
      const qi = function(e2, t2) {
        const { irregularPlurals: n2 } = t2.two, r2 = (o2 = n2, Object.keys(o2).reduce((e3, t3) => (e3[o2[t3]] = t3, e3), {}));
        var o2;
        if (Object.hasOwn(r2, e2)) return r2[e2];
        for (let t3 = 0; t3 < Li.length; t3++) if (true === Li[t3][0].test(e2)) return e2.replace(Li[t3][0], Li[t3][1]);
        return e2;
      };
      var Wi = { toPlural: Da, toSingular: qi, all: function(e2, t2) {
        const n2 = [e2], r2 = Da(e2, t2);
        r2 !== e2 && n2.push(r2);
        const o2 = qi(e2, t2);
        return o2 !== e2 && n2.push(o2), n2;
      } };
      let Ji = { Gerund: ["ing"], Actor: ["erer"], Infinitive: ["ate", "ize", "tion", "rify", "then", "ress", "ify", "age", "nce", "ect", "ise", "ine", "ish", "ace", "ash", "ure", "tch", "end", "ack", "and", "ute", "ade", "ock", "ite", "ase", "ose", "use", "ive", "int", "nge", "lay", "est", "ain", "ant", "ent", "eed", "er", "le", "unk", "ung", "upt", "en"], PastTense: ["ept", "ed", "lt", "nt", "ew", "ld"], PresentTense: ["rks", "cks", "nks", "ngs", "mps", "tes", "zes", "ers", "les", "acks", "ends", "ands", "ocks", "lays", "eads", "lls", "els", "ils", "ows", "nds", "ays", "ams", "ars", "ops", "ffs", "als", "urs", "lds", "ews", "ips", "es", "ts", "ns"], Participle: ["ken", "wn"] };
      Ji = Object.keys(Ji).reduce((e2, t2) => (Ji[t2].forEach((n2) => e2[n2] = t2), e2), {});
      const Ui = function(e2) {
        const t2 = e2.substring(e2.length - 3);
        if (true === Object.hasOwn(Ji, t2)) return Ji[t2];
        const n2 = e2.substring(e2.length - 2);
        return true === Object.hasOwn(Ji, n2) ? Ji[n2] : "s" === e2.substring(e2.length - 1) ? "PresentTense" : null;
      }, Ri = { are: "be", were: "be", been: "be", is: "be", am: "be", was: "be", be: "be", being: "be" }, Qi = function(e2, t2, n2) {
        const { fromPast: r2, fromPresent: o2, fromGerund: a2, fromParticiple: s2 } = t2.two.models, { prefix: i3, verb: l2, particle: u2 } = (function(e3, t3) {
          let n3 = "", r3 = {};
          t3.one && t3.one.prefixes && (r3 = t3.one.prefixes);
          let [o3, a3] = e3.split(/ /);
          return a3 && true === r3[o3] && (n3 = o3, o3 = a3, a3 = ""), { prefix: n3, verb: o3, particle: a3 };
        })(e2, t2);
        let c2 = "";
        if (n2 || (n2 = Ui(e2)), Object.hasOwn(Ri, e2)) c2 = Ri[e2];
        else if ("Participle" === n2) c2 = Ai(l2, s2);
        else if ("PastTense" === n2) c2 = Ai(l2, r2);
        else if ("PresentTense" === n2) c2 = Ai(l2, o2);
        else {
          if ("Gerund" !== n2) return e2;
          c2 = Ai(l2, a2);
        }
        return u2 && (c2 += " " + u2), i3 && (c2 = i3 + " " + c2), c2;
      }, Zi = function(e2, t2) {
        const { toPast: n2, toPresent: r2, toGerund: o2, toParticiple: a2 } = t2.two.models;
        if ("be" === e2) return { Infinitive: e2, Gerund: "being", PastTense: "was", Participle: "been", PresentTense: "is" };
        const [s2, i3] = ((e3) => / /.test(e3) ? e3.split(/ /) : [e3, ""])(e2), l2 = { Infinitive: s2, PastTense: Ai(s2, n2), PresentTense: Ai(s2, r2), Gerund: Ai(s2, o2), FutureTense: "will " + s2 };
        let u2 = Ai(s2, a2);
        if (u2 !== e2 && u2 !== l2.PastTense) {
          const n3 = t2.one.lexicon || {};
          "Participle" !== n3[u2] && "Adjective" !== n3[u2] || ("play" === e2 && (u2 = "played"), l2.Participle = u2);
        }
        return i3 && Object.keys(l2).forEach((e3) => {
          l2[e3] += " " + i3;
        }), l2;
      };
      var Yi = { toInfinitive: Qi, conjugate: Zi, all: function(e2, t2) {
        const n2 = Zi(e2, t2);
        return delete n2.FutureTense, Object.values(n2).filter((e3) => e3);
      } };
      const Xi = function(e2, t2) {
        const n2 = t2.two.models.toSuperlative;
        return Ai(e2, n2);
      }, el = function(e2, t2) {
        const n2 = t2.two.models.toComparative;
        return Ai(e2, n2);
      }, tl = function(e2 = "", t2 = []) {
        const n2 = e2.length;
        for (let r2 = n2 <= 6 ? n2 - 1 : 6; r2 >= 1; r2 -= 1) {
          const o2 = e2.substring(n2 - r2, e2.length);
          if (true === Object.hasOwn(t2[o2.length], o2)) return e2.slice(0, n2 - r2) + t2[o2.length][o2];
        }
        return null;
      }, nl = "ically", rl = /* @__PURE__ */ new Set(["analyt" + nl, "chem" + nl, "class" + nl, "clin" + nl, "crit" + nl, "ecolog" + nl, "electr" + nl, "empir" + nl, "frant" + nl, "grammat" + nl, "ident" + nl, "ideolog" + nl, "log" + nl, "mag" + nl, "mathemat" + nl, "mechan" + nl, "med" + nl, "method" + nl, "method" + nl, "mus" + nl, "phys" + nl, "phys" + nl, "polit" + nl, "pract" + nl, "rad" + nl, "satir" + nl, "statist" + nl, "techn" + nl, "technolog" + nl, "theoret" + nl, "typ" + nl, "vert" + nl, "whims" + nl]), ol = [null, {}, { ly: "" }, { ily: "y", bly: "ble", ply: "ple" }, { ally: "al", rply: "rp" }, { ually: "ual", ially: "ial", cally: "cal", eally: "eal", rally: "ral", nally: "nal", mally: "mal", eeply: "eep", eaply: "eap" }, { ically: "ic" }], al = /* @__PURE__ */ new Set(["early", "only", "hourly", "daily", "weekly", "monthly", "yearly", "mostly", "duly", "unduly", "especially", "undoubtedly", "conversely", "namely", "exceedingly", "presumably", "accordingly", "overly", "best", "latter", "little", "long", "low"]), sl = { wholly: "whole", fully: "full", truly: "true", gently: "gentle", singly: "single", customarily: "customary", idly: "idle", publically: "public", quickly: "quick", superbly: "superb", cynically: "cynical", well: "good" }, il = [null, { y: "ily" }, { ly: "ly", ic: "ically" }, { ial: "ially", ual: "ually", tle: "tly", ble: "bly", ple: "ply", ary: "arily" }, {}, {}, {}], ll = { cool: "cooly", whole: "wholly", full: "fully", good: "well", idle: "idly", public: "publicly", single: "singly", special: "especially" }, ul = function(e2) {
        if (Object.hasOwn(ll, e2)) return ll[e2];
        let t2 = tl(e2, il);
        return t2 || (t2 = e2 + "ly"), t2;
      };
      var cl = { toSuperlative: Xi, toComparative: el, toAdverb: ul, toNoun: function(e2, t2) {
        const n2 = t2.two.models.adjToNoun;
        return Ai(e2, n2);
      }, fromAdverb: function(e2) {
        return e2.endsWith("ly") ? rl.has(e2) ? e2.replace(/ically/, "ical") : al.has(e2) ? null : Object.hasOwn(sl, e2) ? sl[e2] : tl(e2, ol) || e2 : null;
      }, fromSuperlative: function(e2, t2) {
        const n2 = t2.two.models.fromSuperlative;
        return Ai(e2, n2);
      }, fromComparative: function(e2, t2) {
        const n2 = t2.two.models.fromComparative;
        return Ai(e2, n2);
      }, all: function(e2, t2) {
        let n2 = [e2];
        return n2.push(Xi(e2, t2)), n2.push(el(e2, t2)), n2.push(ul(e2)), n2 = n2.filter((e3) => e3), n2 = new Set(n2), Array.from(n2);
      } }, hl = { noun: Wi, verb: Yi, adjective: cl }, dl = { Singular: (e2, t2, n2, r2) => {
        const o2 = r2.one.lexicon, a2 = n2.two.transform.noun.toPlural(e2, r2);
        o2[a2] || (t2[a2] || (t2[a2] = "Plural"));
      }, Actor: (e2, t2, n2, r2) => {
        const o2 = r2.one.lexicon, a2 = n2.two.transform.noun.toPlural(e2, r2);
        o2[a2] || (t2[a2] || (t2[a2] = ["Plural", "Actor"]));
      }, Comparable: (e2, t2, n2, r2) => {
        const o2 = r2.one.lexicon, { toSuperlative: a2, toComparative: s2 } = n2.two.transform.adjective, i3 = a2(e2, r2);
        o2[i3] || (t2[i3] || (t2[i3] = "Superlative"));
        const l2 = s2(e2, r2);
        o2[l2] || (t2[l2] || (t2[l2] = "Comparative")), t2[e2] = "Adjective";
      }, Demonym: (e2, t2, n2, r2) => {
        const o2 = n2.two.transform.noun.toPlural(e2, r2);
        t2[o2] || (t2[o2] = ["Demonym", "Plural"]);
      }, Infinitive: (e2, t2, n2, r2) => {
        const o2 = r2.one.lexicon, a2 = n2.two.transform.verb.conjugate(e2, r2);
        Object.entries(a2).forEach((e3) => {
          o2[e3[1]] || t2[e3[1]] || "FutureTense" === e3[0] || (t2[e3[1]] = e3[0]);
        });
      }, PhrasalVerb: (e2, t2, n2, r2) => {
        const o2 = r2.one.lexicon;
        t2[e2] = ["PhrasalVerb", "Infinitive"];
        const a2 = r2.one._multiCache, [s2, i3] = e2.split(" ");
        o2[s2] || (t2[s2] || (t2[s2] = "Infinitive"));
        const l2 = n2.two.transform.verb.conjugate(s2, r2);
        delete l2.FutureTense, Object.entries(l2).forEach((e3) => {
          if ("Actor" === e3[0] || "" === e3[1]) return;
          t2[e3[1]] || o2[e3[1]] || (t2[e3[1]] = e3[0]), a2[e3[1]] = 2;
          const n3 = e3[1] + " " + i3;
          t2[n3] || (t2[n3] = [e3[0], "PhrasalVerb"]);
        });
      }, Multiple: (e2, t2) => {
        t2[e2] = ["Multiple", "Cardinal"], t2[e2 + "th"] = ["Multiple", "Ordinal"], t2[e2 + "ths"] = ["Multiple", "Fraction"];
      }, Cardinal: (e2, t2) => {
        t2[e2] = ["TextValue", "Cardinal"];
      }, Ordinal: (e2, t2) => {
        t2[e2] = ["TextValue", "Ordinal"], t2[e2 + "s"] = ["TextValue", "Fraction"];
      }, Place: (e2, t2) => {
        t2[e2] = ["Place", "ProperNoun"];
      }, Region: (e2, t2) => {
        t2[e2] = ["Region", "ProperNoun"];
      } };
      const ml = { e: ["mice", "louse", "antennae", "formulae", "nebulae", "vertebrae", "vitae"], i: ["tia", "octopi", "viri", "radii", "nuclei", "fungi", "cacti", "stimuli"], n: ["men"], t: ["feet"] }, pl = /* @__PURE__ */ new Set(["israelis", "menus", "logos"]), fl2 = ["bus", "mas", "was", "ias", "xas", "vas", "cis", "lis", "nis", "ois", "ris", "sis", "tis", "xis", "aus", "cus", "eus", "fus", "gus", "ius", "lus", "nus", "das", "ous", "pus", "rus", "sus", "tus", "xus", "aos", "igos", "ados", "ogos", "'s", "ss"], gl = function(e2) {
        if (!e2 || e2.length <= 3) return false;
        if (pl.has(e2)) return true;
        const t2 = e2[e2.length - 1];
        return Object.hasOwn(ml, t2) ? ml[t2].find((t3) => e2.endsWith(t3)) : "s" === t2 && !fl2.find((t3) => e2.endsWith(t3));
      };
      var bl = { two: { quickSplit: function(e2) {
        const t2 = /[,:;]/, n2 = [];
        return e2.forEach((e3) => {
          let r2 = 0;
          e3.forEach((o2, a2) => {
            t2.test(o2.post) && (function(e4, t3) {
              const n3 = e4[t3];
              if (!n3) return false;
              const r3 = /* @__PURE__ */ new Set(["may", "april", "august", "jan"]);
              if ("like" === n3.normal || r3.has(n3.normal)) return false;
              if (n3.tags.has("Place") || n3.tags.has("Date")) return false;
              if (e4[t3 - 1]) {
                const o4 = e4[t3 - 1];
                if (o4.tags.has("Date") || r3.has(o4.normal)) return false;
                if (o4.tags.has("Adjective") || n3.tags.has("Adjective")) return false;
              }
              const o3 = n3.normal;
              return 1 !== o3.length && 2 !== o3.length && 4 !== o3.length || !/^[0-9]+$/.test(o3);
            })(e3, a2 + 1) && (n2.push(e3.slice(r2, a2 + 1)), r2 = a2 + 1);
          }), r2 < e3.length && n2.push(e3.slice(r2, e3.length));
        }), n2;
      }, expandLexicon: function(e2, t2) {
        const { methods: n2, model: r2 } = t2, o2 = {}, a2 = {};
        return Object.keys(e2).forEach((t3) => {
          const s2 = e2[t3], i3 = (t3 = (t3 = t3.toLowerCase().trim()).replace(/'s\b/, "")).split(/ /);
          i3.length > 1 && (void 0 === a2[i3[0]] || i3.length > a2[i3[0]]) && (a2[i3[0]] = i3.length), true === Object.hasOwn(dl, s2) && dl[s2](t3, o2, n2, r2), o2[t3] || (o2[t3] = s2);
        }), delete o2[""], delete o2.null, delete o2[" "], { lex: o2, _multi: a2 };
      }, transform: hl, looksPlural: gl } };
      const vl = { one: { lexicon: {} }, two: { models: _i } }, wl = { "Actor|Verb": "Actor", "Adj|Gerund": "Adjective", "Adj|Noun": "Adjective", "Adj|Past": "Adjective", "Adj|Present": "Adjective", "Noun|Verb": "Singular", "Noun|Gerund": "Gerund", "Person|Noun": "Noun", "Person|Date": "Month", "Person|Verb": "FirstName", "Person|Place": "Person", "Person|Adj": "Comparable", "Plural|Verb": "Plural", "Unit|Noun": "Noun" }, yl = function(e2, t2) {
        const n2 = { model: t2, methods: bl }, { lex: r2, _multi: o2 } = bl.two.expandLexicon(e2, n2);
        return Object.assign(t2.one.lexicon, r2), Object.assign(t2.one._multiCache, o2), t2;
      }, Pl = function(e2, t2, n2) {
        var _a3, _b2, _c2;
        const r2 = Zi(e2, vl);
        t2[_a3 = r2.PastTense] || (t2[_a3] = "PastTense"), t2[_b2 = r2.Gerund] || (t2[_b2] = "Gerund"), true === n2 && (t2[_c2 = r2.PresentTense] || (t2[_c2] = "PresentTense"));
      }, kl = function(e2, t2, n2) {
        const r2 = Xi(e2, n2);
        t2[r2] || (t2[r2] = "Superlative");
        const o2 = el(e2, n2);
        t2[o2] || (t2[o2] = "Comparative");
      };
      let Nl = { one: { _multiCache: {}, lexicon: za, frozenLex: Ia }, two: { irregularPlurals: Io, models: _i, suffixPatterns: ni, prefixPatterns: si, endsWith: vi, neighbours: Pi, regexNormal: Si, regexText: [[/^#[\p{Number}_]*\p{Letter}/u, "HashTag"], [/^@\w{2,}$/, "AtMention"], [/^([A-Z]\.){2}[A-Z]?/i, ["Acronym", "Noun"], "F.B.I"], [/.{3}[lkmnp]in['‘’‛‵′`´]$/, "Gerund", "chillin'"], [/.{4}s['‘’‛‵′`´]$/, "Possessive", "flanders'"], [/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u, "Emoji", "emoji-class"]], regexNumbers: [[/^@1?[0-9](am|pm)$/i, "Time", "3pm"], [/^@1?[0-9]:[0-9]{2}(am|pm)?$/i, "Time", "3:30pm"], [/^'[0-9]{2}$/, "Year"], [/^[012]?[0-9](:[0-5][0-9])(:[0-5][0-9])$/, "Time", "3:12:31"], [/^[012]?[0-9](:[0-5][0-9])?(:[0-5][0-9])? ?(am|pm)$/i, "Time", "1:12pm"], [/^[012]?[0-9](:[0-5][0-9])(:[0-5][0-9])? ?(am|pm)?$/i, "Time", "1:12:31pm"], [/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}/i, "Date", "iso-date"], [/^[0-9]{1,4}-[0-9]{1,2}-[0-9]{1,4}$/, "Date", "iso-dash"], [/^[0-9]{1,4}\/[0-9]{1,2}\/([0-9]{4}|[0-9]{2})$/, "Date", "iso-slash"], [/^[0-9]{1,4}\.[0-9]{1,2}\.[0-9]{1,4}$/, "Date", "iso-dot"], [/^[0-9]{1,4}-[a-z]{2,9}-[0-9]{1,4}$/i, "Date", "12-dec-2019"], [/^utc ?[+-]?[0-9]+$/, "Timezone", "utc-9"], [/^(gmt|utc)[+-][0-9]{1,2}$/i, "Timezone", "gmt-3"], [/^[0-9]{3}-[0-9]{4}$/, "PhoneNumber", "421-0029"], [/^(\+?[0-9][ -])?[0-9]{3}[ -]?[0-9]{3}-[0-9]{4}$/, "PhoneNumber", "1-800-"], [/^[-+]?\p{Currency_Symbol}[-+]?[0-9]+(,[0-9]{3})*(\.[0-9]+)?([kmb]|bn)?\+?$/u, ["Money", "Value"], "$5.30"], [/^[-+]?[0-9]+(,[0-9]{3})*(\.[0-9]+)?\p{Currency_Symbol}\+?$/u, ["Money", "Value"], "5.30\xA3"], [/^[-+]?[$£]?[0-9]([0-9,.])+(usd|eur|jpy|gbp|cad|aud|chf|cny|hkd|nzd|kr|rub)$/i, ["Money", "Value"], "$400usd"], [/^[-+]?[0-9]+(,[0-9]{3})*(\.[0-9]+)?\+?$/, ["Cardinal", "NumericValue"], "5,999"], [/^[-+]?[0-9]+(,[0-9]{3})*(\.[0-9]+)?(st|nd|rd|r?th)$/, ["Ordinal", "NumericValue"], "53rd"], [/^\.[0-9]+\+?$/, ["Cardinal", "NumericValue"], ".73th"], [/^[-+]?[0-9]+(,[0-9]{3})*(\.[0-9]+)?%\+?$/, ["Percent", "Cardinal", "NumericValue"], "-4%"], [/^\.[0-9]+%$/, ["Percent", "Cardinal", "NumericValue"], ".3%"], [/^[0-9]{1,4}\/[0-9]{1,4}(st|nd|rd|th)?s?$/, ["Fraction", "NumericValue"], "2/3rds"], [/^[0-9.]{1,3}[a-z]{0,2}[-–—][0-9]{1,3}[a-z]{0,2}$/, ["Value", "NumberRange"], "3-4"], [/^[0-9]{1,2}(:[0-9][0-9])?(am|pm)? ?[-–—] ?[0-9]{1,2}(:[0-9][0-9])?(am|pm)$/, ["Time", "NumberRange"], "3-4pm"], [/^[0-9.]+([a-z°]{1,4})$/, "NumericValue", "9km"]], switches: Ba, clues: _s, uncountable: {}, orgWords: Mi, placeWords: Ki } };
      Nl = (function(e2) {
        return e2 = (function(e3, t2) {
          return Object.keys(e3).forEach((n2) => {
            "Uncountable" === e3[n2] && (t2.two.uncountable[n2] = true, e3[n2] = "Uncountable");
          }), t2;
        })((e2 = yl(e2.one.lexicon, e2)).one.lexicon, e2), e2 = (function(e3) {
          const { irregularPlurals: t2 } = e3.two, { lexicon: n2 } = e3.one;
          return Object.entries(t2).forEach((e4) => {
            var _a3, _b2;
            n2[_a3 = e4[0]] || (n2[_a3] = "Singular"), n2[_b2 = e4[1]] || (n2[_b2] = "Plural");
          }), e3;
        })(e2 = (function(e3, t2) {
          const n2 = {}, r2 = t2.one.lexicon;
          return Object.keys(e3).forEach((o2) => {
            const a2 = e3[o2];
            if (n2[o2] = wl[a2], "Noun|Verb" !== a2 && "Person|Verb" !== a2 && "Actor|Verb" !== a2 || Pl(o2, r2, false), "Adj|Present" === a2 && (Pl(o2, r2, true), kl(o2, r2, t2)), "Person|Adj" === a2 && kl(o2, r2, t2), "Adj|Gerund" === a2 || "Noun|Gerund" === a2) {
              const e4 = Qi(o2, vl, "Gerund");
              r2[e4] || (n2[e4] = "Infinitive");
            }
            if ("Noun|Gerund" !== a2 && "Adj|Noun" !== a2 && "Person|Noun" !== a2 || (function(e4, t3, n3) {
              const r3 = Da(e4, n3);
              t3[r3] || (t3[r3] = "Plural");
            })(o2, r2, t2), "Adj|Past" === a2) {
              const e4 = Qi(o2, vl, "PastTense");
              e4 === o2 || r2[e4] || (n2[e4] = "Infinitive");
            }
          }), t2 = yl(n2, t2);
        })(e2.two.switches, e2)), e2;
      })(Nl);
      const Al = function(e2, t2, n2, r2) {
        const o2 = r2.methods.one.setTag;
        "-" === e2[t2].post && e2[t2 + 1] && o2([e2[t2], e2[t2 + 1]], "Hyphenated", r2, null, "1-punct-hyphen''");
      }, $l = /^(under|over|mis|re|un|dis|semi)-?/, jl = function(e2, t2, n2) {
        const r2 = n2.two.switches, o2 = e2[t2];
        if (Object.hasOwn(r2, o2.normal)) o2.switch = r2[o2.normal];
        else if ($l.test(o2.normal)) {
          const e3 = o2.normal.replace($l, "");
          e3.length > 3 && Object.hasOwn(r2, e3) && (o2.switch = r2[e3]);
        }
      }, Cl = function(e2, t2, n2) {
        t2 && 0 !== t2.length && true !== e2.frozen && (c.tags && ((e3, t3, n3 = "") => {
          const r2 = e3.text || "[" + e3.implicit + "]";
          var o2;
          "string" != typeof t3 && t3.length > 2 && (t3 = t3.slice(0, 2).join(", #") + " +"), t3 = "string" != typeof t3 ? t3.join(", #") : t3, console.log(` ${(o2 = r2, "\x1B[33m\x1B[3m" + o2 + "\x1B[0m").padEnd(24)} \x1B[32m\u2192\x1B[0m #${t3.padEnd(22)}  ${((e4) => "\x1B[3m" + e4 + "\x1B[0m")(n3)}`);
        })(e2, t2, n2), e2.tags || (e2.tags = /* @__PURE__ */ new Set()), "string" == typeof t2 ? e2.tags.add(t2) : t2.forEach((t3) => e2.tags.add(t3)));
      }, xl = ["Acronym", "Abbreviation", "ProperNoun", "Uncountable", "Possessive", "Pronoun", "Activity", "Honorific", "Month"], Gl = function(e2, t2, n2) {
        const r2 = e2[t2];
        if (true === r2.frozen) return;
        let o2 = r2.tags.size;
        for (const e3 of r2.tags) {
          if (0 === o2) break;
          o2 -= 1;
          const t3 = n2.one.tagSet[e3]?.parents;
          if (t3) if (c.tags) Cl(r2, t3, ` -inferred by #${e3}`);
          else for (let e4 = 0; e4 < t3.length; e4 += 1) r2.tags.has(t3[e4]) || r2.tags.add(t3[e4]);
        }
        !(function(e3) {
          !e3.tags.has("Noun") || e3.tags.has("Plural") || e3.tags.has("Singular") || xl.find((t3) => e3.tags.has(t3)) || (gl(e3.normal) ? Cl(e3, "Plural", "3-plural-guess") : Cl(e3, "Singular", "3-singular-guess"));
        })(r2), (function(e3) {
          const t3 = e3.tags;
          if (t3.has("Verb") && 1 === t3.size) {
            const t4 = Ui(e3.normal);
            t4 && (Cl(e3, t4, "3-verb-tense-guess"), "Infinitive" !== t4 && "Gerund" !== t4 || Cl(e3, "PresentTense", "3-verb-tense-guess"));
          }
        })(r2);
      }, Hl = /^\p{Lu}[\p{Ll}'’]/u, Ol = /[0-9]/, El = ["Date", "Month", "WeekDay", "Unit", "Expression"], Il = /[IVX]/, Fl = /^[IVXLCDM]{2,}$/, Vl = /^M{0,4}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/, Dl = { li: true, dc: true, md: true, dm: true, ml: true }, Tl = function(e2, t2, n2) {
        const r2 = e2[t2];
        r2.index || (r2.index = [0, 0]);
        const o2 = r2.index[1], a2 = r2.text || "";
        return 0 !== o2 && true === Hl.test(a2) && false === Ol.test(a2) ? El.find((e3) => r2.tags.has(e3)) || 0 === t2 && r2.tags.has("Gerund") && e2[t2 + 1]?.tags.has("Determiner") || /["']$/.test(r2.pre) || "the" === r2.normal ? null : (Gl(e2, t2, n2), r2.tags.has("Noun") || r2.frozen || r2.tags.clear(), Cl(r2, "ProperNoun", "2-titlecase"), true) : a2.length >= 2 && Fl.test(a2) && Il.test(a2) && Vl.test(a2) && !Dl[r2.normal] ? (Cl(r2, "RomanNumeral", "2-xvii"), true) : null;
      }, zl = function(e2 = "", t2 = []) {
        const n2 = e2.length;
        let r2 = 7;
        n2 <= r2 && (r2 = n2 - 1);
        for (let o2 = r2; o2 > 1; o2 -= 1) {
          const r3 = e2.substring(n2 - o2, n2);
          if (true === Object.hasOwn(t2[r3.length], r3)) return t2[r3.length][r3];
        }
        return null;
      }, Bl = function(e2, t2, n2) {
        const r2 = e2[t2];
        if (0 === r2.tags.size) {
          let e3 = zl(r2.normal, n2.two.suffixPatterns);
          if (null !== e3) return Cl(r2, e3, "2-suffix"), r2.confidence = 0.7, true;
          if (r2.implicit && (e3 = zl(r2.implicit, n2.two.suffixPatterns), null !== e3)) return Cl(r2, e3, "2-implicit-suffix"), r2.confidence = 0.7, true;
        }
        return null;
      }, _l = /['‘’‛‵′`´]/, Sl = function(e2, t2) {
        for (let n2 = 0; n2 < t2.length; n2 += 1) if (true === t2[n2][0].test(e2)) return t2[n2];
        return null;
      }, Ml = function(e2, t2, n2, r2) {
        const o2 = r2.methods.one.setTag, { regexText: a2, regexNormal: s2, regexNumbers: i3, endsWith: l2 } = n2.two, u2 = e2[t2], c2 = u2.machine || u2.normal;
        let h2 = u2.implicit || u2.text;
        _l.test(u2.post) && !_l.test(u2.pre) && (h2 += u2.post.trim());
        let d2 = Sl(h2, a2) || Sl(c2, s2);
        return d2 || 0 !== u2.tags.size || c2 === u2.normal || (d2 = Sl(u2.normal, s2)), !d2 && /[0-9]/.test(c2) && (d2 = Sl(c2, i3)), d2 || 0 !== u2.tags.size || (d2 = (function(e3 = "", t3) {
          const n3 = e3[e3.length - 1];
          if (true === Object.hasOwn(t3, n3)) {
            const r3 = t3[n3] || [];
            for (let t4 = 0; t4 < r3.length; t4 += 1) if (true === r3[t4][0].test(e3)) return r3[t4];
          }
          return null;
        })(c2, l2)), d2 ? (o2([u2], d2[1], r2, null, `2-regex-'${d2[2] || d2[0]}'`), u2.confidence = 0.6, true) : null;
      }, Kl = function(e2, t2, n2) {
        const r2 = e2[t2];
        if (0 === r2.tags.size) {
          const e3 = (function(e4 = "", t3 = []) {
            const n3 = e4.length;
            let r3 = 7;
            r3 > n3 - 3 && (r3 = n3 - 3);
            for (let n4 = r3; n4 > 2; n4 -= 1) {
              const r4 = e4.substring(0, n4);
              if (true === Object.hasOwn(t3[r4.length], r4)) return t3[r4.length][r4];
            }
            return null;
          })(r2.normal, n2.two.prefixPatterns);
          if (null !== e3) return Cl(r2, e3, "2-prefix"), r2.confidence = 0.5, true;
        }
        return null;
      }, Ll = /* @__PURE__ */ new Set(["in", "on", "by", "until", "for", "to", "during", "throughout", "through", "within", "before", "after", "of", "this", "next", "last", "circa", "around", "post", "pre", "budget", "classic", "plan", "may"]), ql = function(e2) {
        if (!e2) return false;
        const t2 = e2.normal || e2.implicit;
        return !!Ll.has(t2) || !!(e2.tags.has("Date") || e2.tags.has("Month") || e2.tags.has("WeekDay") || e2.tags.has("Year")) || !!e2.tags.has("ProperNoun");
      }, Wl = function(e2) {
        return !(!e2 || !e2.tags.has("Ordinal") && !(e2.tags.has("Cardinal") && e2.normal.length < 3) && "is" !== e2.normal && "was" !== e2.normal);
      }, Jl = function(e2) {
        return e2 && (e2.tags.has("Date") || e2.tags.has("Month") || e2.tags.has("WeekDay") || e2.tags.has("Year"));
      }, Ul = function(e2, t2) {
        const n2 = e2[t2];
        if (n2.tags.has("NumericValue") && n2.tags.has("Cardinal") && 4 === n2.normal.length) {
          const r2 = Number(n2.normal);
          if (r2 && !isNaN(r2) && r2 > 1400 && r2 < 2100) {
            const o2 = e2[t2 - 1], a2 = e2[t2 + 1];
            if (ql(o2) || ql(a2)) return Cl(n2, "Year", "2-tagYear");
            if (r2 >= 1920 && r2 < 2025) {
              if (Wl(o2) || Wl(a2)) return Cl(n2, "Year", "2-tagYear-close");
              if (Jl(e2[t2 - 2]) || Jl(e2[t2 + 2])) return Cl(n2, "Year", "2-tagYear-far");
              if (o2 && (o2.tags.has("Determiner") || o2.tags.has("Possessive")) && a2 && a2.tags.has("Noun") && !a2.tags.has("Plural")) return Cl(n2, "Year", "2-tagYear-noun");
            }
          }
        }
        return null;
      }, Rl = function(e2, t2, n2, r2) {
        const o2 = r2.methods.one.setTag, a2 = e2[t2], s2 = ["PastTense", "PresentTense", "Auxiliary", "Modal", "Particle"];
        a2.tags.has("Verb") && (s2.find((e3) => a2.tags.has(e3)) || o2([a2], "Infinitive", r2, null, "2-verb-type''"));
      }, Ql = /^[A-Z]('s|,)?$/, Zl = /^[A-Z-]+$/, Yl = /^[A-Z]+s$/, Xl = /^([A-Z]\.)+[A-Z]?,?$/, eu = /^[A-Z]{2,}('s|,)?$/, tu = /^([a-z]\.)+[a-z]\.?$/, nu = { I: true, A: true }, ru = { la: true, ny: true, us: true, dc: true, gb: true, uk: true }, ou = function(e2, t2, n2) {
        const r2 = e2[t2];
        return r2.tags.has("RomanNumeral") || r2.tags.has("Acronym") || r2.frozen ? null : (function(e3, t3) {
          let n3 = e3.text;
          if (false === Zl.test(n3)) {
            if (!(n3.length > 3 && true === Yl.test(n3))) return false;
            n3 = n3.replace(/s$/, "");
          } else if (true === Object.hasOwn(ru, e3.normal)) return true;
          return !(n3.length > 5 || Object.hasOwn(nu, n3) || Object.hasOwn(t3.one.lexicon, e3.normal) || true !== Xl.test(n3) && true !== tu.test(n3) && true !== Ql.test(n3) && true !== eu.test(n3));
        })(r2, n2) ? (r2.tags.clear(), Cl(r2, ["Acronym", "Noun"], "3-no-period-acronym"), true === ru[r2.normal] && Cl(r2, "Place", "3-place-acronym"), true === Yl.test(r2.text) && Cl(r2, "Plural", "3-plural-acronym"), true) : !Object.hasOwn(nu, r2.text) && Ql.test(r2.text) ? (r2.tags.clear(), Cl(r2, ["Acronym", "Noun"], "3-one-letter-acronym"), true) : r2.tags.has("Organization") && r2.text.length <= 3 ? (Cl(r2, "Acronym", "3-org-acronym"), true) : r2.tags.has("Organization") && Zl.test(r2.text) && r2.text.length <= 6 ? (Cl(r2, "Acronym", "3-titlecase-acronym"), true) : null;
      }, au = function(e2, t2) {
        if (!e2) return null;
        const n2 = t2.find((t3) => e2.normal === t3[0]);
        return n2 ? n2[1] : null;
      }, su = function(e2, t2) {
        if (!e2) return null;
        const n2 = t2.find((t3) => e2.tags.has(t3[0]));
        return n2 ? n2[1] : null;
      }, iu = function(e2, t2, n2) {
        const { leftTags: r2, leftWords: o2, rightWords: a2, rightTags: s2 } = n2.two.neighbours, i3 = e2[t2];
        if (0 === i3.tags.size) {
          let l2 = null;
          if (l2 || (l2 = au(e2[t2 - 1], o2)), l2 || (l2 = au(e2[t2 + 1], a2)), l2 || (l2 = su(e2[t2 - 1], r2)), l2 || (l2 = su(e2[t2 + 1], s2)), l2) return Cl(i3, l2, "3-[neighbour]"), Gl(e2, t2, n2), e2[t2].confidence = 0.2, true;
        }
        return null;
      }, lu = function(e2, t2, n2) {
        return !!e2 && !e2.tags.has("FirstName") && !e2.tags.has("Place") && (!!(e2.tags.has("ProperNoun") || e2.tags.has("Organization") || e2.tags.has("Acronym")) || !(n2 || (r2 = e2.text, !/^\p{Lu}[\p{Ll}'’]/u.test(r2))) && (0 !== t2 || e2.tags.has("Singular")));
        var r2;
      }, uu = function(e2, t2, n2, r2) {
        const o2 = n2.model.two.orgWords, a2 = n2.methods.one.setTag, s2 = e2[t2];
        if (true === o2[s2.machine || s2.normal] && lu(e2[t2 - 1], t2 - 1, r2)) {
          a2([e2[t2]], "Organization", n2, null, "3-[org-word]");
          for (let o3 = t2; o3 >= 0 && lu(e2[o3], o3, r2); o3 -= 1) a2([e2[o3]], "Organization", n2, null, "3-[org-word]");
        }
        return null;
      }, cu = /'s$/, hu = /* @__PURE__ */ new Set(["athletic", "city", "community", "eastern", "federal", "financial", "great", "historic", "historical", "local", "memorial", "municipal", "national", "northern", "provincial", "southern", "state", "western", "spring", "pine", "sunset", "view", "oak", "maple", "spruce", "cedar", "willow"]), du = /* @__PURE__ */ new Set(["center", "centre", "way", "range", "bar", "bridge", "field", "pit"]), mu = function(e2, t2, n2) {
        if (!e2) return false;
        const r2 = e2.tags;
        return !(r2.has("Organization") || r2.has("Possessive") || cu.test(e2.normal)) && (!(!r2.has("ProperNoun") && !r2.has("Place")) || !(n2 || (o2 = e2.text, !/^\p{Lu}[\p{Ll}'’]/u.test(o2))) && (0 !== t2 || r2.has("Singular")));
        var o2;
      }, pu = function(e2, t2, n2, r2) {
        const o2 = n2.model.two.placeWords, a2 = n2.methods.one.setTag, s2 = e2[t2], i3 = s2.machine || s2.normal;
        if (true === o2[i3]) {
          for (let o3 = t2 - 1; o3 >= 0; o3 -= 1) if (!hu.has(e2[o3].normal)) {
            if (!mu(e2[o3], o3, r2)) break;
            a2(e2.slice(o3, t2 + 1), "Place", n2, null, "3-[place-of-foo]");
          }
          if (du.has(i3)) return false;
          for (let o3 = t2 + 1; o3 < e2.length; o3 += 1) {
            if (mu(e2[o3], o3, r2)) return a2(e2.slice(t2, o3 + 1), "Place", n2, null, "3-[foo-place]"), true;
            if ("of" !== e2[o3].normal && !hu.has(e2[o3].normal)) break;
          }
        }
        return null;
      }, fu = function(e2, t2, n2) {
        let r2 = false;
        const o2 = e2[t2].tags;
        (0 === o2.size || 1 === o2.size && (o2.has("Hyphenated") || o2.has("HashTag") || o2.has("Prefix") || o2.has("SlashedTerm"))) && (r2 = true), r2 && (Cl(e2[t2], "Noun", "3-[fallback]"), Gl(e2, t2, n2), e2[t2].confidence = 0.1);
      }, gu = /^[A-Z][a-z]/, bu = (e2, t2) => e2[t2].tags.has("ProperNoun") && gu.test(e2[t2].text) ? "Noun" : null, vu = (e2, t2, n2) => 0 !== t2 || e2[1] ? null : n2, wu = { "Adj|Gerund": (e2, t2) => bu(e2, t2), "Adj|Noun": (e2, t2) => bu(e2, t2) || (function(e3, t3) {
        return !e3[t3 + 1] && e3[t3 - 1] && e3[t3 - 1].tags.has("Determiner") ? "Noun" : null;
      })(e2, t2), "Actor|Verb": (e2, t2) => bu(e2, t2), "Adj|Past": (e2, t2) => bu(e2, t2), "Adj|Present": (e2, t2) => bu(e2, t2), "Noun|Gerund": (e2, t2) => bu(e2, t2), "Noun|Verb": (e2, t2) => t2 > 0 && bu(e2, t2) || vu(e2, t2, "Infinitive"), "Plural|Verb": (e2, t2) => bu(e2, t2) || vu(e2, t2, "PresentTense") || (function(e3, t3) {
        return 0 === t3 && e3.length > 3 ? "Plural" : null;
      })(e2, t2), "Person|Noun": (e2, t2) => bu(e2, t2), "Person|Verb": (e2, t2) => 0 !== t2 ? bu(e2, t2) : null, "Person|Adj": (e2, t2) => 0 === t2 && e2.length > 1 || bu(e2, t2) ? "Person" : null }, yu = /^(under|over|mis|re|un|dis|semi)-?/, Pu = (e2, t2) => {
        if (!e2 || !t2) return null;
        const n2 = e2.normal || e2.implicit;
        let r2 = null;
        return Object.hasOwn(t2, n2) && (r2 = t2[n2]), r2 && c.tags && console.log(`
  \x1B[2m\x1B[3m     \u2193 - '${n2}' \x1B[0m`), r2;
      }, ku = (e2, t2 = {}, n2) => {
        if (!e2 || !t2) return null;
        let r2, o2 = -1;
        for (const a2 of e2.tags) if (t2[a2]) {
          const e3 = n2[a2] ? n2[a2].parents.length : 0;
          e3 > o2 && (r2 = a2, o2 = e3);
        }
        return r2 && c.tags && console.log(`  \x1B[2m\x1B[3m      \u2193 - '${e2.normal || e2.implicit}' (#${r2})  \x1B[0m`), r2 = t2[r2], r2;
      }, Nu = function(e2, t2, n2) {
        const r2 = e2[t2];
        if (!r2.switch) return;
        const o2 = n2.model, a2 = n2.methods.one.setTag, { switches: s2, clues: i3 } = o2.two;
        let l2 = r2.normal || r2.implicit || "";
        yu.test(l2) && !s2[l2] && (l2 = l2.replace(yu, ""));
        const u2 = r2.switch;
        if (r2.tags.has("Acronym") || r2.tags.has("PhrasalVerb")) return;
        let h2 = (function(e3, t3, n3, r3) {
          if (!n3) return null;
          let o3 = t3 - 1;
          const a3 = e3[o3];
          a3 && "also" === a3.text && (o3 = Math.max(0, t3 - 2));
          const s3 = r3.one.tagSet;
          let i4 = Pu(e3[t3 + 1], n3.afterWords);
          return i4 || (i4 = Pu(e3[o3], n3.beforeWords)), i4 || (i4 = ku(e3[o3], n3.beforeTags, s3)), i4 || (i4 = ku(e3[t3 + 1], n3.afterTags, s3)), i4;
        })(e2, t2, i3[u2], o2);
        wu[u2] && (h2 = wu[u2](e2, t2) || h2), "Person|Noun" === u2 && "Singular" === h2 && gl(l2) && (h2 = "Plural"), h2 ? (a2([r2], h2, n2, null, `3-[switch] (${u2})`), Gl(e2, t2, o2)) : c.tags && console.log(`
 -> X  - '${l2}'  : (${u2})  `);
      }, Au = { there: true, this: true, it: true, him: true, her: true, us: true }, $u = "3-[first-word]", ju = { beforeAdj: /* @__PURE__ */ new Set(["well", "so", "okay", "now"]), withComma: /* @__PURE__ */ new Set(["shoot", "say", "like"]) }, Cu = function(e2) {
        if (e2.filter((e3) => !e3.tags.has("ProperNoun")).length <= 3) return false;
        const t2 = /^[a-z]/;
        return e2.every((e3) => !t2.test(e3.text));
      }, xu = function(e2, t2, n2, r2) {
        for (let o2 = 0; o2 < e2.length; o2 += 1) true !== e2[o2].frozen && (jl(e2, o2, t2), false === r2 && Tl(e2, o2, t2), Bl(e2, o2, t2), Ml(e2, o2, t2, n2), Kl(e2, o2, t2), Ul(e2, o2));
      }, Gu = function(e2, t2, n2, r2) {
        for (let n3 = 0; n3 < e2.length; n3 += 1) {
          let r3 = ou(e2, n3, t2);
          Gl(e2, n3, t2), r3 || (r3 = iu(e2, n3, t2)), r3 || (r3 = fu(e2, n3, t2));
        }
        for (let t3 = 0; t3 < e2.length; t3 += 1) true !== e2[t3].frozen && (uu(e2, t3, n2, r2), pu(e2, t3, n2, r2), Nu(e2, t3, n2), Rl(e2, t3, 0, n2), Al(e2, t3, 0, n2));
        !(function(e3, t3) {
          const n3 = t3.methods.one.setTag, r3 = e3[0], o2 = e3[1], a2 = "go" === r3.normal && "to" === o2?.normal && e3.length >= 3, s2 = "keep" === r3.normal && "it" === o2?.normal && e3[2]?.tags.has("Adjective");
          if (a2 || s2) return void n3([r3], "Imperative", t3, null, "3-[imperative]");
          const i3 = t3.model.one._multiCache || {};
          if (("Noun|Verb" === r3.switch || r3.tags.has("Infinitive")) && e3.length >= 2) {
            if (e3.length < 4 && !Au[e3[1].normal]) return;
            if (!r3.tags.has("PhrasalVerb") && Object.hasOwn(i3, r3.normal)) return;
            (e3[1].tags.has("Noun") || e3[1].tags.has("Determiner")) && (e3.slice(1, 3).some((e4) => e4.tags.has("Verb")) && !r3.tags.has("#PhrasalVerb") || n3([r3], "Imperative", t3, null, "3-[imperative]"));
          }
        })(e2, n2), (function(e3, t3) {
          const n3 = t3.methods.one.setTag, r3 = e3[0].normal;
          ju.beforeAdj.has(r3) && (e3[1] && !e3[1].tags.has("Adjective") && n3([e3[0]], "Expression", t3, null, $u), 1 === e3.length && n3([e3[0]], "Expression", t3, null, $u)), ju.withComma.has(r3) && /,/.test(e3[0].post) && n3([e3[0]], "Expression", t3, null, $u);
        })(e2, n2);
      }, Hu = { Possessive: (e2) => {
        let t2 = e2.machine || e2.normal || e2.text;
        return t2 = t2.replace(/'s$/, ""), t2;
      }, Plural: (e2, t2) => {
        const n2 = e2.machine || e2.normal || e2.text;
        return t2.methods.two.transform.noun.toSingular(n2, t2.model);
      }, Copula: () => "is", PastTense: (e2, t2) => {
        const n2 = e2.machine || e2.normal || e2.text;
        return t2.methods.two.transform.verb.toInfinitive(n2, t2.model, "PastTense");
      }, Gerund: (e2, t2) => {
        const n2 = e2.machine || e2.normal || e2.text;
        return t2.methods.two.transform.verb.toInfinitive(n2, t2.model, "Gerund");
      }, PresentTense: (e2, t2) => {
        const n2 = e2.machine || e2.normal || e2.text;
        return e2.tags.has("Infinitive") ? n2 : t2.methods.two.transform.verb.toInfinitive(n2, t2.model, "PresentTense");
      }, Comparative: (e2, t2) => {
        const n2 = e2.machine || e2.normal || e2.text;
        return t2.methods.two.transform.adjective.fromComparative(n2, t2.model);
      }, Superlative: (e2, t2) => {
        const n2 = e2.machine || e2.normal || e2.text;
        return t2.methods.two.transform.adjective.fromSuperlative(n2, t2.model);
      }, Adverb: (e2, t2) => {
        const { fromAdverb: n2 } = t2.methods.two.transform.adjective;
        return n2(e2.machine || e2.normal || e2.text);
      } }, Ou = { Adverb: "RB", Comparative: "JJR", Superlative: "JJS", Adjective: "JJ", TO: "Conjunction", Modal: "MD", Auxiliary: "MD", Gerund: "VBG", PastTense: "VBD", Participle: "VBN", PresentTense: "VBZ", Infinitive: "VB", Particle: "RP", Verb: "VB", Pronoun: "PRP", Cardinal: "CD", Conjunction: "CC", Determiner: "DT", Preposition: "IN", QuestionWord: "WP", Expression: "UH", Possessive: "POS", ProperNoun: "NNP", Person: "NNP", Place: "NNP", Organization: "NNP", Singular: "NN", Plural: "NNS", Noun: "NN", There: "EX" };
      var Eu = { preTagger: function(e2) {
        const { methods: t2, model: n2, world: r2 } = e2, o2 = e2.docs;
        !(function(e3, t3, n3) {
          e3.forEach((e4) => {
            !(function(e5, t4, n4, r3) {
              const o3 = r3.methods.one.setTag;
              if (e5.length >= 3) {
                const t5 = /:/, n5 = e5[0].post;
                if (t5.test(n5)) {
                  const t6 = e5[1];
                  if (t6.tags.has("Value") || t6.tags.has("Email") || t6.tags.has("PhoneNumber")) return;
                  o3([e5[0]], "Expression", r3, null, "2-punct-colon''");
                }
              }
            })(e4, 0, 0, n3);
          });
        })(o2, 0, r2);
        const a2 = t2.two.quickSplit(o2);
        for (let e3 = 0; e3 < a2.length; e3 += 1) {
          const t3 = a2[e3], o3 = Cu(t3);
          xu(t3, n2, r2, o3), Gu(t3, n2, r2, o3);
        }
        return a2;
      }, root: function(e2) {
        const t2 = e2.world, n2 = Object.keys(Hu);
        e2.docs.forEach((e3) => {
          for (let r2 = 0; r2 < e3.length; r2 += 1) {
            const o2 = e3[r2];
            for (let e4 = 0; e4 < n2.length; e4 += 1) if (o2.tags.has(n2[e4])) {
              const r3 = (0, Hu[n2[e4]])(o2, t2);
              o2.normal !== r3 && (o2.root = r3);
              break;
            }
          }
        });
      }, penn: function(e2) {
        e2.compute("tagRank"), e2.docs.forEach((e3) => {
          e3.forEach((e4) => {
            e4.penn = (function(e5) {
              if (/^[*/+=<>|~^×÷±≠≤≥]+$/.test(e5.text)) return "SYM";
              if ("$" === e5.text) return "$";
              if ("\xA3" === e5.text || "#" === e5.text) return "#";
              if (e5.tags.has("ProperNoun") && e5.tags.has("Plural")) return "NNPS";
              if (e5.tags.has("Possessive") && e5.tags.has("Pronoun")) return "PRP$";
              if ("there" === e5.normal) return "EX";
              if ("to" === e5.normal) return "TO";
              const t2 = e5.tagRank || [];
              for (let e6 = 0; e6 < t2.length; e6 += 1) if (Object.hasOwn(Ou, t2[e6])) return Ou[t2[e6]];
              return null;
            })(e4);
          });
        });
      } };
      const Iu = [sa, ia, la], Fu = { Noun: { not: [Ro, qo, Jo, fa, Uo] }, Singular: { is: _o, not: [Mo, ha] }, ProperNoun: { is: _o, alias: "Prop" }, Person: { is: So, also: [Ko], not: [ia, la, va] }, FirstName: { is: sa }, MaleName: { is: ua, not: ["FemaleName", ca] }, FemaleName: { is: ua, not: ["MaleName", ca] }, LastName: { is: sa, not: [ua] }, Honorific: { is: sa, not: [ua, ca, fa], alias: "Hon" }, Place: { is: So, not: [sa, la] }, Country: { is: ia, also: [Ko], not: ["City"] }, City: { is: ia, also: [Ko], not: [ma] }, Region: { is: ia, also: [Ko] }, Address: { alias: "Addr" }, Organization: { is: Ko, not: [sa, ia], alias: "Org" }, SportsTeam: { is: la }, School: { is: la }, Company: { is: la }, Plural: { is: _o, not: [So, ha] }, Uncountable: { is: _o }, Pronoun: { is: _o, not: Iu }, Actor: { is: _o, not: [ia, la] }, Activity: { is: _o, not: [sa, ia] }, Unit: { is: _o, not: Iu }, Demonym: { is: _o, also: [Ko], not: Iu }, Possessive: { is: _o, alias: "Poss" }, Reflexive: { is: Lo }, Verb: { not: [_o, qo, Jo, fa, oa], alias: "Vb" }, PresentTense: { is: Ro, not: [Zo, ea], alias: "Pres" }, Infinitive: { is: Xo, not: [Yo], alias: "Inf" }, Imperative: { is: Ro, not: [Zo, Yo, ta], alias: "Imp" }, Gerund: { is: Xo, not: [ta], alias: "Ger" }, PastTense: { is: Ro, not: [Xo, Yo, ea], alias: "Past" }, FutureTense: { is: Ro, not: [Xo, Zo], alias: "Fut" }, Copula: { is: Ro }, Modal: { is: Ro, not: [Qo] }, Participle: { is: Zo }, Auxiliary: { is: Ro, not: [Zo, Xo, Yo, na], alias: "Aux" }, PhrasalVerb: { is: Ro, alias: "Phrasal" }, Particle: { is: "PhrasalVerb", not: [Zo, Xo, ta, Yo] }, Passive: { is: Ro }, Value: { not: [Ro, qo, Jo], alias: "Val" }, Ordinal: { is: fa, not: [ga] }, Cardinal: { is: fa, not: ["Ordinal"] }, Fraction: { is: fa, not: [_o] }, Multiple: { is: "TextValue" }, RomanNumeral: { is: ga }, TextValue: { is: fa, not: ["NumericValue", ba] }, NumericValue: { is: fa, not: [ba], alias: "Numeric" }, Money: { is: ga }, Percent: { is: fa }, Date: { not: [Ro, Jo, qo] }, Month: { is: va, also: [_o], not: ["WeekDay", wa, ya, Pa, ka, Na] }, WeekDay: { is: va, also: [_o], not: [wa, ya, Pa, ka, Na] }, Year: { is: va, not: [ba, ya, Pa, ka, Na] }, FinancialQuarter: { is: va, not: ["Fraction", Pa, ka, Na] }, Holiday: { is: va, also: [_o] }, Season: { is: va, not: [ka, Na] }, Timezone: { is: va, also: [_o], not: [Ko] }, Time: { is: va, not: [Ca, Na] }, Duration: { is: va, also: [_o] }, Adjective: { not: [_o, Ro, Jo, fa], alias: "Adj" }, Comparable: { is: qo }, Comparative: { is: qo }, Superlative: { is: qo, not: [Wo] }, NumberRange: {}, Adverb: { not: [_o, Ro, qo, fa], alias: "Adv" }, Determiner: { not: [_o, Ro, qo, Jo, aa, na], alias: "Det" }, Connector: { not: [_o, Ro, qo, Jo, aa, Uo] }, Conjunction: { is: Aa, not: [_o, Ro, qo, Jo, fa, aa].concat([ra]), alias: "Conj" }, Preposition: { is: Aa, not: [_o, Ro, qo, Jo, aa, Uo, na], alias: "Prep" }, QuestionWord: { not: [Uo] }, Currency: { is: _o }, Expression: { not: [_o, qo, Ro, Jo], alias: "Expr" }, Abbreviation: { alias: "Abbr" }, Url: { not: [ja, Ro, qo, fa, Ha, "Email", Oa, Ca, xa, Ga] }, PhoneNumber: { not: [ja, Ro, qo, fa, Ca, xa, Ga] }, HashTag: {}, AtMention: { is: _o, not: [ja, xa, Ga] }, Emoji: { not: [ja, Ro, qo, fa, Ga] }, Emoticon: { not: [ja, Ro, qo, fa, Ha] }, SlashedTerm: { not: [Ga, "Url", fa] }, Email: { not: [ja, Ro, qo, fa, Oa, Ca, xa, Ga] }, Acronym: { not: [ba, Lo, va] }, Negative: { not: [_o, qo, fa, oa] }, Condition: { is: Aa, not: [Ro, qo, _o, fa] }, There: { not: [Ro, qo, _o, fa, na, ra] }, Prefix: { not: [$a, "Acronym", Ko] }, Hyphenated: {} };
      var Vu = { compute: Eu, methods: bl, model: Nl, tags: Fu, hooks: ["preTagger"] };
      const Du = /[,)"';:\-–—.…]/, Tu = function(e2, t2) {
        if (!e2.found) return;
        const n2 = e2.termList();
        for (let e3 = 0; e3 < n2.length - 1; e3++) {
          const t3 = n2[e3];
          if (Du.test(t3.post)) return;
        }
        n2[0].implicit = n2[0].normal, n2[0].text += t2, n2[0].normal += t2, n2.slice(1).forEach((e3) => {
          e3.implicit = e3.normal, e3.text = "", e3.normal = "";
        });
        for (let e3 = 0; e3 < n2.length - 1; e3++) n2[e3].post = n2[e3].post.replace(/ /, "");
      }, zu = function() {
        const e2 = this.not("@hasContraction");
        let t2 = e2.match("(we|they|you) are");
        return Tu(t2, "'re"), t2 = e2.match("(he|she|they|it|we|you) will"), Tu(t2, "'ll"), t2 = e2.match("(he|she|they|it|we) is"), Tu(t2, "'s"), t2 = e2.match("#Person is"), Tu(t2, "'s"), t2 = e2.match("#Person would"), Tu(t2, "'d"), t2 = e2.match("(is|was|had|would|should|could|do|does|have|has|can) not"), Tu(t2, "n't"), t2 = e2.match("(i|we|they) have"), Tu(t2, "'ve"), t2 = e2.match("(would|should|could) have"), Tu(t2, "'ve"), t2 = e2.match("i am"), Tu(t2, "'m"), t2 = e2.match("going to"), this;
      }, Bu = /^\p{Lu}[\p{Ll}'’]/u, _u = function(e2, t2, n2) {
        const [r2, o2] = t2;
        n2 && 0 !== n2.length && (n2 = n2.map((e3, t3) => (e3.implicit = e3.text, e3.machine = e3.text, e3.pre = "", e3.post = "", e3.text = "", e3.normal = "", e3.index = [r2, o2 + t3], e3)), n2[0] && (n2[0].pre = e2[r2][o2].pre, n2[n2.length - 1].post = e2[r2][o2].post, n2[0].text = e2[r2][o2].text, n2[0].normal = e2[r2][o2].normal), e2[r2].splice(o2, 1, ...n2));
      }, Su = /'/, Mu = /* @__PURE__ */ new Set(["been", "become"]), Ku = /* @__PURE__ */ new Set(["what", "how", "when", "if", "too"]), Lu = /* @__PURE__ */ new Set(["too", "also", "enough"]), qu = /'/, Wu = /* @__PURE__ */ new Set(["better", "done", "before", "it", "had"]), Ju = /* @__PURE__ */ new Set(["have", "be"]), Uu = { that: true, there: true, let: true, here: true, everywhere: true }, Ru = { in: true, by: true, for: true }, Qu = /* @__PURE__ */ new Set(["too", "also", "enough", "about"]), Zu = /* @__PURE__ */ new Set(["is", "are", "did", "were", "could", "should", "must", "had", "have"]), Yu = /* @__PURE__ */ new Set(["is", "are", "was", "were", "am"]), Xu = /'/, ec = function(e2, t2, n2, r2) {
        const o2 = t2.update();
        o2.document = [e2];
        let a2 = n2 + r2;
        n2 > 0 && (n2 -= 1), e2[a2] && (a2 += 1), o2.ptrs = [[0, n2, a2]], o2.compute(["freeze", "lexicon", "preTagger", "unfreeze"]), (function(e3) {
          e3.forEach((e4, t3) => {
            e4.index && (e4.index[1] = t3);
          });
        })(e2);
      }, tc = { d: (e2, t2) => (function(e3, t3) {
        const n2 = e3[t3].normal.split(qu)[0];
        return "how" === n2 || "what" === n2 ? [n2, "did"] : "had" === ((e4, t4) => {
          for (let n3 = t4 + 1; n3 < e4.length; n3 += 1) {
            const t5 = e4[n3];
            if (Wu.has(t5.normal)) return "had";
            if (Ju.has(t5.normal)) return "would";
            if (t5.tags.has("PastTense") || "Adj|Past" === t5.switch) return "had";
            if (t5.tags.has("PresentTense") || t5.tags.has("Infinitive")) return "would";
            if (t5.tags.has("#Determiner")) return "had";
            if (t5.tags.has("Adjective")) return "would";
          }
          return false;
        })(e3, t3) ? [n2, "had"] : [n2, "would"];
      })(e2, t2), t: (e2, t2) => (function(e3, t3) {
        if ("ain't" === e3[t3].normal || "aint" === e3[t3].normal) {
          if (e3[t3 + 1] && "never" === e3[t3 + 1].normal) return ["have"];
          const n2 = (function(e4, t4) {
            for (let n3 = t4 - 1; n3 >= 0; n3 -= 1) if (e4[n3].tags.has("Noun") || e4[n3].tags.has("Pronoun") || e4[n3].tags.has("Plural") || e4[n3].tags.has("Singular")) return e4[n3];
            return null;
          })(e3, t3);
          if (n2) {
            if ("we" === n2.normal || "they" === n2.normal) return ["are", "not"];
            if ("i" === n2.normal) return ["am", "not"];
            if (n2.tags && n2.tags.has("Plural")) return ["are", "not"];
          }
          return ["is", "not"];
        }
        return [e3[t3].normal.replace(/n't/, ""), "not"];
      })(e2, t2), s: (e2, t2, n2) => ((e3, t3) => {
        const n3 = e3[t3];
        if (Object.hasOwn(Uu, n3.machine || n3.normal)) return false;
        if (n3.tags.has("Possessive")) return true;
        if (n3.tags.has("QuestionWord")) return false;
        if ("he's" === n3.normal || "she's" === n3.normal) return false;
        const r2 = e3[t3 + 1];
        if (!r2) return true;
        if ("it's" === n3.normal) return !!r2.tags.has("#Noun");
        if ("Noun|Gerund" == r2.switch) {
          const r3 = e3[t3 + 2];
          return r3 ? !!r3.tags.has("Copula") || ("on" === r3.normal || r3.normal, false) : !(!n3.tags.has("Actor") && !n3.tags.has("ProperNoun"));
        }
        if (r2.tags.has("Verb")) return !!Yu.has(r2.normal) || !!r2.tags.has("Infinitive") || !r2.tags.has("Gerund") && !!r2.tags.has("PresentTense");
        if ("Adj|Noun" === r2.switch) {
          const n4 = e3[t3 + 2];
          if (!n4) return false;
          if (Zu.has(n4.normal)) return true;
          if (Qu.has(n4.normal)) return false;
        }
        if (r2.tags.has("Noun")) {
          const e4 = r2.machine || r2.normal;
          return !("here" === e4 || "there" === e4 || "everywhere" === e4 || r2.tags.has("Possessive") || r2.tags.has("ProperNoun") && !n3.tags.has("ProperNoun"));
        }
        if (e3[t3 - 1] && true === Ru[e3[t3 - 1].normal]) return true;
        if (r2.tags.has("Adjective")) {
          const n4 = e3[t3 + 2];
          if (!n4) return false;
          if (n4.tags.has("Noun") && !n4.tags.has("Pronoun")) {
            const e4 = r2.normal;
            return "above" !== e4 && "below" !== e4 && "behind" !== e4;
          }
          return "Noun|Verb" === n4.switch;
        }
        return !!r2.tags.has("Value");
      })(e2, t2) ? n2.methods.one.setTag([e2[t2]], "Possessive", n2, null, "2-contraction") : (function(e3, t3) {
        const n3 = e3[t3].normal.split(Su)[0];
        if ("let" === n3) return [n3, "us"];
        if ("there" === n3) {
          const r2 = e3[t3 + 1];
          if (r2 && r2.tags.has("Plural")) return [n3, "are"];
        }
        return "has" === ((e4, t4) => {
          for (let n4 = t4 + 1; n4 < e4.length; n4 += 1) {
            const t5 = e4[n4];
            if (Mu.has(t5.normal)) return "has";
            if (Ku.has(t5.normal)) return "is";
            if (t5.tags.has("Gerund")) return "is";
            if (t5.tags.has("Determiner")) return "is";
            if (t5.tags.has("Adjective")) return "is";
            if ("Adj|Past" === t5.switch && e4[n4 + 1]) {
              if (Lu.has(e4[n4 + 1].normal)) return "is";
              if (e4[n4 + 1].tags.has("Preposition")) return "is";
            }
            if (t5.tags.has("PastTense")) return e4[n4 + 1] && "for" === e4[n4 + 1].normal ? "is" : "has";
          }
          return "is";
        })(e3, t3) ? [n3, "has"] : [n3, "is"];
      })(e2, t2) }, nc = function(e2, t2) {
        const n2 = t2.fromText(e2.join(" "));
        return n2.compute("id"), n2.docs[0];
      };
      var rc = { contractionTwo: (e2) => {
        const { world: t2, document: n2 } = e2;
        n2.forEach((r2, o2) => {
          for (let a2 = r2.length - 1; a2 >= 0; a2 -= 1) {
            if (r2[a2].implicit) continue;
            let s2 = null;
            true === Xu.test(r2[a2].normal) && (s2 = r2[a2].normal.split(Xu)[1]);
            let i3 = null;
            Object.hasOwn(tc, s2) && (i3 = tc[s2](r2, a2, t2)), i3 && (i3 = nc(i3, e2), _u(n2, [o2, a2], i3), ec(n2[o2], e2, a2, i3.length));
          }
        });
      } }, oc = { compute: rc, api: function(e2) {
        class Contractions extends e2 {
          constructor(e3, t2, n2) {
            super(e3, t2, n2), this.viewType = "Contraction";
          }
          expand() {
            return this.docs.forEach((e3) => {
              const t2 = Bu.test(e3[0].text);
              e3.forEach((t3, n2) => {
                t3.text = t3.implicit || "", delete t3.implicit, n2 < e3.length - 1 && "" === t3.post && (t3.post += " "), t3.dirty = true;
              }), t2 && (e3[0].text = (function(e4 = "") {
                return e4.replace(/^ *[a-z\u00C0-\u00FF]/, (e5) => e5.toUpperCase());
              })(e3[0].text));
            }), this.compute("normal"), this;
          }
        }
        e2.prototype.contractions = function() {
          const e3 = this.match("@hasContraction+");
          return new Contractions(this.document, e3.pointer);
        }, e2.prototype.contract = zu;
      }, hooks: ["contractionTwo"] };
      const ac = { NN: "Noun", Sing: "Singular", Plur: "Plural", Prop: "ProperNoun", Pron: "Pronoun", Poss: "Possessive", Det: "Determiner", Adj: "Adjective", Comp: "Comparative", Sup: "Superlative", Adv: "Adverb", V: "Verb", Inf: "Infinitive", Pres: "PresentTense", Past: "PastTense", Fut: "FutureTense", Ger: "Gerund", Part: "Participle", Cop: "Copula", Aux: "Auxiliary", Mod: "Modal", Pass: "Passive", Imp: "Imperative", Neg: "Negative", PhrV: "PhrasalVerb", Prt: "Particle", Prep: "Preposition", Conj: "Conjunction", QW: "QuestionWord", Refl: "Reflexive", Pers: "Person", First: "FirstName", Last: "LastName", Org: "Organization", Dem: "Demonym", Hon: "Honorific", Expr: "Expression", Card: "Cardinal", Ord: "Ordinal", Num: "NumericValue", TxtNum: "TextValue", NumRange: "NumberRange", Frac: "Fraction" }, sc = (e2, t2 = false) => {
        if (Array.isArray(e2)) return e2.map((e3) => sc(e3, t2));
        if ("string" != typeof e2) return e2;
        const n2 = t2 ? /#?[a-z][a-z0-9]*/gi : /#[a-z][a-z0-9]*/gi;
        return e2.replace(n2, (e3) => {
          const t3 = e3.startsWith("#") ? "#" : "", n3 = e3.slice(t3.length);
          return t3 + (Object.hasOwn(ac, n3) ? ac[n3] : n3);
        });
      }, ic = { m: "match", g: "group", t: "tag", r: "reason", n: "notIf", u: "unTag" }, lc = (e2) => (e2.forEach((e3) => {
        Object.keys(e3).forEach((t2) => {
          e3[t2] = sc(e3[t2], "t" === t2 || "u" === t2);
          const n2 = ic[t2];
          n2 && (e3[n2] = e3[t2], delete e3[t2]);
        });
      }), e2), uc = "(inc|ltd|llc|co|corp|corporation|company|limited)", cc = "(#Det|#Poss)? #Adv+? #Adj+? (#NN && !#Poss && !@hasComma)+", hc = "#Adv+? not? (#V && !#Ger && !#Prt)", dc = [{ m: "got (#Past|#Part)", t: "Pass", r: "got-pass" }, ...["were", "was", "is", "are", "am"].map((e2) => ({ m: `${e2} (#Past|#Part)`, t: "Pass", r: `${e2}-pass` })), { m: "(was|were|is|are|am) being (#Past|#Part)", t: "Pass", r: "being-pass" }, { m: "(had|have|has) been (#Past|#Part)", t: "Pass", r: "been-pass" }, { m: "will be being? (#Past|#Part)", t: "Pass", r: "will-be-pass" }, { m: "#NN (am|is|are|was|were) #Adv? [(#Past|#Part)] by (the|a) #NN", g: 0, t: "Pass", r: "suffered-by" }, { m: "(off && #Hyphenated) white", t: "Adj", r: "off-white" }, { m: "[(is|are|am|was|were)] off white$", g: 0, u: "PhrV", t: "Cop", r: "off-white-cop" }, { m: "(is|are|am|was|were) [off white]$", g: 0, t: "Adj", r: "off-white-pred" }, { m: "[(all|both)] #Det #NN", g: 0, t: "NN", r: "all-noun" }, { m: "#Sing is #Adv? [%Adj|Past%]$", g: 0, t: "Adj", r: "is-filled" }, { m: "[#Past] #Sing is", g: 0, t: "Adj", r: "smoked-poutine" }, { m: "[#Past] #Plur are", g: 0, t: "Adj", r: "baked-onions" }, { m: "#Cop [fucked up?]", g: 0, t: "Adj", r: "swears-adj" }, { m: "#Sing (seems|appears) #Adv? [#Past$]", g: 0, t: "Adj", r: "seems-filled" }, { m: "#Cop #Adj? [(out|in|through)]$", g: 0, t: "Adj", r: "still-out" }, { m: "^[(#Adj && !near && !inside && !outside && !opposite)] (the|your) #NN", g: 0, n: "(all|even)", t: "Inf", r: "shut-the" }, { m: "(#Adj && #Hyphenated) [(#Hyphenated && #Past)]$", g: 0, t: "Adj", r: "red-shouldered" }, { m: "[#Hyphenated (#Hyphenated && #Past)] (#NN|#Conj)", g: 0, t: "Adj", n: "#Adv", r: "faith-based" }, { m: "[#Hyphenated (#Hyphenated && #Ger)] (#NN|#Conj)", g: 0, t: "Adj", n: "#Adv", r: "self-driving" }, { m: "[#Past (#Hyphenated && #PhrV)] (#NN|#Conj)", g: 0, t: "Adj", r: "dammed-up" }, { m: "(#Hyphenated && #Value) fold", t: "Adj", r: "two-fold" }, { m: "must (#Hyphenated && #Inf)", t: "Adj", r: "must-win" }, { m: "(#Hyphenated && #Inf) #Hyphenated", t: "Adj", n: "#PhrV", r: "vacuum-sealed" }, { m: "too much", t: "Adv Adj", r: "too-much" }, { m: "a bit much", t: "Det Adv Adj", r: "a-bit-much" }, { m: "[(dark|bright|flat|light|soft|pale|dead|dim|faux|little|wee|sheer|most|near|good|extra|all)] #Adj", g: 0, t: "Adv", r: "dark-green" }, { m: "#Cop [far too] #Adj", g: 0, t: "Adv", r: "far-too" }, { m: "#V [(hard|fast|late|early|high|right|deep|close|direct)] !#NN?", g: 0, n: "(#Cop|be|been|being|get|got|getting|become|became|becoming|feel|feels|feeling|#Det|#Prep)", t: "Adv", r: "shops-direct" }, { m: "(be|been|being) (#Adv|not)+? [late]", g: 0, t: "Adj", r: "be-late" }, { m: "(be|been|being) (#Adv|not)+? [early]", g: 0, t: "Adj", r: "be-early" }, { m: "[#Plur] a lot !like?", g: 0, t: "Pres", r: "studies-a-lot" }, { m: "found it #Adv? [%Adj|Gerund%]", g: 0, t: "Adj", r: "found-it-ger" }, { m: "found it #Adv? [isolating]$", g: 0, t: "Adj", r: "it-isolating" }, { m: "a (little|bit|wee) bit? [#Ger]", g: 0, t: "Adj", r: "a-bit-ger" }, { m: "#Ger [#Ger] #NN", g: 0, t: "Adj", n: "(impersonating|practicing|considering|assuming|enjoying|avoiding|stopping|starting|finishing)", r: "look-annoying" }, { m: "(looked|look|looks) #Adv? [%Adj|Gerund%]", g: 0, t: "Adj", n: "(impersonating|practicing|considering|assuming)", r: "looked-amazing" }, { m: "[%Adj|Gerund%] #Det", g: 0, t: "Ger", r: "developing-a" }, { m: "%Noun|Gerund% %Adj|Gerund%", t: "Ger #Adj", r: "alluring" }, { m: "(his|its) [%Adj|Noun%] !#NN?", g: 0, t: "NN", n: "#Hyphenated", r: "his-fine" }, { m: "#Cop #Adv? [all]", g: 0, t: "NN", r: "is-all" }, { m: "(have|had) [#Adj] #Prep .", g: 0, t: "NN", r: "have-fun" }, { m: "#Ger (giant|capital|center|zone|application)", t: "NN", r: "brewing-giant" }, { m: "#Prep (a|an) [#Adj]$", g: 0, t: "NN", r: "an-instant" }, { m: "[brand #Ger?] new", g: 0, t: "Adv", r: "brand-new" }, { m: "(#Det|#Comp|new|different) [kind] of", g: 0, t: "NN", r: "some-kind" }, { m: "#Poss [%Adj|Noun%] #NN", g: 0, t: "Adj", r: "her-favourite" }, { m: "(must && #Hyphenated) .", t: "Adj", r: "must-hyphen" }, { m: "#Det [#Adj]$", g: 0, t: "NN", n: "(this|that|#Comp|#Sup)", r: "det-adj" }, { m: "(#NN && #Hyphenated) (#Adj && #Hyphenated)", t: "Adj", n: "(this|that|#Comp|#Sup)", r: "company-wide" }, { m: "[%Adj|Noun%] #NN", n: "(#Pron|#Prop)", g: 0, t: "Adj", r: "stable" }, { m: "[way] #Adv #Adj", g: 0, t: "Adv", r: "way-too-adj" }, { m: "#V  [like]", g: 0, n: "(#Mod|#PhrV)", t: "Adv", r: "verb-like" }, { m: "(barely|hardly) even", t: "Adv", r: "barely-even" }, { m: "even left", t: "#Adv #V", r: "even-left" }, { m: "#Pres [(hard|quick|bright|slow|fast|backwards|forwards)]", n: "(#Cop|feel|feels|look|looks|seem|seems|appear|appears|sound|sounds|smell|smells|taste|tastes|become|becomes|grow|grows|get|gets|stay|stays|remain|remains)", g: 0, t: "Adv", r: "lazy-ly" }, { m: "#Cop [#Adv]$", g: 0, t: "Adj", r: "is-well" }, { m: "a [(little|bit|wee) bit?] #Adj", g: 0, t: "Adv", r: "a-bit-cold" }, { m: "(become|fall|grow) #Adv? [#Past]", g: 0, t: "Adj", r: "weakened" }, { m: "(a|an) #Adv [#Part] #NN", g: 0, t: "Adj", r: "beaten" }, { m: "(do|does|did) #Adv? [(better|worse)]", g: 0, t: "Adv", r: "do-better" }, { m: "#Ger #Adv? [close]", g: 0, t: "Adv", n: "(getting|becoming|feeling)", r: "being-close" }, { m: "(#Pres|#Past) [back]", g: 0, t: "Adv", n: "(#PhrV|#Cop)", r: "charge-back" }, { m: "#Det [well] !#Past?", g: 0, t: "NN", r: "well" }, { m: "(#Pres && !#Cop) [well]", g: 0, t: "Adv", r: "sees-well" }, { m: "[sun] the #Ord", g: 0, t: "WeekDay", r: "sun-the-5th" }, { m: "#Date (on|this|next|last|during)? [sun]", g: 0, t: "WeekDay", r: "1pm-sun" }, { m: "(in|by|before|during|on|until|after|of|within|all) [sat]", g: 0, t: "WeekDay", r: "sat" }, { m: "#Prep [(march|may)]", g: 0, t: "Month", r: "in-month" }, { m: "(this|next|last) march !#Inf?", t: "#Date #Month", r: "this-march" }, { m: "(this|next|last) may !#Inf?", t: "#Date #Month", r: "this-may" }, { m: "(march|may) the? #Value", t: "#Month #Date #Date", r: "march-5th" }, { m: "#Value of? (march|may)", t: "#Date #Date #Month", r: "5th-of-march" }, { m: "[(march|may)] .? #Date", g: 0, t: "Month", r: "march-and-feb" }, { m: "#Date .? [(march|may)]", g: 0, t: "Month", r: "feb-and-march" }, { m: "#Adv [(march|may)]", g: 0, t: "V", n: "(early|late)", r: "quickly-march" }, { m: "#Value (am|pm)", t: "Time", r: "2-am" }, { m: "#Value of #Month", t: "Date", r: "value-of-month" }, { m: "#Month #Value to #Value", t: "Date", r: "value-to-value" }, { m: "#Month the #Value", t: "Date", r: "month-value" }, { m: "(#WeekDay|#Month) #Value", t: "Date", r: "date-value" }, { m: "#Value (#WeekDay|#Month)", t: "Date", r: "value-date" }, { m: "#Month #NumRange", t: "Date", r: "aug-20-21" }, { m: "#WeekDay #Month #Ord", t: "Date", r: "weekday-date" }, { m: "#Month #Ord #Card", t: "Date", r: "month-day-year" }, { m: "(#Place|#Dem) (standard|daylight|central|mountain)? time", t: "Timezone", r: "standard-time" }, { m: "(eastern|mountain|pacific|central|atlantic) (standard|daylight|summer)? time", t: "Timezone", r: "eastern-time" }, { m: "(central|western|eastern) european time", t: "Timezone", r: "central-time" }, { m: "[(right|rights)] of .", g: 0, t: "NN", r: "right-of" }, { m: "(we|us) [all]", g: 0, t: "NN", r: "we-all" }, { m: "due to [#V]", g: 0, t: "NN", r: "due-to" }, { m: "#Poss #Ord [#Past]", g: 0, t: "NN", r: "first-thought" }, { m: "(the|this|those|these) #Adj [%Noun|Verb%]", g: 0, t: "NN", n: "#Cop", r: "adj-verb" }, { m: "(the|this|those|these) #Adv #Adj [#V]", g: 0, t: "NN", r: "det-adv-verb" }, { m: "the [#V] #Prep .", g: 0, t: "NN", r: "det-verb-prep" }, { m: "#Det #NN of [#V]", g: 0, t: "NN", n: "#Ger", r: "noun-of-noun" }, { m: "#Past #Prep [#Pres]", g: 0, n: "#Ger", t: "NN", r: "ended-in-ruins" }, { m: "(#Sing && @hasHyphen) #Pres", t: "NN", r: "hyphen-verb" }, { m: "is no [#V]", g: 0, t: "NN", r: "is-no-verb" }, { m: "#Det [(shit|damn|hell)]", g: 0, t: "NN", r: "swears-noun" }, { m: "to [(shit|hell)]", g: 0, t: "NN", r: "to-swears" }, { m: "(the|those|these|a|an) #Adj? [(#Pres && !#Ger && !#Cop && !seem && !appear && !include) #Prt?]", g: 0, t: "NN", n: "the (poor|rich|young|old|elderly|unemployed|homeless|disabled)", r: "det-inf" }, { m: "#NN #Actor", t: "Actor", n: "(#Pers|#Pron)", r: "thing-doer" }, { m: "#Ger #Actor", t: "Actor", r: "ger-doer" }, { m: "co #Sing", t: "Actor", r: "co-noun" }, { m: "[#NN+] #Actor", g: 0, t: "Actor", n: "(#Hon|#Pron|#Poss)", r: "air-traffic" }, { m: "(urban|cardiac|cardiovascular|respiratory|medical|clinical|visual|graphic|creative|dental|exotic|fine|certified|registered|technical|virtual|professional|amateur|junior|senior|special|pharmaceutical|theoretical)+ #NN? #Actor", t: "Actor", r: "fine-artist" }, { m: "#NN+ (coach|chef|king|engineer|fellow|personality|boy|girl|man|woman|master)", t: "Actor", r: "dance-coach" }, { m: "chief . officer", t: "Actor", r: "chief-officer" }, { m: "chief of #NN+", t: "Actor", r: "chief-police" }, { m: "senior? vice? president of #NN+", t: "Actor", r: "president-of" }, { m: "#V (a|an) [#Value]$", g: 0, t: "Sing", r: "did-a-value" }, { m: "the [(can|will|may)]", g: 0, t: "Sing", r: "can" }, { m: "#First #Acronym? (#Poss && #Last)", t: "Poss", r: "name-poss" }, { m: "#Org+ #Poss", t: "Poss", r: "org-poss" }, { m: "#Place+ #Poss", t: "Poss", r: "place-poss" }, { m: "#Poss #Pres #Prt?", n: "(#Ger|her)", t: "NN", r: "poss-verb" }, { m: "(my|our|their|her|his|its) [(#Plur && #Actor)] #NN", g: 0, t: "Poss", r: "my-dads" }, { m: "#Value of a [second]", g: 0, u: "Value", t: "Sing", r: "10th-second" }, { m: "#Det #NN [(feel|sense|process|rush|side|bomb|bully|challenge|cover|crush|dump|exchange|flow|function|issue|lecture|limit|march|process)] !(#Prep|to|#Adv)?", g: 0, t: "NN", r: "noun-sense" }, { m: "[#Pres] (of|by|for) (a|an|the) #NN #Cop", g: 0, t: "Plur", r: "photographs-of" }, { m: "#Inf and [%Noun|Verb%]", g: 0, t: "Inf", r: "fight-and-win" }, { m: "#NN and [#V] and #NN", g: 0, t: "NN", r: "and-flowers" }, { m: "the #Card [%Adj|Noun%]", g: 0, t: "NN", r: "1992-classic" }, { m: "#Cop the [%Adj|Noun%] #NN", g: 0, t: "Adj", r: "premier-uni" }, { m: "#Past #Poss [#V]", g: 0, t: "NN", n: "(saw|made)", r: "left-her-boots" }, { m: "#Value [%Plural|Verb%]", g: 0, t: "Plur", n: "(one|1|a|an)", r: "35-signs" }, { m: "had [%Noun|Verb%]", g: 0, t: "NN", n: "(#Ger|come|become)", r: "had-time" }, { m: "%Adj|Noun% %Noun|Verb%", t: "#Adj #NN", n: "#Prop #NN", r: "instant-access" }, { m: "#Adj #NN [%Plural|Verb%]$", g: 0, t: "Plur", n: "#Pron", r: "near-death" }, { m: "#Poss #NN [(colors|colours)]$", g: 0, t: "Plur", r: "guild-colors" }, { m: "(this|that|the|a|an) [#Ger #Inf]", g: 0, t: "Sing", r: "planning" }, { m: "(that|the) [#Ger #Pres]", g: 0, ifNo: "#Cop", t: "Plur", r: "paving-stones" }, { m: "#Adj [#Ger]", g: 0, t: "NN", n: "(still|even|just)", r: "early-warning" }, { m: "[#Ger] #Adv? not? #Cop", g: 0, t: "Activity", r: "ger-cop" }, { m: "#Cop [(#Ger|#Activity)] #Cop", g: 0, t: "Ger", r: "are-doing-is" }, { m: "#Sing for [%Noun|Gerund%]", g: 0, t: "Ger", r: "noun-for-ger" }, { m: "#Comp (for|at) [%Noun|Gerund%]", g: 0, t: "Ger", r: "better-for-ger" }, { m: "(#Past|#Pres) for [%Noun|Gerund%]", g: 0, t: "Ger", r: "for-shouting" }, { m: "#Pres the [#Ger]", g: 0, t: "NN", r: "touching" }, ...["click", "clicks", "selects", "pick", "picks"].map((e2) => ({ m: `(#Pron|#Sing|#Plur) [${e2} (submit|save|cancel)]$`, g: 0, t: "Pres NN", r: "click-button" })), ...["runs", "walks", "barks", "swims", "sleeps"].map((e2) => ({ m: `^(#Det|#Poss) #Adj+? #Sing #Adv+? [${e2}] #Adv+?$`, g: 0, t: "Pres", r: "sing-subj-verb" })), { m: "#Inf (this|that|the) [#Inf]", g: 0, t: "NN", r: "do-this-dance" }, { m: "#Ger #Det [#Inf]", g: 0, t: "NN", r: "running-a-show" }, { m: "#Det (only|further|just|more|backward) [#Inf]", g: 0, t: "NN", r: "only-reason" }, { m: "(the|this|a|an) [#Inf] #Adv? #V", g: 0, t: "NN", r: "det-verb-subj" }, { m: "#Det #Adj #Adj? [#Inf]", g: 0, t: "NN", n: "the (poor|rich|young|old|elderly|unemployed|homeless|disabled)", r: "a-nice-inf" }, { m: "#Det #Dem [#Pres]", g: 0, t: "NN", r: "mexican-train" }, { m: "#Adj #NN+ [#Inf] #Cop", g: 0, t: "NN", r: "career-move" }, { m: "at some [#Inf]", g: 0, t: "NN", r: "at-some-inf" }, { m: "(go|goes|went) [to (sleep|work)]", g: 0, t: "Prep NN", r: "goes-to-verb" }, ...["a", "an"].map((e2) => ({ m: `${e2} #Adj? #NN [#Inf] (#Prep|#NN)`, g: 0, n: "from", t: "NN", r: "a-noun-inf" })), { m: "(a|an) #NN [#Inf]$", g: 0, t: "NN", r: "noun-inf-end" }, { m: "#Ger #Adj? for [#Inf]", g: 0, t: "NN", r: "running-for" }, { m: "#Plur on [#Inf]", g: 0, t: "NN", r: "on-stage" }, { m: "number of [#Pres]", g: 0, t: "NN", r: "number-of-x" }, { m: "(try|use|attempt|build|make) [%Noun|Verb% #Prt?]", n: "(#Cop|#NN|sure|fun|up)", g: 0, t: "NN", r: "do-verb" }, { m: "^[#Inf] (is|was)", g: 0, t: "NN", r: "checkmate-is" }, { m: "[cause] #Pron #V", g: 0, t: "Conj", r: "cause-cuz" }, { m: "this [#Plur]", g: 0, t: "Pres", n: "(#Prep|#Date)", r: "this-verbs" }, { m: "#NN [that %Plural|Verb%]", g: 0, t: "Conj Pres", n: "(#Prep|#Pron|way)", r: "that-rocks" }, ...["let", "make", "made"].map((e2) => ({ m: `${e2} (him|her|it|#Pers|#Place|#Org)+ [#Sing] (a|an|the|it)`, g: 0, t: "Inf", r: "let-him-glue" })), { m: "#V (all|every|each|most|some|no) [#Pres]", n: "#Mod", g: 0, t: "NN", r: "quant-verb-noun" }, { m: "(had|have|was|were) #Adj [#Pres]", g: 0, t: "NN", n: "better", r: "adj-verb-noun" }, { m: "#Value #Adj [#Pres]", g: 0, t: "NN", n: "#Cop", r: "one-big-reason" }, { m: "#Past #Adj+ [#Pres]", g: 0, t: "NN", n: "(#Cop|better)", r: "wide-support" }, { m: "(many|few|several|couple) [#Pres]", g: 0, t: "NN", n: "#Cop", r: "many-poses" }, { m: "#Det #Adv #Adj [%Noun|Verb%]", g: 0, t: "NN", n: "#Cop", r: "very-big-dream" }, { m: "from #NN to [%Noun|Verb%]", g: 0, t: "NN", r: "start-finish" }, { m: "(for|with|of) #NN (and|or|not) [%Noun|Verb%]", g: 0, t: "NN", n: "#Pron", r: "food-and-gas" }, { m: "#Adj #Adj [#Pres]", g: 0, t: "NN", n: "#Cop", r: "little-store" }, { m: "#Ger #Adv? #Comp [#Pres]", g: 0, t: "NN", n: "#Cop", r: "higher-costs" }, { m: "to #Pres #NN [#Pres] #Prep", g: 0, t: "NN", r: "gas-exchange" }, { m: "#Ger like #Adj? [#Pres]", g: 0, t: "Plur", r: "like-hot-cakes" }, { m: "some #Adj [#Pres]", g: 0, t: "NN", r: "some-reason" }, { m: "for some [#Pres]", g: 0, t: "NN", r: "for-some" }, { m: "(same|some|the|that|a) kind of [#Pres]", g: 0, t: "NN", r: "some-kind-of" }, { m: "(same|some|the|that|a) type of [#Pres]", g: 0, t: "NN", r: "some-type-of" }, { m: "#Ger #Adj #Prep [#Pres]", g: 0, t: "NN", r: "better-for" }, { m: "(get|got|have) #Comp [#Pres]", g: 0, t: "NN", r: "got-better-aim" }, { m: "#PhrV #Prt #Prep [#Pres]", g: 0, t: "NN", r: "given-up-on-x" }, { m: "there (are|were) #Adj? [#Pres]", g: 0, t: "Plur", r: "there-are" }, { m: "#Value [#Pres] of", g: 0, n: "(one|1|#Cop|#Inf)", t: "Plur", r: "2-trains" }, { m: "[#Pres] (are|were) #Adj", g: 0, t: "Plur", r: "compromises" }, { m: "^[(hope|guess|thought|think)] #Pron #V", g: 0, t: "Inf", r: "suppose-i" }, { m: "#Poss #Adj [#V]", g: 0, t: "NN", n: "#Cop", r: "full-support" }, { m: "[(tastes|smells)] #Adv? #Adj", g: 0, t: "Pres", r: "tastes-good" }, { m: "#Cop (#Ger && !being) [(#Pres && !#Ger)] !by?", g: 0, t: "NN", n: "going", r: "ignoring" }, { m: "#Det #Adj? [(shed|thought|rose|bid|saw|spelt)]", g: 0, t: "NN", r: "noun-past" }, { m: "how to [%Noun|Verb%]", g: 0, t: "Inf", r: "how-to-noun" }, { m: "(ready|available|difficult|hard|easy|made|attempt|try) to [%Noun|Verb%]", g: 0, t: "Inf", r: "ready-to-noun" }, { m: "(bring|went|go|drive|run|bike) [to (market|work|court|school|bed|church|prison)]", g: 0, t: "Prep NN", r: "bring-to-noun" }, { m: "#Mod #NN [%Noun|Verb%]", g: 0, t: "Inf", r: "would-you-look" }, { m: "#Cop just [#Inf]", g: 0, t: "NN", r: "is-just-spam" }, { m: "^%Noun|Verb% %Plural|Verb%", t: "Imp #Plur", r: "req-copies" }, { m: "#Adj #Plur and [%Plural|Verb%]", g: 0, t: "#Plur", r: "and-drinks" }, { m: "#Det #Year [#V]", g: 0, t: "NN", r: "1968-film" }, { m: "#Det [#PhrV #Prt]", g: 0, t: "NN", r: "break-up" }, { m: "#Det [%Adj|Noun%] #NN", g: 0, t: "Adj", n: "(#Pron|#Poss|#Prop)", r: "individual" }, { m: "^[%Noun|Verb%] or #Inf", g: 0, t: "Inf", r: "work-or" }, { m: "to #Inf [#Pres]", g: 0, t: "NN", n: "(#Ger|#Cop|help)", r: "to-give-thanks" }, { m: "[(#NN && !#Pron)] me", g: 0, t: "V", r: "kills-me" }, { m: "%Plural|Verb% %Plural|Verb%", t: "#Pres #Plur", r: "removes" }, { m: "i [#NN] the #NN", g: 0, t: "Inf", r: "i-water" }, { m: "(did|does|will) the #NN [%Noun|Verb%]", g: 0, t: "Inf", r: "q-noun-verb" }, { m: "#Value #NN of [%Noun|Verb%]", g: 0, t: "NN", r: "qty-of-noun" }, ...["stops", "looks", "rings"].map((e2) => ({ m: `(when|whenever|before|after|until|since|as|while|than) (#Det|#Poss) #Adj+? #NN [(%Plural|Verb% && ${e2})]$`, g: 0, t: "Pres", r: `${e2}-clause-verb` })), { m: "(sun|moon|river|water|tide|temperature|prices|he|she|we|they|i) [rose] #Adv+?$", g: 0, t: "Past", r: "sun-rose" }, { m: "(#NN && !#Poss) [woke] #Adv+?$", g: 0, t: "Past", r: "cat-woke" }, { m: "#Money and #Money #Currency?", t: "Money", r: "money-and" }, { m: "#Value #Currency [and] #Value (cents|ore|centavos|sens)", g: 0, t: "Money", r: "and-5-cents" }, { m: "#Value (mark|rand|won|rub|ore)", t: "#Money #Currency", r: "4-mark" }, { m: "a pound", t: "#Money #Unit", r: "a-pound" }, { m: "#Value (pound|pounds)", t: "#Money #Unit", r: "4-pounds" }, { m: "[half] of? (a|an)", g: 0, t: "Frac", r: "half-a" }, { m: "[quarter] of? (a|an)", g: 0, t: "Frac", r: "quarter-a" }, { m: "#Card and a half", t: "Frac", r: "and-a-half" }, { m: "#Value (halves|halfs|quarters)", t: "Frac", r: "two-halves" }, { m: "[#Card+] (#Frac && /s$/)", g: 0, t: "Frac", r: "seven-fifths" }, { m: "[#Card+ #Ord] of .", g: 0, t: "Frac", r: "ord-of" }, { m: "[(#Num && #Ord)] of .", g: 0, t: "Frac", r: "num-ord-of" }, { m: "[(a|one) #Card?+ #Ord] of", g: 0, t: "Frac", r: "a-ord" }, { m: "[(a|one) #Card+? (#Ord && !first && !second)]$", g: 0, t: "Frac", r: "solo-fraction" }, { m: "#Card+ out? of every? #Card", t: "Frac", r: "out-of" }, { m: "!once? [(a|an)] hundred", g: 0, t: "Value", r: "a-hundred" }, { m: "!once? [(a|an)] thousand", g: 0, t: "Value", r: "a-thousand" }, { m: "!once? [(a|an)] million", g: 0, t: "Value", r: "a-million" }, { m: "!once? [(a|an)] billion", g: 0, t: "Value", r: "a-billion" }, { m: "!once? [(a|an)] trillion", g: 0, t: "Value", r: "a-trillion" }, { m: "(1|+1) #Value #PhoneNumber", t: "PhoneNumber", r: "country-code" }, { m: "#Num #PhoneNumber", t: "PhoneNumber", r: "area-code" }, { m: "#Dem #Currency", t: "Currency", r: "demonym-curr" }, { m: "[#Value+] #Currency", g: 0, t: "Money", r: "value-curr" }, { m: "#Value+ [#Currency]", g: 0, t: "Unit", r: "curr-unit" }, { m: "#Value [(foot|feet)]", g: 0, t: "Unit", r: "foot-unit" }, { m: "#Unit an hour", t: "Unit", r: "unit-an-hour" }, { m: "(minus|negative) #Value", t: "Value", r: "minus-value" }, { m: "#Value (point|decimal) #Value", t: "Value", r: "decimal-point" }, { m: "#Multiple+ and #Value", t: "Value", r: "mag-and-value" }, { m: "#Value #Unit [(per|an) (hr|hour|sec|second|min|minute)]", g: 0, t: "Unit", r: "unit-per-dur" }, { m: "#Card percent", t: "#Percent #Unit", r: "value-percent" }, { m: "#Cop [(#NN|#Pres)] #Last", g: 0, t: "First", n: "#Ger", r: "cop-noun-last" }, { m: "(sister|pope|brother|father|aunt|uncle|grandpa|grandfather|grandma) #Prop", t: "Pers", r: "lady-title", safe: true }, { m: "#First [#Det #NN] #Last", g: 0, t: "Pers", r: "first-noun-last" }, { m: "#Prop (b|c|d|e|f|g|h|j|k|l|m|n|o|p|q|r|s|t|u|v|w|x|y|z) #Prop", t: "Pers", r: "name-init-name", safe: true }, { m: "#Acronym #Last", t: "Pers", r: "acro-last", safe: true }, { m: "#Pers (jr|sr|md)", t: "Pers", r: "person-hon" }, { m: "#Hon #Acronym", t: "Pers", r: "hon-init" }, { m: "#Pers #Pers the? #RomanNumeral", t: "Pers", r: "roman-numeral" }, { m: "#First [/^[bdefghjlmnopqstvwxyz]$/]", g: 0, t: ["Acronym", "Pers"], r: "john-e" }, { m: "#NN van der? #NN", t: "Pers", r: "van-der-noun", safe: true }, { m: "(king|queen|prince|saint|lady) of #NN", t: "Pers", r: "king-of-noun", safe: true }, { m: "(prince|lady) #Place", t: "Pers", r: "lady-place" }, { m: "(king|queen|prince|saint) #Prop", t: "Pers", n: "#Place", r: "saint-foo" }, { m: "al (#Pers|#Prop)", t: "Pers", r: "al-borlen", safe: true }, { m: "#First de #NN", t: "Pers", r: "bill-de-noun" }, { m: "#First (bin|al) #NN", t: "Pers", r: "bill-al-noun" }, { m: "#First #Acronym #Prop", t: "Pers", r: "bill-acro-title" }, { m: "#Hon #First? #Prop", t: "Pers", r: "dr-john-title" }, { m: "#First the #Adj", t: "Pers", r: "name-the-great" }, { m: "#Prop (van|al|bin) #Prop", t: "Pers", r: "title-van-title", safe: true }, { m: "#Prop (de|du) la? #Prop", t: "Pers", n: "#Place", r: "title-de-title" }, { m: "#Sing #Acronym #Last", t: "#First #Pers .", r: "title-acro-noun", safe: true }, { m: "[#Prop] #Pers", g: 0, t: "Pers", r: "proper-person", safe: true }, { m: "#Pers [#Prop #Prop]", g: 0, t: "Pers", n: "#Poss", r: "three-names", safe: true }, { m: "#First #Acronym? [#Prop]", g: 0, t: "Last", n: "#Poss", r: "first-title" }, { m: "#First #Acronym #NN", t: "Pers", r: "n-acro-noun", safe: true }, { m: "#First [(de|di|du|van|von)] #Pers", g: 0, t: "Last", r: "de-first" }, { m: "[(lieutenant|corporal|sergeant|captain|qeen|king|admiral|major|colonel|marshal|president|queen|king)+] #Prop", g: 0, t: "Hon", r: "sergeant-john" }, { m: "[(private|general|major|rear|prime|field|count)] #Hon? #Pers", g: 0, t: ["Hon", "Pers"], r: "ambg-hon" }, { m: "[(miss && @isTitleCase)] #Pers", g: 0, t: ["Hon", "Pers"], r: "miss-hon" }, { m: "#Hon #First [#Sing]", g: 0, t: "Last", n: "#Poss", r: "dr-john-foo", safe: true }, { m: "[(his|her) (majesty|honour|worship|excellency|honorable)] #Pers", g: 0, t: "Hon", r: "his-excellency" }, { m: "#Hon #Actor", t: "Hon", r: "lt-colonel" }, { m: "[first lady] #Pers", g: 0, t: "Hon", r: "first-lady" }, { m: "(first|second|third|1st|2nd|3rd) lieutenant", t: "Hon", r: "ord-lt" }, { m: "#Pers #RomanNumeral", t: "Pers", r: "louis-iv" }, { m: "#First #NN$", t: ". #Last", n: "(#Poss|#Org|#Place|#Pron|@hasTitleCase)", r: "first-noun" }, { m: "%Person|Date% #Acronym? #Prop", t: "Pers", r: "jan-thierson" }, { m: "%Person|Noun% #Acronym? #Prop", t: "Pers", r: "switch-person", safe: true }, { m: "%Person|Noun% #Org", t: "Org", r: "olive-garden" }, { m: "(%Person|Verb% && #Pers) #Acronym? #Prop", t: "Pers", r: "verb-proper", ifNo: "#Actor" }, { m: "#Adv [(%Person|Verb% && !@isTitleCase)]", g: 0, t: "V", r: "really-mark" }, { m: "[%Person|Verb%] (#Adv|#Comp)", g: 0, t: "V", r: "drew-closer" }, { m: "(%Person|Verb% && #Pers) #Pers", t: "Pers", r: "rob-smith" }, { m: "%Person|Verb% #Acronym #Prop", t: "Pers", r: "rob-a-smith" }, { m: "(will && @isTitleCase) #Prop", t: "Pers", r: "will-name" }, { m: "(#First && !#Poss) [#Sing] #V", g: 0, safe: true, t: "Last", r: "jack-layton" }, { m: "^[#Sing] #Pers #V", g: 0, safe: true, t: "Pers", r: "sherwood" }, { m: "#Cop [(pretty|dead|full|well|sure)] #Adj", g: 0, t: "Adv", r: "sometimes-adv" }, { m: "(#Pron|#Pers) (had|#Adv)? [better] #Pres", g: 0, t: "Mod", r: "i-better" }, { m: "(#Mod|i|they|we|do) not? [like]", g: 0, t: "Pres", r: "modal-like" }, { m: "(#NN && !#Poss) #Adv? [left]", g: 0, t: "Past", r: "left-verb" }, { m: "#NN #Adv? [(bit && #Inf)]", g: 0, t: "Past", r: "bit-past" }, { m: "will #Adv? not? #Adv? [be] #Ger", g: 0, t: "Cop", r: "will-be-cop" }, { m: "will #Adv? not? #Adv? [be] #Adj", g: 0, t: "Cop", r: "be-cop" }, { m: "[march] (up|down|back|toward)", n: "#Date", g: 0, t: "Inf", r: "march-to" }, { m: "(#Pron|#Plur|#Mod) #Adv+? [home] to", g: 0, t: "Inf", r: "birds-home-to" }, { m: "(#Cop|be|been|being) #Adv+? [home] to", g: 0, t: "NN", r: "is-home-to" }, { m: "(#Cop|be|been|being|remain|remains|remained) #Adv+? [subject] to", g: 0, t: "Adj", r: "is-subj-to" }, { m: "(#Cop|be|been|being|remain|remains|remained) #Adv+? subject [to]", g: 0, u: "Conj", t: "Prep", r: "pred-to" }, { m: "(#Cop|be|been|being|remain|remains|remained) #Adv+? subject to [%Noun|Verb%]", g: 0, t: "NN", r: "pred-to-noun" }, { m: "(#Cop|be|been|being) #Adv+? home [to] #Adj+? #NN", g: 0, u: "Conj", t: "Prep", r: "home-to-noun" }, { m: "(were|was) being [#Pres]", g: 0, t: "Past", r: "was-being" }, { m: "(had|has|have) [been (#Past && /en$/)]", g: 0, t: "Aux Part", r: "been-broken" }, { m: "(had|has|have) [been (#Past && /ed$/)]", g: 0, t: "Aux Past", r: "been-smoked" }, { m: "(had|has) #Adv? [been] #Adv? #Past", g: 0, t: "Aux", r: "had-been-adj" }, ...["had", "has"].map((e2) => ({ m: `${e2} to [#NN] (#Det|#Poss)`, g: 0, t: "Inf", r: "had-to-noun" })), { m: "(do|does|did|#Mod) (this|that|these|those) [work]", g: 0, t: "Inf", r: "does-that-work" }, { m: "(has|have|had) read", t: "Aux Part", r: "read-read" }, { m: "#Plur that %Noun|Verb%", t: ". #Prep #Inf", r: "jobs-that-work" }, { m: "[works] for me", g: 0, t: "Pres", r: "works-for-me" }, { m: "as #Pron [please]", g: 0, t: "Inf", r: "as-we-please" }, { m: "[(co|mis|de|inter|intra|pre|re|un|counter)] #V", g: 0, t: ["V", "Prefix"], n: "(#Cop|#PhrV)", r: "co-write" }, { m: "[(out|under|over)] #Inf", g: 0, t: ["V", "Prefix"], r: "dir-verb-pre" }, { m: "#Past and [%Adj|Past%]", g: 0, t: "Past", r: "past-and-ambig" }, { m: "[(%Adj|Past% && !#Adj)] and #Past", g: 0, t: "Past", r: "ambig-and-past" }, { m: "#Cop #Pron [%Adj|Past%]", g: 0, t: "Adj", r: "is-he-stoked" }, { m: "to [%Noun|Verb%] #Prep", g: 0, t: "Inf", r: "to-dream-of" }, { m: "^[developed] (#Adj|#Prop)+? (backend|frontend|software|architecture|applications|apps|systems)", g: 0, t: "Past", n: "(#Pres|#Cop|#Mod)", r: "developed" }, { m: "does (#Adv|not)? [%Adj|Present%]", g: 0, t: "Inf", r: "does-mean" }, { m: "[(fine|okay|cool|ok)] by me", g: 0, t: "Adj", r: "okay-by-me" }, { m: "i (#Adv|do)? not? [mean]", g: 0, t: "Pres", r: "i-mean" }, { m: "will #Adj", t: "Aux Inf", r: "will-adj" }, { m: "#Pron [#Adj] #Det #Adj? #NN", g: 0, t: "V", r: "he-adj-the" }, { m: "#Adj and [(%Adj|Gerund% && #Ger)] !#Prep?", g: 0, t: "Adj", r: "rude-and-x" }, { m: "got #Adv? [%Adj|Past%] of", g: 0, t: "Adj", r: "got-tired-of" }, { m: "(seem|seems|seemed|appear|appeared|appears|feel|feels|felt|sound|sounds|sounded) (#Adv|#Adj)? [#Past]", g: 0, t: "Adj", r: "felt-loved" }, { m: "a (bit|little|tad) [#Past #Prt?]", g: 0, t: "Adj", r: "a-bit-confused" }, { m: "not be [%Adj|Past% #Prt?]", g: 0, t: "Adj", r: "not-be-adj" }, { m: "#Cop just [%Adj|Past% #Prt?]", g: 0, t: "Adj", r: "is-just-right" }, { m: "[%Adj|Past%] and #Adj", g: 0, t: "Adj", r: "failed-and" }, { m: "(#Det|#Prep) #Adj? #NN or [#Past] #NN", g: 0, t: "Adj", n: "(#Cop|#Pron)", r: "or-heightened" }, { m: "#Cop #Adv? #Adj and [(overworked|overwhelmed|overpaid|underpaid|overqualified|underqualified|understaffed)]$", g: 0, t: "Adj", r: "coord-state" }, { m: "#Poss [#Past] #NN", g: 0, n: "#Cop", t: "Adj", r: "declared" }, { m: "#Cop #Pron [%Adj|Present%]", g: 0, t: "Adj", r: "is-he-cool" }, { m: "#Cop [%Adj|Past%] with", g: 0, t: "Adj", n: "(associated|worn|baked|aged|armed|bound|fried|loaded|mixed|packed|pumped|filled|sealed)", r: "crowded-with" }, { m: "#Cop #Adv? [%Adj|Present%]$", g: 0, t: "Adj", r: "cop-adj" }, { m: "being #Adv? [%Adj|Present%]", g: 0, t: "Adj", r: "being-adj" }, { m: "(does|will) #Det #NN [%Adj|Present%]$", g: 0, t: "Inf", r: "q-adj-verb" }, { m: "ought (#Adv|not)+? [to] (#Adv|not)+? #V", g: 0, t: "Aux", r: "ought-to" }, { m: "ought (#Adv|not)+? to (#Adv|not)+? [be] (#Adv|not)+? #V", g: 0, t: "Aux", r: "ought-to-be" }, { m: "will (#Adv|not)+? [have] (#Adv|not)+? #V", g: 0, t: "Aux", r: "will-have-vb" }, { m: "[#Cop] (#Adv|not)+? (#Ger|#Past)", g: 0, t: "Aux", r: "cop-walking" }, { m: "[(#Mod|did)+] (#Adv|not)+? #V", g: 0, t: "Aux", r: "modal-verb" }, { m: "#Mod (#Adv|not)+? [have] (#Adv|not)+? [had] (#Adv|not)+? #V", g: 0, t: "Aux", r: "would-have" }, { m: "[(has|had)] (#Adv|not)+? #Past", g: 0, t: "Aux", r: "had-walked" }, { m: "[(do|does|did|will|have|had|has|got)] (not|#Adv)+? #V", g: 0, t: "Aux", r: "have-had" }, { m: "[about to] #Adv? #V", g: 0, t: ["Aux", "V"], r: "about-to" }, { m: "#Mod (#Adv|not)+? [be] (#Adv|not)+? #V", g: 0, t: "Aux", r: "would-be" }, { m: "[(be|being|been)] #Part", g: 0, t: "Aux", r: "being-driven" }, { m: "[may] #Adv? #Inf", g: 0, t: "Aux", r: "may-want" }, { m: "#Cop (#Adv|not)+? [(be|being|been)] #Adv+? #Past", g: 0, t: "Aux", r: "being-walked" }, { m: "[(be|been)] (#Adv|not)+? #Ger", g: 0, t: "Aux", r: "been-walking" }, { m: "[used to] #Pres", g: 0, t: "Aux", r: "used-to-walk" }, { m: "#Cop (#Adv|not)+? [going to] #Adv+? #Pres", g: 0, t: "Aux", r: "going-to-walk" }, { m: "going to (#Adv|not)+? [be] (#Adv|not)+? #Past", g: 0, t: "Aux", r: "to-be-watched" }, { m: "(is|was) #Adv? [no]", g: 0, t: "Neg", r: "is-no" }, { m: "[(been|had|became|came)] #Past", g: 0, n: "#PhrV", t: "Aux", r: "been-told" }, { m: "[(being|having|getting)] #V", g: 0, t: "Aux", r: "being-born" }, { m: "[better] #Pres", g: 0, t: "Mod", n: "(#Cop|#Ger)", r: "better-go" }, { m: "even better", t: "Adv #Comp", r: "even-better" }, { m: "(#V && @hasHyphen) up", t: "PhrV", r: "foo-up" }, { m: "(#V && @hasHyphen) off", t: "PhrV", r: "foo-off" }, { m: "(#V && @hasHyphen) over", t: "PhrV", r: "foo-over" }, { m: "(#V && @hasHyphen) out", t: "PhrV", r: "foo-out" }, { m: "[#V (in|out|up|down|off|back)] (on|in)", g: 0, n: "#Cop", t: "PhrV Prt", r: "walk-in-on" }, { m: "(lived|went|crept|go) [on] for", g: 0, t: "PhrV", r: "went-on" }, { m: "#V (up|down|in|on|for)$", t: "PhrV #Prt", n: "#PhrV", r: "come-down" }, { m: "#PhrV (in && #Prt) #Det", t: "#V #Prep #Det", u: "PhrV", r: "work-in-the" }, ...["up", "down"].map((e2) => ({ m: `#V (him|her|it|us|himself|herself|itself|everything|something) [${e2}]`, g: 0, t: "Adv", r: "phr-pron-adv" })), { m: "#PhrV [around] the #NN", g: 0, t: "Prep", r: "around-noun" }, { m: "^do not? [#Inf #Prt?]", n: "(i|we|they)", g: 0, t: "Imp", r: "do-eat" }, { m: "^please do? not? [#Inf #Prt?]", g: 0, t: "Imp", r: "please-go" }, { m: "^just do? not? [#Inf #Prt?]", g: 0, t: "Imp", r: "just-go" }, { m: "^[#Inf] (#Adj|#Adv|hard|high|fast|slow)$", g: 0, t: "Imp", n: "(so|such|rather|enough)", r: "go-quickly" }, { m: "^[#Inf] (up|down|over) #Det", g: 0, t: "Imp", r: "turn-down" }, { m: "^[#Inf] (your|my|the|a|an|any|each|every|some|more|with|on)", g: 0, n: "like", t: "Imp", r: "eat-my-shorts" }, { m: "^[#Inf] (him|her|it|us|me|there)", g: 0, t: "Imp", r: "tell-him" }, { m: "^[#Inf] #Adj #NN$", g: 0, t: "Imp", r: "loud-noises" }, { m: "^[#Inf] (#Adj|#Adv)? and #Inf", g: 0, t: "Imp", r: "and-reserve" }, { m: "^[go] please?$", g: 0, t: "Imp", r: "go-imp" }, { m: "^[stop] please?$", g: 0, t: "Imp", r: "stop-imp" }, { m: "^[wait] please?$", g: 0, t: "Imp", r: "wait-imp" }, { m: "^[hurry] please?$", g: 0, t: "Imp", r: "hurry-imp" }, { m: "^let (us|me) [#Inf]", g: 0, t: "Imp", r: "lets-leave" }, { m: "^[(shut|close|open|start|stop|end|keep)] #Det #NN", g: 0, t: "Imp", r: "shut-the-door" }, { m: "^[#PhrV #Prt] #Det #NN", g: 0, t: "Imp", r: "turn-off" }, { m: "^(can|could|will|would) you (#Adv|not)+? please (#Adv|not)+? [#Inf]", g: 0, t: "Imp", r: "would-please" }, { m: "^please (can|could|will|would) you (#Adv|not)+? [#Inf]", g: 0, t: "Imp", r: "please-you" }, { m: "^(can|could|will|would) you (#Adv|not)+? [#Inf] .+? please$", g: 0, t: "Imp", r: "please-end" }, { m: "^come #Inf", t: "Imp", n: "on", r: "come-have" }, { m: "^come and #Inf", t: "Imp . Imp", r: "come-and-have" }, { m: "^(and|but)? (then|please)? [#Inf] (yourself|yourselves)", g: 0, t: "Imp", r: "allow-yourself" }, { m: "^[#Inf] what .", g: 0, t: "Imp", r: "look-what" }, { m: "^[#Inf] (to|for|into|toward|here|there)", g: 0, t: "Imp", r: "go-to" }, { m: "^[#Inf] (and|or) #Inf", g: 0, t: "Imp", r: "inf-and-inf" }, { m: "^[#Inf] #Adj? #Sing #Sing", g: 0, t: "Imp", r: "eye-contact" }, { m: "^do not (forget|omit|neglect) to [#Inf]", g: 0, t: "Imp", r: "do-not-forget" }, { m: "^[#Inf] #Value #NN", g: 0, t: "Imp", r: "add-2-eggs" }, { m: "#Cop #Adv+? [closing] (#Adv|soon)+?$", g: 0, t: "Ger", r: "closing" }, { m: "(that|which) were [%Adj|Gerund%]", g: 0, t: "Ger", r: "were-growing" }, { m: "u r", t: "#Pron #Cop", r: "u-r" }, { m: "#NN [(who|whom)]", g: 0, t: "Det", r: "captain-who" }, { m: "^#QW #Adv+? #Cop #Adv+? [(this|that|these|those)] #Adv+?$", g: 0, t: "Pron", r: "who-is-that" }, { m: "#V [(this|that|these|those)] #Adv+? (yesterday|today|tonight|tomorrow)?$", g: 0, t: "Pron", r: "dem-obj" }, { m: "some sort of", t: "Det NN Prep", r: "some-sort-of" }, { m: "of some sort", t: "Prep Det NN", r: "of-some-sort" }, { m: "^[some] #Inf #NN", g: 0, t: "Pron", r: "some-subj" }, { m: "(put|puts|putting|place|placed|leave|left) #Pron [there]", g: 0, t: "Adv", r: "loc-there" }, { m: "[such] (a|an|is)? #NN", g: 0, t: "Det", r: "such-skill" }, { m: "(are|#Mod|see|do|for) [ya]", g: 0, t: "Pron", r: "are-ya" }, { m: "[long live] .", g: 0, t: "#Adv #Inf", r: "long-live" }, { m: "[there] (#Adv|#Pron)? #Cop", g: 0, t: "There", r: "there-is" }, { m: "#Cop [there] .", g: 0, t: "There", r: "is-there" }, { m: "#Mod #Adv? [there]", g: 0, t: "There", r: "should-there" }, { m: "^[do] (you|we|they)", g: 0, t: "QW", r: "do-you" }, { m: "^[does] (he|she|it|#Prop)", g: 0, t: "QW", r: "does-he" }, { m: "#Det #NN+ [who] #V", g: 0, t: "Prep", r: "x-who" }, { m: "#Det #NN+ [which] #V", g: 0, t: "Prep", r: "x-which" }, { m: "guess who", t: "#Inf #QW", r: "guess-who" }, { m: "[fucking] !#V", g: 0, t: "#Ger", r: "f-as-ger" }, { m: "university of #Place", t: "Org", r: "uni-place" }, { m: "#Prop & #Prop", t: "Prop", r: "name-and-name" }, { m: `#Pers & #Pers ${uc}`, t: "Org", r: "person-and" }, { m: "#Last & #Last", t: "Org", r: "last-and-last" }, { m: "#Org #Country", t: "Org", r: "org-country" }, { m: "#Prop #Org", t: "Org", n: "#First", r: "title-org" }, { m: "#Prop (ltd|co|inc|dept|assn|bros)", t: "Org", r: "org-abbrv" }, { m: `the [#Acronym ${uc}]`, g: 0, t: "Org", r: "acro", safe: true }, { m: "[government of the? #Place+]", g: 0, t: "Org", r: "gov-of-x" }, { m: "(health|school|commerce) board", t: "Org", r: "school-board" }, { m: "(nominating|special|conference|executive|steering|central|congressional) committee", t: "Org", r: "special" }, { m: "(world|global|international|national|#Dem) #Org", t: "Org", r: "global-org" }, { m: "#NN+ (public|private) school", t: "School", r: "public-school" }, { m: "#Place+ #SportsTeam", t: "SportsTeam", r: "place-team" }, { m: "(dc|atlanta|minnesota|manchester|newcastle|sheffield) united", t: "SportsTeam", r: "united-team" }, { m: "#Place+ fc", t: "SportsTeam", r: "fc-team" }, { m: "#Place+ #NN{0,2} (club|society|group|team|committee|commission|association|guild|crew)", t: "Org", r: "place-society" }, { m: "(west|north|south|east|western|northern|southern|eastern)+ #Place", t: "Region", r: "west-norfolk" }, { m: "#City [(al|ak|az|ar|ca|ct|dc|fl|ga|id|il|nv|nh|nj|ny|oh|pa|sc|tn|tx|ut|vt|pr)]", g: 0, t: "Region", r: "us-state" }, { m: "portland [(or && @isUpperCase)]", g: 0, t: "Region", r: "portland-or" }, { m: "with [(turkey && !@isTitleCase)]", g: 0, u: "Place", t: "Uncountable", r: "with-turkey" }, { m: "#Prop+ (cliff|place|range|pit|place|point|room|grounds|ruins)", t: "Place", r: "foo-point" }, { m: "#Value #NN+ (st|street|rd|road|crescent|cr|way|tr|terrace|avenue|ave|lane|boulevard|blvd|drive|dr|parkway|way)", t: "Address", r: "address-st" }, { m: "(port|mount|mt) #Prop", t: "Place", r: "port-name" }, ...["who", "what", "where", "why", "how", "when"].map((e2) => ({ m: `[${e2}] #NN #Cop #Adv? (#V|#Adj)`, g: 0, t: "Conj", r: "how-he-is-x" })), { m: "#Cop [(who|what|where|why|how|when)] #NN", g: 0, t: "Conj", r: "when-he" }, { m: "#NN [that] #V #Adj", g: 0, t: "Conj", r: "that-seem" }, { m: "#NN #Cop not? [that] #Adj", g: 0, t: "Adv", r: "that-adj" }, { m: "[to] (#Det|#Poss|#Pron|#Email|#Url)", g: 0, u: "Conj", t: "Prep", r: "to-the-store" }, { m: "[to] (#NN && !#V)", g: 0, u: "Conj", t: "Prep", r: "to-noun" }, ...["above", "below", "under", "over"].flatMap((e2) => ["well", "just", "right", "directly"].map((t2) => ({ m: `${t2} [${e2}] (#Det|#Poss|#Pron|#Prop)`, g: 0, t: "Prep", r: `well-${e2}` }))), { m: "#V #Adv? #NN [(that|which)]", g: 0, t: "Prep", r: "that-prep" }, { m: "@hasComma [which] (#Pron|#V)", g: 0, t: "Prep", r: "which-cop" }, { m: "(me|him|her|us|them|it) [like] #NN", g: 0, t: "Prep", r: "noun-like" }, { m: "a #NN [like] (#NN|#Det)", g: 0, t: "Prep", r: "a-noun-like" }, { m: "(#Adv && !lot) [like]", g: 0, t: "V", r: "really-like" }, { m: "(#Cop|be|been|being) (not|never) [like]", g: 0, t: "Prep", r: "neg-like" }, { m: "a lot [like] #NN", g: 0, t: "Prep", r: "lot-like" }, { m: "#Inf #Pron [like]", g: 0, t: "Prep", r: "treat-like" }, { m: "[before] (#Det|#Poss|#NN|#Ger|#Date)", g: 0, t: "Prep", r: "before-nominal" }, { m: "[#QW] (#Pron|#Det)", g: 0, t: "Prep", r: "how-he" }, { m: "[#QW] #Part", g: 0, t: "Prep", r: "when-stolen" }, { m: "[how] (#Det|#Cop|#Mod|#Past)", g: 0, t: "QW", r: "how-is" }, { m: "#Plur [(who|which|when)] .", g: 0, t: "Prep", r: "people-who" }, { m: "holy (shit|fuck|hell)", t: "Expr", r: "swears-expr" }, { m: "^come on", t: "Expr", r: "come-on" }, { m: "(#NN && @hasComma) [like] #NN", g: 0, t: "Prep", r: "comma-like-ex" }, ...["everyone", "everybody", "everything", "anyone", "anybody", "anything", "nobody", "nothing", "all"].map((e2) => ({ m: `${e2} [but] (me|him|her|us|them|#Det|#Poss|#Prop)`, g: 0, t: "Prep", r: "exceptive-but" })), { m: "#V [under] (#Det|#Poss|#Pron)", g: 0, t: "Prep", r: "under-obj" }, { m: "#NN [like] #NN+ (do|does|did)$", g: 0, t: "Prep", r: "noun-like-cmp" }, ...["", "#Place ", "#Place #Place "].map((e2) => ({ m: `#Plur [like] ${e2}(#Place && @hasComma) #Place`, g: 0, t: "Prep", r: "like-place" })), { m: "^[like] (#Det|#Poss)? #Adj+? (#NN && @hasComma)", g: 0, t: "Prep", r: "init-like" }, { m: `@hasComma [like] ${cc} ${hc}`, g: 0, t: "Conj", r: "comma-like-cl" }, { m: `#NN [that] ${cc} ${hc}`, g: 0, t: "Conj", r: "noun-that" }, { m: "#V (#Det|#Poss)? #NN+? [(before|since)]$", g: 0, t: "Adv", n: "@hasQuestionMark", r: "time-adv" }, { m: "(shortly|soon|long) [after]$", g: 0, t: "Adv", r: "after-adv" }, { m: "(has|have|had) [since] #Past", g: 0, t: "Adv", r: "perf-since-adv" }, { m: "#Past [yet]$", g: 0, t: "Adv", r: "yet-adv" }, { m: "^(who|whom) #V #Pron #V [before]$", g: 0, t: "Prep", r: "before-end" }, { m: "#Mod #Inf [when] #Det", g: 0, t: "Conj", r: "leave-when" }, { m: "[(have|has|had)] running water", g: 0, u: "Aux", r: "have-water" }, { m: "[#Cop] (enduring && #Adj) #NN", g: 0, u: "Aux", r: "enduring-cop" }, ...[{ match: "[(#Cop|been)] #Adv+? [tired]$", position: "end" }, { match: "[(#Cop|been)] #Adv+? [(tired && @hasComma)]", position: "comma" }].flatMap(({ match: e2, position: t2 }) => [{ m: e2, g: 0, t: "Cop", u: "Pass", r: `tired-${t2}-cop` }, { m: e2, g: 0, u: "Aux", r: `tired-${t2}-unaux` }, { m: e2, g: 1, t: "Adj", r: `tired-${t2}-adj` }]), { m: "(has|have|had) (#Adv|not)+? been #Adv+? tired$", u: "Pass", r: "tired-unpass" }, { m: "#Address in #Place", t: "Place", r: "address-place" }, { m: "#Det (very|remarkably|extremely|quite|unusually) [%Adj|Noun%] #Actor", g: 0, t: "Adj", r: "degree-actor" }, { m: "#Det [sleeping] (#Actor|#Pers|puppy|kitten|dog|cat|baby|babies|child|children)", g: 0, t: "Adj", r: "sleeping-mod" }, { m: "^[%Noun|Verb%] #Past (#Det|#Poss) #Adj+? #NN", g: 0, t: "NN", r: "bare-subj-past" }, { m: "#Det [present] #Adv+$", g: 0, t: "NN", r: "present-obj" }, { m: "[(fall|falls|fell) in] #Month", g: 0, t: "#V #Prep", r: "fall-in-month" }, { m: "^[had] #NN+ (#Adv|not)+? #Past", g: 0, t: "Condition", r: "had-cond", n: "@hasQuestionMark" }, { m: "^[were] #NN+ to #Inf *$", g: 0, t: "Condition", r: "were-he", n: "@hasQuestionMark" }, { m: "^[had] #NN+ (#Adv|not)+? (#Past && @hasQuestionMark)$", g: 0, t: "Aux", r: "had-q-end", n: "@hasComma" }, { m: "^[had] #NN+ (#Adv|not)+? #Past * @hasQuestionMark$", g: 0, t: "Aux", r: "had-q-obj", n: "@hasComma" }, { m: "[this] #Adv+? #Mod #Adv+? #Inf", g: 0, t: "Pron", r: "this-modal-subj" }, ...["read", "put"].map((e2) => ({ m: `(has|have|had) (#Adv|not)+? [${e2}]`, g: 0, t: "Part", r: "perf-invar" })), { m: "(which|what|whose) [%Noun|Verb%] #Pron", g: 0, t: "NN", r: "embed-wh-obj" }, { m: "(which|what|whose) [%Plural|Verb%] #Pron", g: 0, t: "Plur", r: "embed-wh-pl" }, { m: "#Pers and #Pers [(%Noun|Verb% && !@isTitleCase && !@isUpperCase)]$", g: 0, t: "Inf", r: "joint-subj-verb" }, ...["near", "on", "under", "beside", "behind"].flatMap((e2) => [{ m: `#Plur [${e2}] #Det #Adj+? #NN [%Noun|Verb%]$`, g: 0, t: "Prep", r: "subj-loc" }, { m: `#Plur [${e2}] #Det #Adj+? #NN [%Noun|Verb%]$`, g: 1, t: "Inf", r: "subj-loc-verb" }]), { m: "(has|have|had) (#Adv|not)+? #Past (and|or) #Adv+? [drunk]", g: 0, t: "Part", r: "coord-drunk" }, { m: "(drew && #V)", t: "Past", r: "drew-a-picture" }];
      var mc = { two: { matches: lc(dc) } };
      const pc = "(#Det|#Poss)? #Adv+? #Adj+? (#NN && !#Poss && !@hasComma)+", fc = "#Adv+? not? (#V && !#Ger && !#Prt)", gc = "^(which|what) #Adj+? #NN (did|does|do|#Mod) #Pron [sit] [on]$";
      var bc = lc([...[["%Noun|Verb%", "#Inf"], ["%Plural|Verb%", "#Pres"], ["thanks", "#Pres"]].map(([e2, t2]) => ({ m: `(#NN && @hasComma) #NN (and|or) [(${e2} && ${t2})]`, g: 0, t: "NN", n: "#Cop", r: "noun-list" })), ...["before", "after", "since", "until", "till", "as", "than", "when", "whereas"].flatMap((e2) => [{ m: `[${e2}] ${pc} ${fc}`, g: 0, t: "Conj", r: `${e2}-clause` }, { m: `[${e2}] ${pc} (from|of|with|in|on|at|beside|near) ${pc} ${fc}`, g: 0, t: "Conj", r: `${e2}-mod-subj` }]), ...["before", "after", "until", "when", "while"].map((e2) => ({ m: `^[${e2}] ${pc} and ${pc} ${fc}`, g: 0, t: "Conj", r: `${e2}-joint-subj` })), { m: `@hasComma [for] ${pc} ${fc}`, g: 0, t: "Conj", r: "causal-for" }, ...["above", "below", "under", "over", "beside", "behind", "against", "outside", "inside", "near"].map((e2) => ({ m: `[(${e2} && !#V)] (#Det|#Poss|#Pron|#Prop)`, g: 0, t: "Prep", r: `${e2}-space-obj` })), { m: "(#V && !#Aux && !#Mod && !do && !does && !did && !have && !has && !had) [like] (#NN|#Det|#Poss)", g: 0, t: "Prep", r: "like-like" }, { m: `(#V && !#Aux && !#Mod && !do && !does && !did && !have && !has && !had) [like] ${pc} ${fc}`, g: 0, t: "Conj", r: "manner-like" }, { m: gc, g: 0, u: "PhrV", r: "sit-q-unphr" }, { m: gc, g: 1, t: "Prep", r: "sit-q-prep" }, { m: "(#TxtNum && #Date) #TxtNum", t: "Date", r: "textvalue-date" }, { m: "(#Past && @hasComma) and [%Adj|Past%] #Adv+?$", g: 0, t: "Past", r: "past-list" }, ...["do", "does", "did", "#Mod"].map((e2) => ({ m: `${e2} [(this|that|these|those)] #Adv+? #Inf`, hook: e2, g: 0, t: "Pron", r: "dem-q" })), { m: "[this] #Adv+? (#Pres && !#Inf && !#Ger)", g: 0, t: "Pron", r: "this-finite-subj" }, { m: "being #Adv+? [%Adj|Past%] (and|or) #Adv+? (#Past|#Part)", g: 0, t: "Past", r: "coord-pass" }, { m: "(#NN && @hasComma) [including] all? #Det? #Card+? #Adv+? #Adj+? #NN", g: 0, t: "Prep", r: "including-list" }, { m: "^(can|could|will|would) you (#Adv|not)+? [(#Inf && @hasComma)] please$", g: 0, t: "Imp", r: "req-verb-comma" }, { m: "^(can|could|will|would) you (#Adv|not)+? [#Inf] * @hasComma please$", g: 0, t: "Imp", r: "req-obj-comma" }, { m: "[(will && @isTitleCase)] #Past", g: 0, t: "First", r: "will-past-subj" }, { m: "%Person|Verb% (the && #Pers) #Pers", t: "Pers", r: "known-nickname" }, { m: "#Imp #Det #NN+ [%Adj|Past%]", g: 0, t: "Adj", r: "lid-closed" }]);
      let vc = null, wc = null;
      var yc = { postTagger: function(e2) {
        const { world: t2 } = e2, { model: n2, methods: r2 } = t2;
        vc || (vc = r2.one.buildNet(n2.two.matches, t2));
        const o2 = e2.docs, a2 = r2.two.quickSplit(o2);
        r2.two.leftRight(a2, n2.two.leftRight, t2);
        const s2 = r2.one.bulkMatch(a2, vc, r2);
        return r2.one.bulkTagger(s2, a2, t2), (function(e3, t3) {
          const { methods: n3 } = t3;
          wc || (wc = n3.one.buildNet(bc, t3));
          const r3 = n3.one.bulkMatch(e3, wc, n3);
          n3.one.bulkTagger(r3, e3, t3);
        })(o2, t2), e2.uncache(), e2.unfreeze(), e2;
      }, tagger: (e2) => e2.compute(["freeze", "lexicon", "preTagger", "postTagger", "unfreeze"]) };
      const Pc = { api: function(e2) {
        e2.prototype.confidence = function() {
          let e3 = 0, t2 = 0;
          return this.docs.forEach((n2) => {
            n2.forEach((n3) => {
              t2 += 1, e3 += n3.confidence || 1;
            });
          }), 0 === t2 ? 1 : ((e4) => Math.round(100 * e4) / 100)(e3 / t2);
        }, e2.prototype.tagger = function() {
          return this.compute(["tagger"]);
        };
      }, compute: yc, model: mc, hooks: ["postTagger"] };
      var kc = { lib: { lazy: function(e2, t2) {
        let n2 = t2;
        "string" == typeof t2 && (n2 = this.buildNet([{ match: t2 }]));
        const r2 = this.tokenize(e2), o2 = (function(e3, t3) {
          const n3 = (function(e4) {
            return Object.keys(e4.hooks).filter((e5) => !e5.startsWith("#") && !e5.startsWith("%"));
          })(t3);
          if (0 === n3.length) return e3;
          e3._cache || e3.cache();
          const r3 = e3._cache;
          return e3.filter((e4, t4) => n3.some((e5) => r3[t4].has(e5)));
        })(r2, n2);
        return o2.found ? (o2.compute(["index", "tagger"]), o2.match(t2)) : r2.none();
      } } };
      const Nc = function(e2, t2, n2) {
        let r2 = e2.split(/ /g).map((e3) => e3.toLowerCase().trim());
        r2 = r2.filter((e3) => e3), r2 = r2.map((e3) => `{${e3}}`).join(" ");
        let o2 = this.match(r2);
        return n2 && (o2 = o2.if(n2)), o2.has("#Verb") ? (function(e3, t3) {
          let n3 = t3;
          return e3.forEach((e4) => {
            e4.has("#Infinitive") || (n3 = (function(e5, t4) {
              const n4 = (0, e5.methods.two.transform.verb.conjugate)(t4, e5.model);
              return e5.has("#Gerund") ? n4.Gerund : e5.has("#PastTense") ? n4.PastTense : e5.has("#PresentTense") ? n4.PresentTense : e5.has("#Gerund") ? n4.Gerund : t4;
            })(e4, t3)), e4.replaceWith(n3);
          }), e3;
        })(o2, t2) : o2.has("#Noun") ? (function(e3, t3) {
          let n3 = t3;
          e3.has("#Plural") && (n3 = (0, e3.methods.two.transform.noun.toPlural)(t3, e3.model)), e3.replaceWith(n3, { possessives: true });
        })(o2, t2) : o2.has("#Adverb") ? (function(e3, t3) {
          const { toAdverb: n3 } = e3.methods.two.transform.adjective, r3 = n3(t3);
          r3 && e3.replaceWith(r3);
        })(o2, t2) : o2.has("#Adjective") ? (function(e3, t3) {
          const { toComparative: n3, toSuperlative: r3 } = e3.methods.two.transform.adjective;
          let o3 = t3;
          e3.has("#Comparative") ? o3 = n3(o3, e3.model) : e3.has("#Superlative") && (o3 = r3(o3, e3.model)), o3 && e3.replaceWith(o3);
        })(o2, t2) : this;
      };
      var Ac = { api: function(e2) {
        e2.prototype.swap = Nc;
      } };
      const $c = /^(?:#[A-Za-z][A-Za-z0-9]*|[\p{L}\p{N}][\p{L}\p{N}'’-]*)$/u, jc = /^!?#[a-z][a-z0-9]*$/i, Cc = (e2, t2) => {
        const n2 = e2.startsWith("(") && e2.endsWith(")"), r2 = n2 ? e2.slice(1, -1).split("|") : [e2];
        (n2 && r2.length < 2 || r2.some((e3) => !$c.test(e3))) && t2();
        const o2 = /* @__PURE__ */ new Set(), a2 = [];
        return r2.forEach((e3) => {
          e3.startsWith("#") ? a2.push(e3.slice(1)) : o2.add(e3);
        }), { words: o2, tags: a2 };
      }, xc = (e2) => Object.fromEntries(Object.entries(e2).map(([e3, t2]) => {
        if (!Array.isArray(t2)) throw new Error(`Left-right rules for "${e3}" must be an array.`);
        let n2 = e3;
        return e3.startsWith("#") ? n2 = e3.slice(1) : e3.startsWith("%") && e3.endsWith("%") && (n2 = e3.slice(1, -1)), [n2, t2.map((t3) => ((e4, t4) => {
          const n3 = () => {
            throw new Error(`Invalid left-right rule for "${e4}": ${t4}. Expected "[pre] _ [post] -> #Tag | !#Tag".`);
          };
          "string" != typeof t4 && n3();
          const r2 = t4.split("->").map((e5) => e5.trim());
          2 !== r2.length && n3();
          const o2 = r2[1].split("|").map((e5) => e5.trim()).map((e5) => (jc.test(e5) || n3(), e5.startsWith("!") ? { unTag: e5.slice(2) } : { tag: e5.slice(1) })), a2 = r2[0].split(/\s+/), s2 = a2.indexOf("_");
          (s2 < 0 || s2 > 1 || a2.length - s2 > 2) && n3();
          const i3 = { actions: o2, reason: `${t4}` };
          if (1 === s2) {
            let e5 = a2[0];
            e5.startsWith("^") && (e5 = e5.slice(1), i3.start = e5 ? 1 : 0), e5 && (i3.pre = Cc(e5, n3));
          }
          if (s2 < a2.length - 1) {
            let e5 = a2[s2 + 1];
            e5.endsWith("$") && (e5 = e5.slice(0, -1), i3.end = e5 ? 1 : 0), e5 && (i3.post = Cc(e5, n3));
          }
          return i3;
        })(e3, sc(t3)))];
      })), Gc = { air: ["_ force -> #NN"], said: ["the _ #NN -> #Adj"], still: ["#Cop _ (in|#Ger|#Adj) -> #Adv", "_ (#Adj|#V) -> #Adv"], so: ["_ #Adj -> #Adv", "do _ -> #Adv", "_ #NN -> #Conj"], way: ["_ (#Comp|#Adj) -> #Adv"], all: ["_ #V -> #Adv", "assign _ (#Pres|#Plur) -> #Det"], even: ["_ (#V|#Comp|#Det|#Poss) -> #Adv"], later: ["_ #Pres -> #Adv"], enough: ["#Adj _ -> #Adv"], least: ["_ #Adj -> #Adv", "#Det _ -> #Adv"], sun: ["_ #Date -> #WeekDay", "#Det _ -> #Sing"], more: ["_ #NN -> #Adj", "(the|any) _ -> #Sing"], u: ["#Conj _ -> #Pron", "_ #V -> #Pron"], half: ["#Adv _ -> #Frac", "_ the -> #Frac", "#Det _ #Ord -> #Value"], second: ["#Card _ -> #Unit", "_ #NN -> #Ord"], will: ["_ #Inf -> #Mod", "^ _ #Past -> #First"], march: ["#Mod _ -> #Inf", "(in|by|before|during|on|until|after|of|within|all) _ -> #Month", "(early|late|mid) _ -> #Month", "_ #Adv -> #V"], may: ["_ be -> #V", "(early|late|mid) _ -> #Month", "_ #Adv -> #V"], open: ["_ #Det -> #Inf"], be: ["will _ #Past -> #Aux", "^ _ #Adj -> #Imp"], about: ["#Prep _ -> #Adv"], plenty: ["_ of -> #Uncountable"], no: ["#V _ -> #Neg"], turkey: ["(eat|ate|eating|roast|roasted|thanksgiving) _ -> #Uncountable | !#Place", "_ (roast|dinner|sandwich|burger) -> #Uncountable | !#Place", "(#Place|in|near|nearby|to|from) _ -> #Country"], that: ["^ _ #Cop -> #Pron", "#V _ #Pron -> #Conj", "#NN _ #Cop -> #Conj"], like: ["nothing _ -> #Prep", "^ _ #Det -> #Prep"], enduring: ["_ (symbols|legacy|legacies|appeal|influence|value|values) -> #Adj"], running: ["(have|has|had|#Det|#Poss) _ water -> #Adj"], wit: ["_ (me|it) -> #Prep"], leads: ["_ (to|from) -> #Pres", "(that|this) _ -> #Pres"], look: ["_ #Adj -> #Pres", "^ _ #NN -> #Imp"], finish: ["_ #Ger -> #Inf"], help: ["_ #Ger -> #Inf", "^ _ #NN -> #Imp"], right: ["_ (before|after|in|into|to|toward) -> #Adv"], there: ["(always|nearly|barely|practically) _ -> #Adj"], mine: ["(then|than) _ -> #Poss"], sorry: ["(say|says|said) _ -> #Expr"], wed: ["(in|by|before|during|on|until|after|of|within|all) _ -> #WeekDay"], quarter: ["#Det _ #Ord -> #Value"], kind: ["(#Det|#Comp|new|different) _ of -> #NN", "same _ of -> #NN", "(#Det|#Comp|new|different) _ $ -> #NN"], close: ["#Det _ #NN -> #Adj", "#Det _ $ -> #NN"], sat: ["(in|by|before|during|on|until|after|of|within|all) _ -> #WeekDay", "^ _ #Date -> #WeekDay"], read: ["^(he|she|it|#Pers) _ -> #Past"], stay: ["^ _ (out|away|back) -> #Imp", "^ _ #Adj -> #Imp"], keep: ["^ _ #Adj -> #Imp"], shoot: ["^ _ $ -> #Expr"], seconds: ["#Value _ -> #Plur | !#Value"], premier: ["the _ #NN -> #Adj"], frequent: ["#Pron _ #Det -> #Inf"], google: ["^ _ #Pron -> #Inf"], left: ["even _ $ -> #Past"], since: ["(has|have|had) _ #Past -> #Adv"], time: ["had _ $ -> #NN"], closing: ["#Cop _ -> #Ger"], growing: ["#Cop _ -> #Ger"], soon: ["closing _ $ -> #Adv"], penny: ["a _ $ -> #Currency"], next: ["#Time _ (sun|#WeekDay) -> #Date"], to: ["start _ finish -> #Prep"], in: ["_ prayer -> #Prep"], pope: ["_ #Pers -> #Hon"], prince: ["_ #Prop -> #Hon"], born: ["being _ -> #Past"], ya: ["(are|#Mod|see|do|for) _ -> #Pron"], after: ["(shortly|soon|long) _ $ -> #Adv"], yet: ["#Past _ $ -> #Adv"], me: ["#Past _ #NN -> #Poss"] };
      Object.entries({ "can|will|may": "the _ -> #Sing", "foot|feet": "#Value _ -> #Unit", "shit|damn": "^ _ them -> #Inf", "much|super|pretty": "_ #Adj -> #Adv", "bit|must|while": "a _ -> #Sing", "k|gb|pa|ft|m": "#Value _ -> #Unit", "sound|sounds|looks": "_ #Adj -> #Pres", "start|stop|starts|stops|begin|begins": "_ #Ger -> #V", "start|stop|end|make": "help _ -> #Inf", "start|stop": "_ #Ger -> #Inf", "start|stop|ask|wear|pay|show|watch|act|fix|kill|turn|try|win": "^ _ #NN -> #Imp", "eastern|mountain|pacific|central|est|pst|gmt": "#Time _ -> #Timezone", "dance|rock|rap|swing": "_ (music|class|lesson|night|party|festival|league|ceremony) -> #NN", "buck|bucks|grand": "#Value _ -> #Currency", "square|cubic": "#Value _ #Unit -> #Unit", "just|alone": "#Cop _ $ -> #Adj", "go|come": "^ _ home -> #Imp", "ok|alright|hell|anyways": "^ _ -> #Expr", "dude|man|girl": "^ _ #Pron -> #Expr", "un|contra|extra|inter|intra|macro|micro|mid|mis|mono|multi|pre|sub|tri|ex": "_ #Adj -> #Adj | #Prefix", "over|under": "(is|was|were) _ #Past -> #Adv", "shit|damn|fuck": "_ (#Det|#Poss|them) -> #Verb", "poor|weary|public": "the _ #Verb-> #Noun" }).forEach(([e2, t2]) => {
        e2.split("|").forEach((e3) => {
          Gc[e3] || (Gc[e3] = []), Gc[e3].push(t2);
        });
      });
      var Hc = { two: { leftRight: { byWord: xc(Gc), byTag: xc({ "#Person": ["(a|an) _ $ -> !#Pers"], "#ProperNoun": ["in _ -> #Place"], "#PastTense": ["well _ -> #Adj", "(over|under) _ -> #Adj"], "#Gerund": ["as _ as -> #Adj", "more _ than -> #Adj", "(so|very|extremely) _ -> #Adj", "#Det _ #NN -> #Adj", "_ #Mod -> #Activity", "#Inf _ #Pres -> #Noun"], "#Adjective": ["(#Det|#Adj) _ #Cop -> #NN", "no _ #Mod -> #NN", "a _ #Prep -> #NN", "#Cop _ (well|badly|quickly|slowly) -> #V", "the _ #Det -> #NN"], "#Participle": ["(the|those|these|a|an) _ #NN -> #Adj"], "#Verb": ["(a|an|the) _ of -> #NN", "(become|became|becoming|becomes) _ -> #Adj"], "#Singular": ["(the|these) _ (were|are) -> #Plur", "#Det _ said -> #Actor"], "#Infinitive": ["(in|about) _ -> #Sing", "(any|no) _ -> #NN", "as _ as -> #Adj", "^(somebody|everybody) _ -> #Imp", "^never _ -> #Imp", "^ _ #Ger -> #Imp", "much _ -> #NN"], "#PresentTense": ["(taught|teaches|learns|learned) _ -> #NN", "(many|any|some|several) _ for -> #NN", "whose _ #Cop -> #NN"], "#Abbreviation": ["#Value _ -> #Unit"], "#FirstName": ["#First _ -> #Last"], "#Cardinal": ["_ #Month -> #Date"] }), bySwitch: xc({ "%Adj|Gerund%": ["_ #Det -> #Ger", "#Poss _ #NN -> #Adj"], "%Adj|Noun%": ["#Poss _ #NN -> #Adj", "#Det _ #Conj -> #NN"], "%Noun|Verb%": ["to _ #Prep -> #Inf", "(which|what|whose) _ #Pron -> #NN", "which _ #NN -> #Inf", "^ _ #Url -> #Imp", "^ _ to -> #Imp"], "%Plural|Verb%": ["(which|what|whose) _ #Pron -> #Plur", "#Ger _ -> #Plur", "and _ #Ger -> #Plur"], "%Person|Verb%": ["_ (will|had|has|said|says|told|did|learned|wants|wanted) -> #Pers"], "%Person|Place%": ["_ (harbor|harbour|pier|town|city|place|dump|landfill) -> #Place", "(west|east|north|south) _ -> #Place"], "%Adj|Present%": ["(slowly|quickly) _ -> #V"] }) } } };
      const Oc = (e2, t2) => {
        if (void 0 === t2 || "" === t2) return true;
        if (!e2) return false;
        if ("string" == typeof t2) return t2.startsWith("#") ? e2.tags.has(t2.slice(1)) : e2.normal === t2;
        if (t2.words.has(e2.normal)) return true;
        for (let n2 = 0; n2 < t2.tags.length; n2 += 1) if (e2.tags.has(t2.tags[n2])) return true;
        return false;
      }, Ec = (e2, t2, n2, r2) => {
        if (!e2) return;
        const o2 = Array.isArray(e2) ? e2 : [e2];
        for (let e3 = 0; e3 < o2.length; e3 += 1) {
          const a2 = o2[e3];
          void 0 !== a2.start && n2 !== a2.start || void 0 !== a2.end && n2 !== t2.length - 1 - a2.end || Oc(t2[n2 - 1], a2.pre) && Oc(t2[n2 + 1], a2.post) && r2.push([t2[n2], a2]);
        }
      }, Ic = { two: { leftRight: (e2, { byWord: t2, byTag: n2, bySwitch: r2 = {} }, o2) => {
        const a2 = [];
        e2.forEach((e3) => {
          for (let o3 = 0; o3 < e3.length; o3 += 1) {
            const s2 = e3[o3];
            Object.hasOwn(t2, s2.normal) && Ec(t2[s2.normal], e3, o3, a2), s2.tags.forEach((t3) => {
              Object.hasOwn(n2, t3) && Ec(n2[t3], e3, o3, a2);
            }), s2.switch && Object.hasOwn(r2, s2.switch) && Ec(r2[s2.switch], e3, o3, a2);
          }
        }), a2.forEach(([e3, t3]) => ((e4, t4, n3) => {
          const { setTag: r3, unTag: o3 } = n3.methods.one, a3 = [e4], s2 = "2-left-right: " + (t4.reason || ""), i3 = t4.actions || [t4];
          for (let l2 = 0; l2 < i3.length; l2 += 1) {
            const u2 = i3[l2];
            u2.unTag ? o3(a3, u2.unTag, n3.model.one.tagSet) : (r3(a3, u2.tag, n3, t4.safe, s2), "Noun" === u2.tag && r3(a3, n3.methods.two.looksPlural(e4.text) ? "Plural" : "Singular", n3, t4.safe, s2));
          }
        })(e3, t3, o2));
      } } }, Fc = { model: Hc, methods: Ic };
      m.plugin(Vu), m.plugin(oc), m.plugin(Pc), m.plugin(kc), m.plugin(Fc), m.plugin(Ac);
      const Vc = ["toComparative", "toSuperlative", "toAdverb", "toNoun"], Dc = function(e2) {
        const { fromComparative: t2, fromSuperlative: n2 } = e2.methods.two.transform.adjective, r2 = e2.text("normal");
        return e2.has("#Comparative") ? t2(r2, e2.model) : e2.has("#Superlative") ? n2(r2, e2.model) : r2;
      };
      var Tc = { api: function(e2) {
        class Adjectives extends e2 {
          constructor(e3, t2, n2) {
            super(e3, t2, n2), this.viewType = "Adjectives";
          }
          json(e3 = {}) {
            const { toAdverb: t2, toNoun: n2, toSuperlative: r2, toComparative: o2 } = this.methods.two.transform.adjective;
            return e3.normal = true, this.map((a2) => {
              const s2 = a2.toView().json(e3)[0] || {}, i3 = Dc(a2);
              return s2.adjective = { adverb: t2(i3, this.model), noun: n2(i3, this.model), superlative: r2(i3, this.model), comparative: o2(i3, this.model) }, s2;
            }, []);
          }
          adverbs() {
            return this.before("#Adverb+$").concat(this.after("^#Adverb+"));
          }
          conjugate(e3) {
            const { toComparative: t2, toSuperlative: n2, toNoun: r2, toAdverb: o2 } = this.methods.two.transform.adjective;
            return this.getNth(e3).map((e4) => {
              const a2 = Dc(e4);
              return { Adjective: a2, Comparative: t2(a2, this.model), Superlative: n2(a2, this.model), Noun: r2(a2, this.model), Adverb: o2(a2, this.model) };
            }, []);
          }
          toRoot(e3) {
            return this.getNth(e3).map((e4) => e4.replaceWith(Dc(e4)));
          }
        }
        Vc.forEach((e3) => {
          Object.defineProperty(Adjectives.prototype, e3, { configurable: true, writable: true, value: function(t2) {
            const n2 = this.methods.two.transform.adjective[e3];
            return this.getNth(t2).map((e4) => e4.replaceWith(n2(Dc(e4), this.model)));
          } });
        }), e2.prototype.adjectives = function(e3) {
          let t2 = this.match("#Adjective");
          return t2 = t2.getNth(e3), new Adjectives(t2.document, t2.pointer);
        }, e2.prototype.superlatives = function(e3) {
          let t2 = this.match("#Superlative");
          return t2 = t2.getNth(e3), new Adjectives(t2.document, t2.pointer);
        }, e2.prototype.comparatives = function(e3) {
          let t2 = this.match("#Comparative");
          return t2 = t2.getNth(e3), new Adjectives(t2.document, t2.pointer);
        };
      } };
      const zc = function(e2) {
        let t2 = this;
        t2 = (function(e3) {
          let t3 = e3.parentheses();
          return t3 = t3.filter((e4) => e4.wordCount() >= 3 && e4.has("#Verb") && e4.has("#Noun")), e3.splitOn(t3);
        })(t2), t2 = (function(e3) {
          let t3 = e3.quotations();
          return t3 = t3.filter((e4) => e4.wordCount() >= 3 && e4.has("#Verb") && e4.has("#Noun")), e3.splitOn(t3);
        })(t2), t2 = (function(e3) {
          let t3 = e3.match("@hasComma");
          return t3 = t3.filter((e4) => {
            if (1 === e4.growLeft(".").wordCount()) return false;
            if (1 === e4.growRight(". .").wordCount()) return false;
            let t4 = e4.grow(".");
            return t4 = t4.ifNo("@hasComma @hasComma"), t4 = t4.ifNo("@hasComma (and|or) ."), t4 = t4.ifNo("(#City && @hasComma) #Country"), t4 = t4.ifNo("(#WeekDay && @hasComma) #Date"), t4 = t4.ifNo("(#Date+ && @hasComma) #Value"), t4 = t4.ifNo("(#Adjective && @hasComma) #Adjective"), t4.found;
          }), e3.splitAfter(t3);
        })(t2), t2 = t2.splitAfter("(@hasEllipses|@hasSemicolon|@hasDash|@hasColon)"), t2 = t2.splitAfter("^#Pronoun (said|says)"), t2 = t2.splitBefore("(said|says) #ProperNoun$"), t2 = t2.splitBefore(". . if .{4}"), t2 = t2.splitBefore("and while"), t2 = t2.splitBefore("now that"), t2 = t2.splitBefore("ever since"), t2 = t2.splitBefore("(supposing|although)"), t2 = t2.splitBefore("even (while|if|though)"), t2 = t2.splitBefore("(whereas|whose)"), t2 = t2.splitBefore("as (though|if)"), t2 = t2.splitBefore("(til|until)");
        const n2 = t2.match("#Verb .* [but] .* #Verb", 0);
        n2.found && (t2 = t2.splitBefore(n2));
        const r2 = t2.if("if .{2,9} then .").match("then");
        return t2 = t2.splitBefore(r2), "number" == typeof e2 && (t2 = t2.get(e2)), t2;
      }, Bc = { this: "Noun", then: "Pivot" }, _c = [{ match: "[that] #Det #NN", group: 0, chunk: "Pivot" }, { match: "#Past [that]", group: 0, chunk: "Pivot" }, { match: "[so] #Det", group: 0, chunk: "Pivot" }, { match: "#Cop #Adv+? [#Adj]", group: 0, chunk: "Adjective" }, { match: "#Adj and #Adj", chunk: "Adjective" }, { match: "#Adv+ and #Adv #V", chunk: "Verb" }, { match: "#Ger #Adj$", chunk: "Verb" }, { match: "#Ger to #V", chunk: "Verb" }, { match: "#Pres and #Pres", chunk: "Verb" }, { match: "#Adv #Neg", chunk: "Verb" }, { match: "(want|wants|wanted) to #Inf", chunk: "Verb" }, { match: "#V #Refl", chunk: "Verb" }, { match: "#V [to] #Adv? #Inf", group: 0, chunk: "Verb" }, { match: "[#Prep] #Ger", group: 0, chunk: "Verb" }, { match: "#Inf [that] <Noun>", group: 0, chunk: "Verb" }, { match: "#NN of #Det? #NN", chunk: "Noun" }, { match: "#Value+ #Adv? #Adj", chunk: "Noun" }, { match: "the [#Adj] #NN", chunk: "Noun" }, { match: "#Sing in #Det? #Sing", chunk: "Noun" }, { match: "#Plur [in] #Det? #NN", group: 0, chunk: "Pivot" }, { match: "#NN and #Det? #NN", notIf: "(#Poss|#Pron)", chunk: "Noun" }];
      _c.forEach((e2) => {
        e2.match = sc(e2.match), e2.notIf && (e2.notIf = sc(e2.notIf));
      });
      let Sc = null;
      const Mc = function(e2, t2) {
        if ((globalThis.process?.env ?? globalThis.env ?? {}).DEBUG_CHUNKS) {
          const n2 = (e2.normal + "'").padEnd(8);
          console.log(`  | '${n2}  \u2192  \x1B[34m${t2.padEnd(12)}\x1B[0m \x1B[2m -fallback- \x1B[0m`);
        }
        e2.chunk = t2;
      };
      var Kc = { chunks: function(e2) {
        const { docs: t2, world: n2 } = e2;
        !(function(e3) {
          for (let t3 = 0; t3 < e3.length; t3 += 1) for (let n3 = 0; n3 < e3[t3].length; n3 += 1) {
            const r2 = e3[t3][n3];
            true !== Object.hasOwn(Bc, r2.normal) ? r2.tags.has("Verb") ? r2.chunk = "Verb" : r2.tags.has("Noun") || r2.tags.has("Determiner") || r2.tags.has("Value") ? r2.chunk = "Noun" : r2.tags.has("QuestionWord") && (r2.chunk = "Pivot") : r2.chunk = Bc[r2.normal];
          }
        })(t2), (function(e3) {
          for (let t3 = 0; t3 < e3.length; t3 += 1) for (let n3 = 0; n3 < e3[t3].length; n3 += 1) {
            const r2 = e3[t3][n3];
            if (r2.chunk) continue;
            const o2 = e3[t3][n3 + 1], a2 = e3[t3][n3 - 1];
            if (r2.tags.has("Adjective")) {
              if (a2 && a2.tags.has("Copula")) {
                r2.chunk = "Adjective";
                continue;
              }
              if (a2 && a2.tags.has("Determiner")) {
                r2.chunk = "Noun";
                continue;
              }
              if (o2 && o2.tags.has("Noun")) {
                r2.chunk = "Noun";
                continue;
              }
            } else if (r2.tags.has("Adverb") || r2.tags.has("Negative")) {
              if (a2 && a2.tags.has("Adjective")) {
                r2.chunk = "Adjective";
                continue;
              }
              if (a2 && a2.tags.has("Verb")) {
                r2.chunk = "Verb";
                continue;
              }
              if (o2 && o2.tags.has("Adjective")) {
                r2.chunk = "Adjective";
                continue;
              }
              if (o2 && o2.tags.has("Verb")) {
                r2.chunk = "Verb";
                continue;
              }
            }
          }
        })(t2), (function(e3, t3, n3) {
          const { methods: r2 } = n3;
          Sc || (Sc = r2.one.buildNet(_c, n3)), e3.sweep(Sc);
        })(e2, 0, n2), (function(e3) {
          for (let t3 = 0; t3 < e3.length; t3 += 1) for (let n3 = 0; n3 < e3[t3].length; n3 += 1) {
            const r2 = e3[t3][n3];
            void 0 === r2.chunk && (r2.tags.has("Conjunction") || r2.tags.has("Preposition") ? Mc(r2, "Pivot") : r2.tags.has("Adverb") ? Mc(r2, "Verb") : r2.chunk = "Noun");
          }
        })(t2), (function(e3) {
          const t3 = [];
          let n3 = null;
          e3.forEach((e4) => {
            for (let r2 = 0; r2 < e4.length; r2 += 1) {
              const o2 = e4[r2];
              n3 && o2.chunk === n3 ? t3[t3.length - 1].terms.push(o2) : (t3.push({ chunk: o2.chunk, terms: [o2] }), n3 = o2.chunk);
            }
          }), t3.forEach((e4) => {
            if ("Verb" === e4.chunk) {
              const t4 = e4.terms.find((e5) => e5.tags.has("Verb"));
              t4 || e4.terms.forEach((e5) => e5.chunk = null);
            }
          });
        })(t2);
      } }, Lc = { compute: Kc, api: function(e2) {
        class Chunks extends e2 {
          constructor(e3, t2, n2) {
            super(e3, t2, n2), this.viewType = "Chunks";
          }
          isVerb() {
            return this.filter((e3) => e3.has("<Verb>"));
          }
          isNoun() {
            return this.filter((e3) => e3.has("<Noun>"));
          }
          isAdjective() {
            return this.filter((e3) => e3.has("<Adjective>"));
          }
          isPivot() {
            return this.filter((e3) => e3.has("<Pivot>"));
          }
          debug() {
            return this.toView().debug("chunks"), this;
          }
          update(e3) {
            const t2 = new Chunks(this.document, e3);
            return t2._cache = this._cache, t2;
          }
        }
        e2.prototype.chunks = function(e3) {
          let t2 = (function(e4) {
            const t3 = [];
            let n2 = null;
            return e4.clauses().docs.forEach((e5) => {
              e5.forEach((e6) => {
                e6.chunk && e6.chunk === n2 ? t3[t3.length - 1][2] = e6.index[1] + 1 : (n2 = e6.chunk, t3.push([e6.index[0], e6.index[1], e6.index[1] + 1]));
              }), n2 = null;
            }), e4.update(t3);
          })(this);
          return t2 = t2.getNth(e3), new Chunks(this.document, t2.pointer);
        }, e2.prototype.clauses = zc;
      }, hooks: ["chunks"] };
      const qc = /\./g, Wc = /\(/, Jc = /\)/, Uc = function(e2, t2) {
        for (; t2 < e2.length; t2 += 1) if (e2[t2].post && Jc.test(e2[t2].post)) {
          let [, n2] = e2[t2].index;
          return n2 || (n2 = 0), n2;
        }
        return null;
      }, Rc = /'s$/, Qc = { '"': '"', "\uFF02": "\uFF02", "'": "'", "\u201C": "\u201D", "\u2018": "\u2019", "\u201F": "\u201D", "\u201B": "\u2019", "\u201E": "\u201D", "\u2E42": "\u201D", "\u201A": "\u2019", "\xAB": "\xBB", "\u2039": "\u203A", "\u2035": "\u2032", "\u2036": "\u2033", "\u2037": "\u2034", "\u301D": "\u301E", "`": "\xB4", "\u301F": "\u301E" }, Zc = RegExp("[" + Object.keys(Qc).join("") + "]"), Yc = RegExp("[" + Object.values(Qc).join("") + "]"), Xc = function(e2, t2) {
        const n2 = e2[t2].pre.match(Zc)[0] || "";
        if (!n2 || !Qc[n2]) return null;
        const r2 = Qc[n2];
        for (; t2 < e2.length; t2 += 1) if (e2[t2].post && e2[t2].post.match(r2)) return t2;
        return null;
      }, eh = function(e2) {
        let t2 = this.splitAfter("@hasComma");
        return t2 = t2.match("#PhoneNumber+"), t2 = t2.getNth(e2), t2;
      }, th = function(e2) {
        let t2 = this.match("#Address+");
        return t2 = t2.getNth(e2), t2;
      }, nh = [["hyphenated", "@hasHyphen ."], ["hashTags", "#HashTag"], ["emails", "#Email"], ["emoji", "#Emoji"], ["emoticons", "#Emoticon"], ["atMentions", "#AtMention"], ["urls", "#Url"], ["conjunctions", "#Conjunction"], ["prepositions", "#Preposition"], ["abbreviations", "#Abbreviation"], ["honorifics", "#Honorific"]], rh = [["emojis", "emoji"], ["atmentions", "atMentions"]], oh = /\//;
      var ah = { api: function(e2) {
        !(function(e3) {
          class Acronyms extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "Acronyms";
            }
            strip() {
              return this.docs.forEach((e4) => {
                e4.forEach((e5) => {
                  e5.text = e5.text.replace(qc, ""), e5.normal = e5.normal.replace(qc, "");
                });
              }), this;
            }
            addPeriods() {
              return this.docs.forEach((e4) => {
                e4.forEach((e5) => {
                  e5.text = e5.text.replace(qc, ""), e5.normal = e5.normal.replace(qc, ""), e5.text = e5.text.split("").join(".") + ".", e5.normal = e5.normal.split("").join(".") + ".";
                });
              }), this;
            }
          }
          e3.prototype.acronyms = function(e4) {
            let t2 = this.match("#Acronym");
            return t2 = t2.getNth(e4), new Acronyms(t2.document, t2.pointer);
          };
        })(e2), (function(e3) {
          class Parentheses extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "Possessives";
            }
            strip() {
              return (function(e4) {
                return e4.docs.forEach((e5) => {
                  e5[0].pre = e5[0].pre.replace(Wc, "");
                  const t2 = e5[e5.length - 1];
                  t2.post = t2.post.replace(Jc, "");
                }), e4;
              })(this);
            }
          }
          e3.prototype.parentheses = function(e4) {
            let t2 = (function(e5) {
              const t3 = [];
              return e5.docs.forEach((e6) => {
                for (let n2 = 0; n2 < e6.length; n2 += 1) {
                  const r2 = e6[n2];
                  if (r2.pre && Wc.test(r2.pre)) {
                    const r3 = Uc(e6, n2);
                    if (null !== r3) {
                      const [o2, a2] = e6[n2].index;
                      t3.push([o2, a2, r3 + 1, e6[n2].id]), n2 = r3;
                    }
                  }
                }
              }), e5.update(t3);
            })(this);
            return t2 = t2.getNth(e4), new Parentheses(t2.document, t2.pointer);
          };
        })(e2), (function(e3) {
          class Possessives extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "Possessives";
            }
            strip() {
              return this.docs.forEach((e4) => {
                e4.forEach((e5) => {
                  e5.text = e5.text.replace(Rc, ""), e5.normal = e5.normal.replace(Rc, "");
                });
              }), this;
            }
          }
          e3.prototype.possessives = function(e4) {
            let t2 = (function(e5) {
              let t3 = e5.match("#Possessive+");
              return t3.has("#Person") && (t3 = t3.growLeft("#Person+")), t3.has("#Place") && (t3 = t3.growLeft("#Place+")), t3.has("#Organization") && (t3 = t3.growLeft("#Organization+")), t3;
            })(this);
            return t2 = t2.getNth(e4), new Possessives(t2.document, t2.pointer);
          };
        })(e2), (function(e3) {
          class Quotations extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "Possessives";
            }
            strip() {
              return (function(e4) {
                e4.docs.forEach((e5) => {
                  e5[0].pre = e5[0].pre.replace(Zc, "");
                  const t2 = e5[e5.length - 1];
                  t2.post = t2.post.replace(Yc, "");
                });
              })(this);
            }
          }
          e3.prototype.quotations = function(e4) {
            let t2 = (function(e5) {
              const t3 = [];
              return e5.docs.forEach((e6) => {
                for (let n2 = 0; n2 < e6.length; n2 += 1) {
                  const r2 = e6[n2];
                  if (r2.pre && Zc.test(r2.pre)) {
                    const r3 = Xc(e6, n2);
                    if (null !== r3) {
                      const [o2, a2] = e6[n2].index;
                      t3.push([o2, a2, r3 + 1, e6[n2].id]), n2 = r3;
                    }
                  }
                }
              }), e5.update(t3);
            })(this);
            return t2 = t2.getNth(e4), new Quotations(t2.document, t2.pointer);
          };
        })(e2), (function(e3) {
          nh.forEach((t2) => {
            e3.prototype[t2[0]] = function(e4) {
              const n2 = this.match(t2[1]);
              return "number" == typeof e4 ? n2.get(e4) : n2;
            };
          }), e3.prototype.phoneNumbers = eh, e3.prototype.addresses = th, rh.forEach((t2) => {
            e3.prototype[t2[0]] = e3.prototype[t2[1]];
          });
        })(e2), (function(e3) {
          class Slashes extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "Slashes";
            }
            split() {
              return this.map((e4) => {
                const t2 = e4.text().split(oh);
                return (e4 = e4.replaceWith(t2.join(" "))).growRight("(" + t2.join("|") + ")+");
              });
            }
          }
          e3.prototype.slashes = function(e4) {
            let t2 = this.match("#SlashedTerm");
            return t2 = t2.getNth(e4), new Slashes(t2.document, t2.pointer);
          };
        })(e2);
      } };
      const sh = function(e2, t2) {
        e2.docs.forEach((e3) => {
          e3.forEach(t2);
        });
      };
      var ih = { case: (e2) => {
        sh(e2, (e3) => {
          e3.text = e3.text.toLowerCase();
        });
      }, unicode: (e2) => {
        const t2 = e2.world, n2 = t2.methods.one.killUnicode;
        sh(e2, (e3) => e3.text = n2(e3.text, t2));
      }, whitespace: (e2) => {
        sh(e2, (e3) => {
          e3.post = e3.post.replace(/\s+/g, " "), e3.post = e3.post.replace(/\s([.,?!:;])/g, "$1"), e3.pre = e3.pre.replace(/\s+/g, "");
        });
      }, punctuation: (e2) => {
        sh(e2, (e3) => {
          e3.post = e3.post.replace(/[–—-]/g, " "), e3.post = e3.post.replace(/[,:;]/g, ""), e3.post = e3.post.replace(/\.{2,}/g, ""), e3.post = e3.post.replace(/\?{2,}/g, "?"), e3.post = e3.post.replace(/!{2,}/g, "!"), e3.post = e3.post.replace(/\?!+/g, "?");
        });
        const t2 = e2.docs, n2 = t2[t2.length - 1];
        if (n2 && n2.length > 0) {
          const e3 = n2[n2.length - 1];
          e3.post = e3.post.replace(/ /g, "");
        }
      }, contractions: (e2) => {
        e2.contractions().expand();
      }, acronyms: (e2) => {
        e2.acronyms().strip();
      }, parentheses: (e2) => {
        e2.parentheses().strip();
      }, possessives: (e2) => {
        e2.possessives().strip();
      }, quotations: (e2) => {
        e2.quotations().strip();
      }, emoji: (e2) => {
        e2.emojis().remove();
      }, honorifics: (e2) => {
        e2.match("#Honorific+ #Person").honorifics().remove();
      }, adverbs: (e2) => {
        e2.adverbs().remove();
      }, nouns: (e2) => {
        e2.nouns().toSingular();
      }, verbs: (e2) => {
        e2.verbs().toInfinitive();
      }, numbers: (e2) => {
        e2.numbers().toNumber();
      }, debullet: (e2) => {
        const t2 = /^\s*([-–—*•])\s*$/;
        return e2.docs.forEach((e3) => {
          t2.test(e3[0].pre) && (e3[0].pre = e3[0].pre.replace(t2, ""));
        }), e2;
      } };
      const lh = (e2) => e2.split("|").reduce((e3, t2) => (e3[t2] = true, e3), {}), uh = "unicode|punctuation|whitespace|acronyms", ch = "|case|contractions|parentheses|quotations|emoji|honorifics|debullet", hh = { light: lh(uh), medium: lh(uh + ch), heavy: lh(uh + ch + "|possessives|adverbs|nouns|verbs") };
      var dh = { api: function(e2) {
        e2.prototype.normalize = function(e3 = "light") {
          return "string" == typeof e3 && (e3 = hh[e3]), Object.keys(e3).forEach((t2) => {
            Object.hasOwn(ih, t2) && ih[t2](this, e3[t2]);
          }), this;
        };
      } };
      const mh = ["after", "although", "as if", "as long as", "as", "because", "before", "even if", "even though", "ever since", "if", "in order that", "provided that", "since", "so that", "than", "that", "though", "unless", "until", "what", "whatever", "when", "whenever", "where", "whereas", "wherever", "whether", "which", "whichever", "who", "whoever", "whom", "whomever", "whose"], ph = function(e2) {
        if (e2.before("#Preposition$").found) return true;
        if (!e2.before().found) return false;
        for (let t2 = 0; t2 < mh.length; t2 += 1) if (e2.has(mh[t2])) return true;
        return false;
      }, fh = function(e2, t2) {
        if (e2.has("#Plural")) return true;
        if (e2.has("#Noun and #Noun")) return true;
        if (e2.has("(we|they)")) return true;
        if (true === t2.has("(#Pronoun|#Place|#Value|#Person|#Uncountable|#Month|#WeekDay|#Holiday|#Possessive)")) return false;
        if (e2.has("#Singular")) return false;
        const n2 = t2.text("normal");
        return n2.length > 3 && n2.endsWith("s") && !n2.endsWith("ss");
      }, gh = function(e2) {
        const t2 = (function(e3) {
          let t3 = e3.clone();
          return t3 = t3.match("#Noun+"), t3 = t3.remove("(#Adjective|#Preposition|#Determiner|#Value)"), t3 = t3.not("#Possessive"), t3 = t3.first(), t3.found ? t3 : e3;
        })(e2);
        return { determiner: e2.match("#Determiner").eq(0), adjectives: e2.match("#Adjective"), number: e2.values(), isPlural: fh(e2, t2), isSubordinate: ph(e2), root: t2 };
      }, bh = (e2) => e2.text(), vh = (e2) => e2.json({ terms: false, normal: true }).map((e3) => e3.normal), wh = function(e2) {
        if (!e2.found) return null;
        const t2 = e2.values(0);
        return t2.found ? (t2.parse()[0] || {}).num : null;
      }, yh = function(e2) {
        return !e2.has("^(#Uncountable|#ProperNoun|#Place|#Pronoun|#Acronym)+$");
      }, Ph = { tags: true }, kh = { tags: true };
      var Nh = { api: function(e2) {
        class Nouns extends e2 {
          constructor(e3, t2, n2) {
            super(e3, t2, n2), this.viewType = "Nouns";
          }
          parse(e3) {
            return this.getNth(e3).map(gh);
          }
          json(e3) {
            const t2 = "object" == typeof e3 ? e3 : {};
            return this.getNth(e3).map((e4) => {
              const n2 = e4.toView().json(t2)[0] || {};
              return t2 && false !== t2.noun && (n2.noun = (function(e5) {
                const t3 = gh(e5);
                return { root: bh(t3.root), number: wh(t3.number), determiner: bh(t3.determiner), adjectives: vh(t3.adjectives), isPlural: t3.isPlural, isSubordinate: t3.isSubordinate };
              })(e4)), n2;
            }, []);
          }
          conjugate(e3) {
            const t2 = this.world.methods.two.transform.noun;
            return this.getNth(e3).map((e4) => {
              const n2 = gh(e4), r2 = n2.root.compute("root").text("root"), o2 = { Singular: r2 };
              return yh(n2.root) && (o2.Plural = t2.toPlural(r2, this.model)), o2.Singular === o2.Plural && delete o2.Plural, o2;
            }, []);
          }
          isPlural(e3) {
            const t2 = this.filter((e4) => gh(e4).isPlural);
            return t2.getNth(e3);
          }
          isSingular(e3) {
            const t2 = this.filter((e4) => !gh(e4).isPlural);
            return t2.getNth(e3);
          }
          adjectives(e3) {
            let t2 = this.update([]);
            return this.forEach((e4) => {
              const n2 = gh(e4).adjectives;
              n2.found && (t2 = t2.concat(n2));
            }), t2.getNth(e3);
          }
          toPlural(e3) {
            return this.getNth(e3).map((e4) => (function(e5, t2) {
              if (true === t2.isPlural) return e5;
              if (t2.root.has("#Possessive") && (t2.root = t2.root.possessives().strip()), !yh(t2.root)) return e5;
              const { methods: n2, model: r2 } = e5.world, { toPlural: o2 } = n2.two.transform.noun, a2 = o2(t2.root.text({ keepPunct: false }), r2);
              e5.match(t2.root).replaceWith(a2, Ph).tag("Plural", "toPlural"), t2.determiner.has("(a|an)") && e5.remove(t2.determiner);
              const s2 = t2.root.after("not? #Adverb+? [#Copula]", 0);
              return s2.found && (s2.has("is") ? e5.replace(s2, "are") : s2.has("was") && e5.replace(s2, "were")), e5;
            })(e4, gh(e4)));
          }
          toSingular(e3) {
            return this.getNth(e3).map((e4) => (function(e5, t2) {
              if (false === t2.isPlural) return e5;
              const { methods: n2, model: r2 } = e5.world, { toSingular: o2 } = n2.two.transform.noun, a2 = o2(t2.root.text("normal"), r2), s2 = (t2.root.docs[0] || []).map((e6) => e6.text), i3 = e5.replace(t2.root, a2, kh).tag("Singular", "toPlural").docs[0] || [];
              return i3.length === s2.length && i3.forEach((e6, t3) => {
                var n3, r3;
                e6.text = (n3 = s2[t3], r3 = e6.text, n3.length > 1 && n3 === n3.toUpperCase() && n3 !== n3.toLowerCase() ? r3.toUpperCase() : /^\p{Lu}/u.test(n3) ? r3.charAt(0).toUpperCase() + r3.slice(1) : r3);
              }), e5;
            })(e4, gh(e4)));
          }
          update(e3) {
            const t2 = new Nouns(this.document, e3);
            return t2._cache = this._cache, t2;
          }
        }
        e2.prototype.nouns = function(e3) {
          let t2 = (function(e4) {
            let t3 = e4.clauses().match("<Noun>"), n2 = t3.match("@hasComma");
            return n2 = n2.not("#Place"), n2.found && (t3 = t3.splitAfter(n2)), t3 = t3.splitOn("#Expression"), t3 = t3.splitOn("(he|she|we|you|they|i)"), t3 = t3.splitOn("(#Noun|#Adjective) [(he|him|she|it)]", 0), t3 = t3.splitOn("[(he|him|she|it)] (#Determiner|#Value)", 0), t3 = t3.splitBefore("#Noun [(the|a|an)] #Adjective? #Noun", 0), t3 = t3.splitOn("[(here|there)] #Noun", 0), t3 = t3.splitOn("[#Noun] (here|there)", 0), t3 = t3.splitBefore("(our|my|their|your)"), t3 = t3.splitOn("#Noun [#Determiner]", 0), t3 = t3.if("#Noun"), t3;
          })(this);
          return t2 = t2.getNth(e3), new Nouns(this.document, t2.pointer);
        };
      } }, Ah = { ones: { zeroth: 0, first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 }, teens: { tenth: 10, eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18, nineteenth: 19, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 }, tens: { twentieth: 20, thirtieth: 30, fortieth: 40, fourtieth: 40, fiftieth: 50, sixtieth: 60, seventieth: 70, eightieth: 80, ninetieth: 90, twenty: 20, thirty: 30, forty: 40, fourty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 }, multiples: { hundredth: 100, thousandth: 1e3, millionth: 1e6, billionth: 1e9, trillionth: 1e12, quadrillionth: 1e15, quintillionth: 1e18, sextillionth: 1e21, septillionth: 1e24, hundred: 100, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12, quadrillion: 1e15, quintillion: 1e18, sextillion: 1e21, septillion: 1e24, grand: 1e3 } };
      const $h = (e2, t2) => {
        if (Object.hasOwn(Ah.ones, e2)) {
          if (t2.ones || t2.teens) return false;
        } else if (Object.hasOwn(Ah.teens, e2)) {
          if (t2.ones || t2.teens || t2.tens) return false;
        } else if (Object.hasOwn(Ah.tens, e2) && (t2.ones || t2.teens || t2.tens)) return false;
        return true;
      }, jh = function(e2) {
        let t2 = "0.";
        for (let n2 = 0; n2 < e2.length; n2++) {
          const r2 = e2[n2];
          if (true === Object.hasOwn(Ah.ones, r2)) t2 += Ah.ones[r2];
          else if (true === Object.hasOwn(Ah.teens, r2)) t2 += Ah.teens[r2];
          else if (true === Object.hasOwn(Ah.tens, r2)) t2 += Ah.tens[r2];
          else {
            if (true !== /^[0-9]$/.test(r2)) return 0;
            t2 += r2;
          }
        }
        return parseFloat(t2);
      }, Ch = (e2) => (e2 = (e2 = (e2 = (e2 = (e2 = (e2 = (e2 = e2.replace(/1st$/, "1")).replace(/2nd$/, "2")).replace(/3rd$/, "3")).replace(/([4567890])r?th$/, "$1")).replace(/^[$€¥£¢]/, "")).replace(/[%$€¥£¢]$/, "")).replace(/,/g, "")).replace(/([0-9])([a-z\u00C0-\u00FF]{1,2})$/, "$1"), xh = /^([0-9,. ]+)\/([0-9,. ]+)$/, Gh = { "a few": 3, "a couple": 2, "a dozen": 12, "two dozen": 24, zero: 0 }, Hh = (e2) => Object.keys(e2).reduce((t2, n2) => t2 + e2[n2], 0), Oh = function(e2) {
        if (true === Object.hasOwn(Gh, e2)) return Gh[e2];
        if ("a" === e2 || "an" === e2) return 1;
        const t2 = ((e3) => {
          const t3 = [{ reg: /^(minus|negative)[\s-]/i, mult: -1 }, { reg: /^(a\s)?half[\s-](of\s)?/i, mult: 0.5 }];
          for (let n3 = 0; n3 < t3.length; n3++) if (true === t3[n3].reg.test(e3)) return { amount: t3[n3].mult, str: e3.replace(t3[n3].reg, "") };
          return { amount: 1, str: e3 };
        })(e2);
        let n2 = null, r2 = {}, o2 = 0, a2 = false;
        const s2 = (e2 = t2.str).split(/[ -]/);
        for (let e3 = 0; e3 < s2.length; e3++) {
          let i3 = s2[e3];
          if (i3 = Ch(i3), !i3 || "and" === i3) continue;
          if ("-" === i3 || "negative" === i3) {
            a2 = true;
            continue;
          }
          if ("-" === i3.charAt(0) && (a2 = true, i3 = i3.substring(1)), "point" === i3) return o2 += Hh(r2), o2 += jh(s2.slice(e3 + 1, s2.length)), o2 *= t2.amount, o2;
          const l2 = i3.match(xh);
          if (l2) {
            const e4 = parseFloat(l2[1].replace(/[, ]/g, "")), t3 = parseFloat(l2[2].replace(/[, ]/g, ""));
            t3 && (o2 += e4 / t3 || 0);
            continue;
          }
          if (Object.hasOwn(Ah.tens, i3) && r2.ones && 1 === Object.keys(r2).length && (o2 = 100 * r2.ones, r2 = {}), false === $h(i3, r2)) return null;
          if (/^[0-9.]+$/.test(i3)) r2.ones = parseFloat(i3);
          else if (true === Object.hasOwn(Ah.ones, i3)) r2.ones = Ah.ones[i3];
          else if (true === Object.hasOwn(Ah.teens, i3)) r2.teens = Ah.teens[i3];
          else if (true === Object.hasOwn(Ah.tens, i3)) r2.tens = Ah.tens[i3];
          else if (true === Object.hasOwn(Ah.multiples, i3)) {
            let t3 = Ah.multiples[i3];
            if (t3 === n2) return null;
            if (100 === t3 && void 0 !== s2[e3 + 1]) {
              const n3 = s2[e3 + 1];
              Ah.multiples[n3] && (t3 *= Ah.multiples[n3], e3 += 1);
            }
            null === n2 || t3 < n2 ? (o2 += (Hh(r2) || 1) * t3, n2 = t3, r2 = {}) : (o2 += Hh(r2), n2 = t3, o2 = (o2 || 1) * t3, r2 = {});
          }
        }
        return o2 += Hh(r2), o2 *= t2.amount, o2 *= a2 ? -1 : 1, 0 === o2 && 0 === Object.keys(r2).length ? null : o2;
      }, Eh = /s$/, Ih = function(e2) {
        const t2 = e2.text("reduced");
        return Oh(t2);
      }, Fh = { half: 2, halve: 2, quarter: 4 }, Vh = function(e2) {
        const t2 = (function(e3) {
          const t3 = e3.text("reduced");
          return Object.hasOwn(Fh, t3) ? { numerator: 1, denominator: Fh[t3] } : null;
        })(e2 = e2.clone()) || (function(e3) {
          const t3 = e3.text("reduced").match(/^([-+]?[0-9]+)\/([-+]?[0-9]+)(st|nd|rd|th)?s?$/);
          return t3 && t3[1] && t3[0] ? { numerator: Number(t3[1]), denominator: Number(t3[2]) } : null;
        })(e2) || (function(e3) {
          const t3 = e3.match("[<num>#Value+] out of every? [<den>#Value+]");
          if (true !== t3.found) return null;
          let { num: n2, den: r2 } = t3.groups();
          return n2 && r2 ? (n2 = Ih(n2), r2 = Ih(r2), n2 && r2 && "number" == typeof n2 && "number" == typeof r2 ? { numerator: n2, denominator: r2 } : null) : null;
        })(e2) || ((e3) => {
          if (!e3.has("^(a|one) #Cardinal+ #Ordinal$")) return null;
          const t3 = Ih(e3.terms().slice(1));
          return "number" == typeof t3 && t3 > 0 ? { numerator: 1, denominator: t3 } : null;
        })(e2) || (function(e3) {
          const t3 = e3.match("[<num>(#Cardinal|a)+] [<den>#Fraction+]");
          if (true !== t3.found) return null;
          let { num: n2, den: r2 } = t3.groups();
          n2 = n2.has("a") ? 1 : Ih(n2);
          let o2 = r2.text("reduced");
          return Eh.test(o2) && (o2 = o2.replace(Eh, ""), r2 = r2.replaceWith(o2)), r2 = Object.hasOwn(Fh, o2) ? Fh[o2] : Ih(r2), "number" == typeof n2 && "number" == typeof r2 ? { numerator: n2, denominator: r2 } : null;
        })(e2) || (function(e3) {
          const t3 = e3.match("^#Ordinal$");
          return true !== t3.found ? null : e3.lookAhead("^of .") ? { numerator: 1, denominator: Ih(t3) } : null;
        })(e2) || null;
        return null !== t2 && t2.numerator && t2.denominator && (t2.decimal = t2.numerator / t2.denominator, t2.decimal = ((e3) => {
          const t3 = Math.round(1e3 * e3) / 1e3;
          return 0 === t3 && 0 !== e3 ? e3 : t3;
        })(t2.decimal)), t2;
      }, Dh = function(e2) {
        if (e2 < 1e6) return String(e2);
        let t2;
        return t2 = "number" == typeof e2 ? e2.toFixed(0) : e2, -1 === t2.indexOf("e+") ? t2 : t2.replace(".", "").split("e+").reduce(function(e3, t3) {
          return e3 + Array(t3 - e3.length + 2).join(0);
        });
      }, Th = [["ninety", 90], ["eighty", 80], ["seventy", 70], ["sixty", 60], ["fifty", 50], ["forty", 40], ["thirty", 30], ["twenty", 20]], zh = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"], Bh = [[1e24, "septillion"], [1e20, "hundred sextillion"], [1e21, "sextillion"], [1e20, "hundred quintillion"], [1e18, "quintillion"], [1e17, "hundred quadrillion"], [1e15, "quadrillion"], [1e14, "hundred trillion"], [1e12, "trillion"], [1e11, "hundred billion"], [1e9, "billion"], [1e8, "hundred million"], [1e6, "million"], [1e5, "hundred thousand"], [1e3, "thousand"], [100, "hundred"], [1, "one"]], _h = function(e2) {
        const t2 = [];
        if (e2 > 100) return t2;
        for (let n2 = 0; n2 < Th.length; n2++) e2 >= Th[n2][1] && (e2 -= Th[n2][1], t2.push(Th[n2][0]));
        return zh[e2] && t2.push(zh[e2]), t2;
      }, Sh = function(e2) {
        let t2 = e2.num;
        if (0 === t2 || "0" === t2) return "zero";
        t2 > 1e21 && (t2 = Dh(t2));
        let n2 = [];
        t2 < 0 && (n2.push("minus"), t2 = Math.abs(t2));
        const r2 = (function(e3) {
          let t3 = e3;
          const n3 = [];
          return Bh.forEach((r3) => {
            if (e3 >= r3[0]) {
              const e4 = Math.floor(t3 / r3[0]);
              t3 -= e4 * r3[0], e4 && n3.push({ unit: r3[1], count: e4 });
            }
          }), n3;
        })(t2);
        for (let e3 = 0; e3 < r2.length; e3++) {
          let t3 = r2[e3].unit;
          "one" === t3 && (t3 = "", n2.length > 1 && n2.push("and")), n2 = n2.concat(_h(r2[e3].count)), n2.push(t3);
        }
        return n2 = n2.concat(((e3) => {
          const t3 = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"], n3 = [], r3 = Dh(e3).match(/\.([0-9]+)/);
          if (!r3 || !r3[0]) return n3;
          n3.push("point");
          const o2 = r3[0].split("");
          for (let e4 = 0; e4 < o2.length; e4++) n3.push(t3[o2[e4]]);
          return n3;
        })(t2)), n2 = n2.filter((e3) => e3), 0 === n2.length && (n2[0] = ""), n2.join(" ");
      }, Mh = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth", twenty: "twentieth", thirty: "thirtieth", forty: "fortieth", fourty: "fourtieth", fifty: "fiftieth", sixty: "sixtieth", seventy: "seventieth", eighty: "eightieth", ninety: "ninetieth" }, Kh = (e2) => {
        const t2 = Sh(e2).split(" "), n2 = t2[t2.length - 1];
        return Object.hasOwn(Mh, n2) ? t2[t2.length - 1] = Mh[n2] : t2[t2.length - 1] = n2.replace(/y$/, "i") + "th", t2.join(" ");
      }, Lh = function(e2) {
        if (!e2.numerator || !e2.denominator) return "";
        const t2 = Sh({ num: e2.numerator });
        let n2 = Kh({ num: e2.denominator });
        return 2 === e2.denominator && (n2 = "half"), t2 && n2 ? (1 !== e2.numerator && (n2 += "s"), `${t2} ${n2}`) : "";
      }, qh = "twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|fourty", Wh = function(e2) {
        let t2 = e2.match("#Value+");
        if (t2.has("#NumericValue #NumericValue") && (t2.has("#Value @hasComma #Value") ? t2.splitAfter("@hasComma") : t2.has("#NumericValue #Fraction") ? t2.splitAfter("#NumericValue #Fraction") : t2 = t2.splitAfter("#NumericValue")), t2.has("#Value #Value #Value") && !t2.has("#Multiple") && t2.has("(" + qh + ") #Cardinal #Cardinal") && (t2 = t2.splitAfter("(" + qh + ") #Cardinal")), t2.has("#Value #Value")) {
          t2.has("#NumericValue #NumericValue") && (t2 = t2.splitOn("#Year")), t2.has("(" + qh + ") (eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)") && (t2 = t2.splitAfter("(" + qh + ")"));
          const e3 = t2.match("#Cardinal #Cardinal");
          if (e3.found && !t2.has("(point|decimal|#Fraction)") && !e3.has("#Cardinal (#Multiple|point|decimal)")) {
            const n2 = t2.has(`(one|two|three|four|five|six|seven|eight|nine) (${qh})`), r2 = e3.has("(" + qh + ") #Cardinal"), o2 = e3.has("#Multiple #Value");
            n2 || r2 || o2 || e3.terms().forEach((e4) => {
              t2 = t2.splitOn(e4);
            });
          }
          t2.match("#Ordinal #Ordinal").match("#TextValue").found && !t2.has("#Multiple") && (t2.has("(" + qh + ") #Ordinal") || (t2 = t2.splitAfter("#Ordinal"))), t2.has("#Time") && (t2 = t2.splitOn("#Time")), t2 = t2.splitBefore("#Ordinal [#Cardinal]", 0), t2.has("#TextValue #NumericValue") && !t2.has("(" + qh + "|#Multiple)") && (t2 = t2.splitBefore("#TextValue #NumericValue"));
        }
        return t2 = t2.splitAfter("#NumberRange"), t2 = t2.splitBefore("#Year"), t2;
      }, Jh = function(e2) {
        if ("string" == typeof e2) return { num: Oh(e2) };
        let t2 = e2.text("reduced");
        const n2 = e2.growRight("#Unit").match("#Unit$").text("machine"), r2 = /[0-9],[0-9]/.test(e2.text("text"));
        if (1 === e2.terms().length && !e2.has("#Multiple")) {
          const o3 = (function(e3, t3) {
            const n3 = (e3 = e3.replace(/,/g, "")).split(/([0-9.,]*)/);
            let [r3, o4] = n3, a3 = n3.slice(2).join("");
            return "" !== o4 && t3.length < 2 ? (o4 = Number(o4 || e3), "number" != typeof o4 && (o4 = null), a3 || (a3 = ""), "st" !== a3 && "nd" !== a3 && "rd" !== a3 && "th" !== a3 || (a3 = ""), { prefix: r3 || "", num: o4, suffix: a3 }) : null;
          })(t2, e2);
          if (null !== o3) return o3.hasComma = r2, o3.unit = n2, o3;
        }
        let o2 = e2.match("#Fraction{2,}$");
        o2 = false === o2.found ? e2.match("^#Fraction$") : o2;
        let a2 = null;
        o2.found && (o2.has("#Value and #Value #Fraction") && (o2 = o2.match("and #Value #Fraction")), a2 = Vh(o2), t2 = (e2 = (e2 = e2.not(o2)).not("and$")).text("reduced"));
        let s2 = 0;
        return t2 && (s2 = Oh(t2) || 0), a2 && a2.decimal && (s2 += a2.decimal), { hasComma: r2, prefix: "", num: s2, suffix: "", isOrdinal: e2.has("#Ordinal"), isText: e2.has("#TextValue"), isFraction: e2.has("#Fraction"), isMoney: e2.has("#Money"), unit: n2 };
      }, Uh = { "\xA2": "cents", $: "dollars", "\xA3": "pounds", "\xA5": "yen", "\u20AC": "euros", "\u20A1": "col\xF3n", "\u0E3F": "baht", "\u20AD": "kip", "\u20A9": "won", "\u20B9": "rupees", "\u20BD": "ruble", "\u20BA": "liras" }, Rh = { "%": "percent", "\xB0": "degrees" }, Qh = function(e2) {
        const t2 = { suffix: "", prefix: e2.prefix };
        return Object.hasOwn(Uh, e2.prefix) && (t2.suffix += " " + Uh[e2.prefix], t2.prefix = ""), Object.hasOwn(Rh, e2.suffix) && (t2.suffix += " " + Rh[e2.suffix]), t2.suffix && 1 === e2.num && (t2.suffix = t2.suffix.replace(/s$/, "")), !t2.suffix && e2.suffix && (t2.suffix += " " + e2.suffix), t2;
      }, Zh = function(e2, t2) {
        if ("TextOrdinal" === t2) {
          const { prefix: t3, suffix: n3 } = Qh(e2);
          return t3 + Kh(e2) + n3;
        }
        if ("Ordinal" === t2) return e2.prefix + (function(e3) {
          const t3 = e3.num;
          if (!t3 && 0 !== t3) return null;
          const n3 = t3 % 100;
          if (n3 > 10 && n3 < 20) return String(t3) + "th";
          const r2 = { 0: "th", 1: "st", 2: "nd", 3: "rd" };
          let o2 = Dh(t3);
          const a2 = o2.slice(o2.length - 1, o2.length);
          return o2 += r2[a2] ? r2[a2] : "th", o2;
        })(e2) + e2.suffix;
        if ("TextCardinal" === t2) {
          const { prefix: t3, suffix: n3 } = Qh(e2);
          return t3 + Sh(e2) + n3;
        }
        let n2 = e2.num;
        return e2.hasComma && (n2 = n2.toLocaleString()), e2.prefix + String(n2) + e2.suffix;
      }, Yh = (e2, t2, n2, r2, o2) => {
        const a2 = e2.map((e3) => {
          if (r2(e3)) return e3;
          const t3 = Jh(e3);
          if (null === t3.num) return e3;
          const a3 = Zh(t3, o2(e3));
          return e3.replaceWith(a3, { tags: true }), e3.tag(n2), e3;
        });
        return new t2(a2.document, a2.pointer);
      };
      var Xh = [["$", "dollar"], ["\u20AC", "EUR"], ["\xA3", "GBP"], ["\xA5", "JPY/YEN"], ["\u20B9", "INR"], ["\u20A9", "KRW"], ["\u20BD", "RUB"], ["\u20BA", "TRY"], ["\u0E3F", "THB"], ["\u20AA", "ILS"], ["\u20AB", "VND"], ["\u20B4", "UAH"], ["\u20A6", "NGN"], ["\u20B1", "PHP"], ["\u20B2", "PYG"], ["\u20A1", "CRC"], ["\uFDFC", "SAR"], ["\u20AE", "MNT"], ["\u20AD", "LAK"], ["\u20B8", "KZT"]];
      const ed = function(e2) {
        let t2 = (e2 = e2.clone()).match("#Currency").nouns().toSingular().text("normal");
        const n2 = e2.match("#Money").numbers().get()[0];
        if (!t2) {
          const n3 = e2.text(), r2 = Xh.find(([e3]) => n3.includes(e3));
          r2 && (t2 = r2[1]);
        }
        return { currency: t2, num: n2 };
      };
      var td2 = { api: function(e2) {
        (function(e3) {
          class Fractions extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "Fractions";
            }
            parse(e4) {
              return this.getNth(e4).map(Vh);
            }
            get(e4) {
              return this.getNth(e4).map(Vh);
            }
            json(e4) {
              return this.getNth(e4).map((t2) => {
                const n2 = t2.toView().json(e4)[0], r2 = Vh(t2);
                return n2.fraction = r2, n2;
              }, []);
            }
            toDecimal(e4) {
              return this.getNth(e4).forEach((e5) => {
                const { decimal: t2 } = Vh(e5);
                (e5 = e5.replaceWith(String(t2), true)).tag("NumericValue"), e5.unTag("Fraction");
              }), this;
            }
            toFraction(e4) {
              return this.getNth(e4).forEach((e5) => {
                const t2 = Vh(e5);
                if (t2 && "number" == typeof t2.numerator && "number" == typeof t2.denominator) {
                  const n2 = `${t2.numerator}/${t2.denominator}`;
                  this.replace(e5, n2);
                }
              }), this;
            }
            toOrdinal(e4) {
              return this.getNth(e4).forEach((e5) => {
                const t2 = Vh(e5);
                let n2 = Lh(t2);
                e5.after("^#Noun").found && (n2 += " of"), e5.replaceWith(n2);
              }), this;
            }
            toCardinal(e4) {
              return this.getNth(e4).forEach((e5) => {
                const t2 = (n2 = Vh(e5)).numerator && n2.denominator ? `${Sh({ num: n2.numerator })} out of ${Sh({ num: n2.denominator })}` : "";
                var n2;
                e5.replaceWith(t2);
              }), this;
            }
            toText(e4) {
              return this.getNth(e4).forEach((e5) => {
                const t2 = Vh(e5), n2 = Lh(t2);
                n2 && e5.replaceWith(n2);
              }), this;
            }
            toPercentage(e4) {
              return this.getNth(e4).forEach((e5) => {
                const { decimal: t2 } = Vh(e5);
                let n2 = 100 * t2;
                n2 = Math.round(100 * n2) / 100, e5.replaceWith(`${n2}%`);
              }), this;
            }
          }
          e3.prototype.fractions = function(e4) {
            let t2 = (function(e5) {
              let t3 = e5.match("#Fraction+");
              return t3 = t3.filter((e6) => !e6.lookBehind("#Value and$").found), t3 = t3.notIf("#Value seconds"), t3;
            })(this);
            return t2 = t2.getNth(e4), new Fractions(this.document, t2.pointer);
          };
        })(e2), (function(e3) {
          class Numbers extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "Numbers";
            }
            parse(e4) {
              return this.getNth(e4).map(Jh);
            }
            get(e4) {
              return this.getNth(e4).map(Jh).map((e5) => e5.num);
            }
            json(e4) {
              const t2 = "object" == typeof e4 ? e4 : {};
              return this.getNth(e4).map((e5) => {
                const n2 = e5.toView().json(t2)[0], r2 = Jh(e5);
                return n2.number = { prefix: r2.prefix, num: r2.num, suffix: r2.suffix, hasComma: r2.hasComma, unit: r2.unit }, n2;
              }, []);
            }
            units() {
              return this.growRight("#Unit").match("#Unit$");
            }
            isUnit(e4) {
              return (function(e5, t2 = {}) {
                return t2 = (function(e6) {
                  if ("string" == typeof e6 || "number" == typeof e6) {
                    const t3 = {};
                    return t3[e6] = true, t3;
                  }
                  return Array.isArray(e6) ? e6.reduce((e7, t3) => (e7[t3] = true, e7), {}) : e6 || {};
                })(t2), e5.filter((e6) => {
                  const { unit: n2 } = Jh(e6);
                  return !(!n2 || true !== t2[n2]);
                });
              })(this, e4);
            }
            isOrdinal() {
              return this.if("#Ordinal");
            }
            isCardinal() {
              return this.if("#Cardinal");
            }
            toNumber() {
              return Yh(this, Numbers, "NumericValue", () => !this.has("#TextValue"), (e4) => e4.has("#Ordinal") ? "Ordinal" : "Cardinal");
            }
            toLocaleString() {
              return this.forEach((e4) => {
                const t2 = Jh(e4);
                if (null === t2.num) return;
                let n2 = t2.num.toLocaleString();
                if (e4.has("#Ordinal")) {
                  const e5 = Zh(t2, "Ordinal");
                  let r2 = e5.length;
                  for (; r2 > 0 && /[a-z]/.test(e5[r2 - 1]); ) r2--;
                  n2 += e5.slice(r2);
                }
                e4.replaceWith(n2, { tags: true });
              }), this;
            }
            toText() {
              return Yh(this, Numbers, "TextValue", (e4) => e4.has("#TextValue"), (e4) => e4.has("#Ordinal") ? "TextOrdinal" : "TextCardinal");
            }
            toCardinal() {
              return Yh(this, Numbers, "Cardinal", (e4) => !e4.has("#Ordinal"), (e4) => e4.has("#TextValue") ? "TextCardinal" : "Cardinal");
            }
            toOrdinal() {
              return Yh(this, Numbers, "Ordinal", (e4) => e4.has("#Ordinal"), (e4) => e4.has("#TextValue") ? "TextOrdinal" : "Ordinal");
            }
            isEqual(e4) {
              return this.filter((t2) => Jh(t2).num === e4);
            }
            greaterThan(e4) {
              return this.filter((t2) => Jh(t2).num > e4);
            }
            lessThan(e4) {
              return this.filter((t2) => Jh(t2).num < e4);
            }
            between(e4, t2) {
              return this.filter((n2) => {
                const r2 = Jh(n2).num;
                return r2 > e4 && r2 < t2;
              });
            }
            set(e4) {
              if (void 0 === e4) return this;
              "string" == typeof e4 && (e4 = Jh(e4).num);
              const t2 = this.map((t3) => {
                const n2 = Jh(t3);
                if (n2.num = e4, null === n2.num) return t3;
                let r2 = t3.has("#Ordinal") ? "Ordinal" : "Cardinal";
                t3.has("#TextValue") && (r2 = t3.has("#Ordinal") ? "TextOrdinal" : "TextCardinal");
                let o2 = Zh(n2, r2);
                return n2.hasComma && "Cardinal" === r2 && (o2 = Number(o2).toLocaleString()), (t3 = t3.not("#Currency")).replaceWith(o2, { tags: true }), t3;
              });
              return new Numbers(t2.document, t2.pointer);
            }
            add(e4) {
              if (!e4) return this;
              "string" == typeof e4 && (e4 = Jh(e4).num);
              const t2 = this.map((t3) => {
                const n2 = Jh(t3);
                if (null === n2.num) return t3;
                n2.num += e4;
                let r2 = t3.has("#Ordinal") ? "Ordinal" : "Cardinal";
                n2.isText && (r2 = t3.has("#Ordinal") ? "TextOrdinal" : "TextCardinal");
                const o2 = Zh(n2, r2);
                return t3.replaceWith(o2, { tags: true }), t3;
              });
              return new Numbers(t2.document, t2.pointer);
            }
            subtract(e4, t2) {
              return this.add(-1 * e4, t2);
            }
            increment(e4) {
              return this.add(1, e4);
            }
            decrement(e4) {
              return this.add(-1, e4);
            }
            update(e4) {
              const t2 = new Numbers(this.document, e4);
              return t2._cache = this._cache, t2;
            }
          }
          Numbers.prototype.toNice = Numbers.prototype.toLocaleString, Numbers.prototype.isBetween = Numbers.prototype.between, Numbers.prototype.minus = Numbers.prototype.subtract, Numbers.prototype.plus = Numbers.prototype.add, Numbers.prototype.equals = Numbers.prototype.isEqual, e3.prototype.numbers = function(e4) {
            let t2 = Wh(this);
            return t2 = t2.getNth(e4), new Numbers(this.document, t2.pointer);
          }, e3.prototype.percentages = function(e4) {
            let t2 = Wh(this);
            return t2 = t2.filter((e5) => e5.has("#Percent")), t2 = t2.getNth(e4), new Numbers(this.document, t2.pointer);
          }, e3.prototype.values = e3.prototype.numbers;
        })(e2), (function(e3) {
          class Money extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "Money";
            }
            parse(e4) {
              return this.getNth(e4).map(ed);
            }
            get(e4) {
              return this.getNth(e4).map(ed).map((e5) => e5.num);
            }
            json(e4) {
              return this.getNth(e4).map((t2) => {
                const n2 = t2.toView().json(e4)[0], r2 = ed(t2);
                return n2.money = r2, n2;
              }, []);
            }
            currency(e4) {
              return this.getNth(e4).map((e5) => ed(e5).currency);
            }
          }
          e3.prototype.money = function(e4) {
            let t2 = this.match("#Money+ #Currency? (#Money+ #Currency?)?");
            return t2 = t2.getNth(e4), new Money(this.document, t2.pointer);
          };
        })(e2);
      } };
      const nd = { people: true, places: true, organizations: true, acronyms: true, money: true, percentages: true, fractions: true, emails: true, phoneNumbers: true, atMentions: true, urls: true, properNouns: false, dates: false, numbers: false, pronouns: false }, rd = { people: ["MaleName", "FemaleName", "FirstName", "LastName"], places: ["City", "State", "Country", "Region"], organizations: ["SportsTeam", "Company", "School"] };
      rd.pronouns = [...rd.people, ...rd.places, ...rd.organizations];
      const od = function(e2, t2, n2 = true) {
        return (e2 = e2.notIf("#Redacted")).replaceWith(t2, n2), e2.tag("Redacted"), e2;
      }, ad = function(e2 = {}, t2 = "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", n2 = true) {
        return false !== (e2 = { ...nd, ...e2 }).people && od(this.people(), t2, n2).unTag(rd.people), false !== e2.places && od(this.places(), t2, n2).unTag(rd.places), false !== e2.organizations && od(this.organizations(), t2, n2).unTag(rd.organizations), false !== e2.emails && od(this.emails(), t2, n2), false !== e2.money && od(this.money(), t2, n2), false !== e2.percentages && od(this.percentages(), t2, n2), false !== e2.fractions && od(this.fractions(), t2, n2), false !== e2.phoneNumbers && od(this.phoneNumbers(), t2, n2), false !== e2.atMentions && od(this.atMentions(), t2, n2), false !== e2.acronyms && od(this.acronyms(), t2, n2), false !== e2.urls && od(this.urls(), t2, n2), false !== e2.properNouns && od(this.properNouns(), t2, n2), false !== e2.dates && od(this.dates(), t2, n2), false !== e2.numbers && od(this.numbers(), t2, n2), false !== e2.pronouns && od(this.pronouns(), t2, n2).unTag(rd.pronouns), this;
      }, sd = { model: { one: { tagSet: { Redacted: true } } }, api: function(e2) {
        e2.prototype.redact = ad;
      } }, id = function(e2, t2) {
        const n2 = e2.world.methods.one.parseMatch(t2, {}, e2.world);
        return e2.filter((e3) => {
          const t3 = e3.matchOne(n2);
          if (!t3.found) return true;
          const r2 = e3.matchOne("#Verb");
          return r2.found && r2.fullPointer[0][1] <= t3.fullPointer[0][1];
        });
      }, ld = function(e2) {
        let t2 = null;
        return e2.has("#PastTense") ? t2 = "PastTense" : e2.has("#FutureTense") ? t2 = "FutureTense" : e2.has("#PresentTense") && (t2 = "PresentTense"), { tense: t2 };
      }, ud = function(e2) {
        const t2 = (function(e3) {
          let t3 = e3;
          return 1 === t3.length ? t3 : (t3 = t3.if("#Verb"), 1 === t3.length ? t3 : (t3 = id(t3, "(after|although|as|because|before|if|since|than|that|though|when|whenever|where|whereas|wherever|whether|while|why|unless|until|once) !(#Value|upon|then|now)"), t3 = t3.ifNo("^even (if|though)"), t3 = t3.ifNo("^so that"), t3 = t3.ifNo("^rather than"), t3 = t3.ifNo("^provided that"), t3 = t3.ifNo("^in case"), 1 === t3.length ? t3 : (t3 = id(t3, "(that|which|whichever|who|whoever|whom|whose|whomever)"), 1 === t3.length ? t3 : (t3 = t3.ifNo("(^despite|^during|^before|^through|^throughout)"), 1 === t3.length ? t3 : (t3 = t3.ifNo("^#Gerund"), 1 === t3.length ? t3 : (t3 = t3.ifNo("^to #Infinitive"), t3 = t3.ifNo("^#Condition"), 1 === t3.length ? t3 : (0 === t3.length && (t3 = e3), t3.eq(0))))))));
        })(e2.clauses()).chunks();
        let n2 = e2.none(), r2 = e2.none(), o2 = e2.none();
        const a2 = t2.length > 2 && !t2.eq(0).has("<Verb>") && t2.eq(1).has("^(who|whom|whose|which|that)$") && t2.filter((e3) => e3.has("<Verb>")).length > 1;
        let s2 = false;
        return t2.forEach((e3, t3) => {
          if (0 !== t3 || e3.has("<Verb>")) return !r2.found && e3.has("<Verb>") ? a2 && !s2 ? void (s2 = true) : void (r2 = e3) : void (r2.found && (o2 = o2.concat(e3)));
          n2 = e3;
        }), r2.found && !n2.found && (n2 = r2.before("<Noun>+").first()), { subj: n2, verb: r2, pred: o2, grammar: ld(r2) };
      }, cd = function(e2, t2) {
        const n2 = { pre: e2.none(), post: e2.none() };
        if (!e2.has("#Adverb")) return n2;
        const r2 = e2.splitOn(t2);
        return 3 === r2.length ? { pre: r2.eq(0).adverbs(), post: r2.eq(2).adverbs() } : r2.eq(0).isDoc(t2) ? (n2.post = r2.eq(1).adverbs(), n2) : (n2.pre = r2.eq(0).adverbs(), n2);
      }, hd = function(e2, t2) {
        const n2 = e2.splitBefore(t2);
        if (n2.length <= 1) return e2.none();
        let r2 = n2.eq(0);
        return r2 = r2.not("(#Adverb|#Negative|#Prefix)"), r2;
      }, dd = function(e2) {
        return e2.match("#Negative");
      }, md = function(e2) {
        if (!e2.has("(#Particle|#PhrasalVerb)")) return { verb: e2.none(), particle: e2.none() };
        const t2 = e2.match("#Particle$");
        return { verb: e2.not(t2), particle: t2 };
      }, pd = function(e2) {
        const t2 = e2.clone();
        t2.contractions().expand();
        const n2 = (function(e3) {
          let t3 = e3;
          return e3.wordCount() > 1 && (t3 = e3.not("(#Negative|#Auxiliary|#Modal|#Adverb|#Prefix)")), t3.length > 1 && !t3.has("#Phrasal #Particle") && (t3 = t3.last()), t3 = t3.not("(want|wants|wanted) to"), t3.found || (t3 = e3.not("#Negative")), t3;
        })(t2);
        return { root: n2, prefix: t2.match("#Prefix"), adverbs: cd(t2, n2), auxiliary: hd(t2, n2), negative: dd(t2), phrasal: md(n2) };
      }, fd2 = { tense: "PresentTense" }, gd = { conditional: true }, bd = { tense: "FutureTense" }, vd = { progressive: true }, wd = { tense: "PastTense" }, yd = { complete: true, progressive: false }, Pd = { passive: true }, kd = function(e2) {
        const t2 = {};
        return e2.forEach((e3) => {
          Object.assign(t2, e3);
        }), t2;
      }, Nd = { imperative: [["#Imp", []]], "want-infinitive": [["^(want|wants|wanted) to #Inf$", [fd2]], ["^wanted to #Inf$", [wd]], ["^will want to #Inf$", [bd]]], "gerund-phrase": [["^#Past #Ger$", [wd]], ["^#Pres #Ger$", [fd2]], ["^#Inf #Ger$", [fd2]], ["^will #Inf #Ger$", [bd]], ["^have #Past #Ger$", [wd]], ["^will have #Past #Ger$", [wd]]], "simple-present": [["^#Pres$", [fd2]], ["^#Inf$", [fd2]]], "simple-past": [["^#Past$", [wd]]], "simple-future": [["^will #Adv? #Inf", [bd]]], "present-progressive": [["^(is|are|am) #Ger$", [fd2, vd]]], "past-progressive": [["^(was|were) #Ger$", [wd, vd]]], "future-progressive": [["^will be #Ger$", [bd, vd]]], "present-perfect": [["^(has|have) #Past$", [wd, yd]]], "past-perfect": [["^had #Past$", [wd, yd]], ["^had #Past to #Inf", [wd, yd]]], "future-perfect": [["^will have #Past$", [bd, yd]]], "present-perfect-progressive": [["^(has|have) been going to be #Ger$", [wd, vd]], ["^(has|have) been #Ger$", [wd, vd]]], "past-perfect-progressive": [["^had been #Ger$", [wd, vd]]], "future-perfect-progressive": [["^will have been #Ger$", [bd, vd]]], "passive-past": [["^(was|were) being? (#Past|#Part)$", [wd, Pd]], ["^had been being? (#Past|#Part)$", [wd, Pd]], ["(got|were|was) #Pass", [wd, Pd]], ["^(was|were) being #Pass", [wd, Pd]], ["^had been #Pass", [wd, Pd]]], "passive-present": [["^(is|are|am) being? (#Past|#Part)$", [fd2, Pd]], ["^(has|have) been being? (#Past|#Part)$", [fd2, Pd]], ["^(is|are|am) #Pass", [fd2, Pd]], ["^(is|are|am) being #Pass", [fd2, Pd]], ["^(has|have) been #Pass", [fd2, Pd]]], "passive-future": [["^will have been being? (#Past|#Part)$", [bd, Pd, gd]], ["^will be being? (#Past|#Part)$", [bd, Pd, gd]], ["will have been #Pass", [bd, Pd, gd]], ["will be being? #Pass", [bd, Pd, gd]]], "present-conditional": [["^#Mod be #Past$", [fd2, gd, Pd]]], "past-conditional": [["^#Mod have been #Past$", [wd, gd, Pd]]], "auxiliary-future": [["^(is|are|am|was|were) going to be #Ger$", [bd, vd]], ["(is|are|am|was|were) going to (#Inf|#Pres)", [bd]]], "auxiliary-past": [["^did #Inf$", [wd, { plural: false }]], ["^used to #Inf$", [wd, yd]]], "auxiliary-present": [["^(does|do) #Inf$", [fd2, yd, { plural: true }]]], "modal-perfect-progressive": [["^#Mod have been #Ger$", [wd, vd]]], "modal-past": [["^#Mod have #Past$", [wd]]], "modal-infinitive": [["^#Mod #Inf$", []]], infinitive: [["^#Inf$", []]] }, Ad = [];
      Object.keys(Nd).map((e2) => {
        Nd[e2].forEach((t2) => {
          Ad.push({ name: e2, match: sc(t2[0]), data: kd(t2[1]) });
        });
      });
      const $d = function(e2, t2) {
        const n2 = {}, r2 = (function(e3) {
          return e3.growLeft("to (#Adverb|#Negative)+?").has("^to (#Adverb|#Negative)+? #Verb");
        })(e2);
        e2 = (function(e3, t3) {
          return e3 = e3.clone(), t3.adverbs.post && t3.adverbs.post.found && e3.remove(t3.adverbs.post), t3.adverbs.pre && t3.adverbs.pre.found && e3.remove(t3.adverbs.pre), e3.has("#Negative") && (e3 = e3.remove("#Negative")), e3.has("#Prefix") && (e3 = e3.remove("#Prefix")), t3.root.has("#PhrasalVerb #Particle") && e3.remove("#Particle$"), e3.not("#Adverb");
        })(e2, t2);
        for (let t3 = 0; t3 < Ad.length; t3 += 1) {
          const r3 = Ad[t3];
          if (true === e2.has(r3.match)) {
            n2.form = r3.name, Object.assign(n2, r3.data);
            break;
          }
        }
        return n2.form || e2.has("^#Verb$") && (n2.form = "infinitive"), n2.tense || (n2.tense = t2.root.has("#PastTense") ? "PastTense" : "PresentTense"), n2.copula = t2.root.has("#Copula"), n2.isInfinitive = r2, n2;
      }, jd = function(e2, t2) {
        const n2 = e2.auxiliary.terms().map((e3) => e3.text("normal"), []), r2 = n2.join(" "), o2 = /^(can|could|may|might|must|shall|should|would)( (be|have|been|being))*$/.test(r2) || /^ought to( (be|have|been|being))*$/.test(r2), a2 = /^(is|are|am|was|were) going to (be|have)( (been|being))*$/.test(r2);
        if (o2 || a2) {
          let r3 = "ought" === n2[0] ? 2 : 1;
          a2 && (r3 = 3);
          const s3 = n2.slice(r3);
          return { words: n2, finite: n2[0], modal: o2, prospective: a2, prefixLength: r3, perfect: s3.includes("have"), progressive: e2.root.has("#Gerund") || s3.includes("being"), passive: s3.length > 0 && !e2.root.has("#Gerund") && s3.some((e3) => /^(be|been|being)$/.test(e3)), form: t2 };
        }
        const s2 = /^passive-/.test(t2), i3 = /^(present|past|future)-perfect/.test(t2), l2 = /^(present|past|future)-progressive$/.test(t2);
        return s2 || i3 || l2 ? 0 === n2.length ? null : { words: n2, finite: n2[0], passive: s2, perfect: n2.some((e3) => /^(has|have|had)$/.test(e3)), progressive: s2 ? n2.includes("being") : /progressive$/.test(t2), form: t2 } : null;
      }, Cd = function(e2) {
        const t2 = e2.map((e3) => {
          const t3 = pd(e3);
          return { vb: e3, parsed: t3, root: e3.match(t3.root).harden() };
        }, []);
        return t2.forEach((e3, n2) => {
          const r2 = t2[n2 - 1];
          if (!r2 || e3.parsed.auxiliary.found) return;
          const o2 = r2.head || r2;
          if (!o2.parsed.auxiliary.found) return;
          const a2 = $d(o2.vb, o2.parsed);
          if (a2.isInfinitive) return;
          const s2 = jd(o2.parsed, a2.form);
          if (!s2 && "simple-future" !== a2.form || s2 && s2.prospective) return;
          o2.chain = s2, o2.form = a2.form;
          const i3 = e3.parsed.root, l2 = o2.parsed.root;
          let u2 = l2.has("#Infinitive") && i3.has("#Infinitive");
          l2.has("(#PastTense|#Participle)") && (u2 = i3.has("(#PastTense|#Participle)")), l2.has("#Gerund") && (u2 = i3.has("#Gerund")), u2 && !r2.vb.has("@hasComma$") && r2.vb.growRight("(and|or) #Adverb+? #Verb+ #Particle?").match(e3.vb).wordCount() === e3.vb.wordCount() && (e3.head = o2);
        }), t2;
      }, xd = function(e2) {
        if (e2.length < 2) return e2;
        const t2 = Cd(e2);
        let n2 = 1;
        for (; t2[n2] && t2[n2].head === t2[0]; ) n2 += 1;
        return e2.slice(0, n2);
      }, Gd = function(e2) {
        return !(e2.length <= 1) && (e2.parse()[0] || {}).isSubordinate;
      }, Hd = function(e2, t2) {
        if (t2.has("(are|were)")) return true;
        if (e2.has("(those|they|we)")) return true;
        if (e2.has("(#Singular|#Plural) of")) {
          const t3 = e2.splitBefore("of").first().nouns();
          if (t3.found) return t3.isPlural().found;
        }
        return !(!e2.found || !e2.isPlural) && e2.isPlural().found;
      }, Od = function(e2) {
        const t2 = (function(e3) {
          let t3 = e3.before();
          if (t3 = (function(e4) {
            let t4 = e4.clauses();
            return t4 = t4.filter((e5, t5) => !(e5.has("^(if|unless|while|but|for|per|at|by|that|which|who|from)") || t5 > 0 && e5.has("^#Verb . #Noun+$") || t5 > 0 && e5.has("^#Adverb"))), 0 === t4.length ? e4 : t4;
          })(t3), !t3.has("(#Verb|@hasComma)") && t3.has("#Noun (on|near|under|beside|behind)")) {
            const e4 = t3.splitBefore("(on|near|under|beside|behind)").first().nouns();
            if (e4.found) return e4;
          }
          const n2 = t3.nouns();
          let r2 = n2.last();
          const o2 = r2.match("(i|he|she|we|you|they)");
          if (o2.found) return o2.nouns();
          let a2 = n2.if("^(that|this|those)");
          return a2.found || false === n2.found && (a2 = t3.match("^(that|this|those)"), a2.found) ? a2 : (r2 = n2.last(), Gd(r2) && (n2.remove(r2), r2 = n2.last()), Gd(r2) && (n2.remove(r2), r2 = n2.last()), r2);
        })(e2);
        return { subject: t2, plural: Hd(t2, e2) };
      }, Ed = (e2) => e2, Id = (e2, t2) => {
        const n2 = Od(e2);
        return !!n2.subject.has("(i|we|you)") || n2.plural;
      }, Fd = (e2, t2) => {
        const { subject: n2, plural: r2 } = Od(e2);
        return r2 || n2.has("(we|you)") ? "were" : "was";
      }, Vd = function(e2, t2) {
        if (e2.has("were")) return "are";
        const { subject: n2, plural: r2 } = Od(e2);
        return n2.has("i") ? "am" : n2.has("(we|you)") || r2 ? "are" : "is";
      }, Dd = function(e2, t2) {
        const n2 = Od(e2);
        return n2.subject.has("(i|we|you)") || n2.plural ? "do" : "does";
      }, Td = function(e2, t2) {
        const n2 = Od(e2), r2 = n2.subject;
        return r2.has("(i|we|you)") ? "have" : false === n2.plural || r2.has("he") || r2.has("she") || r2.has("#Person") ? "has" : "have";
      }, zd = function(e2) {
        return e2.has("#Infinitive") ? "Infinitive" : e2.has("#Participle") ? "Participle" : e2.has("#PastTense") ? "PastTense" : e2.has("#Gerund") ? "Gerund" : e2.has("#PresentTense") ? "PresentTense" : void 0;
      }, Bd = function(e2, t2) {
        const { toInfinitive: n2 } = e2.methods.two.transform.verb;
        let r2 = t2.root.text({ keepPunct: false });
        return r2 = n2(r2, e2.model, zd(e2)), r2 && e2.replace(t2.root, r2), e2;
      }, _d = { past: "toPastTense", present: "toPresentTense", future: "toFutureTense", participle: "toPastParticiple", gerund: "toGerund", infinitive: "toInfinitive" }, Sd = /^(do|does|did|have|has|had|is|are|am|was|were|will|would|can|could|shall|should|may|might|must)$/, Md = function(e2) {
        const t2 = /^(?:(?:in|on|at|to|for|from|with|about|by)\s+)?(?:why|when|where|how|what|who|whom|which|whose)\b/i.test(e2.text());
        if (!t2 && !/^(?:do|does|did|have|has|had|is|are|am|was|were|will|would|can|could|shall|should|may|might|must|won|shan)(?:n['’]t)?\b/i.test(e2.text())) return null;
        const n2 = e2.clone();
        n2.contractions().expand();
        const r2 = n2.terms(), o2 = r2.map((e3) => e3.text("normal"), []), a2 = t2 ? o2.findIndex((e3, t3) => t3 > 0 && Sd.test(e3)) : 0;
        if (a2 < 0) return null;
        if (!Sd.test(o2[a2]) || "will" === o2[a2] && r2.eq(a2).has("#Person")) return null;
        const s2 = /^(is|are|am|was|were)$/.test(o2[a2]);
        let i3 = a2 + 1;
        const l2 = "not" === o2[i3];
        l2 && (i3 += 1);
        let u2 = i3;
        if (r2.eq(u2).has("#Pronoun")) u2 += 1;
        else {
          if (r2.eq(u2).has("#Preposition")) return null;
          let e3 = false;
          for (; u2 < o2.length && r2.eq(u2).has("(#Determiner|#Adjective|#Noun|#Preposition|#Conjunction)") && !r2.eq(u2).has("#Verb") && (!e3 || !s2 || !r2.eq(u2).has("#Adjective") && !/ing$/.test(o2[u2])); u2 += 1) e3 || (e3 = r2.eq(u2).has("#Noun"));
          if (!e3) return null;
        }
        return u2 === i3 || u2 >= o2.length && !s2 ? null : r2.eq(u2).has("(#Verb|#Adverb|#Negative)") || s2 ? { terms: r2, words: o2, finite: a2, start: i3, end: u2, frontNegative: l2 } : null;
      }, Kd = function(e2) {
        const t2 = Md(e2);
        if (!t2) return null;
        const n2 = e2.fullPointer[0][1] + t2.end;
        let r2 = e2.verbs().filter((e3) => e3.fullPointer.some((e4) => e4[1] <= n2 && e4[2] > n2));
        for (let e3 = 0; e3 < t2.words.length && r2.found; e3 += 1) {
          const e4 = r2.growRight("(#Adverb|#Negative)+? #Verb+ #Particle?").growRight("(and|or) #Adverb+? #Verb+ #Particle?");
          if (e4.wordCount() === r2.wordCount()) break;
          r2 = e4;
        }
        return e2.terms().slice(t2.finite, t2.start).concat(r2.not("#Conjunction")).settle();
      }, Ld = function(e2, t2) {
        const n2 = Md(e2);
        if (!n2) return null;
        const { terms: r2, words: o2, finite: a2, start: s2, end: i3, frontNegative: l2 } = n2, u2 = r2.slice(s2, i3).text(), c2 = a2 > 0 ? r2.slice(0, a2).text() : "", h2 = r2.slice(i3).text(), d2 = l2 ? " not" : "", m2 = u2 + " " + o2[a2] + d2 + " " + h2;
        let p2 = e2.fromText(m2).compute(["tagger", "chunks"]);
        if (xd(p2.verbs())[_d[t2]](), p2.text("normal") === e2.fromText(m2).text("normal")) return e2;
        p2 = e2.fromText(p2.text()).compute(["tagger", "chunks"]);
        const f2 = i3 - s2;
        let g2 = p2.terms().slice(f2), b2 = g2.eq(0).text("normal");
        Sd.test(b2) ? g2 = g2.slice(1) : (b2 = "past" === t2 ? "did" : Dd(p2.verbs(0)), xd(p2.verbs()).toInfinitive(), g2 = p2.terms().slice(f2));
        const v2 = e2.has("@hasContraction") && l2, w2 = g2.match("not").eq(0);
        v2 && w2.found && "am" !== b2 && (b2 = { will: "won't", can: "can't", shall: "shan't" }[b2] || b2 + "n't", e2.text().includes("\u2019") && (b2 = b2.replace("'", "\u2019")), g2 = g2.not(w2)), !c2 && /^[A-Z]/.test(e2.text()) && (b2 = b2[0].toUpperCase() + b2.slice(1));
        const y2 = [c2, b2, u2, g2.text()].filter(Boolean).join(" "), P2 = e2.replaceWith(y2).fullSentence().compute(["contractions", "tagger", "contractionTwo", "chunks"]);
        for (let e3 = 0; e3 < a2; e3 += 1) {
          const t3 = P2.terms().eq(e3);
          t3.unTag([...t3.termList()[0].tags]), t3.tag([...r2.eq(e3).termList()[0].tags]);
        }
        return P2.terms().eq(a2).tag("Auxiliary"), P2.compute("chunks");
      }, qd = (e2, t2 = "normal") => e2.methods.two.transform.verb.toInfinitive(e2.text(t2), e2.model, zd(e2)), Wd = (e2, t2, n2) => {
        const r2 = qd(e2, n2);
        if ("Infinitive" === t2) return r2;
        const o2 = e2.methods.two.transform.verb.conjugate(r2, e2.model);
        return o2[t2] || ("Participle" === t2 ? o2.PastTense : void 0);
      }, Jd = function(e2, t2, n2) {
        if (e2.length < 2) return e2.map(n2);
        const r2 = Cd(e2);
        return r2.forEach((e3) => {
          e3.head && (e3.tense = (function(e4, t3) {
            const { chain: n3, parsed: r3, form: o2 } = e4;
            return "infinitive" === t3 ? "Infinitive" : "gerund" === t3 ? n3 && n3.passive ? "Participle" : "Gerund" : r3.root.has("#Gerund") ? "Gerund" : "participle" === t3 || n3 && n3.passive ? "Participle" : n3 && n3.perfect ? "present" === t3 && "modal-past" === o2 ? "Infinitive" : "Participle" : n3 && n3.modal ? "past" === t3 && "modal-infinitive" === o2 && "can" !== n3.finite ? "Participle" : "Infinitive" : "future" === t3 ? "Infinitive" : "past" === t3 ? "PastTense" : "is" === Vd(e4.vb) ? "PresentTense" : "Infinitive";
          })(e3.head, t2));
        }), e2.map((e3, t3) => {
          const o2 = r2[t3];
          if (!o2.head) return n2(e3);
          const a2 = o2.parsed.root, s2 = Wd(a2, o2.tense);
          return s2 && s2 !== a2.text("normal") && (o2.root.replaceWith(s2), e3.fullSentence().compute(["tagger", "chunks"])), e3;
        });
      }, Ud = function(e2, t2, n2) {
        const r2 = e2.fullSentence().settle();
        return r2.some((e3) => Boolean(Md(e3))) ? r2.map((r3) => {
          const o2 = r3.fullPointer[0][0], a2 = e2.filter((e3) => e3.fullPointer[0][0] === o2), s2 = Kd(r3);
          if (!s2) return Jd(a2, t2, n2);
          const i3 = a2.not(s2), l2 = a2.not(i3).harden(), u2 = Jd(i3, t2, n2);
          if (!l2.found) return u2;
          if (s2.terms().not(l2.terms()).not("#Negative").found) return l2.concat(u2).settle();
          const c2 = r3.fullPointer[0][2], h2 = u2.fullPointer.map((e3) => [e3[0], c2 - e3[1], c2 - e3[2]]), d2 = Ld(r3, t2), m2 = d2.fullPointer[0][2], p2 = d2.update(h2.map((e3) => [e3[0], m2 - e3[1], m2 - e3[2]]));
          return Kd(d2).concat(p2).settle();
        }) : Jd(e2, t2, n2);
      };
      var Rd = { api: function(e2) {
        class Sentences extends e2 {
          constructor(e3, t3, n2) {
            super(e3, t3, n2), this.viewType = "Sentences";
          }
          json(e3 = {}) {
            return this.map((t3) => {
              const n2 = t3.toView().json(e3)[0] || {}, { subj: r2, verb: o2, pred: a2, grammar: s2 } = ud(t3);
              return n2.sentence = { subject: r2.text("normal"), verb: o2.text("normal"), predicate: a2.text("normal"), grammar: s2 }, n2;
            }, []);
          }
          toPastTense(e3) {
            return this.getNth(e3).map((e4) => (ud(e4), (function(e5) {
              const t3 = Ld(e5, "past");
              if (t3) return t3;
              let n2 = e5.verbs();
              const r2 = xd(n2);
              if (r2.has("#PastTense") && !r2.has("#Auxiliary")) return e5;
              if (r2.toPastTense(), n2.length > 1) {
                n2 = n2.slice(r2.length), n2 = n2.filter((e6) => !e6.lookBehind("to$").found), n2 = n2.if("#PresentTense"), n2 = n2.notIf("#Gerund");
                const t4 = e5.match("to #Verb+ #Conjunction #Verb").terms();
                n2 = n2.not(t4), n2.found && n2.verbs().toPastTense();
              }
              return e5;
            })(e4)));
          }
          toPresentTense(e3) {
            return this.getNth(e3).map((e4) => (ud(e4), (function(e5) {
              const t3 = Ld(e5, "present");
              if (t3) return t3;
              let n2 = e5.verbs();
              const r2 = xd(n2);
              return r2.toPresentTense(), n2.length > 1 && (n2 = n2.slice(r2.length), n2 = n2.filter((e6) => !e6.lookBehind("to$").found), n2 = n2.notIf("#Gerund"), n2.found && n2.verbs().toPresentTense()), e5;
            })(e4)));
          }
          toFutureTense(e3) {
            return this.getNth(e3).map((e4) => (ud(e4), e4 = (function(e5) {
              const t3 = Ld(e5, "future");
              if (t3) return t3;
              let n2 = e5.verbs();
              const r2 = xd(n2);
              if (r2.toFutureTense(), n2 = (e5 = e5.fullSentence()).verbs(), n2.length > 1) {
                n2 = n2.slice(r2.length);
                const e6 = n2.filter((e7) => !(e7.lookBehind("to$").found || !e7.has("#Copula #Gerund") && (e7.has("#Gerund") || !e7.has("#Copula") && e7.has("#PresentTense") && !e7.has("#Infinitive") && e7.lookBefore("(he|she|it|that|which)$").found)));
                e6.found && e6.forEach((e7) => {
                  if (e7.has("#Copula")) return e7.match("was").replaceWith("is"), void e7.match("is").replaceWith("will be");
                  e7.toInfinitive();
                });
              }
              return e5;
            })(e4), e4));
          }
          toInfinitive(e3) {
            return this.getNth(e3).map((e4) => (ud(e4), (function(e5) {
              return e5.verbs().toInfinitive(), e5;
            })(e4)));
          }
          toNegative(e3) {
            return this.getNth(e3).map((e4) => (ud(e4), (function(e5) {
              return e5.verbs().first().toNegative().compute("chunks"), e5;
            })(e4)));
          }
          toPositive(e3) {
            return this.getNth(e3).map((e4) => (ud(e4), (function(e5) {
              return e5.verbs().first().toPositive().compute("chunks"), e5;
            })(e4)));
          }
          isQuestion(e3) {
            return this.questions(e3);
          }
          isExclamation(e3) {
            const t3 = this.filter((e4) => e4.lastTerm().has("@hasExclamation"));
            return t3.getNth(e3);
          }
          isStatement(e3) {
            const t3 = this.filter((e4) => !e4.isExclamation().found && !e4.isQuestion().found);
            return t3.getNth(e3);
          }
          update(e3) {
            const t3 = new Sentences(this.document, e3);
            return t3._cache = this._cache, t3;
          }
        }
        Sentences.prototype.toPresent = Sentences.prototype.toPresentTense, Sentences.prototype.toPast = Sentences.prototype.toPastTense, Sentences.prototype.toFuture = Sentences.prototype.toFutureTense;
        const t2 = { sentences: function(e3) {
          let t3 = this.map((e4) => e4.fullSentence());
          return t3 = t3.getNth(e3), new Sentences(this.document, t3.pointer);
        }, questions: function(e3) {
          const t3 = (function(e4) {
            const t4 = /[?\uFF1F]/, { document: n2 } = e4;
            return e4.filter((e5) => {
              const r2 = e5.docs[0] || [], o2 = r2[r2.length - 1];
              return !(!o2 || n2[o2.index[0]].length !== r2.length) && (!!t4.test(o2.post) || (function(e6) {
                const t5 = e6.clauses();
                return !(/\.\.$/.test(e6.out("text")) || e6.has("^#QuestionWord") && e6.has("@hasComma") || !e6.has("or not$") && !e6.has("^#QuestionWord") && !e6.has("^(do|does|did|is|was|can|could|will|would|may) #Noun") && !e6.has("^(have|must) you") && !t5.has("(do|does|is|was) #Noun+ #Adverb? (#Adjective|#Infinitive)$"));
              })(e5));
            });
          })(this);
          return t3.getNth(e3);
        } };
        Object.assign(e2.prototype, t2);
      } };
      const Qd = function(e2) {
        const t2 = {};
        t2.firstName = e2.match("#FirstName+"), t2.lastName = e2.match("#LastName+"), t2.honorific = e2.match("#Honorific+");
        const n2 = t2.lastName, r2 = t2.firstName;
        return r2.found && n2.found || r2.found || n2.found || !e2.has("^#Honorific .$") || (t2.lastName = e2.match(".$")), t2;
      }, Zd = "male", Yd = "female", Xd = { mr: Zd, mrs: Yd, miss: Yd, madam: Yd, king: Zd, queen: Yd, duke: Zd, duchess: Yd, baron: Zd, baroness: Yd, count: Zd, countess: Yd, prince: Zd, princess: Yd, sire: Zd, dame: Yd, lady: Yd, ayatullah: Zd, congressman: Zd, congresswoman: Yd, "first lady": Yd, mx: null }, em = function(e2, t2) {
        const { firstName: n2, honorific: r2 } = e2;
        if (n2.has("#FemaleName")) return Yd;
        if (n2.has("#MaleName")) return Zd;
        if (r2.found) {
          let e3 = r2.text("normal");
          if (e3 = e3.replace(/\./g, ""), Object.hasOwn(Xd, e3)) return Xd[e3];
          if (/^her /.test(e3)) return Yd;
          if (/^his /.test(e3)) return Zd;
        }
        const o2 = t2.after();
        if (!o2.has("#Person") && o2.has("#Pronoun")) {
          const e3 = o2.match("#Pronoun");
          if (e3.has("(they|their)")) return null;
          const t3 = e3.has("(he|his)"), n3 = e3.has("(she|her|hers)");
          if (t3 && !n3) return Zd;
          if (n3 && !t3) return Yd;
        }
        return null;
      }, tm = function(e2) {
        const t2 = this.clauses();
        let n2 = t2.people();
        return n2 = n2.concat(t2.places()), n2 = n2.concat(t2.organizations()), n2 = n2.concat(t2.match("#Acronym").ifNo(n2)), n2 = n2.not("(someone|man|woman|mother|brother|sister|father)"), n2 = n2.sort("seq"), n2 = n2.getNth(e2), n2;
      };
      var nm = { api: function(e2) {
        !(function(e3) {
          class People extends e3 {
            constructor(e4, t2, n2) {
              super(e4, t2, n2), this.viewType = "People";
            }
            parse(e4) {
              return this.getNth(e4).map(Qd);
            }
            json(e4) {
              const t2 = "object" == typeof e4 ? e4 : {};
              return this.getNth(e4).map((e5) => {
                const n2 = e5.toView().json(t2)[0], r2 = Qd(e5);
                return n2.person = { firstName: r2.firstName.text("normal"), lastName: r2.lastName.text("normal"), honorific: r2.honorific.text("normal"), presumed_gender: em(r2, e5) }, n2;
              }, []);
            }
            presumedMale() {
              return this.filter((e4) => e4.has("(#MaleName|mr|mister|sr|jr|king|pope|prince|sir)"));
            }
            presumedFemale() {
              return this.filter((e4) => e4.has("(#FemaleName|mrs|miss|queen|princess|madam)"));
            }
            update(e4) {
              const t2 = new People(this.document, e4);
              return t2._cache = this._cache, t2;
            }
          }
          e3.prototype.people = function(e4) {
            let t2 = (function(e5) {
              let t3 = e5.splitAfter("@hasComma");
              t3 = t3.match("#Honorific+? #Person+");
              const n2 = t3.match("#Possessive").notIf("(his|her)");
              return t3 = t3.splitAfter(n2), t3;
            })(this);
            return t2 = t2.getNth(e4), new People(this.document, t2.pointer);
          };
        })(e2), (function(e3) {
          e3.prototype.places = function(t2) {
            let n2 = (function(e4) {
              let t3 = e4.match("(#Place|#Address)+"), n3 = t3.match("@hasComma");
              return n3 = n3.filter((e5) => !!e5.has("(asia|africa|europe|america)$") || !e5.has("(#City|#Region|#ProperNoun)$") || !e5.after("^(#Country|#Region)").found), t3 = t3.splitAfter(n3), t3;
            })(this);
            return n2 = n2.getNth(t2), new e3(this.document, n2.pointer);
          };
        })(e2), (function(e3) {
          e3.prototype.organizations = function(e4) {
            return this.match("#Organization+").getNth(e4);
          };
        })(e2), (function(e3) {
          e3.prototype.topics = tm;
        })(e2);
      } };
      const rm = function(e2) {
        return e2 && e2.isView ? e2.json({ normal: true, terms: false, text: false }).map((e3) => e3.normal) : [];
      }, om = function(e2) {
        return e2 && e2.isView ? e2.text("normal") : "";
      }, am = function(e2) {
        const { toInfinitive: t2 } = e2.methods.two.transform.verb;
        return t2(e2.text("normal"), e2.model, zd(e2));
      }, sm = { tags: true }, im = function(e2, t2, n2, r2) {
        const o2 = jd(t2, n2);
        if (!o2) return null;
        if ("gerund" === r2 && !o2.passive) return null;
        if (o2.modal && "participle" !== r2 && "gerund" !== r2) return null;
        if (o2.prospective && !o2.perfect && !o2.passive && "auxiliary-future" === n2) return null;
        const a2 = (function(e3, t3, n3) {
          const { finite: r3, passive: o3, progressive: a3, words: s3 } = e3;
          let i4 = e3.perfect;
          if ("gerund" === t3) return a3 ? s3 : [Vd(n3), "being"];
          if (e3.modal || e3.prospective) {
            if ("participle" === t3) {
              if (i4) return s3;
              const t4 = s3.slice(0, e3.prefixLength), n4 = s3.slice(e3.prefixLength);
              return "be" === n4[0] && (n4[0] = "been"), [...t4, "have", ...n4];
            }
            return ["past" === t3 ? Fd(n3) : Vd(n3), ...s3.slice(1)];
          }
          if ("present" === t3 && /^(has|have|is|are|am)$/.test(r3)) return s3;
          if ("past" === t3 && /^(had|was|were|got)$/.test(r3)) return s3;
          if ("future" === t3 && "will" === r3) return s3;
          if ("participle" === t3) {
            if (i4 && "will" !== r3) return s3;
            if (!o3 && "future-perfect-progressive" === e3.form) return s3;
            i4 = true, t3 = "present";
          }
          if (o3 && "will" === r3 && "past" === t3 && !a3 && (i4 = true), "got" === r3 && "past" === t3) return s3;
          if ("got" === r3 && "future" === t3) return ["will", "get"];
          const l2 = s3.slice("will" === r3 ? 2 : 1);
          if (!o3 && a3 && i4 && !e3.perfect && l2.unshift("been"), o3 && (l2.length = 0, i4 && l2.push("been"), a3 && l2.push("being")), "future" === t3) return ["will", i4 ? "have" : "be", ...l2];
          let u2;
          return u2 = "past" === t3 ? i4 ? "had" : Fd(n3) : i4 ? Td(n3) : Vd(n3), [u2, ...l2];
        })(o2, r2, e2);
        if (a2.join(" ") === o2.words.join(" ")) return e2;
        e2.growLeft("@hasContraction+").contractions().expand();
        const s2 = pd(e2), i3 = e2.match(s2.root).harden();
        return (function(e3, t3, n3, r3, o3) {
          const a3 = e3.match(t3.auxiliary).terms().map((e4) => ({ view: e4.harden() }), []).map((e4) => e4.view), s3 = e3.match(t3.root).harden(), i4 = a3.slice(1), l2 = r3.slice(1), u2 = Math.min(i4.length, l2.length), c2 = l2.slice(0, l2.length - u2);
          if (c2.length > 0) {
            const e4 = c2.join(" ");
            o3 || "will" !== r3[0] || "have" !== r3[1] ? (i4.length > 0 ? i4[0] : s3).toView().insertBefore(e4).terms().slice(0, c2.length).tag("Auxiliary") : a3[0].toView().insertAfter(e4).terms().slice(1).tag("Auxiliary");
          }
          for (let e4 = 0; e4 < u2; e4 += 1) {
            const t4 = a3.length - 1 - e4, o4 = r3[r3.length - 1 - e4];
            n3[t4] !== o4 && a3[t4].replaceWith(o4).tag("Auxiliary");
          }
          for (let e4 = i4.length - u2 - 1; e4 >= 0; e4 -= 1) i4[e4].remove();
          n3[0] !== r3[0] && a3[0].replaceWith(r3[0]).tag("Auxiliary");
        })(e2, s2, o2.words, a2, o2.passive), "participle" !== r2 || !o2.modal || o2.perfect || o2.passive || o2.progressive || i3.replaceWith(Wd(s2.root, "Participle")), e2.fullSentence().compute(["tagger", "chunks"]), e2;
      }, lm = { tags: true }, um = { noAux: (e2, t2) => (t2.auxiliary.found && (e2 = e2.remove(t2.auxiliary)), e2), simple: (e2, t2) => {
        const n2 = t2.root;
        if (n2.has("#Modal")) return e2;
        let r2 = Wd(n2, "PastTense", { keepPunct: false });
        return r2 = "been" === r2 ? "was" : r2, "was" === r2 && (r2 = Fd(e2)), r2 && e2.replace(n2, r2, lm), e2;
      }, both: function(e2, t2) {
        return t2.root.has("be") ? (e2.replace("will", Fd(e2)), e2.remove("be")) : t2.negative.found ? (e2.replace("will", "did"), e2) : (e2 = um.simple(e2, t2), e2 = um.noAux(e2, t2));
      } }, cm = { infinitive: um.simple, "simple-present": um.simple, "simple-past": Ed, "simple-future": um.both, "present-conditional": (e2) => (e2.replace("be", "have been"), e2), "past-conditional": Ed, "auxiliary-future": (e2, t2) => (e2.replace("(is|are|am)", Fd(e2), lm), e2), "auxiliary-past": Ed, "auxiliary-present": (e2) => (e2.replace("(do|does)", "did", lm), e2), "modal-infinitive": (e2, t2) => (e2.has("can") ? e2.replace("can", "could", lm) : (e2.match(t2.root).replaceWith("have " + Wd(t2.root, "Participle")), e2.match("have").tag("Auxiliary")), e2), "modal-past": Ed, "want-infinitive": (e2) => (e2.replace("(want|wants)", "wanted", lm), e2.remove("will"), e2), "gerund-phrase": (e2, t2) => (t2.root = t2.root.not("#Gerund$"), um.simple(e2, t2), ((e3) => {
        e3.has("will not") ? e3.replace("will not", "have not") : e3.remove("will");
      })(e2), e2) }, hm = (e2, t2) => {
        const { root: n2, auxiliary: r2 } = t2;
        if (n2.has("#Modal")) return e2;
        let o2 = qd(n2, { keepPunct: false });
        if ("be" === o2 && t2.negative.has("not")) {
          const r3 = Td(e2);
          return e2.replace(n2, r3), e2.match(t2.negative).insertAfter("been"), e2.match(r3).tag("Auxiliary"), e2;
        }
        if (o2 = Wd(n2, "Participle", { keepPunct: false }), r2.has("(do|does|did)")) {
          const t3 = Td(e2);
          return e2.replace(n2, o2), e2.replace("(do|does|did)", t3).match(t3).tag("Auxiliary"), e2;
        }
        if (o2) {
          e2 = e2.replace(n2, o2);
          const t3 = Td(e2);
          e2.prepend(t3).match(t3).tag("Auxiliary"), e2.remove(r2);
        }
        return e2;
      }, dm = { infinitive: hm, "simple-present": hm, "simple-future": (e2, t2) => (e2.replace(t2.root, Wd(t2.root, "Participle")), e2.replace("will", Td(e2))), "present-conditional": (e2) => e2.replace("be", "have been"), "past-conditional": Ed, "auxiliary-future": (e2, t2) => {
        const n2 = Td(e2);
        return e2.replace("(is|are|am|was|were)", n2), e2.match("going").insertBefore("been"), e2.match("(have|has|been|be)").tag("Auxiliary"), e2.match("going").unTag("Auxiliary").tag("Gerund"), e2.match("to").unTag("Auxiliary").tag("Conjunction"), e2;
      }, "modal-infinitive": (e2, t2) => (e2.match(t2.root).replaceWith("have " + Wd(t2.root, "Participle")), e2.match("have").tag("Auxiliary"), e2), "modal-past": Ed, "modal-perfect-progressive": Ed }, mm = { tags: true }, pm = (e2, t2) => {
        const n2 = t2.root;
        let r2 = qd(n2);
        const o2 = Id(e2);
        return false === o2 && (r2 = Wd(n2, "PresentTense")), n2.has("#Copula") && (r2 = Vd(e2)), r2 && (e2 = e2.replace(n2, r2, mm), o2 || e2.not("#Particle").unTag("Infinitive"), e2.not("#Particle").tag("PresentTense")), e2;
      }, fm = (e2, t2) => {
        const n2 = t2.root, r2 = Wd(n2, "Gerund");
        return r2 && (e2 = e2.replace(n2, r2, mm)).not("#Particle").tag("Gerund"), e2;
      }, gm = { infinitive: pm, "simple-present": (e2, t2) => {
        const { conjugate: n2 } = e2.methods.two.transform.verb, { root: r2 } = t2;
        if (!r2.has("#Infinitive")) return pm(e2, t2);
        {
          const t3 = Od(e2).subject;
          if (Id(e2) || t3.has("i")) return e2;
          const o2 = r2.text("normal"), a2 = n2(o2, e2.model).PresentTense;
          o2 !== a2 && e2.replace(r2, a2, mm).not("#Particle").unTag("Infinitive").tag("PresentTense");
        }
        return e2;
      }, "simple-past": pm, "simple-future": (e2, t2) => {
        const { root: n2, auxiliary: r2 } = t2;
        if (r2.has("will") && n2.has("be")) {
          const t3 = Vd(e2);
          e2.replace(n2, t3), (e2 = e2.remove("will")).replace("not " + t3, t3 + " not");
        } else t2.negative.found ? e2.replace("will", Dd(e2)).match("(do|does)").tag("Auxiliary") : (pm(e2, t2), e2 = e2.remove("will"));
        return e2;
      }, "present-conditional": Ed, "past-conditional": (e2) => (e2.replace("been", "be"), e2.remove("have")), "auxiliary-future": (e2, t2) => {
        const n2 = Vd(e2);
        return e2.replace("(was|were)", n2), t2.root.has("#Gerund") && e2.has("going to be") ? (e2.remove("going to be"), e2) : (fm(e2, t2), e2.remove("(going|to)"), e2);
      }, "auxiliary-past": (e2, t2) => {
        if (t2.auxiliary.has("did")) {
          const n2 = Dd(e2);
          return e2.replace(t2.auxiliary, n2), e2;
        }
        return fm(e2, t2), e2.replace(t2.auxiliary, "is"), e2;
      }, "auxiliary-present": Ed, "modal-infinitive": Ed, "modal-past": (e2, t2) => (((e3, t3) => {
        const n2 = t3.root, r2 = qd(n2);
        r2 && (e3 = e3.replace(t3.root, r2, mm));
      })(e2, t2), e2.remove("have")), "gerund-phrase": (e2, t2) => (t2.root = t2.root.not("#Gerund$"), pm(e2, t2), e2.remove("(will|have)")), "want-infinitive": (e2, t2) => {
        let n2 = "wants";
        return Id(e2) && (n2 = "want"), e2.replace("(want|wanted|wants)", n2, mm), e2.remove("will"), e2;
      } }, bm = { tags: true }, vm = (e2, t2) => {
        const { root: n2, auxiliary: r2 } = t2;
        if (n2.has("#Modal")) return e2;
        const o2 = qd(n2);
        return "be" === o2 && t2.negative.has("not") ? (e2.replace(n2, "will"), e2.match(t2.negative).insertAfter("be"), e2) : (o2 && (e2 = e2.replace(n2, o2, bm)).not("#Particle").tag("Verb"), e2.prepend("will").match("will").tag("Auxiliary"), e2.remove(r2), e2);
      }, wm = { infinitive: vm, "simple-present": vm, "simple-past": vm, "simple-future": Ed, "present-conditional": (e2) => e2.replace("would", "will"), "past-conditional": (e2) => e2.replace("would", "will"), "auxiliary-future": (e2, t2) => e2.replace("(was|were)", Vd(e2)), "auxiliary-past": (e2) => e2.has("used") && e2.has("to") ? (e2.replace("used", "will"), e2.remove("to")) : (e2.replace("did", "will"), e2), "auxiliary-present": (e2) => e2.replace("(do|does)", "will"), "modal-infinitive": Ed, "modal-past": Ed, "gerund-phrase": (e2, t2) => (t2.root = t2.root.not("#Gerund$"), vm(e2, t2), e2.remove("(had|have)")), "want-infinitive": (e2) => (e2.replace("(want|wants|wanted)", "will want"), e2) }, ym = { tags: true }, Pm = { tags: true }, km = function(e2, t2) {
        const n2 = Dd(e2);
        return e2.prepend(n2 + " not"), e2;
      }, Nm = function(e2) {
        let t2 = e2.match("be");
        return t2.found ? (t2.prepend("not"), e2) : (t2 = e2.match("(is|was|am|are|will|were)"), t2.found ? (t2.append("not"), e2) : e2);
      }, Am = (e2) => e2.has("(is|was|am|are|will|were|be)"), $m = { "simple-present": (e2, t2) => true === Am(e2) ? Nm(e2) : (e2 = Bd(e2, t2), e2 = km(e2)), "simple-past": (e2, t2) => true === Am(e2) ? Nm(e2) : ((e2 = Bd(e2, t2)).prepend("did not"), e2), imperative: (e2) => (e2.prepend("do not"), e2), infinitive: (e2, t2) => true === Am(e2) ? Nm(e2) : km(e2), "passive-past": (e2) => {
        if (e2.has("got")) return e2.replace("got", "get", Pm), e2.prepend("did not"), e2;
        const t2 = e2.match("(was|were|had|have)");
        return t2.found && t2.append("not"), e2;
      }, "auxiliary-past": (e2) => {
        if (e2.has("used")) return e2.prepend("did not"), e2;
        const t2 = e2.match("(did|does|do)");
        return t2.found && t2.append("not"), e2;
      }, "want-infinitive": (e2, t2) => (e2 = km(e2)).replace("wants", "want", Pm) };
      var jm = { api: function(e2) {
        class Verbs extends e2 {
          constructor(e3, t2, n2) {
            super(e3, t2, n2), this.viewType = "Verbs";
          }
          parse(e3) {
            return this.getNth(e3).map(pd);
          }
          json(e3, t2) {
            const n2 = this.getNth(t2).map((t3) => {
              const n3 = t3.toView().json(e3)[0] || {};
              return n3.verb = (function(e4) {
                const t4 = pd(e4);
                e4 = e4.clone().toView();
                const n4 = $d(e4, t4);
                return { root: t4.root.text(), preAdverbs: rm(t4.adverbs.pre), postAdverbs: rm(t4.adverbs.post), auxiliary: om(t4.auxiliary), negative: t4.negative.found, prefix: om(t4.prefix), infinitive: am(t4.root), grammar: n4 };
              })(t3), n3;
            }, []);
            return n2;
          }
          subjects(e3) {
            return this.getNth(e3).map((e4) => (pd(e4), Od(e4).subject));
          }
          adverbs(e3) {
            return this.getNth(e3).map((e4) => e4.match("#Adverb"));
          }
          isSingular(e3) {
            return this.getNth(e3).filter((e4) => true !== Od(e4).plural);
          }
          isPlural(e3) {
            return this.getNth(e3).filter((e4) => true === Od(e4).plural);
          }
          isImperative(e3) {
            return this.getNth(e3).filter((e4) => e4.has("#Imperative"));
          }
          toInfinitive(e3) {
            return Ud(this.getNth(e3), "infinitive", (e4) => {
              const t2 = pd(e4), n2 = $d(e4, t2);
              return n2.isInfinitive ? e4 : (function(e5, t3) {
                e5.growLeft("@hasContraction+").contractions().expand(), t3 = pd(e5);
                const { root: n3, auxiliary: r2 } = t3, o2 = r2.terms().harden(), a2 = qd(n3);
                if ("be" === a2 && t3.negative.found) {
                  const t4 = Vd(e5);
                  return o2.found ? (e5.remove(n3), e5.match(o2).firstTerm().replaceWith(t4), e5.remove(o2.slice(1))) : e5.replace(n3, t4), e5.fullSentence().compute(["tagger", "chunks"]), e5;
                }
                if (a2 && e5.replace(n3, a2, sm).tag("Verb").firstTerm().tag("Infinitive"), o2.found && e5.remove(o2), t3.negative.found && !e5.has("never")) {
                  e5.has("not") || e5.prepend("not");
                  const t4 = Dd(e5);
                  e5.prepend(t4);
                }
                return e5.fullSentence().compute(["freeze", "lexicon", "preTagger", "postTagger", "unfreeze", "chunks"]), e5;
              })(e4, t2, n2.form);
            });
          }
          toPresentTense(e3) {
            return Ud(this.getNth(e3), "present", (e4) => {
              const t2 = pd(e4), n2 = $d(e4, t2);
              return n2.isInfinitive ? e4 : (function(e5, t3, n3) {
                return im(e5, t3, n3, "present") || (Object.hasOwn(gm, n3) ? ((e5 = gm[n3](e5, t3)).fullSentence().compute(["tagger", "chunks"]), e5) : e5);
              })(e4, t2, n2.form);
            });
          }
          toPastTense(e3) {
            return Ud(this.getNth(e3), "past", (e4) => {
              const t2 = pd(e4), n2 = $d(e4, t2);
              return n2.isInfinitive ? e4 : (function(e5, t3, n3) {
                return im(e5, t3, n3, "past") || (Object.hasOwn(cm, n3) ? ((e5 = cm[n3](e5, t3)).fullSentence().compute(["tagger", "chunks"]), e5) : e5);
              })(e4, t2, n2.form);
            });
          }
          toFutureTense(e3) {
            return Ud(this.getNth(e3), "future", (e4) => {
              const t2 = pd(e4), n2 = $d(e4, t2);
              return n2.isInfinitive ? e4 : (function(e5, t3, n3) {
                return im(e5, t3, n3, "future") || (e5.has("will") ? e5 : Object.hasOwn(wm, n3) ? ((e5 = wm[n3](e5, t3)).fullSentence().compute(["tagger", "chunks"]), e5) : e5);
              })(e4, t2, n2.form);
            });
          }
          toGerund(e3) {
            return Ud(this.getNth(e3), "gerund", (e4) => {
              const t2 = pd(e4), n2 = $d(e4, t2);
              return n2.isInfinitive ? e4 : (function(e5, t3, n3) {
                const r2 = im(e5, t3, n3, "gerund");
                if (r2) return r2;
                if (e5.has("#Gerund")) return e5;
                e5.growLeft("@hasContraction+").contractions().expand(), t3 = pd(e5);
                const { root: o2, auxiliary: a2 } = t3, s2 = qd(o2), i3 = Wd(o2, "Gerund");
                if (i3) {
                  const n4 = Vd(e5);
                  "be" === s2 && !a2.found && t3.negative.found ? (e5.replace(o2, n4), e5.match(t3.negative).insertAfter(i3)) : (e5.replace(o2, i3, ym), e5.remove(a2), e5.prepend(n4));
                }
                return e5.replace("not is", "is not"), e5.replace("not are", "are not"), e5.fullSentence().compute(["tagger", "chunks"]), e5;
              })(e4, t2, n2.form);
            });
          }
          toPastParticiple(e3) {
            return Ud(this.getNth(e3), "participle", (e4) => {
              const t2 = pd(e4), n2 = $d(e4, t2);
              return n2.isInfinitive ? e4 : (function(e5, t3, n3) {
                return im(e5, t3, n3, "participle") || (Object.hasOwn(dm, n3) ? ((e5 = dm[n3](e5, t3)).fullSentence().compute(["tagger", "chunks"]), e5) : ((e5 = hm(e5, t3)).fullSentence().compute(["tagger", "chunks"]), e5));
              })(e4, t2, n2.form);
            });
          }
          conjugate(e3) {
            const { conjugate: t2, toInfinitive: n2 } = this.world.methods.two.transform.verb;
            return this.getNth(e3).map((e4) => {
              const r2 = pd(e4), o2 = $d(e4, r2);
              "imperative" === o2.form && (o2.form = "simple-present");
              let a2 = r2.root.text("normal");
              if (!r2.root.has("#Infinitive")) {
                const t3 = zd(r2.root);
                a2 = n2(a2, e4.model, t3) || a2;
              }
              return t2(a2, e4.model);
            }, []);
          }
          isNegative() {
            return this.if("#Negative");
          }
          isPositive() {
            return this.ifNo("#Negative");
          }
          toPositive() {
            const e3 = this.match("do not #Verb");
            return e3.found && e3.remove("do not"), this.remove("#Negative");
          }
          toNegative(e3) {
            return this.getNth(e3).map((e4) => {
              const t2 = pd(e4);
              return (function(e5, t3, n2) {
                if (e5.has("#Negative")) return e5;
                if (Object.hasOwn($m, n2)) return $m[n2](e5, t3);
                let r2 = e5.matchOne("be");
                return r2.found ? (r2.prepend("not"), e5) : true === Am(e5) ? Nm(e5) : (r2 = e5.matchOne("(will|had|have|has|did|does|do|#Modal)"), r2.found ? (r2.append("not"), e5) : e5);
              })(e4, t2, $d(e4, t2).form);
            });
          }
          update(e3) {
            const t2 = new Verbs(this.document, e3);
            return t2._cache = this._cache, t2;
          }
        }
        Verbs.prototype.toPast = Verbs.prototype.toPastTense, Verbs.prototype.toPresent = Verbs.prototype.toPresentTense, Verbs.prototype.toFuture = Verbs.prototype.toFutureTense, e2.prototype.verbs = function(e3) {
          let t2 = (function(e4) {
            let t3 = e4.match("<Verb>");
            t3 = t3.not("#Conjunction"), t3 = t3.not("#Preposition");
            let n2 = e4.match("#Preposition (#Adverb|#Negative)+? [#Gerund]", 0);
            const r2 = "(being|having) (#Adverb|#Negative|#Auxiliary)+? (#PastTense|#Participle|#Gerund)";
            let o2 = e4.match("#Preposition (#Adverb|#Negative)+? [" + r2 + "]", 0);
            for (n2 = n2.concat(o2); n2.found; ) {
              o2 = n2.growRight("(and|or) (#Adverb|#Negative)+? " + r2);
              const e5 = o2.growRight("(and|or) (#Adverb|#Negative)+? #Gerund");
              if (e5.wordCount() === n2.wordCount()) break;
              n2 = e5;
            }
            return t3 = t3.not(n2.terms()), t3 = t3.splitAfter("@hasComma"), t3 = t3.splitAfter("[(do|did|am|was|is|will)] (is|was)", 0), t3 = t3.splitBefore("(#Verb && !#Copula && !#Auxiliary) [being] #Verb", 0), t3 = t3.splitBefore("(#Verb && !#Auxiliary) [to be] #Verb", 0), t3 = t3.splitAfter("[help] #PresentTense", 0), t3 = t3.splitBefore("(#PresentTense|#PastTense) [#Copula]$", 0), t3 = t3.splitBefore("(#PresentTense|#PastTense) [will be]$", 0), t3 = t3.splitBefore("(#PresentTense|#PastTense) [(had|has)]", 0), t3 = t3.not("#Reflexive$"), t3 = t3.not("#Adjective"), t3 = t3.splitAfter("[#PastTense] #PastTense", 0), t3 = t3.splitAfter("[#PastTense] #Auxiliary+ #PastTense", 0), t3 = t3.splitAfter("#Copula [#Gerund] #PastTense", 0), t3 = t3.if("#Verb"), t3.has("(#Verb && !#Auxiliary) #Adverb+? #Copula") && (t3 = t3.splitBefore("#Copula")), t3;
          })(this);
          return t2 = t2.getNth(e3), new Verbs(this.document, t2.pointer);
        };
      } };
      const Cm = function(e2, t2) {
        const n2 = t2.match(e2);
        if (n2.found) {
          const e3 = n2.pronouns().refersTo();
          if (e3.found) return e3;
        }
        return t2.none();
      }, xm = function(e2) {
        if (!e2.found) return e2;
        const [t2] = e2.fullPointer[0];
        return t2 && t2 > 0 ? e2.update([[t2 - 1]]) : e2.none();
      }, Gm = function(e2, t2) {
        let n2 = e2.people();
        return n2 = (function(e3, t3) {
          return "m" === t3 ? e3.filter((e4) => !e4.presumedFemale().found) : "f" === t3 ? e3.filter((e4) => !e4.presumedMale().found) : e3;
        })(n2, t2), n2.found ? n2.last() : (n2 = e2.nouns("#Actor"), n2.found ? n2.last() : "f" === t2 ? Cm("(she|her|hers)", e2) : "m" === t2 ? Cm("(he|him|his)", e2) : e2.none());
      }, Hm = function(e2) {
        const t2 = e2.nouns();
        let n2 = t2.isPlural().notIf("#Pronoun");
        if (n2.found) return n2.last();
        const r2 = Cm("(they|their|theirs)", e2);
        return r2.found ? r2 : (n2 = t2.match("(somebody|nobody|everybody|anybody|someone|noone|everyone|anyone)"), n2.found ? n2.last() : e2.none());
      }, Om = function(e2, t2) {
        let n2 = e2.before(), r2 = t2(n2);
        return r2.found ? r2 : (n2 = xm(e2), r2 = t2(n2), r2.found ? r2 : (n2 = xm(n2), r2 = t2(n2), r2.found ? r2 : e2.none()));
      };
      var Em = { compute: { coreference: function(e2) {
        e2.pronouns().if("(he|him|his|she|her|hers|they|their|theirs|it|its)").forEach((e3) => {
          let t2 = null;
          e3.has("(he|him|his)") ? t2 = Om(e3, (e4) => Gm(e4, "m")) : e3.has("(she|her|hers)") ? t2 = Om(e3, (e4) => Gm(e4, "f")) : e3.has("(they|their|theirs)") && (t2 = Om(e3, Hm)), t2 && t2.found && (function(e4, t3) {
            t3 && t3.found && (e4.docs[0][0].reference = t3.ptrs[0]);
          })(e3, t2);
        });
      } }, api: function(e2) {
        class Pronouns extends e2 {
          constructor(e3, t2, n2) {
            super(e3, t2, n2), this.viewType = "Pronouns";
          }
          hasReference() {
            return this.compute("coreference"), this.filter((e3) => e3.docs[0][0].reference);
          }
          refersTo() {
            return this.compute("coreference"), this.map((e3) => {
              if (!e3.found) return e3.none();
              const t2 = e3.docs[0][0];
              return t2.reference ? e3.update([t2.reference]) : e3.none();
            });
          }
          update(e3) {
            const t2 = new Pronouns(this.document, e3);
            return t2._cache = this._cache, t2;
          }
        }
        e2.prototype.pronouns = function(e3) {
          let t2 = this.match("#Pronoun");
          return t2 = t2.getNth(e3), new Pronouns(t2.document, t2.pointer);
        };
      } };
      return m.plugin(Tc), m.plugin({ api: function(e2) {
        class Adverbs extends e2 {
          constructor(e3, t2, n2) {
            super(e3, t2, n2), this.viewType = "Adverbs";
          }
          conjugate(e3) {
            return this.getNth(e3).map((e4) => {
              const t2 = (function(e5) {
                return e5.compute("root").text("root");
              })(e4);
              return { Adverb: e4.text("normal"), Adjective: t2 };
            }, []);
          }
          json(e3 = {}) {
            const t2 = this.methods.two.transform.adjective.fromAdverb;
            return e3.normal = true, this.map((n2) => {
              const r2 = n2.toView().json(e3)[0] || {};
              return r2.adverb = { adjective: t2(r2.normal) }, r2;
            }, []);
          }
        }
        e2.prototype.adverbs = function(e3) {
          let t2 = this.match("#Adverb");
          return t2 = t2.getNth(e3), new Adverbs(t2.document, t2.pointer);
        };
      } }), m.plugin(Lc), m.plugin(Em), m.plugin(ah), m.plugin(dh), m.plugin(Nh), m.plugin(td2), m.plugin(sd), m.plugin(Rd), m.plugin(nm), m.plugin(jm), m;
    });
  }
});

// engine/nlp.js
var require_nlp = __commonJS({
  "engine/nlp.js"(exports2, module2) {
    "use strict";
    var nlp = require_compromise();
    module2.exports = nlp.default || nlp;
  }
});

// engine/rules.js
var require_rules = __commonJS({
  "engine/rules.js"(exports2, module2) {
    "use strict";
    var A = "['\u2019]";
    var PHRASE_RULES = {
      "sl-negpar": [
        // negative parallelism: "not just X", "it's not X, it's Y"
        /\bnot (?:just|only|merely|simply)\b/gi,
        new RegExp("\\b(?:(?:it|this|that)(?:" + A + "s| is| was) not|(?:it|this|that) (?:isn" + A + "t|wasn" + A + "t))\\b[^.;!?]{1,60}?[,;:\u2014\u2013-]\\s*(?:it|this|that)(?:" + A + "s| is| was)\\b", "gi"),
        new RegExp("\\b(?:isn" + A + "t|wasn" + A + "t|not) about\\b[^.;!?]{1,60}?\\b(?:it" + A + "s|it is|it was|but) about\\b", "gi")
      ],
      "sl-copdodge": [
        // fake-fancy verbs dodging "is"/"are"
        /\b(?:serv(?:e|es|ed|ing)|stand(?:s|ing)?|stood|act(?:s|ed|ing)?|function(?:s|ed|ing)?) as\b/gi,
        /\b(?:boasts?|boasted|boasting|embod(?:y|ies|ied|ying))\b/gi
      ],
      "sl-throat": [
        // throat-clearing and summary openers
        new RegExp("\\bit(?:" + A + "s| is) (?:worth|important|crucial|essential|key) (?:to )?(?:noting|note|mention|remember|understand)(?: that)?\\b", "gi"),
        /\b(?:it could be said|one might (?:argue|consider)|needless to say|at the end of the day|when it comes to)\b/gi,
        /^(?:overall|ultimately|in conclusion|in the end|in summary|all in all)\b/gi
      ],
      "sl-road": [
        // roadmap and signposting: the "tidy, self-announcing" post
        /\bin this (?:post|article|essay|piece|guide)\b/gi,
        new RegExp("\\b(?:we|i)(?:" + A + "ll| will) (?:cover|walk you through|explore|look at|dive into|break down|unpack)\\b", "gi"),
        new RegExp("\\b(?:let" + A + "s (?:dive|unpack|explore|break)|let me (?:walk|show|explain)|by the end of (?:this|the)|here" + A + "s (?:the (?:thing|kicker|catch)|what|how|why))\\b", "gi")
      ],
      "sl-concede": [
        // concession markers opening a sentence; caveats belong in one place
        /^(?:that said|that being said|having said that|of course|to be fair|granted|admittedly|in fairness|to be clear|mind you|even so)\b/gi
      ],
      "sl-wordy": [
        // circumlocution
        /\b(?:in order to|the process of|due to the fact that|a number of|at this point in time|in the event that|for the purpose of|has the ability to|(?:is|are) able to|in spite of the fact that|with (?:regard|respect) to|on a (?:daily|regular) basis|in the near future|a large number of|the majority of|each and every|first and foremost|it should be noted that|as a matter of fact|at the present time|the fact that|for all intents and purposes)\b/gi
      ],
      "sl-uncontr": [
        // formal uncontracted forms
        /\b(?:do|does|did|is|are|was|were|has|have|had|will|would|could|should) not\b|\bcannot\b/gi,
        /\b(?:it|that|there|what|who) is\b|\b(?:I|we|you|they) (?:am|are|have|will|would)\b/gi
      ],
      "sl-simile": [
        /(?<!['\u2019]d\s)(?<!\b(?:I|you|we|they|would|do|don['\u2019]t|did|didn['\u2019]t|to|really|just|also|people)\s)\blike (?:a|an|the|some|she|he|they)\b|\bas (?:if|though)\b|\bas (?!(?:well|soon|long|far|much|many|often|good|follows)\b)\w+ as\b/gi
      ],
      "sl-vnoun": [
        // vague nouns
        /\b(?:things?|stuff|aspects?|factors?|elements?|issues?|situations?|concepts?)\b/gi
      ],
      "sl-tagadv": [
        // adverb in a dialogue tag ("said sadly")
        /\b(?:said|asked|replied|answered|whispered|shouted|muttered|called|cried|added|continued|exclaimed|retorted|sighed|snapped|growled|hissed) (\w+ly)\b/gi
      ],
      "sl-person": [
        // personified abstractions
        /\b(?:silence|darkness|shadows?|night|time|fear|hope|grief|wind|morning|city|house|room|air|memory|memories|truth|doubt|sorrow|anger|despair) (?:whispered|watched|stirred|danced|crept|swallowed|embraced|wrapped|spoke|screamed|breathed|sang|waited|beckoned|loomed|hung heavy|pressed in|closed in|settled over)\b/gi,
        /\ba weight (?:lifted|settled|pressed)\b|\bthe walls came down\b/gi
      ],
      "sl-crutch": [
        // manufactured urgency, and the reflex narrated as cognition
        /\b(?:suddenly|instantly|all at once|out of nowhere)\b/gi,
        new RegExp("\\b(?:before|until) (?:(?:his|her|my|their|our|the) (?:mind|brain|thoughts?)|(?:he|she|I|they|we) (?:could|had|even)) (?:caught up|process(?:ed)?|think|realized|registered)\\b", "gi")
      ],
      "sl-attrib": [
        // vague attribution
        /\b(?:experts|studies|research|critics|scientists|analysts|many people|some people) (?:say|says|show|shows|suggest|suggests|believe|claim|agree|argue)\b/gi,
        /\b(?:it is|it's) (?:widely|commonly|generally) (?:believed|known|accepted|thought)\b/gi
      ],
      "sl-hedge": [
        /\b(?:perhaps|maybe|might|arguably|appeared|seems?|seemed|i would argue)\b/gi
      ],
      "sl-filter": [
        // story filter words
        /\b(?:saw|felt|noticed|realized|realised|heard|seemed|thought|knew|wondered|watched|could see|tried to)\b/gi
      ],
      "sl-misused": [
        // commonly misused: spellings and context slips (its/it's, could of, then/than...)
        /\b(?:alot|irregardless|supposably|definately|seperate|occured|untill|recieve)\b/gi,
        /\b(?:could|would|should|must|might|may) of\b/gi,
        new RegExp("\\bits (?:a|an|the|is|was|were|are|been|not|going|got)\\b|\\bit" + A + "s own\\b", "gi"),
        /\btheir (?:is|are|was|were|not|going)\b/gi,
        /\bthere (?:own|favou?rite|car|house|home|dog|friends?|family|kids?|children|mother|father|parents?|job)\b/gi,
        /\byour (?:welcome|not|going|gonna|a|an|the|is|are|was|were)\b/gi,
        /\b(?:more|less|fewer|better|worse|rather|greater|higher|lower|larger|smaller|bigger|older|younger|faster|slower|stronger|weaker|easier|harder|longer|shorter|closer) then\b/gi,
        new RegExp("\\b(?:is|are|was|were|be|am|been|it" + A + "s|that" + A + "s|way|far|not) to (?:much|many)\\b", "gi"),
        new RegExp("\\b(?:will|would|could|should|can|might|may|must|don" + A + "t|doesn" + A + "t|didn" + A + "t|won" + A + "t|not) loose\\b", "gi"),
        /\b(?:the|an?|his|her|my|their|its|no|any) affects?\b/gi,
        /\baccept for\b|\bquiet an?\b|\b(?:have|has|had) lead\b/gi,
        /\b(?:peaked|peeked) (?:my|his|her|their|our|your|its) (?:interest|curiosity|attention)\b/gi
      ],
      "sl-stock": [
        // stock emotion, body language cliches and body-as-observer phrasing
        new RegExp("\\beyes (?:danced|sparkled|twinkled|glinted)\\b|\\b(?:pursed|furrowed) (?:her|his|my|their) (?:lips|brow)\\b|\\b(?:her|his|my) (?:heart|pulse) (?:raced|pounded|hammered|skipped|sank|leapt)\\b|\\bfingers (?:danced|drummed|tapped)\\b|\\ba (?:shiver|chill) (?:ran|crept|went) (?:down|up)\\b|\\bbreath (?:she|he|I) (?:didn" + A + "t|did not) know (?:she|he|I) was holding\\b|\\bbutterflies in (?:her|his|my) stomach\\b|\\bblood (?:ran|went) cold\\b|\\btime (?:seemed to )?(?:slow(?:ed)?|stop(?:ped)?|stood still)\\b", "gi"),
        /\bsomething (?:shifted|changed|cracked|broke|stirred|tightened|clicked|loosened|unfurled|settled)\b/gi,
        /\b(?:did|does) something (?:complicated|strange|funny|odd)\b/gi,
        /\b(?:jaw|throat|chest|stomach|pulse|heart|hands?|fists?|shoulders?) (?:tight(?:ened|ening)?|clench(?:ed|ing)?|racing|pounding|hammering|clos(?:ed|ing)|tensed|knotted)\b/gi
      ]
    };
    var FILLER = new Set(`very really quite rather somewhat fairly pretty extremely incredibly
absolutely totally completely utterly literally actually basically simply just definitely
honestly seriously obviously clearly essentially virtually practically`.split(/\s+/));
    var FILLER_PHRASES = /\b(a bit|a little bit|sort of|kind of)\b/gi;
    var PUNCT = /[—;]/g;
    var DIALOGUE = /["\u201c][^"\u201d]*(?:["\u201d]|$)/g;
    var VAGUE = /* @__PURE__ */ new Set(["it", "this", "that", "these", "those", "they", "them", "there"]);
    var RADAR_STOP = new Set(`about above after again against all also always another any because been before being below between both
could does doing down during each even every from further have having here into just like made make many more most much must never
only other over same shall should since some still such than that their them then there these they this those through under until
upon very want were what when where which while whose will with would your first one two three came come says know knew think
thought saw see seen get got go went back well really`.split(/\s+/));
    var FANCY_TAGS = /\b(?:exclaimed|queried|retorted|interjected|proclaimed|declared|announced|stated|remarked|opined|quipped|chimed|breathed|murmured|cooed|gasped|bellowed|barked|croaked|purred)\b/gi;
    var NEUTRAL_TAG = /\b(?:said|asked|replied|answered|says|asks)\b/gi;
    var LINKERS = /* @__PURE__ */ new Set(["it", "they", "he", "she", "this", "that", "these", "those", "such", "which", "i", "we", "you", "my", "our", "your", "and", "but", "so", "because", "however", "then", "also", "instead", "otherwise", "meanwhile", "therefore", "thus", "now", "next", "still", "yet"]);
    var CONTRACTION = /\b(?:\w+n['\u2019]t|\w+['\u2019](?:re|ve|ll|d|m)|(?:it|that|there|here|he|she|what|who|let)['\u2019]s)\b/gi;
    var NOM_RE = /(?:tion|sion|ment|ness|ity|ance|ence|ism)s?$/;
    var NOM_STOP = new Set(`question questions nation nations station stations section sections moment moments document documents comment comments element elements government department apartment environment equipment instrument experiment experiments tournament monument garment argument arguments community city cities university family business witness darkness kindness fitness sadness happiness weakness loneliness silence presence absence audience science conscience evidence sentence sentences difference pretence residence distance instance`.split(/\s+/));
    var SPEC_TAGS = /* @__PURE__ */ new Set(["ProperNoun", "Place", "Organization", "Person", "Month", "Weekday", "Acronym"]);
    module2.exports = { A, PHRASE_RULES, FILLER, FILLER_PHRASES, PUNCT, DIALOGUE, VAGUE, RADAR_STOP, FANCY_TAGS, NEUTRAL_TAG, LINKERS, CONTRACTION, NOM_RE, NOM_STOP, SPEC_TAGS };
  }
});

// engine/analyze.js
var require_analyze = __commonJS({
  "engine/analyze.js"(exports2, module2) {
    "use strict";
    var { A, PHRASE_RULES, FILLER, FILLER_PHRASES, PUNCT, DIALOGUE, VAGUE, RADAR_STOP, FANCY_TAGS, NEUTRAL_TAG, LINKERS, CONTRACTION, NOM_RE, NOM_STOP, SPEC_TAGS } = require_rules();
    var LONG_WORDS = 25;
    var VERY_LONG_WORDS = 45;
    var OPENER_RUN = 3;
    var EVEN_RUN = 3;
    var ZIGZAG_RUN = 6;
    var ZIGZAG_DIFF = 8;
    var SHORT_PARA_WORDS = 15;
    var METRO_RUN = 4;
    var WPM = 238;
    var THIRD = /* @__PURE__ */ new Set(["he", "she", "him", "her", "his", "hers", "himself", "herself"]);
    var SECOND = /* @__PURE__ */ new Set(["you", "your", "yours", "yourself"]);
    var SHORT_SENT = 5;
    var BARE_SPEECH = 5;
    var STACC_RUN = 3;
    var PARAOPEN_RUN = 3;
    var TAGRUN = 4;
    var TALK_RUN = 6;
    var RADAR_WINDOW = 25;
    var RADAR_MIN = 6;
    function maskLine(text) {
      const blank = (m) => " ".repeat(m.length);
      return text.replace(/`[^`]*`/g, blank).replace(/\]\([^)]*\)/g, blank).replace(/https?:\/\/\S+/g, blank).replace(/\[\[([^\]|]*\|)?/g, blank).replace(/\]\]/g, blank).replace(/%%[^%]*%%/g, blank).replace(/\$[^$\n]+\$/g, blank).replace(/\[\^[^\]]+\]/g, blank).replace(/^\s*(#{1,6}\s|(?:>\s?)+|[-*+]\s|\d+[.)]\s)(\[.\]\s)?(\[![^\]]+\][+-]?\s?)?/, blank).replace(/[*~=]+|(?<![\p{L}\p{N}])_+|_+(?![\p{L}\p{N}])|[[\]]/gu, blank).replace(/<[^>]+>/g, blank);
    }
    function wordCount(s) {
      return (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
    }
    function syllables(word) {
      const w = word.toLowerCase().replace(/[^a-z]/g, "");
      if (!w) return 1;
      if (w.length <= 3) return 1;
      const m = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "").match(/[aeiouy]{1,2}/g);
      return m ? m.length : 1;
    }
    function frontmatterEnd(text) {
      if (!/^---[ \t]*\n/.test(text)) return 0;
      const re = /\n(?:---|\.\.\.)[ \t]*(?:\n|$)/g;
      re.lastIndex = 3;
      const m = re.exec(text);
      return m ? m.index + m[0].length : 0;
    }
    function skippedLines(lines2, fmEnd) {
      const skip = /* @__PURE__ */ new Set();
      let fence = null;
      for (let i2 = 0; i2 < lines2.length; i2++) {
        if (lines2[i2].from < fmEnd) {
          skip.add(i2);
          continue;
        }
        const f = /^\s*(```+|~~~+)/.exec(lines2[i2].text);
        if (fence) {
          skip.add(i2);
          if (f && f[1][0] === fence[0] && f[1].length >= fence.length) fence = null;
          continue;
        }
        if (f) {
          fence = f[1];
          skip.add(i2);
        }
      }
      return skip;
    }
    function toBlocks(text) {
      const lines2 = [];
      let off = 0;
      for (const t of text.split("\n")) {
        lines2.push({ from: off, text: t });
        off += t.length + 1;
      }
      const skip = skippedLines(lines2, frontmatterEnd(text));
      const blocks = [];
      let cur = null;
      const close = () => {
        if (cur) {
          blocks.push(cur);
          cur = null;
        }
      };
      lines2.forEach((l, i2) => {
        if (skip.has(i2) || !l.text.trim() || /^\s*([-*_]\s*){3,}$/.test(l.text) || /^\s*!\[/.test(l.text)) return close();
        const masked = maskLine(l.text);
        if (/^\s{0,3}#{1,6}\s|^\s*([-*+]|\d+[.)])\s|^\s*>|^\s*\|/.test(l.text)) {
          close();
          blocks.push({ from: l.from, text: masked, prose: false, kind: /^\s{0,3}#{1,6}\s/.test(l.text) ? "heading" : /^\s*([-*+]|\d+[.)])\s/.test(l.text) ? "list" : "other" });
        } else if (cur) {
          cur.text += "\n" + masked;
        } else {
          cur = { from: l.from, text: masked, prose: true };
        }
      });
      close();
      return blocks;
    }
    function bucket(tags) {
      if (tags.includes("Adverb")) return "adv";
      if (tags.includes("Adjective")) return "adj";
      if (tags.includes("Verb") || tags.includes("Auxiliary") || tags.includes("Modal") || tags.includes("Copula")) return "verb";
      if (tags.includes("Conjunction") || tags.includes("Preposition") || tags.includes("Connector")) return "conj";
      if (tags.includes("Noun") || tags.includes("Pronoun")) return "noun";
      return null;
    }
    function stemOf(lw) {
      const rw = lw.replace(/[^a-z']/g, "");
      if (rw.length < 4 || RADAR_STOP.has(rw)) return null;
      const st = rw.replace(/(ing|ed|es|s)$/, "");
      return st.length >= 4 ? st : rw;
    }
    function analyzeBlock(nlp, text, prose) {
      const hits = [], sents = [], toks = [];
      let nWords = 0, nAdv = 0, syl = 0, nTok = 0, nPast = 0, nThird = 0, nSecond = 0, nAdj = 0, nComplex = 0, nContr = 0, nSpec = 0;
      const lws = [], blockStems = /* @__PURE__ */ new Set(), tagPos = [];
      const add = (from, to, cls) => {
        if (to > from) hits.push({ from, to, cls });
      };
      const spans = [];
      DIALOGUE.lastIndex = 0;
      let md;
      while (md = DIALOGUE.exec(text)) {
        if (md[0].length < 2) {
          DIALOGUE.lastIndex++;
          continue;
        }
        spans.push([md.index, md.index + md[0].length]);
        add(md.index, md.index + md[0].length, "sl-dialogue");
      }
      const inSpan = (i2) => spans.some((sp) => i2 >= sp[0] && i2 < sp[1]);
      for (const s of nlp(text).json({ offset: true })) {
        const terms = [];
        for (const t of s.terms) {
          const from = t.offset.start, to = from + t.offset.length;
          if (to > from && /[\p{L}\p{N}]/u.test(text.slice(from, to))) terms.push({ from, to, tags: t.tags, lw: t.text.toLowerCase() });
        }
        if (!terms.length) continue;
        const sFrom = terms[0].from;
        let sTo = terms[terms.length - 1].to;
        while (/[.!?…"”'’)\]]/.test(text[sTo] || "")) sTo++;
        const stext = text.slice(sFrom, sTo);
        const words = wordCount(stext);
        const stems = [], openStems = [];
        const t0 = terms[0], t1 = terms[1];
        if (VAGUE.has(t0.lw) && !(/^(this|that|these|those)$/.test(t0.lw) && t1 && /Noun|Adjective|Value|Cardinal/.test(t1.tags.join(" ")))) add(t0.from, t0.to, "sl-vague");
        let run = null, passive = false;
        terms.forEach((t, i2) => {
          const stm = stemOf(t.lw);
          if (stm && t.lw.replace(/[^a-z']/g, "").length >= RADAR_MIN) toks.push({ i: nTok + i2, key: stm, from: t.from, to: t.to });
          const b = bucket(t.tags);
          if (b) add(t.from, t.to, "sl-" + b);
          if (b === "adv") nAdv++;
          if (b === "adj") nAdj++;
          lws.push(t.lw);
          if (stm) {
            stems.push(stm);
            blockStems.add(stm);
            if (i2 < 4) openStems.push(stm);
          }
          if (!t.tags.includes("ProperNoun") && syllables(t.lw) >= 3) nComplex++;
          const raw = text.slice(t.from, t.to);
          const isSpec = !/^i['\u2019]|^i$/.test(t.lw) && (t.tags.some((g) => SPEC_TAGS.has(g)) && (!t.tags.includes("Acronym") || /^[A-Z]{2,}$/.test(raw)) || /\d/.test(raw) && t.tags.some((g) => g === "Value" || g === "Cardinal" || g === "Money" || g === "Percent"));
          if (isSpec) {
            nSpec++;
            add(t.from, t.to, "sl-spec");
          }
          if (NOM_RE.test(t.lw) && t.lw.length >= 7 && !NOM_STOP.has(t.lw) && !/^[A-Z]/.test(text[t.from])) add(t.from, t.to, "sl-nom");
          if (t.tags.includes("PastTense")) nPast++;
          if (THIRD.has(t.lw)) nThird++;
          else if (SECOND.has(t.lw)) nSecond++;
          if (FILLER.has(t.lw)) add(t.from, t.to, "sl-filler");
          const prev = terms[i2 - 1];
          if (prev && prev.lw === t.lw && /^[a-z']+$/.test(t.lw) && t.lw !== "had" && t.lw !== "that" && !text.slice(prev.to, t.from).trim()) add(prev.from, t.to, "sl-repeat");
          if (t.lw === "which" && prev && /,\s*$/.test(text.slice(prev.to, t.from))) add(t.from, t.to, "sl-which");
          if (t.tags.includes("Passive") || run && t.tags.includes("Auxiliary")) {
            run = run || { from: t.from, n: 0 };
            run.to = t.to;
            run.n++;
          } else if (run) {
            if (run.n) {
              add(run.from, run.to, "sl-passive");
              passive = true;
            }
            run = null;
          }
        });
        if (run && run.n) {
          add(run.from, run.to, "sl-passive");
          passive = true;
        }
        FILLER_PHRASES.lastIndex = 0;
        let m;
        while (m = FILLER_PHRASES.exec(stext)) add(sFrom + m.index, sFrom + m.index + m[0].length, "sl-filler");
        for (let i2 = 0; i2 + 3 < terms.length; i2++) {
          const [a, b, c, d] = [terms[i2], terms[i2 + 1], terms[i2 + 2], terms[i2 + 3]];
          const ba = bucket(a.tags);
          if (!ba || ba === "conj" || ba !== bucket(b.tags) || ba !== bucket(d.tags)) continue;
          if (c.lw !== "and" && c.lw !== "or") continue;
          if (/^\s*,\s*$/.test(text.slice(a.to, b.from)) && /^\s*,?\s*$/.test(text.slice(b.to, c.from)) && /^\s+$/.test(text.slice(c.to, d.from)))
            add(a.from, d.to, "sl-triplet");
        }
        for (const cls in PHRASE_RULES) for (const re of PHRASE_RULES[cls]) {
          re.lastIndex = 0;
          while (m = re.exec(stext)) {
            if (!m[0]) {
              re.lastIndex++;
              continue;
            }
            if (cls === "sl-tagadv" && m[1]) add(sFrom + m.index + m[0].length - m[1].length, sFrom + m.index + m[0].length, cls);
            else add(sFrom + m.index, sFrom + m.index + m[0].length, cls);
          }
        }
        CONTRACTION.lastIndex = 0;
        nContr += (stext.match(CONTRACTION) || []).length;
        FANCY_TAGS.lastIndex = 0;
        while (m = FANCY_TAGS.exec(stext)) {
          const ctx = text.slice(Math.max(0, sFrom + m.index - 14), sFrom + m.index + m[0].length + 14);
          if (/["\u201c\u201d]/.test(ctx)) add(sFrom + m.index, sFrom + m.index + m[0].length, "sl-tagfancy");
        }
        if (/\?["\u201d\u2019')\]]*$/.test(stext) && !inSpan(sFrom + stext.lastIndexOf("?"))) add(sFrom, sTo, "sl-rhetq");
        for (let i2 = 0; i2 < terms.length; ) {
          const bk = bucket(terms[i2].tags);
          if (bk !== "adv" && bk !== "adj") {
            i2++;
            continue;
          }
          let j = i2;
          while (j + 1 < terms.length) {
            const n1 = terms[j + 1];
            if (bucket(n1.tags) === bk && /^[\s,]*$/.test(text.slice(terms[j].to, n1.from))) j++;
            else if ((n1.lw === "and" || n1.lw === "or") && terms[j + 2] && bucket(terms[j + 2].tags) === bk) j += 2;
            else break;
          }
          const cnt = terms.slice(i2, j + 1).filter((t) => bucket(t.tags) === bk).length;
          if (cnt >= (bk === "adv" ? 2 : 3)) add(terms[i2].from, terms[j].to, "sl-stack");
          i2 = j + 1;
        }
        if (words <= 8 && /^not\b/i.test(stext)) add(sFrom, sTo, "sl-negpar");
        if (prose) {
          if (words >= VERY_LONG_WORDS) add(sFrom, sTo, "sl-vlong");
          else if (words >= LONG_WORDS) add(sFrom, sTo, "sl-long");
        }
        nTok += terms.length;
        nWords += words;
        syl += (stext.match(/[A-Za-z]+/g) || []).reduce((n, w) => n + syllables(w), 0);
        sents.push({ from: sFrom, to: sTo, words, text: stext, first: terms[0].lw, firstTo: terms[0].to, passive, stems: [...new Set(stems)], open: openStems, openTo: terms[Math.min(3, terms.length - 1)].to, link: LINKERS.has(terms[0].lw) || bucket(terms[0].tags) === "adv" });
      }
      PUNCT.lastIndex = 0;
      let m2;
      while (m2 = PUNCT.exec(text)) {
        add(m2.index, m2.index + 1, "sl-punct");
        if (m2[0] === ";" && inSpan(m2.index)) add(m2.index, m2.index + 1, "sl-dlgsemi");
      }
      NEUTRAL_TAG.lastIndex = 0;
      let mt;
      while (mt = NEUTRAL_TAG.exec(text)) if (!inSpan(mt.index)) tagPos.push([mt.index, mt.index + mt[0].length]);
      if (prose && sents.length >= 2) {
        const last = sents[sents.length - 1], prev = sents[sents.length - 2];
        if (last.words <= 8 && prev.words >= 10 && /^(?:and )?(?:that|this|it)(?:['’]s| was| is| were)\b/i.test(last.text)) add(last.from, last.to, "sl-closer");
      }
      if (prose && sents.length) {
        const last = sents[sents.length - 1];
        const wt = /,\s+((?:(?!(?:(?:some|no|any|every)?thing|morning|evening|king|string|spring|ring|wing|ceiling|darling|sibling|swing|bring|sing|cling)\b)[a-z]+ing|a (?:reminder|testament|symbol|sign|promise)|proof|evidence)\b[^,.;!?]*)[.!?…"”']*$/i.exec(last.text);
        if (wt && wordCount(wt[1]) >= 3) add(last.from + wt.index + wt[0].indexOf(wt[1]), last.to, "sl-tail");
      }
      const dlg = (text.match(/["“][^"”]*["”]/g) || []).reduce((n, q) => n + wordCount(q), 0);
      const outside = spans.reduce((t, sp) => t.slice(0, sp[0]) + " ".repeat(sp[1] - sp[0]) + t.slice(sp[1]), text);
      return { hits, sents, toks, nTok, nWords, nAdv, nPast, nThird, nSecond, nAdj, nComplex, nContr, nSpec, lws, stems: [...blockStems], tagPos, outsideWords: wordCount(outside), syl, dlg, dlgPara: /^\s*["“]/.test(text) };
    }
    var meanOf = (a) => a.reduce((x2, y) => x2 + y, 0) / a.length;
    var sdOf = (a) => {
      const m = meanOf(a);
      return Math.sqrt(meanOf(a.map((x2) => (x2 - m) ** 2)));
    };
    function lumpiness(x2, win = 10) {
      const v = [];
      for (let i2 = 0; i2 + win <= x2.length; i2 += win) v.push(sdOf(x2.slice(i2, i2 + win)) ** 2);
      if (v.length < 3 || !meanOf(v)) return null;
      return sdOf(v) / meanOf(v);
    }
    function dfaExponent(x2) {
      const N = x2.length;
      if (N < 40) return null;
      const mu = meanOf(x2);
      const y = [];
      let c = 0;
      for (const v of x2) {
        c += v - mu;
        y.push(c);
      }
      const pts = [];
      for (let n = 4; n <= Math.floor(N / 4); n = Math.ceil(n * 1.35)) {
        const k = Math.floor(N / n);
        let F = 0;
        for (let b = 0; b < k; b++) {
          const seg = y.slice(b * n, (b + 1) * n), tm = (n - 1) / 2, sm = meanOf(seg);
          let num = 0, den = 0;
          for (let i2 = 0; i2 < n; i2++) {
            num += (i2 - tm) * (seg[i2] - sm);
            den += (i2 - tm) ** 2;
          }
          const sl = num / den, ic = sm - sl * tm;
          for (let i2 = 0; i2 < n; i2++) F += (seg[i2] - (sl * i2 + ic)) ** 2;
        }
        if (F > 0) pts.push([Math.log(n), Math.log(Math.sqrt(F / (k * n)))]);
      }
      if (pts.length < 4) return null;
      const xm = meanOf(pts.map((p) => p[0])), ym = meanOf(pts.map((p) => p[1]));
      let nu = 0, de = 0;
      for (const [a, b] of pts) {
        nu += (a - xm) * (b - ym);
        de += (a - xm) ** 2;
      }
      return nu / de;
    }
    function mattr(ws, win = 50) {
      if (!ws.length) return 0;
      if (ws.length <= win) return new Set(ws).size / ws.length;
      const c = /* @__PURE__ */ new Map();
      let uniq = 0, sum = 0;
      for (let i2 = 0; i2 < ws.length; i2++) {
        c.set(ws[i2], (c.get(ws[i2]) || 0) + 1);
        if (c.get(ws[i2]) === 1) uniq++;
        if (i2 >= win) {
          const o = ws[i2 - win];
          c.set(o, c.get(o) - 1);
          if (c.get(o) === 0) uniq--;
        }
        if (i2 >= win - 1) sum += uniq / win;
      }
      return sum / (ws.length - win + 1);
    }
    var blockCache = /* @__PURE__ */ new Map();
    var CACHE_CHARS = 2e6;
    var cacheChars = 0;
    var memo = { text: null, result: null };
    function analyzeDoc(nlp, text) {
      if (memo.text === text) return memo.result;
      const hits = [], sents = [], paras = [], allLws = [], tagRuns = [];
      let words = 0, adv = 0, syl = 0, dlgWords = 0, dlgParas = 0, tokBase = 0, past = 0, third = 0, second = 0, adj = 0, complex = 0, contr = 0, spec = 0, headings = 0, lists = 0;
      const radar = [];
      toBlocks(text).forEach((b, bi) => {
        const key = (b.prose ? "p|" : "n|") + b.text;
        let r = blockCache.get(key);
        if (!r) {
          r = analyzeBlock(nlp, b.text, b.prose);
          if (cacheChars > CACHE_CHARS) {
            blockCache.clear();
            cacheChars = 0;
          }
          blockCache.set(key, r);
          cacheChars += key.length;
        }
        for (const h of r.hits) hits.push({ from: b.from + h.from, to: b.from + h.to, cls: h.cls, b: bi });
        if (!b.prose) {
          if (b.kind === "heading") headings++;
          else if (b.kind === "list") lists++;
          return;
        }
        for (const t of r.toks) radar.push({ i: tokBase + t.i, key: t.key, from: b.from + t.from, to: b.from + t.to, b: bi });
        tokBase += r.nTok;
        if (!r.sents.length) return;
        const para = { b: bi, from: b.from, to: b.from + b.text.length, words: r.nWords, sents: r.sents.length, firstSent: sents.length, dlg: r.dlgPara, outside: r.outsideWords, tags: r.tagPos.map((t) => [b.from + t[0], b.from + t[1]]), stems: new Set(r.stems) };
        paras.push(para);
        for (const s of r.sents) sents.push({ from: b.from + s.from, to: b.from + s.to, words: s.words, first: s.first, firstTo: b.from + s.firstTo, passive: s.passive, b: bi, p: paras.length - 1, stems: s.stems, open: s.open, openTo: b.from + s.openTo, link: s.link });
        for (const w of r.lws) allLws.push(w);
        adj += r.nAdj;
        complex += r.nComplex;
        contr += r.nContr;
        spec += r.nSpec;
        past += r.nPast;
        third += r.nThird;
        second += r.nSecond;
        words += r.nWords;
        adv += r.nAdv;
        syl += r.syl;
        dlgWords += r.dlg;
        dlgParas += r.dlgPara ? 1 : 0;
      });
      const flag = (from, to, cls, b) => hits.push({ from, to, cls, b });
      const seen = /* @__PURE__ */ new Map();
      for (const t of radar) {
        const p = seen.get(t.key);
        if (p && t.i - p.i <= RADAR_WINDOW) {
          if (!p.flagged) flag(p.from, p.to, "sl-radar", p.b);
          flag(t.from, t.to, "sl-radar", t.b);
          seen.set(t.key, { ...t, flagged: true });
        } else seen.set(t.key, { ...t, flagged: false });
      }
      for (let i2 = 0; i2 < sents.length; ) {
        let j = i2;
        while (j + 1 < sents.length && sents[j + 1].b === sents[i2].b && sents[j + 1].first === sents[i2].first) j++;
        if (j - i2 + 1 >= OPENER_RUN) for (let k = i2; k <= j; k++) flag(sents[k].from, sents[k].firstTo, "sl-opener", sents[k].b);
        i2 = j + 1;
      }
      let longestEven = 0;
      for (let i2 = 0; i2 < sents.length; ) {
        let j = i2, lo = sents[i2].words, hi = lo;
        while (j + 1 < sents.length && sents[j + 1].b === sents[i2].b) {
          const w = sents[j + 1].words, nlo = Math.min(lo, w), nhi = Math.max(hi, w);
          if (nlo < 6 || nhi / nlo > 1.3) break;
          lo = nlo;
          hi = nhi;
          j++;
        }
        if (j - i2 + 1 >= EVEN_RUN && lo >= 6) {
          longestEven = Math.max(longestEven, j - i2 + 1);
          for (let k = i2; k <= j; k++) flag(sents[k].from, sents[k].to, "sl-even", sents[k].b);
          i2 = j + 1;
        } else i2++;
      }
      let zigzags = 0;
      for (let i2 = 0; i2 + 1 < sents.length; ) {
        let j = i2, sign = 0;
        while (j + 1 < sents.length) {
          const d = sents[j + 1].words - sents[j].words;
          if (Math.abs(d) < ZIGZAG_DIFF || sign && Math.sign(d) === sign) break;
          sign = Math.sign(d);
          j++;
        }
        if (j - i2 + 1 >= ZIGZAG_RUN) {
          zigzags++;
          for (let k = i2; k <= j; k++) flag(sents[k].from, sents[k].to, "sl-zigzag", sents[k].b);
          i2 = j + 1;
        } else i2 = Math.max(j, i2 + 1);
      }
      const punch = paras.map((p, i2) => p.sents === 1 && p.words <= SHORT_PARA_WORDS ? i2 : -1).filter((i2) => i2 >= 0);
      for (let i2 = 0; i2 < punch.length; ) {
        let j = i2, gap = null;
        while (j + 1 < punch.length) {
          const g = punch[j + 1] - punch[j];
          if (g < 2 || gap !== null && Math.abs(g - gap) > 1) break;
          gap = g;
          j++;
        }
        if (j - i2 + 1 >= METRO_RUN) {
          for (let k = i2; k <= j; k++) flag(paras[punch[k]].from, paras[punch[k]].to, "sl-metro", paras[punch[k]].b);
          i2 = j + 1;
        } else i2++;
      }
      for (let i2 = 0; i2 < sents.length; ) {
        let j = i2;
        if (sents[i2].words > SHORT_SENT) {
          i2++;
          continue;
        }
        while (j + 1 < sents.length && sents[j + 1].b === sents[i2].b && sents[j + 1].words <= SHORT_SENT) j++;
        if (j - i2 + 1 >= STACC_RUN) for (let k = i2; k <= j; k++) flag(sents[k].from, sents[k].to, "sl-stacc", sents[k].b);
        i2 = j + 1;
      }
      for (let i2 = 0; i2 < paras.length; ) {
        const w0 = sents[paras[i2].firstSent] && sents[paras[i2].firstSent].first;
        let j = i2;
        while (w0 && j + 1 < paras.length && sents[paras[j + 1].firstSent] && sents[paras[j + 1].firstSent].first === w0) j++;
        if (j - i2 + 1 >= PARAOPEN_RUN) for (let k = i2; k <= j; k++) {
          const s0 = sents[paras[k].firstSent];
          flag(s0.from, s0.firstTo, "sl-paraopen", paras[k].b);
        }
        i2 = j + 1;
      }
      const pre = (x2) => x2.slice(0, 5);
      for (let i2 = 1, seen2 = new Set((sents[0] ? sents[0].stems : []).map(pre)); i2 < sents.length; i2++) {
        const s0 = sents[i2];
        if (s0.b !== sents[i2 - 1].b) {
          seen2 = new Set(s0.stems.map(pre));
          continue;
        }
        if (s0.words >= 8 && sents[i2 - 1].words >= 5 && !s0.link && s0.open.length && seen2.size >= 4 && !s0.open.some((x2) => seen2.has(pre(x2)))) flag(s0.from, s0.openTo, "sl-jump", s0.b);
        for (const x2 of s0.stems) seen2.add(pre(x2));
      }
      for (let i2 = 0; i2 < paras.length; ) {
        if (!paras[i2].dlg) {
          i2++;
          continue;
        }
        let j = i2;
        while (j + 1 < paras.length && paras[j + 1].dlg && paras[j + 1].b === paras[j].b + 1) j++;
        const run = paras.slice(i2, j + 1);
        let k = 0;
        while (k < run.length) {
          if (!run[k].tags.length) {
            k++;
            continue;
          }
          let e = k;
          while (e + 1 < run.length && run[e + 1].tags.length) e++;
          if (e - k + 1 >= TAGRUN) for (let q = k; q <= e; q++) for (const t of run[q].tags) flag(t[0], t[1], "sl-tagrun", run[q].b);
          k = e + 1;
        }
        k = 0;
        while (k < run.length) {
          if (run[k].outside > BARE_SPEECH) {
            k++;
            continue;
          }
          let e = k;
          while (e + 1 < run.length && run[e + 1].outside <= BARE_SPEECH) e++;
          if (e - k + 1 >= TALK_RUN) for (let q = k; q <= e; q++) flag(run[q].from, run[q].to, "sl-talk", run[q].b);
          k = e + 1;
        }
        i2 = j + 1;
      }
      const lens = sents.map((s) => s.words);
      const mean = lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0;
      const sd = lens.length ? Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / lens.length) : 0;
      const counts = {}, inParas = {};
      for (const h of hits) {
        counts[h.cls] = (counts[h.cls] || 0) + 1;
        (inParas[h.cls] = inParas[h.cls] || /* @__PURE__ */ new Set()).add(h.b);
      }
      const proseBlocks = new Set(paras.map((p) => p.b));
      const paraHits = {};
      for (const cls in inParas) paraHits[cls] = [...inParas[cls]].filter((b) => proseBlocks.has(b)).length;
      const heat = /* @__PURE__ */ new Map();
      for (const h of hits) if (!/^sl-(noun|verb|adj|adv|conj)$/.test(h.cls)) {
        const s = heat.get(h.b) || /* @__PURE__ */ new Set();
        s.add(h.cls);
        heat.set(h.b, s);
      }
      for (const p of paras) p.heat = heat.has(p.b) ? heat.get(p.b).size : 0;
      const stats = {
        words,
        sentences: sents.length,
        paragraphs: paras.length,
        avgSentence: mean,
        variation: mean ? sd / mean : 0,
        grade: sents.length && words ? 0.39 * (words / sents.length) + 11.8 * (syl / words) - 15.59 : 0,
        minutes: words / WPM,
        adverbPct: words ? 100 * adv / words : 0,
        passivePct: sents.length ? 100 * sents.filter((s) => s.passive).length / sents.length : 0,
        dialogueParaPct: paras.length ? 100 * dlgParas / paras.length : 0,
        dialogueWordPct: words ? 100 * dlgWords / words : 0,
        longestEven,
        zigzags,
        pastPct: words ? 100 * past / words : 0,
        thirdPct: words ? 100 * third / words : 0,
        secondPct: words ? 100 * second / words : 0,
        lumpiness: lumpiness(lens),
        pacing: dfaExponent(lens),
        mattr: mattr(allLws),
        complexPct: words ? 100 * complex / words : 0,
        fog: sents.length && words ? 0.4 * (words / sents.length + 100 * complex / words) : 0,
        adjPct: words ? 100 * adj / words : 0,
        shortPct: sents.length ? 100 * sents.filter((x2) => x2.words <= SHORT_SENT).length / sents.length : 0,
        paraCV: paras.length > 1 ? Math.sqrt(paras.reduce((a, p) => a + (p.words - words / paras.length) ** 2, 0) / paras.length) / (words / paras.length) : 0,
        longestPara: paras.reduce((a, p) => Math.max(a, p.words), 0),
        headingsPer1000: words ? 1e3 * headings / words : 0,
        listPer1000: words ? 1e3 * lists / words : 0,
        contractPer100: words ? 100 * contr / words : 0,
        specificsPer100: words ? 100 * spec / words : 0,
        openClose: (() => {
          if (paras.length < 2 || paras[0].words < 15 || paras[paras.length - 1].words < 15) return 0;
          const a0 = paras[0].stems, z = paras[paras.length - 1].stems;
          let both = 0;
          for (const x2 of a0) if (z.has(x2)) both++;
          const un = a0.size + z.size - both;
          return un ? both / un : 0;
        })()
      };
      const result = { hits, sents, paras, stats, counts, paraHits };
      memo = { text, result };
      return result;
    }
    module2.exports = { analyzeDoc, lumpiness, dfaExponent, mattr, syllables, frontmatterEnd, meanOf, LONG_WORDS, VERY_LONG_WORDS, SHORT_SENT };
  }
});

// engine/registry.js
var require_registry = __commonJS({
  "engine/registry.js"(exports2, module2) {
    "use strict";
    var ITEMS = [
      ["Syntax", [
        ["sl-noun", "Nouns and pronouns", "#4f9dde", "People, places, things, and the words that stand in for them."],
        ["sl-verb", "Verbs", "#4caf7d", "Actions and states, including helpers like is, was, will."],
        ["sl-adj", "Adjectives", "#d98cc4", "Words that describe nouns."],
        ["sl-adv", "Adverbs", "#e0913a", "Words that modify verbs or adjectives, like quickly and very."],
        ["sl-conj", "Conjunctions and prepositions", "#9aa0a6", "Connectors: and, but, because, in, of, to."]
      ]],
      ["Rhythm", [
        ["sl-long", "Long sentences (25+ words)", "#d4a017", "Past 25 words, a sentence is hard to hold in one breath. GOV.UK's plain-language ceiling."],
        ["sl-vlong", "Very long sentences (45+ words)", "#c2544d", "Past 45 words, most readers lose the thread."],
        ["sl-even", "Same-length sentences in a row (3+)", "#4f9dde", "Three or more sentences of nearly equal length read as a drone."],
        ["sl-zigzag", "Long, short, long, short (6+ sentences)", "#d98cc4", "Sentences that swing between long and short on a steady beat: a sing-song."],
        ["sl-stacc", "Run of short sentences (3+ of 5 words or fewer)", "#e0913a", "Fragment after fragment. Fine for effect, a tic when constant."],
        ["sl-opener", "Sentences starting the same way (3+ in a row)", "#e0913a", "He did this. He did that. He did the other."],
        ["sl-paraopen", "Paragraphs starting the same way (3+ in a row)", "#8a7fd1", "Back-to-back paragraphs that open on the same word."],
        ["sl-metro", "Short punch paragraphs at regular intervals", "#c2544d", "A long paragraph, a one-liner, repeat on a schedule."]
      ]],
      ["Flow", [
        ["sl-jump", "Topic jump (opens on something new)", "#4f9dde", "A sentence sharing no word with the one before it. Often fine, sometimes a dropped thread."],
        ["sl-road", "Announcing what's coming (in this post\u2026)", "#9aa0a6", "Telling the reader the plan instead of giving them the content."],
        ["sl-throat", "Throat-clearing (it's worth noting, overall\u2026)", "#9aa0a6", "Setup that delays the point."],
        ["sl-concede", "Concessions (that said, of course\u2026)", "#d4a017", "Caveats scattered through a piece instead of kept in one place."],
        ["sl-tail", "Tacked-on summary ending a paragraph", "#c2544d", 'A closing clause like ", reminding him that\u2026" that explains what the paragraph already showed.'],
        ["sl-closer", "Verdict line closing a paragraph (That was the point.)", "#d4a017", "A short line announcing what the image before it already said."]
      ]],
      ["Structure", [
        ["sl-negpar", "Not X, but Y (it isn't X, it's Y)", "#c2544d", "Argues against a view nobody held. Fine once, a reflex when repeated."],
        ["sl-triplet", "Lists of three (a, b, and c)", "#8a7fd1", "Three-beat lists everywhere sound templated."],
        ["sl-which", 'Trailing ", which\u2026" clauses', "#4caf7d", "Qualification bolted onto the end of a sentence."],
        ["sl-copdodge", 'Fancy stand-ins for "is" (serves as, boasts)', "#d98cc4", '"Serves as" where "is" would do.'],
        ["sl-rhetq", "Rhetorical questions (outside dialogue)", "#4f9dde", "Questions the writer answers right away."],
        ["sl-simile", "Similes (like a\u2026, as if\u2026, as X as)", "#e0913a", "Comparisons. A few good ones beat many."],
        ["sl-stack", "Stacked modifiers (2+ adverbs, 3+ adjectives)", "#d98cc4", '"Slowly and deliberately", "cold, dark, empty".']
      ]],
      ["Words", [
        ["sl-filler", "Filler (very, really, just, a bit\u2026)", "#8a7fd1", "Words that add nothing."],
        ["sl-wordy", "Wordy phrases (in order to, a number of)", "#c2544d", 'Longer than they need to be: "in order to" is "to".'],
        ["sl-passive", "Passive voice (was eaten)", "#c2544d", "The doer is missing or pushed to the back."],
        ["sl-nom", "Abstract nouns (-tion, -ment, -ness)", "#d98cc4", '"The implementation of" where "implement" would do.'],
        ["sl-vnoun", "Vague nouns (thing, aspect, factor)", "#e0913a", "Nouns that point at nothing in particular."],
        ["sl-crutch", "Crutch words (suddenly, before the mind caught up)", "#c2544d", "Urgency announced by an adverb, or a reflex narrated as thinking, instead of rendered as action."],
        ["sl-attrib", "Vague attribution (experts say, studies show)", "#9aa0a6", "A claim with no one standing behind it."],
        ["sl-hedge", "Hedges (perhaps, might, seems)", "#e0913a", "Words that back away from the claim."],
        ["sl-repeat", "Doubled words (the the)", "#4caf7d", "The same word twice in a row, usually a typo."],
        ["sl-radar", "Repeated word nearby (within 25 words)", "#4caf7d", "A content word recurring close by. Topic words are fine, accidents aren't."],
        ["sl-vague", "Opening on a vague it/this/that", "#4f9dde", '"This is why\u2026" with no clear "this".'],
        ["sl-uncontr", "Uncontracted forms (do not, it is)", "#4f9dde", `Stiffer than speech, where "don't" and "it's" would sound natural.`],
        ["sl-misused", "Commonly misused words (its/it's, could of)", "#e0913a", "Spelling and usage slips that spell-check misses."],
        ["sl-punct", "Em dashes and semicolons", "#d98cc4", "Marked so you can decide whether each one earns its place."]
      ]],
      ["Dialogue", [
        ["sl-dialogue", "Dialogue (quoted speech)", "#4f9dd9", "Tints everything inside quotation marks."],
        ["sl-tagfancy", "Fancy speech tags (exclaimed, retorted)", "#c2544d", '"Said" and "asked" disappear into the line. Fancy tags show.'],
        ["sl-tagadv", "Adverbs in tags (said sadly)", "#e0913a", "Tells the emotion the line should carry."],
        ["sl-tagrun", '"Said/asked" on every line (4+ in a row)', "#9aa0a6", "Once speakers are clear, tags can drop."],
        ["sl-dlgsemi", "Semicolons inside speech", "#d98cc4", "People don't speak in semicolons."],
        ["sl-talk", "Bare dialogue with no action (6+ paragraphs)", "#8a7fd1", "Talking heads: no gesture, setting, or thought between the lines."]
      ]],
      ["Detail", [
        ["sl-spec", "Specifics (names, places, numbers)", "#4caf7d", "Not a problem flag. Shows where concrete detail lives, so thin stretches stand out."],
        ["sl-stock", "Stock body language (jaw clenched, heart raced)", "#e0913a", "Worn-out ways to show a feeling, plus body-as-observer phrasing."],
        ["sl-person", "Personified abstractions (the silence spoke)", "#d98cc4", "Abstract things doing human things, by reflex."],
        ["sl-filter", "Filter words (saw, felt, noticed)", "#4f9dde", "Narration that reports a perception instead of giving it."]
      ]]
    ];
    var LABEL = {};
    var HELP = {};
    for (const [, rows] of ITEMS) for (const [cls, label, , help] of rows) {
      LABEL[cls] = label;
      HELP[cls] = help;
    }
    var SYNTAX = /^sl-(noun|verb|adj|adv|conj)$/;
    var STORY_ONLY = ["sl-dialogue", "sl-tagfancy", "sl-tagadv", "sl-tagrun", "sl-dlgsemi", "sl-talk", "sl-stock", "sl-person", "sl-filter", "sl-closer"];
    var ESSAY_ONLY = ["sl-throat", "sl-road", "sl-concede", "sl-nom", "sl-uncontr", "sl-jump"];
    var MODE_HIDES = { story: ESSAY_ONLY, essay: STORY_ONLY };
    module2.exports = { ITEMS, LABEL, HELP, SYNTAX, STORY_ONLY, ESSAY_ONLY, MODE_HIDES };
    var CATEGORY_OVERRIDES = { "sl-misused": "grammar" };
    var categoryOf = (cls) => CATEGORY_OVERRIDES[cls] || "style";
    module2.exports.categoryOf = categoryOf;
  }
});

// engine/signals.js
var require_signals = __commonJS({
  "engine/signals.js"(exports2, module2) {
    "use strict";
    var { STORY_ONLY, ESSAY_ONLY } = require_registry();
    var SKIP = /^sl-(noun|verb|adj|adv|conj|dialogue|spec|radar|passive)$/;
    var MIN_HITS = 3;
    var MIN_RATE = 5;
    function selectSignals(a, mode, minRate = MIN_RATE) {
      const W = a.stats.words, kw = W / 1e3;
      const hidden = mode === "all" ? [] : mode === "story" ? ESSAY_ONLY : STORY_ONLY;
      const rows = [];
      for (const cls of Object.keys(a.counts)) {
        if (SKIP.test(cls) || hidden.includes(cls)) continue;
        const n = a.counts[cls];
        rows.push({ cls, n, paras: a.paraHits[cls] || 0, rate: W ? n / kw : 0 });
      }
      const interesting = rows.filter((r) => r.n >= MIN_HITS && r.rate >= minRate).sort((x2, y) => y.rate - x2.rate);
      return { rows, interesting };
    }
    module2.exports = { selectSignals, SKIP, MIN_HITS, MIN_RATE };
  }
});

// engine/proof.js
var require_proof = __commonJS({
  "engine/proof.js"(exports2, module2) {
    "use strict";
    var { ITEMS, LABEL, HELP } = require_registry();
    var { selectSignals, MIN_RATE } = require_signals();
    var { analyzeDoc } = require_analyze();
    var nlp = require_nlp();
    var GROUP_OF = {};
    for (const [title, rows] of ITEMS) for (const [cls] of rows) GROUP_OF[cls] = title;
    var CHECKS = [
      ...ITEMS.filter(([t]) => t !== "Syntax").map(([title, rows]) => [title, rows.map(([cls, label, , help]) => [cls, label.split(" (")[0], help])]),
      ["Proofreader", [["sl-lint", "Wording notes", 'Wording, redundancy and readability notes from the spelling and grammar checker, like "all of the" for "all the".']]]
    ];
    var DEFAULTS = {
      cats: { spelling: true, grammar: true, style: true },
      off: [],
      // blue checks turned off for good: never run
      muted: [],
      // blue checks hidden for now: still counted, not drawn
      ignored: [],
      // marks dismissed: "rule|text" for a lint hit, the check's class for a style one
      minRate: MIN_RATE,
      // a blue check shows at 3+ hits and at least this many per 1000 words
      head: -1
      // caret position, so the word being typed is not called a typo
    };
    function collectMarks(text, config = {}, lintHits = [], analysis = null) {
      const cfg = { ...DEFAULTS, ...config, cats: { ...DEFAULTS.cats, ...config.cats || {} } };
      const ignored = new Set(cfg.ignored), off = new Set(cfg.off), muted = new Set(cfg.muted);
      const items = [], counts = {}, summary = { spelling: 0, grammar: 0, style: 0 };
      if (cfg.cats.style) {
        const a = analysis || analyzeDoc(nlp, text);
        const { interesting } = selectSignals(a, "all", cfg.minRate);
        const flagged = new Set(interesting.filter((r) => GROUP_OF[r.cls] && GROUP_OF[r.cls] !== "Syntax").map((r) => r.cls));
        for (const h of a.hits) {
          if (!flagged.has(h.cls) || ignored.has(h.cls) || off.has(h.cls) || h.to <= h.from || h.to > text.length) continue;
          counts[h.cls] = (counts[h.cls] || 0) + 1;
          if (muted.has(h.cls)) continue;
          items.push({ from: h.from, to: h.to, cat: "style", cls: h.cls, rule: h.cls, label: LABEL[h.cls], message: HELP[h.cls], suggestions: [], text: text.slice(h.from, h.to) });
          summary.style++;
        }
      }
      for (const h of lintHits) {
        const cat = h.category === "spelling" ? "spelling" : h.category === "grammar" ? "grammar" : "style";
        if (!cfg.cats[cat] || h.to <= h.from || h.to > text.length) continue;
        if (cat === "style") {
          if (off.has(h.cls)) continue;
          counts[h.cls] = (counts[h.cls] || 0) + 1;
          if (muted.has(h.cls)) continue;
        }
        const word = text.slice(h.from, h.to);
        if (ignored.has(h.rule + "|" + word)) continue;
        if (cat === "spelling" && cfg.head >= h.from && cfg.head <= h.to) continue;
        items.push({ from: h.from, to: h.to, cat, cls: h.cls, rule: h.rule, label: cat === "spelling" ? "Spelling" : cat === "grammar" ? "Grammar" : "Style", message: h.message, suggestions: h.suggestions || [], text: word });
        summary[cat]++;
      }
      items.sort((a, b) => a.from - b.from || a.to - b.to);
      return { items, counts, summary };
    }
    function suggestionEdit(item, s, docText) {
      if (item.to > docText.length || docText.slice(item.from, item.to) !== item.text) return null;
      let { from, to } = item, insert = s.text;
      if (s.kind === "remove") {
        insert = "";
        if (docText.slice(from - 1, from) === " " && /[\s.,;:!?)]|^$/.test(docText.slice(to, to + 1))) from -= 1;
      } else if (s.kind === "insert") {
        from = to;
      }
      return { from, to, insert };
    }
    module2.exports = { CHECKS, GROUP_OF, DEFAULTS, collectMarks, suggestionEdit };
  }
});

// engine/index.js
var require_engine = __commonJS({
  "engine/index.js"(exports2, module2) {
    "use strict";
    var nlp = require_nlp();
    var A = require_analyze();
    var R = require_registry();
    var G = require_signals();
    var PR = require_proof();
    var { SYNTAX } = R;
    function describeAt(a, from, to) {
      const hit = a.hits.filter((h) => from === to ? h.from <= from && h.to >= from : h.to > from && h.from < to);
      const sent = a.sents.find((x2) => x2.from <= to && x2.to >= from);
      const para = a.paras.find((p) => p.from <= to && p.to >= from);
      return {
        tags: [...new Set(hit.filter((h) => SYNTAX.test(h.cls)).map((h) => h.cls))],
        flags: [...new Set(hit.filter((h) => !SYNTAX.test(h.cls)).map((h) => h.cls))],
        sent,
        para
      };
    }
    var analyze = (text) => A.analyzeDoc(nlp, text);
    module2.exports = { nlp, analyze, describeAt, ...A, ...R, ...G, ...PR };
  }
});

// cm/marks.js
var marks_exports = {};
__export(marks_exports, {
  applySuggestion: () => applySuggestion,
  proofExtension: () => proofExtension,
  refresh: () => refresh
});
function proofExtension(host) {
  let warm = false;
  const plugin = import_view.ViewPlugin.fromClass(class {
    constructor(v) {
      this.v = v;
      this.decorations = import_view.Decoration.none;
      this.result = empty();
      this.version = 0;
      this.lintVersion = -1;
      this.lintHits = [];
      this.styleTimer = null;
      this.lintTimer = null;
      this.schedule(0);
    }
    update(u) {
      if (u.docChanged) {
        this.version++;
        this.decorations = this.decorations.map(u.changes);
        this.result = { ...this.result, items: this.result.items.map((i2) => ({ ...i2, from: u.changes.mapPos(i2.from, 1), to: u.changes.mapPos(i2.to, -1) })).filter((i2) => i2.to > i2.from) };
      }
      const poked = u.transactions.some((t) => t.effects.some((e) => e.is(refresh)));
      if (u.docChanged || poked) this.schedule(u.docChanged && !poked ? STYLE_DELAY : 0);
    }
    schedule(delay) {
      clearTimeout(this.styleTimer);
      clearTimeout(this.lintTimer);
      const cfg = host.config(this.v);
      if (!cfg.on) {
        this.decorations = import_view.Decoration.none;
        this.result = empty();
        this.styleTimer = setTimeout(() => this.publish(), 0);
        return;
      }
      this.styleTimer = setTimeout(() => this.build(), delay);
      if (host.linter(this.v) && (cfg.cats.spelling || cfg.cats.grammar)) this.lintTimer = setTimeout(() => this.runLint(), Math.max(delay, LINT_DELAY));
    }
    async runLint() {
      const v = this.version, text = this.v.state.doc.toString(), lint = host.linter(this.v);
      if (!lint || text.length > MAX_CHARS) return;
      try {
        this.lintHits = await lint(text);
        this.lintVersion = v;
      } catch (e) {
        host.onError("lint", e);
        this.lintHits = [];
        this.lintVersion = -1;
      }
      warm = true;
      if (this.version === v && !this.dead) this.build();
    }
    build() {
      const text = this.v.state.doc.toString(), cfg = host.config(this.v), fits = text.length <= MAX_CHARS;
      let result = empty();
      try {
        if (fits && cfg.on) {
          const a = import_engine.default.analyze(text);
          const head = this.v.hasFocus ? this.v.state.selection.main.head : -1;
          result = import_engine.default.collectMarks(text, { cats: cfg.cats, off: cfg.off, muted: cfg.muted, ignored: cfg.ignored, minRate: cfg.minRate, head }, this.lintVersion === this.version ? this.lintHits : [], a);
        }
      } catch (e) {
        host.onError("paint", e);
      }
      result.checking = !warm && fits && !!host.linter(this.v) && !!(cfg.cats.spelling || cfg.cats.grammar) && this.lintVersion !== this.version;
      this.result = result;
      this.decorations = import_view.Decoration.set(result.items.map((i2) => import_view.Decoration.mark({ class: CLASS[i2.cat], attributes: i2.message ? { title: i2.message } : {} }).range(i2.from, i2.to)), true);
      this.publish();
    }
    publish() {
      if (this.dead) return;
      try {
        this.v.dispatch({ effects: painted.of(null) });
      } catch (e) {
        return;
      }
      host.onResult(this.v, this.result);
    }
    destroy() {
      this.dead = true;
      clearTimeout(this.styleTimer);
      clearTimeout(this.lintTimer);
    }
  }, { decorations: (v) => v.decorations });
  const tap = import_view.EditorView.domEventHandlers({
    click(e, v) {
      const pl = v.plugin(plugin);
      if (!pl || !host.config(v).on || !pl.result.items.length) return false;
      const pos = v.posAtCoords({ x: e.clientX, y: e.clientY });
      if (pos == null) return false;
      const hit = pl.result.items.filter((i2) => pos >= i2.from && pos <= i2.to).sort((a2, b2) => a2.to - a2.from - (b2.to - b2.from))[0];
      if (!hit) return false;
      const a = v.coordsAtPos(hit.from), b = v.coordsAtPos(hit.to) || a;
      if (!a) return false;
      host.onTap(v, hit, { left: a.left, right: b.right, top: Math.min(a.top, b.top), bottom: Math.max(a.bottom, b.bottom) });
      return false;
    }
  });
  return { extension: [plugin, tap], result: (view) => {
    const p = view.plugin(plugin);
    return p ? p.result : empty();
  } };
}
function applySuggestion(v, item, s) {
  const edit = import_engine.default.suggestionEdit(item, s, v.state.doc.toString());
  if (!edit) return false;
  v.dispatch({ changes: edit, selection: { anchor: edit.from + edit.insert.length }, userEvent: "input.complete" });
  return true;
}
var import_view, import_state, import_engine, MAX_CHARS, STYLE_DELAY, LINT_DELAY, CLASS, refresh, painted, empty;
var init_marks = __esm({
  "cm/marks.js"() {
    import_view = require("@codemirror/view");
    import_state = require("@codemirror/state");
    import_engine = __toESM(require_engine());
    MAX_CHARS = 4e5;
    STYLE_DELAY = 450;
    LINT_DELAY = 900;
    CLASS = { spelling: "bp bp-spell", grammar: "bp bp-gram", style: "bp bp-note" };
    refresh = import_state.StateEffect.define();
    painted = import_state.StateEffect.define();
    empty = () => ({ items: [], counts: {}, summary: { spelling: 0, grammar: 0, style: 0 } });
  }
});

// src/store.js
var require_store = __commonJS({
  "src/store.js"(exports2, module2) {
    var FILES = { words: "dictionary.txt", ignored: "ignored.txt", settings: "settings.json" };
    var SHARED = ["dialect", "minRate"];
    var lines2 = (text) => [...new Set(String(text).split("\n").map((w) => w.trim()).filter(Boolean))];
    var format = (list) => list.length ? list.join("\n") + "\n" : "";
    var sorted = (words) => lines2(words.join("\n")).sort((a, b) => a.localeCompare(b));
    var encode = (key) => key.replace(/\n/g, "\\n");
    var decode = (line) => line.replace(/\\n/g, "\n");
    var cleanPath2 = (p) => String(p || "").trim().replace(/\\/g, "/").split("/").filter(Boolean).join("/");
    async function ensureFolders(adapter, folder) {
      const parts = folder.split("/");
      for (let i2 = 1; i2 <= parts.length; i2++) {
        const dir = parts.slice(0, i2).join("/");
        if (!await adapter.exists(dir)) await adapter.mkdir(dir);
      }
    }
    var readText = async (adapter, file) => await adapter.exists(file) ? adapter.read(file) : null;
    function parseSettings(text, file) {
      if (text == null || !text.trim()) return {};
      let v;
      try {
        v = JSON.parse(text);
      } catch (e) {
        v = null;
      }
      if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error(file + " is not valid. Fix or delete it.");
      return v;
    }
    var valid = { dialect: (v) => typeof v === "string" && v.length > 0, minRate: (v) => Number.isFinite(v) && v >= 0 };
    var Store2 = class {
      constructor(adapter, opts, save) {
        this.adapter = adapter;
        this.opts = opts;
        this.save = save;
        this.words = [...opts.words];
        this.queue = Promise.resolve();
      }
      get folder() {
        return cleanPath2(this.opts.folder);
      }
      path(kind, folder = this.folder) {
        return folder + "/" + FILES[kind];
      }
      owns(path) {
        return !!this.folder && Object.keys(FILES).some((k) => this.path(k) === path);
      }
      // One change at a time, so two quick taps can't write over each other.
      serial(fn) {
        const next = this.queue.then(fn);
        this.queue = next.catch(() => {
        });
        return next;
      }
      async put(file, text) {
        await ensureFolders(this.adapter, file.slice(0, file.lastIndexOf("/")));
        await this.adapter.write(file, text);
      }
      // Bring memory up to date with the files.
      load() {
        return this.serial(() => this.loadNow());
      }
      async loadNow() {
        if (!this.folder) {
          this.words = [...this.opts.words];
          return;
        }
        const a = this.adapter;
        this.words = lines2(await readText(a, this.path("words")) || "");
        const ignored = await readText(a, this.path("ignored"));
        if (ignored != null) this.opts.ignored = lines2(ignored).map(decode);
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
      writeWords(words) {
        return this.serial(() => this.writeWordsNow(words));
      }
      async writeWordsNow(words) {
        const list = sorted(words);
        if (this.folder) await this.put(this.path("words"), format(list));
        else {
          this.opts.words = list;
          await this.save();
        }
        this.words = list;
      }
      ignore(key) {
        return this.setIgnored((list) => list.includes(key) ? list : [...list, key]);
      }
      clearIgnored() {
        return this.setIgnored(() => []);
      }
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
          const folder = cleanPath2(path), a = this.adapter;
          if (folder === this.folder) return false;
          if (!folder) {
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
          const words = sorted([...lines2(wordsThere || ""), ...this.opts.words]);
          const ignored = [.../* @__PURE__ */ new Set([...lines2(ignoredThere || "").map(decode), ...this.opts.ignored])];
          const merged = { ...settings };
          for (const k of SHARED) if (!valid[k](merged[k])) merged[k] = this.opts[k];
          if (wordsThere == null || words.length !== lines2(wordsThere).length) await this.put(file("words"), format(words));
          if (ignored.length !== lines2(ignoredThere || "").length) await this.put(file("ignored"), format(ignored.map(encode)));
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
        const old = cleanPath2(this.opts.dictionary);
        if (!old) return;
        const text = await readText(this.adapter, old);
        this.opts.words = sorted([...this.opts.words, ...lines2(text || "")]);
        this.words = [...this.opts.words];
        const folder = old.split("/").slice(0, -1).join("/");
        if (folder && !this.folder) await this.setFolder(folder);
        delete this.opts.dictionary;
        await this.save();
      }
    };
    module2.exports = { Store: Store2, FILES, cleanPath: cleanPath2, lines: lines2 };
  }
});

// node_modules/harper.js/dist/BinaryModule-S5UABkWQ.js
function get_default_lint_config$1() {
  const ret = wasm$1.get_default_lint_config();
  return ret;
}
function get_default_lint_config_as_json$1() {
  let deferred1_0;
  let deferred1_1;
  try {
    const ret = wasm$1.get_default_lint_config_as_json();
    deferred1_0 = ret[0];
    deferred1_1 = ret[1];
    return getStringFromWasm0$1(ret[0], ret[1]);
  } finally {
    wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
  }
}
function setup$1() {
  wasm$1.setup();
}
function to_title_case$1(text) {
  let deferred2_0;
  let deferred2_1;
  try {
    const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN$1;
    const ret = wasm$1.to_title_case(ptr0, len0);
    deferred2_0 = ret[0];
    deferred2_1 = ret[1];
    return getStringFromWasm0$1(ret[0], ret[1]);
  } finally {
    wasm$1.__wbindgen_free(deferred2_0, deferred2_1, 1);
  }
}
function __wbg_get_imports$1() {
  const import0 = {
    __proto__: null,
    __wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {
      const ret = Error(getStringFromWasm0$1(arg0, arg1));
      return ret;
    },
    __wbg_String_8564e559799eccda: function(arg0, arg1) {
      const ret = String(arg1);
      const ptr1 = passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN$1;
      getDataViewMemory0$1().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
      const v = arg0;
      const ret = typeof v === "boolean" ? v : void 0;
      return isLikeNone$1(ret) ? 16777215 : ret ? 1 : 0;
    },
    __wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
      const ret = debugString$1(arg1);
      const ptr1 = passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN$1;
      getDataViewMemory0$1().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {
      const ret = typeof arg0 === "function";
      return ret;
    },
    __wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {
      const val = arg0;
      const ret = typeof val === "object" && val !== null;
      return ret;
    },
    __wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {
      const ret = typeof arg0 === "string";
      return ret;
    },
    __wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(arg0, arg1) {
      const ret = arg0 == arg1;
      return ret;
    },
    __wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
      const obj = arg1;
      const ret = typeof obj === "number" ? obj : void 0;
      getDataViewMemory0$1().setFloat64(arg0 + 8 * 1, isLikeNone$1(ret) ? 0 : ret, true);
      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, !isLikeNone$1(ret), true);
    },
    __wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {
      const obj = arg1;
      const ret = typeof obj === "string" ? obj : void 0;
      var ptr1 = isLikeNone$1(ret) ? 0 : passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
      var len1 = WASM_VECTOR_LEN$1;
      getDataViewMemory0$1().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
      throw new Error(getStringFromWasm0$1(arg0, arg1));
    },
    __wbg_call_6137034ef55c9d0f: function() {
      return handleError$1(function(arg0, arg1) {
        const ret = arg0.call(arg1);
        return ret;
      }, arguments);
    },
    __wbg_done_b41a1d26cdb37fb6: function(arg0) {
      const ret = arg0.done;
      return ret;
    },
    __wbg_entries_fb6397112b1de25f: function(arg0) {
      const ret = Object.entries(arg0);
      return ret;
    },
    __wbg_error_757e9472f8410341: function(arg0, arg1) {
      let deferred0_0;
      let deferred0_1;
      try {
        deferred0_0 = arg0;
        deferred0_1 = arg1;
        console.error(getStringFromWasm0$1(arg0, arg1));
      } finally {
        wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
      }
    },
    __wbg_getRandomValues_973dabfb0ad1769f: function() {
      return handleError$1(function(arg0, arg1) {
        globalThis.crypto.getRandomValues(getArrayU8FromWasm0$1(arg0, arg1));
      }, arguments);
    },
    __wbg_getRandomValues_a608c4436c19407a: function() {
      return handleError$1(function(arg0, arg1) {
        globalThis.crypto.getRandomValues(getArrayU8FromWasm0$1(arg0, arg1));
      }, arguments);
    },
    __wbg_getTime_f5a55efff2585d5d: function(arg0) {
      const ret = arg0.getTime();
      return ret;
    },
    __wbg_get_658f6698067d9515: function() {
      return handleError$1(function(arg0, arg1) {
        const ret = Reflect.get(arg0, arg1);
        return ret;
      }, arguments);
    },
    __wbg_get_6c896e0571ddae51: function(arg0, arg1) {
      const ret = arg0[arg1 >>> 0];
      return ret;
    },
    __wbg_get_unchecked_288889d017702237: function(arg0, arg1) {
      const ret = arg0[arg1 >>> 0];
      return ret;
    },
    __wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {
      let result;
      try {
        result = arg0 instanceof ArrayBuffer;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {
      let result;
      try {
        result = arg0 instanceof Uint8Array;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_iterator_e3c31c892080e444: function() {
      const ret = Symbol.iterator;
      return ret;
    },
    __wbg_length_7f3c00c40364105e: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_length_d4bdea10311bd9cf: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_lint_new: function(arg0) {
      const ret = Lint$1.__wrap(arg0);
      return ret;
    },
    __wbg_lint_unwrap: function(arg0) {
      const ret = Lint$1.__unwrap(arg0);
      return ret;
    },
    __wbg_log_1f8cbb01c83d06c2: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      let deferred0_0;
      let deferred0_1;
      try {
        deferred0_0 = arg0;
        deferred0_1 = arg1;
        console.log(getStringFromWasm0$1(arg0, arg1), getStringFromWasm0$1(arg2, arg3), getStringFromWasm0$1(arg4, arg5), getStringFromWasm0$1(arg6, arg7));
      } finally {
        wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
      }
    },
    __wbg_log_a54ca6b45e09078a: function(arg0, arg1) {
      let deferred0_0;
      let deferred0_1;
      try {
        deferred0_0 = arg0;
        deferred0_1 = arg1;
        console.log(getStringFromWasm0$1(arg0, arg1));
      } finally {
        wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
      }
    },
    __wbg_mark_6b7f03786f5e4d61: function(arg0, arg1) {
      performance.mark(getStringFromWasm0$1(arg0, arg1));
    },
    __wbg_measure_0e21b33a1c6e3a29: function() {
      return handleError$1(function(arg0, arg1, arg2, arg3) {
        let deferred0_0;
        let deferred0_1;
        let deferred1_0;
        let deferred1_1;
        try {
          deferred0_0 = arg0;
          deferred0_1 = arg1;
          deferred1_0 = arg2;
          deferred1_1 = arg3;
          performance.measure(getStringFromWasm0$1(arg0, arg1), getStringFromWasm0$1(arg2, arg3));
        } finally {
          wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }, arguments);
    },
    __wbg_new_0_72d020f0c63443d4: function() {
      const ret = /* @__PURE__ */ new Date();
      return ret;
    },
    __wbg_new_1dbf7428bba60a42: function(arg0) {
      const ret = new Uint8Array(arg0);
      return ret;
    },
    __wbg_new_227d7c05414eb861: function() {
      const ret = new Error();
      return ret;
    },
    __wbg_new_28744009d011f847: function() {
      const ret = /* @__PURE__ */ new Map();
      return ret;
    },
    __wbg_new_617a8cdb8bb1130e: function() {
      const ret = new Object();
      return ret;
    },
    __wbg_new_ee2291f50781bf1d: function() {
      const ret = new Array();
      return ret;
    },
    __wbg_next_33784799010f1bbe: function(arg0) {
      const ret = arg0.next;
      return ret;
    },
    __wbg_next_f4aac29c42af995c: function() {
      return handleError$1(function(arg0) {
        const ret = arg0.next();
        return ret;
      }, arguments);
    },
    __wbg_organizedgroup_new: function(arg0) {
      const ret = OrganizedGroup$1.__wrap(arg0);
      return ret;
    },
    __wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {
      Uint8Array.prototype.set.call(getArrayU8FromWasm0$1(arg0, arg1), arg2);
    },
    __wbg_set_6ae97e73113c4f0b: function(arg0, arg1, arg2) {
      const ret = arg0.set(arg1, arg2);
      return ret;
    },
    __wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
      arg0[arg1] = arg2;
    },
    __wbg_set_bea140a88be9b277: function(arg0, arg1, arg2) {
      arg0[arg1 >>> 0] = arg2;
    },
    __wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
      const ret = arg1.stack;
      const ptr1 = passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN$1;
      getDataViewMemory0$1().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg_suggestion_new: function(arg0) {
      const ret = Suggestion$1.__wrap(arg0);
      return ret;
    },
    __wbg_value_f3c585ee8f5ba40c: function(arg0) {
      const ret = arg0.value;
      return ret;
    },
    __wbindgen_generic_0000000000000001: function(arg0) {
      const ret = arg0;
      return ret;
    },
    __wbindgen_generic_0000000000000002: function(arg0, arg1) {
      const ret = getStringFromWasm0$1(arg0, arg1);
      return ret;
    },
    __wbindgen_init_externref_table: function() {
      const table = wasm$1.__wbindgen_externrefs;
      const offset = table.grow(4);
      table.set(0, void 0);
      table.set(offset + 0, void 0);
      table.set(offset + 1, null);
      table.set(offset + 2, true);
      table.set(offset + 3, false);
    }
  };
  return {
    __proto__: null,
    "./harper_wasm_slim_bg.js": import0
  };
}
function addToExternrefTable0$1(obj) {
  const idx = wasm$1.__externref_table_alloc();
  wasm$1.__wbindgen_externrefs.set(idx, obj);
  return idx;
}
function _assertClass$1(instance, klass) {
  if (!(instance instanceof klass)) {
    throw new Error(`expected instance of ${klass.name}`);
  }
}
function debugString$1(val) {
  const type = typeof val;
  if (type == "number" || type == "boolean" || val == null) {
    return `${val}`;
  }
  if (type == "string") {
    return `"${val}"`;
  }
  if (type == "symbol") {
    const description = val.description;
    if (description == null) {
      return "Symbol";
    } else {
      return `Symbol(${description})`;
    }
  }
  if (type == "function") {
    const name = val.name;
    if (typeof name == "string" && name.length > 0) {
      return `Function(${name})`;
    } else {
      return "Function";
    }
  }
  if (Array.isArray(val)) {
    const length = val.length;
    let debug = "[";
    if (length > 0) {
      debug += debugString$1(val[0]);
    }
    for (let i2 = 1; i2 < length; i2++) {
      debug += ", " + debugString$1(val[i2]);
    }
    debug += "]";
    return debug;
  }
  const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
  let className;
  if (builtInMatches && builtInMatches.length > 1) {
    className = builtInMatches[1];
  } else {
    return toString.call(val);
  }
  if (className == "Object") {
    try {
      return "Object(" + JSON.stringify(val) + ")";
    } catch (_) {
      return "Object";
    }
  }
  if (val instanceof Error) {
    return `${val.name}: ${val.message}
${val.stack}`;
  }
  return className;
}
function getArrayJsValueFromWasm0$1(ptr, len) {
  ptr = ptr >>> 0;
  const mem = getDataViewMemory0$1();
  const result = [];
  for (let i2 = ptr; i2 < ptr + 4 * len; i2 += 4) {
    result.push(wasm$1.__wbindgen_externrefs.get(mem.getUint32(i2, true)));
  }
  wasm$1.__externref_drop_slice(ptr, len);
  return result;
}
function getArrayU8FromWasm0$1(ptr, len) {
  ptr = ptr >>> 0;
  return getUint8ArrayMemory0$1().subarray(ptr / 1, ptr / 1 + len);
}
function getBigUint64ArrayMemory0$1() {
  if (cachedBigUint64ArrayMemory0$1 === null || cachedBigUint64ArrayMemory0$1.byteLength === 0) {
    cachedBigUint64ArrayMemory0$1 = new BigUint64Array(wasm$1.memory.buffer);
  }
  return cachedBigUint64ArrayMemory0$1;
}
function getDataViewMemory0$1() {
  if (cachedDataViewMemory0$1 === null || cachedDataViewMemory0$1.buffer.detached === true || cachedDataViewMemory0$1.buffer.detached === void 0 && cachedDataViewMemory0$1.buffer !== wasm$1.memory.buffer) {
    cachedDataViewMemory0$1 = new DataView(wasm$1.memory.buffer);
  }
  return cachedDataViewMemory0$1;
}
function getStringFromWasm0$1(ptr, len) {
  return decodeText$1(ptr >>> 0, len);
}
function getUint8ArrayMemory0$1() {
  if (cachedUint8ArrayMemory0$1 === null || cachedUint8ArrayMemory0$1.byteLength === 0) {
    cachedUint8ArrayMemory0$1 = new Uint8Array(wasm$1.memory.buffer);
  }
  return cachedUint8ArrayMemory0$1;
}
function handleError$1(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    const idx = addToExternrefTable0$1(e);
    wasm$1.__wbindgen_exn_store(idx);
  }
}
function isLikeNone$1(x2) {
  return x2 === void 0 || x2 === null;
}
function passArray64ToWasm0$1(arg, malloc) {
  const ptr = malloc(arg.length * 8, 8) >>> 0;
  getBigUint64ArrayMemory0$1().set(arg, ptr / 8);
  WASM_VECTOR_LEN$1 = arg.length;
  return ptr;
}
function passArray8ToWasm0$1(arg, malloc) {
  const ptr = malloc(arg.length * 1, 1) >>> 0;
  getUint8ArrayMemory0$1().set(arg, ptr / 1);
  WASM_VECTOR_LEN$1 = arg.length;
  return ptr;
}
function passArrayJsValueToWasm0$1(array, malloc) {
  const ptr = malloc(array.length * 4, 4) >>> 0;
  for (let i2 = 0; i2 < array.length; i2++) {
    const add = addToExternrefTable0$1(array[i2]);
    getDataViewMemory0$1().setUint32(ptr + 4 * i2, add, true);
  }
  WASM_VECTOR_LEN$1 = array.length;
  return ptr;
}
function passStringToWasm0$1(arg, malloc, realloc) {
  if (realloc === void 0) {
    const buf = cachedTextEncoder$1.encode(arg);
    const ptr2 = malloc(buf.length, 1) >>> 0;
    getUint8ArrayMemory0$1().subarray(ptr2, ptr2 + buf.length).set(buf);
    WASM_VECTOR_LEN$1 = buf.length;
    return ptr2;
  }
  let len = arg.length;
  let ptr = malloc(len, 1) >>> 0;
  const mem = getUint8ArrayMemory0$1();
  let offset = 0;
  for (; offset < len; offset++) {
    const code = arg.charCodeAt(offset);
    if (code > 127) break;
    mem[ptr + offset] = code;
  }
  if (offset !== len) {
    if (offset !== 0) {
      arg = arg.slice(offset);
    }
    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
    const view = getUint8ArrayMemory0$1().subarray(ptr + offset, ptr + len);
    const ret = cachedTextEncoder$1.encodeInto(arg, view);
    offset += ret.written;
    ptr = realloc(ptr, len, offset, 1) >>> 0;
  }
  WASM_VECTOR_LEN$1 = offset;
  return ptr;
}
function takeFromExternrefTable0$1(idx) {
  const value = wasm$1.__wbindgen_externrefs.get(idx);
  wasm$1.__externref_table_dealloc(idx);
  return value;
}
function decodeText$1(ptr, len) {
  numBytesDecoded$1 += len;
  if (numBytesDecoded$1 >= MAX_SAFARI_DECODE_BYTES$1) {
    cachedTextDecoder$1 = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    cachedTextDecoder$1.decode();
    numBytesDecoded$1 = len;
  }
  return cachedTextDecoder$1.decode(getUint8ArrayMemory0$1().subarray(ptr, ptr + len));
}
function __wbg_finalize_init$1(instance, module2) {
  wasm$1 = instance.exports;
  cachedBigUint64ArrayMemory0$1 = null;
  cachedDataViewMemory0$1 = null;
  cachedUint8ArrayMemory0$1 = null;
  wasm$1.__wbindgen_start();
  return wasm$1;
}
async function __wbg_load$1(module2, imports) {
  if (typeof Response === "function" && module2 instanceof Response) {
    if (!module2.ok) {
      throw new Error(`failed to fetch Wasm: ${module2.status} ${module2.statusText} fetching '${module2.url}'`);
    }
    if (typeof WebAssembly.instantiateStreaming === "function") {
      try {
        return await WebAssembly.instantiateStreaming(module2, imports);
      } catch (e) {
        const validResponse = expectedResponseType(module2.type);
        if (validResponse && module2.headers.get("Content-Type") !== "application/wasm") {
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
        } else {
          throw e;
        }
      }
    }
    const bytes = await module2.arrayBuffer();
    return await WebAssembly.instantiate(bytes, imports);
  } else {
    const instance = await WebAssembly.instantiate(module2, imports);
    if (instance instanceof WebAssembly.Instance) {
      return { instance, module: module2 };
    } else {
      return instance;
    }
  }
  function expectedResponseType(type) {
    switch (type) {
      case "basic":
      case "cors":
      case "default":
        return true;
    }
    return false;
  }
}
function initSync$1(module2) {
  if (wasm$1 !== void 0) return wasm$1;
  if (module2 !== void 0) {
    if (Object.getPrototypeOf(module2) === Object.prototype) {
      ({ module: module2 } = module2);
    } else {
      console.warn("using deprecated parameters for `initSync()`; pass a single object instead");
    }
  }
  const imports = __wbg_get_imports$1();
  if (!(module2 instanceof WebAssembly.Module)) {
    module2 = new WebAssembly.Module(module2);
  }
  const instance = new WebAssembly.Instance(module2, imports);
  return __wbg_finalize_init$1(instance);
}
async function __wbg_init$1(module_or_path) {
  if (wasm$1 !== void 0) return wasm$1;
  if (module_or_path !== void 0) {
    if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
      ({ module_or_path } = module_or_path);
    } else {
      console.warn("using deprecated parameters for the initialization function; pass a single object instead");
    }
  }
  if (module_or_path === void 0) {
    module_or_path = new URL();
  }
  const imports = __wbg_get_imports$1();
  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) {
    module_or_path = fetch(module_or_path);
  }
  const { instance } = await __wbg_load$1(await module_or_path, imports);
  return __wbg_finalize_init$1(instance);
}
function get_default_lint_config() {
  const ret = wasm.get_default_lint_config();
  return ret;
}
function get_default_lint_config_as_json() {
  let deferred1_0;
  let deferred1_1;
  try {
    const ret = wasm.get_default_lint_config_as_json();
    deferred1_0 = ret[0];
    deferred1_1 = ret[1];
    return getStringFromWasm0(ret[0], ret[1]);
  } finally {
    wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
  }
}
function setup() {
  wasm.setup();
}
function to_title_case(text) {
  let deferred2_0;
  let deferred2_1;
  try {
    const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.to_title_case(ptr0, len0);
    deferred2_0 = ret[0];
    deferred2_1 = ret[1];
    return getStringFromWasm0(ret[0], ret[1]);
  } finally {
    wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
  }
}
function __wbg_get_imports() {
  const import0 = {
    __proto__: null,
    __wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {
      const ret = Error(getStringFromWasm0(arg0, arg1));
      return ret;
    },
    __wbg_String_8564e559799eccda: function(arg0, arg1) {
      const ret = String(arg1);
      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
      const v = arg0;
      const ret = typeof v === "boolean" ? v : void 0;
      return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;
    },
    __wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
      const ret = debugString(arg1);
      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {
      const ret = typeof arg0 === "function";
      return ret;
    },
    __wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {
      const val = arg0;
      const ret = typeof val === "object" && val !== null;
      return ret;
    },
    __wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {
      const ret = typeof arg0 === "string";
      return ret;
    },
    __wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(arg0, arg1) {
      const ret = arg0 == arg1;
      return ret;
    },
    __wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
      const obj = arg1;
      const ret = typeof obj === "number" ? obj : void 0;
      getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
    },
    __wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {
      const obj = arg1;
      const ret = typeof obj === "string" ? obj : void 0;
      var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      var len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
      throw new Error(getStringFromWasm0(arg0, arg1));
    },
    __wbg_call_6137034ef55c9d0f: function() {
      return handleError(function(arg0, arg1) {
        const ret = arg0.call(arg1);
        return ret;
      }, arguments);
    },
    __wbg_done_b41a1d26cdb37fb6: function(arg0) {
      const ret = arg0.done;
      return ret;
    },
    __wbg_entries_fb6397112b1de25f: function(arg0) {
      const ret = Object.entries(arg0);
      return ret;
    },
    __wbg_error_757e9472f8410341: function(arg0, arg1) {
      let deferred0_0;
      let deferred0_1;
      try {
        deferred0_0 = arg0;
        deferred0_1 = arg1;
        console.error(getStringFromWasm0(arg0, arg1));
      } finally {
        wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
      }
    },
    __wbg_getRandomValues_973dabfb0ad1769f: function() {
      return handleError(function(arg0, arg1) {
        globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
      }, arguments);
    },
    __wbg_getRandomValues_a608c4436c19407a: function() {
      return handleError(function(arg0, arg1) {
        globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
      }, arguments);
    },
    __wbg_getTime_f5a55efff2585d5d: function(arg0) {
      const ret = arg0.getTime();
      return ret;
    },
    __wbg_get_658f6698067d9515: function() {
      return handleError(function(arg0, arg1) {
        const ret = Reflect.get(arg0, arg1);
        return ret;
      }, arguments);
    },
    __wbg_get_6c896e0571ddae51: function(arg0, arg1) {
      const ret = arg0[arg1 >>> 0];
      return ret;
    },
    __wbg_get_unchecked_288889d017702237: function(arg0, arg1) {
      const ret = arg0[arg1 >>> 0];
      return ret;
    },
    __wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {
      let result;
      try {
        result = arg0 instanceof ArrayBuffer;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {
      let result;
      try {
        result = arg0 instanceof Uint8Array;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_iterator_e3c31c892080e444: function() {
      const ret = Symbol.iterator;
      return ret;
    },
    __wbg_length_7f3c00c40364105e: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_length_d4bdea10311bd9cf: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_lint_new: function(arg0) {
      const ret = Lint2.__wrap(arg0);
      return ret;
    },
    __wbg_lint_unwrap: function(arg0) {
      const ret = Lint2.__unwrap(arg0);
      return ret;
    },
    __wbg_log_1f8cbb01c83d06c2: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      let deferred0_0;
      let deferred0_1;
      try {
        deferred0_0 = arg0;
        deferred0_1 = arg1;
        console.log(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3), getStringFromWasm0(arg4, arg5), getStringFromWasm0(arg6, arg7));
      } finally {
        wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
      }
    },
    __wbg_log_a54ca6b45e09078a: function(arg0, arg1) {
      let deferred0_0;
      let deferred0_1;
      try {
        deferred0_0 = arg0;
        deferred0_1 = arg1;
        console.log(getStringFromWasm0(arg0, arg1));
      } finally {
        wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
      }
    },
    __wbg_mark_6b7f03786f5e4d61: function(arg0, arg1) {
      performance.mark(getStringFromWasm0(arg0, arg1));
    },
    __wbg_measure_0e21b33a1c6e3a29: function() {
      return handleError(function(arg0, arg1, arg2, arg3) {
        let deferred0_0;
        let deferred0_1;
        let deferred1_0;
        let deferred1_1;
        try {
          deferred0_0 = arg0;
          deferred0_1 = arg1;
          deferred1_0 = arg2;
          deferred1_1 = arg3;
          performance.measure(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3));
        } finally {
          wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }, arguments);
    },
    __wbg_new_0_72d020f0c63443d4: function() {
      const ret = /* @__PURE__ */ new Date();
      return ret;
    },
    __wbg_new_1dbf7428bba60a42: function(arg0) {
      const ret = new Uint8Array(arg0);
      return ret;
    },
    __wbg_new_227d7c05414eb861: function() {
      const ret = new Error();
      return ret;
    },
    __wbg_new_28744009d011f847: function() {
      const ret = /* @__PURE__ */ new Map();
      return ret;
    },
    __wbg_new_617a8cdb8bb1130e: function() {
      const ret = new Object();
      return ret;
    },
    __wbg_new_ee2291f50781bf1d: function() {
      const ret = new Array();
      return ret;
    },
    __wbg_next_33784799010f1bbe: function(arg0) {
      const ret = arg0.next;
      return ret;
    },
    __wbg_next_f4aac29c42af995c: function() {
      return handleError(function(arg0) {
        const ret = arg0.next();
        return ret;
      }, arguments);
    },
    __wbg_organizedgroup_new: function(arg0) {
      const ret = OrganizedGroup2.__wrap(arg0);
      return ret;
    },
    __wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {
      Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
    },
    __wbg_set_6ae97e73113c4f0b: function(arg0, arg1, arg2) {
      const ret = arg0.set(arg1, arg2);
      return ret;
    },
    __wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
      arg0[arg1] = arg2;
    },
    __wbg_set_bea140a88be9b277: function(arg0, arg1, arg2) {
      arg0[arg1 >>> 0] = arg2;
    },
    __wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
      const ret = arg1.stack;
      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg_suggestion_new: function(arg0) {
      const ret = Suggestion2.__wrap(arg0);
      return ret;
    },
    __wbg_value_f3c585ee8f5ba40c: function(arg0) {
      const ret = arg0.value;
      return ret;
    },
    __wbindgen_generic_0000000000000001: function(arg0) {
      const ret = arg0;
      return ret;
    },
    __wbindgen_generic_0000000000000002: function(arg0, arg1) {
      const ret = getStringFromWasm0(arg0, arg1);
      return ret;
    },
    __wbindgen_init_externref_table: function() {
      const table = wasm.__wbindgen_externrefs;
      const offset = table.grow(4);
      table.set(0, void 0);
      table.set(offset + 0, void 0);
      table.set(offset + 1, null);
      table.set(offset + 2, true);
      table.set(offset + 3, false);
    }
  };
  return {
    __proto__: null,
    "./harper_wasm_bg.js": import0
  };
}
function addToExternrefTable0(obj) {
  const idx = wasm.__externref_table_alloc();
  wasm.__wbindgen_externrefs.set(idx, obj);
  return idx;
}
function _assertClass(instance, klass) {
  if (!(instance instanceof klass)) {
    throw new Error(`expected instance of ${klass.name}`);
  }
}
function debugString(val) {
  const type = typeof val;
  if (type == "number" || type == "boolean" || val == null) {
    return `${val}`;
  }
  if (type == "string") {
    return `"${val}"`;
  }
  if (type == "symbol") {
    const description = val.description;
    if (description == null) {
      return "Symbol";
    } else {
      return `Symbol(${description})`;
    }
  }
  if (type == "function") {
    const name = val.name;
    if (typeof name == "string" && name.length > 0) {
      return `Function(${name})`;
    } else {
      return "Function";
    }
  }
  if (Array.isArray(val)) {
    const length = val.length;
    let debug = "[";
    if (length > 0) {
      debug += debugString(val[0]);
    }
    for (let i2 = 1; i2 < length; i2++) {
      debug += ", " + debugString(val[i2]);
    }
    debug += "]";
    return debug;
  }
  const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
  let className;
  if (builtInMatches && builtInMatches.length > 1) {
    className = builtInMatches[1];
  } else {
    return toString.call(val);
  }
  if (className == "Object") {
    try {
      return "Object(" + JSON.stringify(val) + ")";
    } catch (_) {
      return "Object";
    }
  }
  if (val instanceof Error) {
    return `${val.name}: ${val.message}
${val.stack}`;
  }
  return className;
}
function getArrayJsValueFromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  const mem = getDataViewMemory0();
  const result = [];
  for (let i2 = ptr; i2 < ptr + 4 * len; i2 += 4) {
    result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i2, true)));
  }
  wasm.__externref_drop_slice(ptr, len);
  return result;
}
function getArrayU8FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
function getBigUint64ArrayMemory0() {
  if (cachedBigUint64ArrayMemory0 === null || cachedBigUint64ArrayMemory0.byteLength === 0) {
    cachedBigUint64ArrayMemory0 = new BigUint64Array(wasm.memory.buffer);
  }
  return cachedBigUint64ArrayMemory0;
}
function getDataViewMemory0() {
  if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) {
    cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
  }
  return cachedDataViewMemory0;
}
function getStringFromWasm0(ptr, len) {
  return decodeText(ptr >>> 0, len);
}
function getUint8ArrayMemory0() {
  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
    cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
  }
  return cachedUint8ArrayMemory0;
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    const idx = addToExternrefTable0(e);
    wasm.__wbindgen_exn_store(idx);
  }
}
function isLikeNone(x2) {
  return x2 === void 0 || x2 === null;
}
function passArray64ToWasm0(arg, malloc) {
  const ptr = malloc(arg.length * 8, 8) >>> 0;
  getBigUint64ArrayMemory0().set(arg, ptr / 8);
  WASM_VECTOR_LEN = arg.length;
  return ptr;
}
function passArray8ToWasm0(arg, malloc) {
  const ptr = malloc(arg.length * 1, 1) >>> 0;
  getUint8ArrayMemory0().set(arg, ptr / 1);
  WASM_VECTOR_LEN = arg.length;
  return ptr;
}
function passArrayJsValueToWasm0(array, malloc) {
  const ptr = malloc(array.length * 4, 4) >>> 0;
  for (let i2 = 0; i2 < array.length; i2++) {
    const add = addToExternrefTable0(array[i2]);
    getDataViewMemory0().setUint32(ptr + 4 * i2, add, true);
  }
  WASM_VECTOR_LEN = array.length;
  return ptr;
}
function passStringToWasm0(arg, malloc, realloc) {
  if (realloc === void 0) {
    const buf = cachedTextEncoder.encode(arg);
    const ptr2 = malloc(buf.length, 1) >>> 0;
    getUint8ArrayMemory0().subarray(ptr2, ptr2 + buf.length).set(buf);
    WASM_VECTOR_LEN = buf.length;
    return ptr2;
  }
  let len = arg.length;
  let ptr = malloc(len, 1) >>> 0;
  const mem = getUint8ArrayMemory0();
  let offset = 0;
  for (; offset < len; offset++) {
    const code = arg.charCodeAt(offset);
    if (code > 127) break;
    mem[ptr + offset] = code;
  }
  if (offset !== len) {
    if (offset !== 0) {
      arg = arg.slice(offset);
    }
    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
    const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
    const ret = cachedTextEncoder.encodeInto(arg, view);
    offset += ret.written;
    ptr = realloc(ptr, len, offset, 1) >>> 0;
  }
  WASM_VECTOR_LEN = offset;
  return ptr;
}
function takeFromExternrefTable0(idx) {
  const value = wasm.__wbindgen_externrefs.get(idx);
  wasm.__externref_table_dealloc(idx);
  return value;
}
function decodeText(ptr, len) {
  numBytesDecoded += len;
  if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
    cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    cachedTextDecoder.decode();
    numBytesDecoded = len;
  }
  return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
function __wbg_finalize_init(instance, module2) {
  wasm = instance.exports;
  cachedBigUint64ArrayMemory0 = null;
  cachedDataViewMemory0 = null;
  cachedUint8ArrayMemory0 = null;
  wasm.__wbindgen_start();
  return wasm;
}
async function __wbg_load(module2, imports) {
  if (typeof Response === "function" && module2 instanceof Response) {
    if (!module2.ok) {
      throw new Error(`failed to fetch Wasm: ${module2.status} ${module2.statusText} fetching '${module2.url}'`);
    }
    if (typeof WebAssembly.instantiateStreaming === "function") {
      try {
        return await WebAssembly.instantiateStreaming(module2, imports);
      } catch (e) {
        const validResponse = expectedResponseType(module2.type);
        if (validResponse && module2.headers.get("Content-Type") !== "application/wasm") {
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
        } else {
          throw e;
        }
      }
    }
    const bytes = await module2.arrayBuffer();
    return await WebAssembly.instantiate(bytes, imports);
  } else {
    const instance = await WebAssembly.instantiate(module2, imports);
    if (instance instanceof WebAssembly.Instance) {
      return { instance, module: module2 };
    } else {
      return instance;
    }
  }
  function expectedResponseType(type) {
    switch (type) {
      case "basic":
      case "cors":
      case "default":
        return true;
    }
    return false;
  }
}
function initSync(module2) {
  if (wasm !== void 0) return wasm;
  if (module2 !== void 0) {
    if (Object.getPrototypeOf(module2) === Object.prototype) {
      ({ module: module2 } = module2);
    } else {
      console.warn("using deprecated parameters for `initSync()`; pass a single object instead");
    }
  }
  const imports = __wbg_get_imports();
  if (!(module2 instanceof WebAssembly.Module)) {
    module2 = new WebAssembly.Module(module2);
  }
  const instance = new WebAssembly.Instance(module2, imports);
  return __wbg_finalize_init(instance);
}
async function __wbg_init(module_or_path) {
  if (wasm !== void 0) return wasm;
  if (module_or_path !== void 0) {
    if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
      ({ module_or_path } = module_or_path);
    } else {
      console.warn("using deprecated parameters for the initialization function; pass a single object instead");
    }
  }
  if (module_or_path === void 0) {
    module_or_path = new URL();
  }
  const imports = __wbg_get_imports();
  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) {
    module_or_path = fetch(module_or_path);
  }
  const { instance } = await __wbg_load(await module_or_path, imports);
  return __wbg_finalize_init(instance);
}
function mimicFunction(to, from, { ignoreNonConfigurable = false } = {}) {
  const { name } = to;
  for (const property of Reflect.ownKeys(from)) {
    copyProperty(to, from, property, ignoreNonConfigurable);
  }
  changePrototype(to, from);
  changeToString(to, from, name);
  return to;
}
function pMemoize(fn, { cacheKey = ([firstArgument]) => firstArgument, cache = /* @__PURE__ */ new Map() } = {}) {
  const promiseCache = /* @__PURE__ */ new Map();
  const memoized = function(...arguments_) {
    const key = cacheKey(arguments_);
    if (promiseCache.has(key)) {
      return promiseCache.get(key);
    }
    const promise = (async () => {
      try {
        if (cache && await cache.has(key)) {
          return await cache.get(key);
        }
        const promise2 = fn.apply(this, arguments_);
        const result = await promise2;
        try {
          return result;
        } finally {
          if (cache) {
            await cache.set(key, result);
          }
        }
      } finally {
        promiseCache.delete(key);
      }
    })();
    promiseCache.set(key, promise);
    return promise;
  };
  mimicFunction(memoized, fn, {
    ignoreNonConfigurable: true
  });
  cacheStore.set(memoized, cache);
  return memoized;
}
function inferGlueFlavor(binary) {
  return binary.includes("harper_wasm_slim") ? "slim" : "full";
}
function loadGlue(glueFlavor) {
  if (glueFlavor === "slim") {
    return defaultGlue;
  }
  return fullGlue;
}
function getDefaultGlueBinary(binary, glueFlavor) {
  if (glueFlavor === "slim") {
    return binary;
  }
  if (binary.includes("harper_wasm_bg.wasm")) {
    return binary.replace("harper_wasm_bg.wasm", "harper_wasm_slim_bg.wasm");
  }
  return null;
}
function getInitInput(binary) {
  if (typeof process !== "undefined" && binary.startsWith("file://")) {
    return import(
      /* webpackIgnore: true */
      /* @vite-ignore */
      "fs"
    ).then(
      (fs) => new Promise((resolve, reject) => {
        fs.readFile(new URL(binary).pathname, (err, data) => {
          if (err) reject(err);
          resolve(data);
        });
      })
    );
  }
  return binary;
}
async function loadBinaryUncached(binary, glueFlavor) {
  const exports2 = loadGlue(glueFlavor);
  const defaultGlueBinary = getDefaultGlueBinary(binary, glueFlavor);
  if (defaultGlueBinary != null) {
    try {
      await __wbg_init$1({ module_or_path: getInitInput(defaultGlueBinary) });
    } catch (err) {
      if (glueFlavor === "slim") {
        throw err;
      }
    }
  }
  await exports2.default({ module_or_path: getInitInput(binary) });
  return exports2;
}
function loadBinary(binary, glueFlavor) {
  return loadBinaryByFlavor[glueFlavor](binary);
}
function createBinaryModuleFromUrl(url, glueFlavor) {
  return BinaryModuleImpl.create(url, glueFlavor);
}
var __defProp2, __typeError, __defNormalProp, __publicField, __accessCheck, __privateGet, __privateAdd, __privateSet, _executor, _promise, Dialect$1, Language$1, Lint$1, Linter$1, OrganizedGroup$1, Span$1, Suggestion$1, SuggestionKind$1, LintFinalization$1, LinterFinalization$1, OrganizedGroupFinalization$1, SpanFinalization$1, SuggestionFinalization$1, cachedBigUint64ArrayMemory0$1, cachedDataViewMemory0$1, cachedUint8ArrayMemory0$1, cachedTextDecoder$1, MAX_SAFARI_DECODE_BYTES$1, numBytesDecoded$1, cachedTextEncoder$1, WASM_VECTOR_LEN$1, wasm$1, defaultGlue, Dialect, Language, Lint2, Linter2, OrganizedGroup2, Span2, Suggestion2, SuggestionKind, LintFinalization, LinterFinalization, OrganizedGroupFinalization, SpanFinalization, SuggestionFinalization, cachedBigUint64ArrayMemory0, cachedDataViewMemory0, cachedUint8ArrayMemory0, cachedTextDecoder, MAX_SAFARI_DECODE_BYTES, numBytesDecoded, cachedTextEncoder, WASM_VECTOR_LEN, wasm, fullGlue, _PLazy, PLazy, copyProperty, canCopyProperty, changePrototype, wrappedToString, toStringDescriptor, toStringName, changeToString, cacheStore, loadBinaryByFlavor, BinaryModuleImpl, SuperBinaryModule;
var init_BinaryModule_S5UABkWQ = __esm({
  "node_modules/harper.js/dist/BinaryModule-S5UABkWQ.js"() {
    __defProp2 = Object.defineProperty;
    __typeError = (msg) => {
      throw TypeError(msg);
    };
    __defNormalProp = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
    __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
    __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
    __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
    __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
    Dialect$1 = Object.freeze({
      American: 0,
      "0": "American",
      British: 1,
      "1": "British",
      Australian: 2,
      "2": "Australian",
      Canadian: 3,
      "3": "Canadian",
      Indian: 4,
      "4": "Indian"
    });
    Language$1 = Object.freeze({
      Plain: 0,
      "0": "Plain",
      Markdown: 1,
      "1": "Markdown",
      Typst: 2,
      "2": "Typst"
    });
    Lint$1 = class Lint {
      static __wrap(ptr) {
        const obj = Object.create(Lint.prototype);
        obj.__wbg_ptr = ptr;
        LintFinalization$1.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      static __unwrap(jsValue) {
        if (!(jsValue instanceof Lint)) {
          return 0;
        }
        return jsValue.__destroy_into_raw();
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        LintFinalization$1.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm$1.__wbg_lint_free(ptr, 0);
      }
      /**
       * @param {string} json
       * @returns {Lint}
       */
      static from_json(json) {
        const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.lint_from_json(ptr0, len0);
        if (ret[2]) {
          throw takeFromExternrefTable0$1(ret[1]);
        }
        return Lint.__wrap(ret[0]);
      }
      /**
       * Get the content of the source material pointed to by [`Self::span`]
       * @returns {string}
       */
      get_problem_text() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.lint_get_problem_text(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a string representing the general category of the lint.
       * @returns {string}
       */
      lint_kind() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.lint_lint_kind(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a string representing the general category of the lint.
       * @returns {string}
       */
      lint_kind_pretty() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.lint_lint_kind_pretty(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a description of the error.
       * @returns {string}
       */
      message() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.lint_message(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a description of the error as HTML.
       * @returns {string}
       */
      message_html() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.lint_message_html(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get the location of the problematic text.
       * @returns {Span}
       */
      span() {
        const ret = wasm$1.lint_span(this.__wbg_ptr);
        return Span$1.__wrap(ret);
      }
      /**
       * Equivalent to calling `.length` on the result of `suggestions()`.
       * @returns {number}
       */
      suggestion_count() {
        const ret = wasm$1.lint_suggestion_count(this.__wbg_ptr);
        return ret >>> 0;
      }
      /**
       * Get an array of any suggestions that may resolve the issue.
       * @returns {Suggestion[]}
       */
      suggestions() {
        const ret = wasm$1.lint_suggestions(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
        wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
      }
      /**
       * @returns {string}
       */
      to_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.lint_to_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
    };
    if (Symbol.dispose) Lint$1.prototype[Symbol.dispose] = Lint$1.prototype.free;
    Linter$1 = class Linter {
      static __wrap(ptr) {
        const obj = Object.create(Linter.prototype);
        obj.__wbg_ptr = ptr;
        LinterFinalization$1.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        LinterFinalization$1.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm$1.__wbg_linter_free(ptr, 0);
      }
      /**
       * Apply a suggestion from a given lint.
       * This action will be logged to the Linter's statistics.
       * @param {string} source_text
       * @param {Lint} lint
       * @param {Suggestion} suggestion
       * @returns {string}
       */
      apply_suggestion(source_text, lint, suggestion) {
        let deferred3_0;
        let deferred3_1;
        try {
          const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
          const len0 = WASM_VECTOR_LEN$1;
          _assertClass$1(lint, Lint$1);
          _assertClass$1(suggestion, Suggestion$1);
          const ret = wasm$1.linter_apply_suggestion(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr, suggestion.__wbg_ptr);
          var ptr2 = ret[0];
          var len2 = ret[1];
          if (ret[3]) {
            ptr2 = 0;
            len2 = 0;
            throw takeFromExternrefTable0$1(ret[2]);
          }
          deferred3_0 = ptr2;
          deferred3_1 = len2;
          return getStringFromWasm0$1(ptr2, len2);
        } finally {
          wasm$1.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
      }
      clear_ignored_lints() {
        wasm$1.linter_clear_ignored_lints(this.__wbg_ptr);
      }
      /**
       * Clear the user dictionary.
       */
      clear_words() {
        wasm$1.linter_clear_words(this.__wbg_ptr);
      }
      /**
       * Compute the context hash of a given lint.
       * @param {string} source_text
       * @param {Lint} lint
       * @returns {bigint}
       */
      context_hash(source_text, lint) {
        const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        _assertClass$1(lint, Lint$1);
        const ret = wasm$1.linter_context_hash(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr);
        return BigInt.asUintN(64, ret);
      }
      /**
       * Export the linter's ignored lints as a privacy-respecting JSON list of hashes.
       * @returns {string}
       */
      export_ignored_lints() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.linter_export_ignored_lints(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Export words from the dictionary.
       * Note: this will only return words previously added by [`Self::import_words`].
       * @returns {string[]}
       */
      export_words() {
        const ret = wasm$1.linter_export_words(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
        wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
      }
      /**
       * @returns {string}
       */
      generate_stats_file() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.linter_generate_stats_file(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get the dialect this struct was constructed for.
       * @returns {Dialect}
       */
      get_dialect() {
        const ret = wasm$1.linter_get_dialect(this.__wbg_ptr);
        return ret;
      }
      /**
       * @returns {string}
       */
      get_lint_config_as_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.linter_get_lint_config_as_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * @returns {any}
       */
      get_lint_config_as_object() {
        const ret = wasm$1.linter_get_lint_config_as_object(this.__wbg_ptr);
        return ret;
      }
      /**
       * Get a JSON map containing the descriptions of all the linting rules, formatted as Markdown.
       * @returns {string}
       */
      get_lint_descriptions_as_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.linter_get_lint_descriptions_as_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a Record containing the descriptions of all the linting rules, formatted as Markdown.
       * @returns {any}
       */
      get_lint_descriptions_as_object() {
        const ret = wasm$1.linter_get_lint_descriptions_as_object(this.__wbg_ptr);
        return ret;
      }
      /**
       * Get a JSON map containing the descriptions of all the linting rules, formatted as HTML.
       * @returns {string}
       */
      get_lint_descriptions_html_as_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a Record containing the descriptions of all the linting rules, formatted as HTML.
       * @returns {any}
       */
      get_lint_descriptions_html_as_object() {
        const ret = wasm$1.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr);
        return ret;
      }
      /**
       * @returns {string}
       */
      get_structured_lint_config_as_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.linter_get_structured_lint_config_as_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * @returns {any}
       */
      get_structured_lint_config_as_object() {
        const ret = wasm$1.linter_get_structured_lint_config_as_object(this.__wbg_ptr);
        return ret;
      }
      /**
       * Add a specific context hash to the ignored lints list.
       * @param {BigUint64Array} hashes
       */
      ignore_hashes(hashes) {
        const ptr0 = passArray64ToWasm0$1(hashes, wasm$1.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN$1;
        wasm$1.linter_ignore_hashes(this.__wbg_ptr, ptr0, len0);
      }
      /**
       * @param {string} source_text
       * @param {Lint[]} lints
       */
      ignore_lints(source_text, lints) {
        const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ptr1 = passArrayJsValueToWasm0$1(lints, wasm$1.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN$1;
        wasm$1.linter_ignore_lints(this.__wbg_ptr, ptr0, len0, ptr1, len1);
      }
      /**
       * Import into the linter's ignored lints from a privacy-respecting JSON list of hashes.
       * @param {string} json
       */
      import_ignored_lints(json) {
        const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.linter_import_ignored_lints(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
          throw takeFromExternrefTable0$1(ret[0]);
        }
      }
      /**
       * @param {string} file
       */
      import_stats_file(file) {
        const ptr0 = passStringToWasm0$1(file, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.linter_import_stats_file(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
          throw takeFromExternrefTable0$1(ret[0]);
        }
      }
      /**
       * Load a Weirpack from raw bytes, merging its rules into the current linter.
       * Returns test failures if any are found, and does not import in that case.
       * @param {Uint8Array} bytes
       * @returns {any}
       */
      import_weirpack(bytes) {
        const ptr0 = passArray8ToWasm0$1(bytes, wasm$1.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.linter_import_weirpack(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
          throw takeFromExternrefTable0$1(ret[1]);
        }
        return takeFromExternrefTable0$1(ret[0]);
      }
      /**
       * Import words into the dictionary.
       * @param {string[]} additional_words
       */
      import_words(additional_words) {
        const ptr0 = passArrayJsValueToWasm0$1(additional_words, wasm$1.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN$1;
        wasm$1.linter_import_words(this.__wbg_ptr, ptr0, len0);
      }
      /**
       * Helper method to quickly check if a plain string is likely intended to be English
       * @param {string} text
       * @returns {boolean}
       */
      is_likely_english(text) {
        const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.linter_is_likely_english(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
      }
      /**
       * Helper method to remove non-English text from a plain English document.
       * @param {string} text
       * @returns {string}
       */
      isolate_english(text) {
        let deferred2_0;
        let deferred2_1;
        try {
          const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
          const len0 = WASM_VECTOR_LEN$1;
          const ret = wasm$1.linter_isolate_english(this.__wbg_ptr, ptr0, len0);
          deferred2_0 = ret[0];
          deferred2_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * Perform the configured linting on the provided text.
       *
       * If the provided regex mask cannot be parsed, this method will return an empty array.
       * @param {string} text
       * @param {Language} language
       * @param {boolean} all_headings
       * @param {string | null | undefined} regex_mask
       * @param {boolean} dedup
       * @param {boolean} isolate_english
       * @returns {Lint[]}
       */
      lint(text, language, all_headings, regex_mask, dedup, isolate_english) {
        const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        var ptr1 = isLikeNone$1(regex_mask) ? 0 : passStringToWasm0$1(regex_mask, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.linter_lint(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
        var v3 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
        wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v3;
      }
      /**
       * Construct a new `Linter`.
       * Note that this can mean constructing the curated dictionary, which is the most expensive operation
       * in Harper.
       * @param {Dialect} dialect
       * @returns {Linter}
       */
      static new(dialect) {
        const ret = wasm$1.linter_new(dialect);
        return Linter.__wrap(ret);
      }
      /**
       * @param {string} text
       * @param {Language} language
       * @param {boolean} all_headings
       * @param {string | null | undefined} regex_mask
       * @param {boolean} dedup
       * @param {boolean} isolate_english
       * @returns {OrganizedGroup[]}
       */
      organized_lints(text, language, all_headings, regex_mask, dedup, isolate_english) {
        const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        var ptr1 = isLikeNone$1(regex_mask) ? 0 : passStringToWasm0$1(regex_mask, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.linter_organized_lints(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
        var v3 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
        wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v3;
      }
      /**
       * @param {string} json
       */
      set_lint_config_from_json(json) {
        const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.linter_set_lint_config_from_json(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
          throw takeFromExternrefTable0$1(ret[0]);
        }
      }
      /**
       * @param {any} object
       */
      set_lint_config_from_object(object) {
        const ret = wasm$1.linter_set_lint_config_from_object(this.__wbg_ptr, object);
        if (ret[1]) {
          throw takeFromExternrefTable0$1(ret[0]);
        }
      }
      /**
       * @param {bigint | null} [start_time]
       * @param {bigint | null} [end_time]
       * @returns {any}
       */
      summarize_stats(start_time, end_time) {
        const ret = wasm$1.linter_summarize_stats(this.__wbg_ptr, !isLikeNone$1(start_time), isLikeNone$1(start_time) ? BigInt(0) : start_time, !isLikeNone$1(end_time), isLikeNone$1(end_time) ? BigInt(0) : end_time);
        return ret;
      }
    };
    if (Symbol.dispose) Linter$1.prototype[Symbol.dispose] = Linter$1.prototype.free;
    OrganizedGroup$1 = class OrganizedGroup {
      static __wrap(ptr) {
        const obj = Object.create(OrganizedGroup.prototype);
        obj.__wbg_ptr = ptr;
        OrganizedGroupFinalization$1.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        OrganizedGroupFinalization$1.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm$1.__wbg_organizedgroup_free(ptr, 0);
      }
      /**
       * @returns {string}
       */
      get group() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.__wbg_get_organizedgroup_group(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * @returns {Lint[]}
       */
      get lints() {
        const ret = wasm$1.__wbg_get_organizedgroup_lints(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
        wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
      }
      /**
       * @param {string} arg0
       */
      set group(arg0) {
        const ptr0 = passStringToWasm0$1(arg0, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        wasm$1.__wbg_set_organizedgroup_group(this.__wbg_ptr, ptr0, len0);
      }
      /**
       * @param {Lint[]} arg0
       */
      set lints(arg0) {
        const ptr0 = passArrayJsValueToWasm0$1(arg0, wasm$1.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN$1;
        wasm$1.__wbg_set_organizedgroup_lints(this.__wbg_ptr, ptr0, len0);
      }
    };
    if (Symbol.dispose) OrganizedGroup$1.prototype[Symbol.dispose] = OrganizedGroup$1.prototype.free;
    Span$1 = class Span {
      static __wrap(ptr) {
        const obj = Object.create(Span.prototype);
        obj.__wbg_ptr = ptr;
        SpanFinalization$1.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        SpanFinalization$1.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm$1.__wbg_span_free(ptr, 0);
      }
      /**
       * @returns {number}
       */
      get end() {
        const ret = wasm$1.__wbg_get_span_end(this.__wbg_ptr);
        return ret >>> 0;
      }
      /**
       * @returns {number}
       */
      get start() {
        const ret = wasm$1.__wbg_get_span_start(this.__wbg_ptr);
        return ret >>> 0;
      }
      /**
       * @param {number} arg0
       */
      set end(arg0) {
        wasm$1.__wbg_set_span_end(this.__wbg_ptr, arg0);
      }
      /**
       * @param {number} arg0
       */
      set start(arg0) {
        wasm$1.__wbg_set_span_start(this.__wbg_ptr, arg0);
      }
      /**
       * @param {string} json
       * @returns {Span}
       */
      static from_json(json) {
        const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.span_from_json(ptr0, len0);
        if (ret[2]) {
          throw takeFromExternrefTable0$1(ret[1]);
        }
        return Span.__wrap(ret[0]);
      }
      /**
       * @returns {boolean}
       */
      is_empty() {
        const ret = wasm$1.span_is_empty(this.__wbg_ptr);
        return ret !== 0;
      }
      /**
       * @returns {number}
       */
      len() {
        const ret = wasm$1.span_len(this.__wbg_ptr);
        return ret >>> 0;
      }
      /**
       * @param {number} start
       * @param {number} end
       * @returns {Span}
       */
      static new(start, end) {
        const ret = wasm$1.span_new(start, end);
        return Span.__wrap(ret);
      }
      /**
       * @returns {string}
       */
      to_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.span_to_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
    };
    if (Symbol.dispose) Span$1.prototype[Symbol.dispose] = Span$1.prototype.free;
    Suggestion$1 = class Suggestion {
      static __wrap(ptr) {
        const obj = Object.create(Suggestion.prototype);
        obj.__wbg_ptr = ptr;
        SuggestionFinalization$1.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        SuggestionFinalization$1.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm$1.__wbg_suggestion_free(ptr, 0);
      }
      /**
       * @param {string} json
       * @returns {Suggestion}
       */
      static from_json(json) {
        const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN$1;
        const ret = wasm$1.suggestion_from_json(ptr0, len0);
        if (ret[2]) {
          throw takeFromExternrefTable0$1(ret[1]);
        }
        return Suggestion.__wrap(ret[0]);
      }
      /**
       * Get the text that is going to replace the problematic section.
       * If [`Self::kind`] is `SuggestionKind::Remove`, this will return an empty
       * string.
       * @returns {string}
       */
      get_replacement_text() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.suggestion_get_replacement_text(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * @returns {SuggestionKind}
       */
      kind() {
        const ret = wasm$1.suggestion_kind(this.__wbg_ptr);
        return ret;
      }
      /**
       * @returns {string}
       */
      to_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm$1.suggestion_to_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0$1(ret[0], ret[1]);
        } finally {
          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
    };
    if (Symbol.dispose) Suggestion$1.prototype[Symbol.dispose] = Suggestion$1.prototype.free;
    SuggestionKind$1 = Object.freeze({
      /**
       * Replace the problematic text.
       */
      Replace: 0,
      "0": "Replace",
      /**
       * Remove the problematic text.
       */
      Remove: 1,
      "1": "Remove",
      /**
       * Insert additional text after the error.
       */
      InsertAfter: 2,
      "2": "InsertAfter"
    });
    LintFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm$1.__wbg_lint_free(ptr, 1));
    LinterFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm$1.__wbg_linter_free(ptr, 1));
    OrganizedGroupFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm$1.__wbg_organizedgroup_free(ptr, 1));
    SpanFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm$1.__wbg_span_free(ptr, 1));
    SuggestionFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm$1.__wbg_suggestion_free(ptr, 1));
    cachedBigUint64ArrayMemory0$1 = null;
    cachedDataViewMemory0$1 = null;
    cachedUint8ArrayMemory0$1 = null;
    cachedTextDecoder$1 = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    cachedTextDecoder$1.decode();
    MAX_SAFARI_DECODE_BYTES$1 = 2146435072;
    numBytesDecoded$1 = 0;
    cachedTextEncoder$1 = new TextEncoder();
    if (!("encodeInto" in cachedTextEncoder$1)) {
      cachedTextEncoder$1.encodeInto = function(arg, view) {
        const buf = cachedTextEncoder$1.encode(arg);
        view.set(buf);
        return {
          read: arg.length,
          written: buf.length
        };
      };
    }
    WASM_VECTOR_LEN$1 = 0;
    defaultGlue = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
      __proto__: null,
      Dialect: Dialect$1,
      Language: Language$1,
      Lint: Lint$1,
      Linter: Linter$1,
      OrganizedGroup: OrganizedGroup$1,
      Span: Span$1,
      Suggestion: Suggestion$1,
      SuggestionKind: SuggestionKind$1,
      default: __wbg_init$1,
      get_default_lint_config: get_default_lint_config$1,
      get_default_lint_config_as_json: get_default_lint_config_as_json$1,
      initSync: initSync$1,
      setup: setup$1,
      to_title_case: to_title_case$1
    }, Symbol.toStringTag, { value: "Module" }));
    Dialect = Object.freeze({
      American: 0,
      "0": "American",
      British: 1,
      "1": "British",
      Australian: 2,
      "2": "Australian",
      Canadian: 3,
      "3": "Canadian",
      Indian: 4,
      "4": "Indian"
    });
    Language = Object.freeze({
      Plain: 0,
      "0": "Plain",
      Markdown: 1,
      "1": "Markdown",
      Typst: 2,
      "2": "Typst"
    });
    Lint2 = class _Lint2 {
      static __wrap(ptr) {
        const obj = Object.create(_Lint2.prototype);
        obj.__wbg_ptr = ptr;
        LintFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      static __unwrap(jsValue) {
        if (!(jsValue instanceof _Lint2)) {
          return 0;
        }
        return jsValue.__destroy_into_raw();
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        LintFinalization.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_lint_free(ptr, 0);
      }
      /**
       * @param {string} json
       * @returns {Lint}
       */
      static from_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.lint_from_json(ptr0, len0);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return _Lint2.__wrap(ret[0]);
      }
      /**
       * Get the content of the source material pointed to by [`Self::span`]
       * @returns {string}
       */
      get_problem_text() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.lint_get_problem_text(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a string representing the general category of the lint.
       * @returns {string}
       */
      lint_kind() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.lint_lint_kind(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a string representing the general category of the lint.
       * @returns {string}
       */
      lint_kind_pretty() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.lint_lint_kind_pretty(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a description of the error.
       * @returns {string}
       */
      message() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.lint_message(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a description of the error as HTML.
       * @returns {string}
       */
      message_html() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.lint_message_html(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get the location of the problematic text.
       * @returns {Span}
       */
      span() {
        const ret = wasm.lint_span(this.__wbg_ptr);
        return Span2.__wrap(ret);
      }
      /**
       * Equivalent to calling `.length` on the result of `suggestions()`.
       * @returns {number}
       */
      suggestion_count() {
        const ret = wasm.lint_suggestion_count(this.__wbg_ptr);
        return ret >>> 0;
      }
      /**
       * Get an array of any suggestions that may resolve the issue.
       * @returns {Suggestion[]}
       */
      suggestions() {
        const ret = wasm.lint_suggestions(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
      }
      /**
       * @returns {string}
       */
      to_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.lint_to_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
    };
    if (Symbol.dispose) Lint2.prototype[Symbol.dispose] = Lint2.prototype.free;
    Linter2 = class _Linter2 {
      static __wrap(ptr) {
        const obj = Object.create(_Linter2.prototype);
        obj.__wbg_ptr = ptr;
        LinterFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        LinterFinalization.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_linter_free(ptr, 0);
      }
      /**
       * Apply a suggestion from a given lint.
       * This action will be logged to the Linter's statistics.
       * @param {string} source_text
       * @param {Lint} lint
       * @param {Suggestion} suggestion
       * @returns {string}
       */
      apply_suggestion(source_text, lint, suggestion) {
        let deferred3_0;
        let deferred3_1;
        try {
          const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
          const len0 = WASM_VECTOR_LEN;
          _assertClass(lint, Lint2);
          _assertClass(suggestion, Suggestion2);
          const ret = wasm.linter_apply_suggestion(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr, suggestion.__wbg_ptr);
          var ptr2 = ret[0];
          var len2 = ret[1];
          if (ret[3]) {
            ptr2 = 0;
            len2 = 0;
            throw takeFromExternrefTable0(ret[2]);
          }
          deferred3_0 = ptr2;
          deferred3_1 = len2;
          return getStringFromWasm0(ptr2, len2);
        } finally {
          wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
      }
      clear_ignored_lints() {
        wasm.linter_clear_ignored_lints(this.__wbg_ptr);
      }
      /**
       * Clear the user dictionary.
       */
      clear_words() {
        wasm.linter_clear_words(this.__wbg_ptr);
      }
      /**
       * Compute the context hash of a given lint.
       * @param {string} source_text
       * @param {Lint} lint
       * @returns {bigint}
       */
      context_hash(source_text, lint) {
        const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        _assertClass(lint, Lint2);
        const ret = wasm.linter_context_hash(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr);
        return BigInt.asUintN(64, ret);
      }
      /**
       * Export the linter's ignored lints as a privacy-respecting JSON list of hashes.
       * @returns {string}
       */
      export_ignored_lints() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.linter_export_ignored_lints(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Export words from the dictionary.
       * Note: this will only return words previously added by [`Self::import_words`].
       * @returns {string[]}
       */
      export_words() {
        const ret = wasm.linter_export_words(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
      }
      /**
       * @returns {string}
       */
      generate_stats_file() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.linter_generate_stats_file(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get the dialect this struct was constructed for.
       * @returns {Dialect}
       */
      get_dialect() {
        const ret = wasm.linter_get_dialect(this.__wbg_ptr);
        return ret;
      }
      /**
       * @returns {string}
       */
      get_lint_config_as_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.linter_get_lint_config_as_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * @returns {any}
       */
      get_lint_config_as_object() {
        const ret = wasm.linter_get_lint_config_as_object(this.__wbg_ptr);
        return ret;
      }
      /**
       * Get a JSON map containing the descriptions of all the linting rules, formatted as Markdown.
       * @returns {string}
       */
      get_lint_descriptions_as_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.linter_get_lint_descriptions_as_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a Record containing the descriptions of all the linting rules, formatted as Markdown.
       * @returns {any}
       */
      get_lint_descriptions_as_object() {
        const ret = wasm.linter_get_lint_descriptions_as_object(this.__wbg_ptr);
        return ret;
      }
      /**
       * Get a JSON map containing the descriptions of all the linting rules, formatted as HTML.
       * @returns {string}
       */
      get_lint_descriptions_html_as_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * Get a Record containing the descriptions of all the linting rules, formatted as HTML.
       * @returns {any}
       */
      get_lint_descriptions_html_as_object() {
        const ret = wasm.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr);
        return ret;
      }
      /**
       * @returns {string}
       */
      get_structured_lint_config_as_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.linter_get_structured_lint_config_as_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * @returns {any}
       */
      get_structured_lint_config_as_object() {
        const ret = wasm.linter_get_structured_lint_config_as_object(this.__wbg_ptr);
        return ret;
      }
      /**
       * Add a specific context hash to the ignored lints list.
       * @param {BigUint64Array} hashes
       */
      ignore_hashes(hashes) {
        const ptr0 = passArray64ToWasm0(hashes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.linter_ignore_hashes(this.__wbg_ptr, ptr0, len0);
      }
      /**
       * @param {string} source_text
       * @param {Lint[]} lints
       */
      ignore_lints(source_text, lints) {
        const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArrayJsValueToWasm0(lints, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.linter_ignore_lints(this.__wbg_ptr, ptr0, len0, ptr1, len1);
      }
      /**
       * Import into the linter's ignored lints from a privacy-respecting JSON list of hashes.
       * @param {string} json
       */
      import_ignored_lints(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.linter_import_ignored_lints(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
      /**
       * @param {string} file
       */
      import_stats_file(file) {
        const ptr0 = passStringToWasm0(file, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.linter_import_stats_file(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
      /**
       * Load a Weirpack from raw bytes, merging its rules into the current linter.
       * Returns test failures if any are found, and does not import in that case.
       * @param {Uint8Array} bytes
       * @returns {any}
       */
      import_weirpack(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.linter_import_weirpack(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * Import words into the dictionary.
       * @param {string[]} additional_words
       */
      import_words(additional_words) {
        const ptr0 = passArrayJsValueToWasm0(additional_words, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.linter_import_words(this.__wbg_ptr, ptr0, len0);
      }
      /**
       * Helper method to quickly check if a plain string is likely intended to be English
       * @param {string} text
       * @returns {boolean}
       */
      is_likely_english(text) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.linter_is_likely_english(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
      }
      /**
       * Helper method to remove non-English text from a plain English document.
       * @param {string} text
       * @returns {string}
       */
      isolate_english(text) {
        let deferred2_0;
        let deferred2_1;
        try {
          const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
          const len0 = WASM_VECTOR_LEN;
          const ret = wasm.linter_isolate_english(this.__wbg_ptr, ptr0, len0);
          deferred2_0 = ret[0];
          deferred2_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * Perform the configured linting on the provided text.
       *
       * If the provided regex mask cannot be parsed, this method will return an empty array.
       * @param {string} text
       * @param {Language} language
       * @param {boolean} all_headings
       * @param {string | null | undefined} regex_mask
       * @param {boolean} dedup
       * @param {boolean} isolate_english
       * @returns {Lint[]}
       */
      lint(text, language, all_headings, regex_mask, dedup, isolate_english) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(regex_mask) ? 0 : passStringToWasm0(regex_mask, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.linter_lint(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
        var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v3;
      }
      /**
       * Construct a new `Linter`.
       * Note that this can mean constructing the curated dictionary, which is the most expensive operation
       * in Harper.
       * @param {Dialect} dialect
       * @returns {Linter}
       */
      static new(dialect) {
        const ret = wasm.linter_new(dialect);
        return _Linter2.__wrap(ret);
      }
      /**
       * @param {string} text
       * @param {Language} language
       * @param {boolean} all_headings
       * @param {string | null | undefined} regex_mask
       * @param {boolean} dedup
       * @param {boolean} isolate_english
       * @returns {OrganizedGroup[]}
       */
      organized_lints(text, language, all_headings, regex_mask, dedup, isolate_english) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(regex_mask) ? 0 : passStringToWasm0(regex_mask, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.linter_organized_lints(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
        var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v3;
      }
      /**
       * @param {string} json
       */
      set_lint_config_from_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.linter_set_lint_config_from_json(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
      /**
       * @param {any} object
       */
      set_lint_config_from_object(object) {
        const ret = wasm.linter_set_lint_config_from_object(this.__wbg_ptr, object);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
      /**
       * @param {bigint | null} [start_time]
       * @param {bigint | null} [end_time]
       * @returns {any}
       */
      summarize_stats(start_time, end_time) {
        const ret = wasm.linter_summarize_stats(this.__wbg_ptr, !isLikeNone(start_time), isLikeNone(start_time) ? BigInt(0) : start_time, !isLikeNone(end_time), isLikeNone(end_time) ? BigInt(0) : end_time);
        return ret;
      }
    };
    if (Symbol.dispose) Linter2.prototype[Symbol.dispose] = Linter2.prototype.free;
    OrganizedGroup2 = class _OrganizedGroup2 {
      static __wrap(ptr) {
        const obj = Object.create(_OrganizedGroup2.prototype);
        obj.__wbg_ptr = ptr;
        OrganizedGroupFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        OrganizedGroupFinalization.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_organizedgroup_free(ptr, 0);
      }
      /**
       * @returns {string}
       */
      get group() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.__wbg_get_organizedgroup_group(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * @returns {Lint[]}
       */
      get lints() {
        const ret = wasm.__wbg_get_organizedgroup_lints(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
      }
      /**
       * @param {string} arg0
       */
      set group(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_organizedgroup_group(this.__wbg_ptr, ptr0, len0);
      }
      /**
       * @param {Lint[]} arg0
       */
      set lints(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_organizedgroup_lints(this.__wbg_ptr, ptr0, len0);
      }
    };
    if (Symbol.dispose) OrganizedGroup2.prototype[Symbol.dispose] = OrganizedGroup2.prototype.free;
    Span2 = class _Span2 {
      static __wrap(ptr) {
        const obj = Object.create(_Span2.prototype);
        obj.__wbg_ptr = ptr;
        SpanFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        SpanFinalization.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_span_free(ptr, 0);
      }
      /**
       * @returns {number}
       */
      get end() {
        const ret = wasm.__wbg_get_span_end(this.__wbg_ptr);
        return ret >>> 0;
      }
      /**
       * @returns {number}
       */
      get start() {
        const ret = wasm.__wbg_get_span_start(this.__wbg_ptr);
        return ret >>> 0;
      }
      /**
       * @param {number} arg0
       */
      set end(arg0) {
        wasm.__wbg_set_span_end(this.__wbg_ptr, arg0);
      }
      /**
       * @param {number} arg0
       */
      set start(arg0) {
        wasm.__wbg_set_span_start(this.__wbg_ptr, arg0);
      }
      /**
       * @param {string} json
       * @returns {Span}
       */
      static from_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.span_from_json(ptr0, len0);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return _Span2.__wrap(ret[0]);
      }
      /**
       * @returns {boolean}
       */
      is_empty() {
        const ret = wasm.span_is_empty(this.__wbg_ptr);
        return ret !== 0;
      }
      /**
       * @returns {number}
       */
      len() {
        const ret = wasm.span_len(this.__wbg_ptr);
        return ret >>> 0;
      }
      /**
       * @param {number} start
       * @param {number} end
       * @returns {Span}
       */
      static new(start, end) {
        const ret = wasm.span_new(start, end);
        return _Span2.__wrap(ret);
      }
      /**
       * @returns {string}
       */
      to_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.span_to_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
    };
    if (Symbol.dispose) Span2.prototype[Symbol.dispose] = Span2.prototype.free;
    Suggestion2 = class _Suggestion2 {
      static __wrap(ptr) {
        const obj = Object.create(_Suggestion2.prototype);
        obj.__wbg_ptr = ptr;
        SuggestionFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        SuggestionFinalization.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_suggestion_free(ptr, 0);
      }
      /**
       * @param {string} json
       * @returns {Suggestion}
       */
      static from_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.suggestion_from_json(ptr0, len0);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return _Suggestion2.__wrap(ret[0]);
      }
      /**
       * Get the text that is going to replace the problematic section.
       * If [`Self::kind`] is `SuggestionKind::Remove`, this will return an empty
       * string.
       * @returns {string}
       */
      get_replacement_text() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.suggestion_get_replacement_text(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
      /**
       * @returns {SuggestionKind}
       */
      kind() {
        const ret = wasm.suggestion_kind(this.__wbg_ptr);
        return ret;
      }
      /**
       * @returns {string}
       */
      to_json() {
        let deferred1_0;
        let deferred1_1;
        try {
          const ret = wasm.suggestion_to_json(this.__wbg_ptr);
          deferred1_0 = ret[0];
          deferred1_1 = ret[1];
          return getStringFromWasm0(ret[0], ret[1]);
        } finally {
          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
      }
    };
    if (Symbol.dispose) Suggestion2.prototype[Symbol.dispose] = Suggestion2.prototype.free;
    SuggestionKind = Object.freeze({
      /**
       * Replace the problematic text.
       */
      Replace: 0,
      "0": "Replace",
      /**
       * Remove the problematic text.
       */
      Remove: 1,
      "1": "Remove",
      /**
       * Insert additional text after the error.
       */
      InsertAfter: 2,
      "2": "InsertAfter"
    });
    LintFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm.__wbg_lint_free(ptr, 1));
    LinterFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm.__wbg_linter_free(ptr, 1));
    OrganizedGroupFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm.__wbg_organizedgroup_free(ptr, 1));
    SpanFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm.__wbg_span_free(ptr, 1));
    SuggestionFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm.__wbg_suggestion_free(ptr, 1));
    cachedBigUint64ArrayMemory0 = null;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    cachedTextDecoder.decode();
    MAX_SAFARI_DECODE_BYTES = 2146435072;
    numBytesDecoded = 0;
    cachedTextEncoder = new TextEncoder();
    if (!("encodeInto" in cachedTextEncoder)) {
      cachedTextEncoder.encodeInto = function(arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
          read: arg.length,
          written: buf.length
        };
      };
    }
    WASM_VECTOR_LEN = 0;
    fullGlue = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
      __proto__: null,
      Dialect,
      Language,
      Lint: Lint2,
      Linter: Linter2,
      OrganizedGroup: OrganizedGroup2,
      Span: Span2,
      Suggestion: Suggestion2,
      SuggestionKind,
      default: __wbg_init,
      get_default_lint_config,
      get_default_lint_config_as_json,
      initSync,
      setup,
      to_title_case
    }, Symbol.toStringTag, { value: "Module" }));
    _PLazy = class _PLazy2 extends Promise {
      constructor(executor) {
        super((resolve) => {
          resolve();
        });
        __privateAdd(this, _executor);
        __privateAdd(this, _promise);
        __privateSet(this, _executor, executor);
      }
      static from(function_) {
        return new _PLazy2((resolve) => {
          resolve(function_());
        });
      }
      static resolve(value) {
        return new _PLazy2((resolve) => {
          resolve(value);
        });
      }
      static reject(error) {
        return new _PLazy2((resolve, reject) => {
          reject(error);
        });
      }
      then(onFulfilled, onRejected) {
        __privateGet(this, _promise) ?? __privateSet(this, _promise, new Promise(__privateGet(this, _executor)));
        return __privateGet(this, _promise).then(onFulfilled, onRejected);
      }
      catch(onRejected) {
        __privateGet(this, _promise) ?? __privateSet(this, _promise, new Promise(__privateGet(this, _executor)));
        return __privateGet(this, _promise).catch(onRejected);
      }
      finally(onFinally) {
        __privateGet(this, _promise) ?? __privateSet(this, _promise, new Promise(__privateGet(this, _executor)));
        return __privateGet(this, _promise).finally(onFinally);
      }
    };
    _executor = /* @__PURE__ */ new WeakMap();
    _promise = /* @__PURE__ */ new WeakMap();
    PLazy = _PLazy;
    copyProperty = (to, from, property, ignoreNonConfigurable) => {
      if (property === "length" || property === "prototype") {
        return;
      }
      if (property === "arguments" || property === "caller") {
        return;
      }
      const toDescriptor = Object.getOwnPropertyDescriptor(to, property);
      const fromDescriptor = Object.getOwnPropertyDescriptor(from, property);
      if (!canCopyProperty(toDescriptor, fromDescriptor) && ignoreNonConfigurable) {
        return;
      }
      Object.defineProperty(to, property, fromDescriptor);
    };
    canCopyProperty = function(toDescriptor, fromDescriptor) {
      return toDescriptor === void 0 || toDescriptor.configurable || toDescriptor.writable === fromDescriptor.writable && toDescriptor.enumerable === fromDescriptor.enumerable && toDescriptor.configurable === fromDescriptor.configurable && (toDescriptor.writable || toDescriptor.value === fromDescriptor.value);
    };
    changePrototype = (to, from) => {
      const fromPrototype = Object.getPrototypeOf(from);
      if (fromPrototype === Object.getPrototypeOf(to)) {
        return;
      }
      Object.setPrototypeOf(to, fromPrototype);
    };
    wrappedToString = (withName, fromBody) => `/* Wrapped ${withName}*/
${fromBody}`;
    toStringDescriptor = Object.getOwnPropertyDescriptor(Function.prototype, "toString");
    toStringName = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name");
    changeToString = (to, from, name) => {
      const withName = name === "" ? "" : `with ${name.trim()}() `;
      const newToString = wrappedToString.bind(null, withName, from.toString());
      Object.defineProperty(newToString, "name", toStringName);
      Object.defineProperty(to, "toString", { ...toStringDescriptor, value: newToString });
    };
    cacheStore = /* @__PURE__ */ new WeakMap();
    loadBinaryByFlavor = {
      full: pMemoize((binary) => loadBinaryUncached(binary, "full")),
      slim: pMemoize((binary) => loadBinaryUncached(binary, "slim"))
    };
    BinaryModuleImpl = class {
      constructor() {
        __publicField(this, "url", "");
        __publicField(this, "glueFlavor", "full");
        __publicField(this, "inner", null);
      }
      /** Load a binary from a specified URL. This is the only recommended way to construct this type. */
      static create(url, glueFlavor) {
        const module2 = new SuperBinaryModule();
        module2.url = url;
        module2.glueFlavor = glueFlavor ?? inferGlueFlavor(typeof url === "string" ? url : url.href);
        module2.inner = PLazy.from(
          () => loadBinary(typeof module2.url === "string" ? module2.url : module2.url.href, module2.glueFlavor)
        );
        return module2;
      }
      async getDefaultLintConfigAsJSON() {
        const exported = await this.inner;
        return exported.get_default_lint_config_as_json();
      }
      async getDefaultLintConfig() {
        const exported = await this.inner;
        return exported.get_default_lint_config();
      }
      async toTitleCase(text) {
        const exported = await this.inner;
        return exported.to_title_case(text);
      }
      async setup() {
        const exported = await this.inner;
        exported.setup();
      }
    };
    SuperBinaryModule = class extends BinaryModuleImpl {
      async createLinter(dialect) {
        const exported = await this.getBinaryModule();
        return exported.Linter.new(dialect ?? Dialect$1.American);
      }
      async getBinaryModule() {
        return await PLazy.from(
          () => loadBinary(typeof this.url === "string" ? this.url : this.url.href, this.glueFlavor)
        );
      }
    };
  }
});

// node_modules/harper.js/dist/index.js
function toWasmLanguage(language) {
  switch (language) {
    case "plaintext":
      return Language$1.Plain;
    case "typst":
      return Language$1.Typst;
    case "markdown":
    case void 0:
      return Language$1.Markdown;
    default:
      console.warn(`Unknown Harper language '${String(language)}'; using markdown.`);
      return Language$1.Markdown;
  }
}
function toWasmLintArgs(text, options) {
  return [
    text,
    toWasmLanguage(options == null ? void 0 : options.language),
    (options == null ? void 0 : options.forceAllHeadings) ?? false,
    options == null ? void 0 : options.regex_mask,
    (options == null ? void 0 : options.dedup) ?? true,
    (options == null ? void 0 : options.isolateEnglish) ?? false
  ];
}
var __defProp3, __defNormalProp2, __publicField2, LocalLinter, jsContent, blob, u8, u16, i32, fleb, fdeb, clim, freb, _a, fl, revfl, _b, fd, revfd, rev, x, i, flt, i, i, i, i, fdt, i, et, td, tds;
var init_dist = __esm({
  "node_modules/harper.js/dist/index.js"() {
    init_BinaryModule_S5UABkWQ();
    init_BinaryModule_S5UABkWQ();
    __defProp3 = Object.defineProperty;
    __defNormalProp2 = (obj, key, value) => key in obj ? __defProp3(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
    __publicField2 = (obj, key, value) => __defNormalProp2(obj, typeof key !== "symbol" ? key + "" : key, value);
    LocalLinter = class {
      constructor(init) {
        __publicField2(this, "binary");
        __publicField2(this, "inner");
        __publicField2(this, "disposed", false);
        this.binary = init.binary;
        this.binary.setup();
        this.inner = this.createInner(init.dialect);
      }
      createInner(dialect) {
        return PLazy.from(async () => {
          await this.binary.setup();
          return this.binary.createLinter(dialect);
        });
      }
      async setup() {
        await this.lint("", { language: "plaintext" });
        const exported = await this.exportIgnoredLints();
        await this.importIgnoredLints(exported);
      }
      async lint(text, options) {
        const inner = await this.inner;
        return inner.lint(...toWasmLintArgs(text, options));
      }
      async organizedLints(text, options) {
        const inner = await this.inner;
        const lintGroups = inner.organized_lints(...toWasmLintArgs(text, options));
        const output = {};
        for (const group of lintGroups) {
          output[group.group] = group.lints;
          group.free();
        }
        return output;
      }
      async applySuggestion(text, lint, suggestion) {
        const inner = await this.inner;
        return inner.apply_suggestion(text, lint, suggestion);
      }
      async isLikelyEnglish(text) {
        const inner = await this.inner;
        return inner.is_likely_english(text);
      }
      async isolateEnglish(text) {
        const inner = await this.inner;
        return inner.isolate_english(text);
      }
      async getLintConfig() {
        const inner = await this.inner;
        return inner.get_lint_config_as_object();
      }
      async getDefaultLintConfigAsJSON() {
        return await this.binary.getDefaultLintConfigAsJSON();
      }
      async getDefaultLintConfig() {
        return await this.binary.getDefaultLintConfig();
      }
      async getStructuredLintConfig() {
        const inner = await this.inner;
        return inner.get_structured_lint_config_as_object();
      }
      async getStructuredLintConfigJSON() {
        const inner = await this.inner;
        return inner.get_structured_lint_config_as_json();
      }
      async setLintConfig(config) {
        const inner = await this.inner;
        inner.set_lint_config_from_object(config);
      }
      async getLintConfigAsJSON() {
        const inner = await this.inner;
        return inner.get_lint_config_as_json();
      }
      async setLintConfigWithJSON(config) {
        const inner = await this.inner;
        inner.set_lint_config_from_json(config);
      }
      async toTitleCase(text) {
        return await this.binary.toTitleCase(text);
      }
      async getLintDescriptions() {
        const inner = await this.inner;
        return inner.get_lint_descriptions_as_object();
      }
      async getLintDescriptionsAsJSON() {
        const inner = await this.inner;
        return inner.get_lint_descriptions_as_json();
      }
      async getLintDescriptionsHTML() {
        const inner = await this.inner;
        return inner.get_lint_descriptions_html_as_object();
      }
      async getLintDescriptionsHTMLAsJSON() {
        const inner = await this.inner;
        return inner.get_lint_descriptions_html_as_json();
      }
      async ignoreLint(source, lint) {
        return await this.ignoreLints(source, [lint]);
      }
      async ignoreLints(source, lints) {
        const inner = await this.inner;
        inner.ignore_lints(source, lints);
      }
      async ignoreLintHash(hash) {
        const inner = await this.inner;
        inner.ignore_hashes(new BigUint64Array([hash]));
      }
      async exportIgnoredLints() {
        const inner = await this.inner;
        return inner.export_ignored_lints();
      }
      async importIgnoredLints(json) {
        const inner = await this.inner;
        inner.import_ignored_lints(json);
      }
      async contextHash(source, lint) {
        const inner = await this.inner;
        return inner.context_hash(source, lint);
      }
      async clearIgnoredLints() {
        const inner = await this.inner;
        inner.clear_ignored_lints();
      }
      async clearWords() {
        const inner = await this.inner;
        return inner.clear_words();
      }
      async importWords(words) {
        const inner = await this.inner;
        return inner.import_words(words);
      }
      async exportWords() {
        const inner = await this.inner;
        return inner.export_words();
      }
      async getDialect() {
        const inner = await this.inner;
        return inner.get_dialect();
      }
      async setDialect(dialect) {
        const inner = await this.inner;
        if (inner.get_dialect() !== dialect) {
          inner.free();
          this.inner = this.createInner(dialect);
        }
        return Promise.resolve();
      }
      async summarizeStats(start, end) {
        const inner = await this.inner;
        return inner.summarize_stats(start, end);
      }
      async generateStatsFile() {
        const inner = await this.inner;
        return inner.generate_stats_file();
      }
      async importStatsFile(statsFile) {
        const inner = await this.inner;
        return inner.import_stats_file(statsFile);
      }
      /**
       * Load a Weirpack from a Blob.
       *
       * Returns `undefined` if tests pass and rules are imported, otherwise returns
       * the Weirpack test failures.
       */
      async loadWeirpackFromBlob(blob2) {
        const bytes = new Uint8Array(await blob2.arrayBuffer());
        return this.loadWeirpackFromBytes(bytes);
      }
      /**
       * Load a Weirpack from a byte array.
       *
       * Returns `undefined` if tests pass and rules are imported, otherwise returns
       * the Weirpack test failures.
       */
      async loadWeirpackFromBytes(bytes) {
        const inner = await this.inner;
        const data = bytes instanceof Uint8Array ? bytes : Uint8Array.from(bytes);
        const result = inner.import_weirpack(data);
        return result;
      }
      async dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        const inner = await this.inner;
        inner.free();
      }
    };
    jsContent = 'var __defProp = Object.defineProperty;\nvar __typeError = (msg) => {\n  throw TypeError(msg);\n};\nvar __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;\nvar __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);\nvar __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);\nvar __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));\nvar __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);\nvar __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);\nvar _executor, _promise;\nconst Dialect$1 = Object.freeze({\n  American: 0,\n  "0": "American",\n  British: 1,\n  "1": "British",\n  Australian: 2,\n  "2": "Australian",\n  Canadian: 3,\n  "3": "Canadian",\n  Indian: 4,\n  "4": "Indian"\n});\nconst Language$1 = Object.freeze({\n  Plain: 0,\n  "0": "Plain",\n  Markdown: 1,\n  "1": "Markdown",\n  Typst: 2,\n  "2": "Typst"\n});\nlet Lint$1 = class Lint {\n  static __wrap(ptr) {\n    const obj = Object.create(Lint.prototype);\n    obj.__wbg_ptr = ptr;\n    LintFinalization$1.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  static __unwrap(jsValue) {\n    if (!(jsValue instanceof Lint)) {\n      return 0;\n    }\n    return jsValue.__destroy_into_raw();\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    LintFinalization$1.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm$1.__wbg_lint_free(ptr, 0);\n  }\n  /**\n   * @param {string} json\n   * @returns {Lint}\n   */\n  static from_json(json) {\n    const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.lint_from_json(ptr0, len0);\n    if (ret[2]) {\n      throw takeFromExternrefTable0$1(ret[1]);\n    }\n    return Lint.__wrap(ret[0]);\n  }\n  /**\n   * Get the content of the source material pointed to by [`Self::span`]\n   * @returns {string}\n   */\n  get_problem_text() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.lint_get_problem_text(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a string representing the general category of the lint.\n   * @returns {string}\n   */\n  lint_kind() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.lint_lint_kind(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a string representing the general category of the lint.\n   * @returns {string}\n   */\n  lint_kind_pretty() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.lint_lint_kind_pretty(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a description of the error.\n   * @returns {string}\n   */\n  message() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.lint_message(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a description of the error as HTML.\n   * @returns {string}\n   */\n  message_html() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.lint_message_html(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get the location of the problematic text.\n   * @returns {Span}\n   */\n  span() {\n    const ret = wasm$1.lint_span(this.__wbg_ptr);\n    return Span$1.__wrap(ret);\n  }\n  /**\n   * Equivalent to calling `.length` on the result of `suggestions()`.\n   * @returns {number}\n   */\n  suggestion_count() {\n    const ret = wasm$1.lint_suggestion_count(this.__wbg_ptr);\n    return ret >>> 0;\n  }\n  /**\n   * Get an array of any suggestions that may resolve the issue.\n   * @returns {Suggestion[]}\n   */\n  suggestions() {\n    const ret = wasm$1.lint_suggestions(this.__wbg_ptr);\n    var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);\n    wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v1;\n  }\n  /**\n   * @returns {string}\n   */\n  to_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.lint_to_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n};\nif (Symbol.dispose) Lint$1.prototype[Symbol.dispose] = Lint$1.prototype.free;\nlet Linter$1 = class Linter {\n  static __wrap(ptr) {\n    const obj = Object.create(Linter.prototype);\n    obj.__wbg_ptr = ptr;\n    LinterFinalization$1.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    LinterFinalization$1.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm$1.__wbg_linter_free(ptr, 0);\n  }\n  /**\n   * Apply a suggestion from a given lint.\n   * This action will be logged to the Linter\'s statistics.\n   * @param {string} source_text\n   * @param {Lint} lint\n   * @param {Suggestion} suggestion\n   * @returns {string}\n   */\n  apply_suggestion(source_text, lint, suggestion) {\n    let deferred3_0;\n    let deferred3_1;\n    try {\n      const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n      const len0 = WASM_VECTOR_LEN$1;\n      _assertClass$1(lint, Lint$1);\n      _assertClass$1(suggestion, Suggestion$1);\n      const ret = wasm$1.linter_apply_suggestion(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr, suggestion.__wbg_ptr);\n      var ptr2 = ret[0];\n      var len2 = ret[1];\n      if (ret[3]) {\n        ptr2 = 0;\n        len2 = 0;\n        throw takeFromExternrefTable0$1(ret[2]);\n      }\n      deferred3_0 = ptr2;\n      deferred3_1 = len2;\n      return getStringFromWasm0$1(ptr2, len2);\n    } finally {\n      wasm$1.__wbindgen_free(deferred3_0, deferred3_1, 1);\n    }\n  }\n  clear_ignored_lints() {\n    wasm$1.linter_clear_ignored_lints(this.__wbg_ptr);\n  }\n  /**\n   * Clear the user dictionary.\n   */\n  clear_words() {\n    wasm$1.linter_clear_words(this.__wbg_ptr);\n  }\n  /**\n   * Compute the context hash of a given lint.\n   * @param {string} source_text\n   * @param {Lint} lint\n   * @returns {bigint}\n   */\n  context_hash(source_text, lint) {\n    const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    _assertClass$1(lint, Lint$1);\n    const ret = wasm$1.linter_context_hash(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr);\n    return BigInt.asUintN(64, ret);\n  }\n  /**\n   * Export the linter\'s ignored lints as a privacy-respecting JSON list of hashes.\n   * @returns {string}\n   */\n  export_ignored_lints() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.linter_export_ignored_lints(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Export words from the dictionary.\n   * Note: this will only return words previously added by [`Self::import_words`].\n   * @returns {string[]}\n   */\n  export_words() {\n    const ret = wasm$1.linter_export_words(this.__wbg_ptr);\n    var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);\n    wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v1;\n  }\n  /**\n   * @returns {string}\n   */\n  generate_stats_file() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.linter_generate_stats_file(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get the dialect this struct was constructed for.\n   * @returns {Dialect}\n   */\n  get_dialect() {\n    const ret = wasm$1.linter_get_dialect(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * @returns {string}\n   */\n  get_lint_config_as_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.linter_get_lint_config_as_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * @returns {any}\n   */\n  get_lint_config_as_object() {\n    const ret = wasm$1.linter_get_lint_config_as_object(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * Get a JSON map containing the descriptions of all the linting rules, formatted as Markdown.\n   * @returns {string}\n   */\n  get_lint_descriptions_as_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.linter_get_lint_descriptions_as_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a Record containing the descriptions of all the linting rules, formatted as Markdown.\n   * @returns {any}\n   */\n  get_lint_descriptions_as_object() {\n    const ret = wasm$1.linter_get_lint_descriptions_as_object(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * Get a JSON map containing the descriptions of all the linting rules, formatted as HTML.\n   * @returns {string}\n   */\n  get_lint_descriptions_html_as_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a Record containing the descriptions of all the linting rules, formatted as HTML.\n   * @returns {any}\n   */\n  get_lint_descriptions_html_as_object() {\n    const ret = wasm$1.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * @returns {string}\n   */\n  get_structured_lint_config_as_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.linter_get_structured_lint_config_as_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * @returns {any}\n   */\n  get_structured_lint_config_as_object() {\n    const ret = wasm$1.linter_get_structured_lint_config_as_object(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * Add a specific context hash to the ignored lints list.\n   * @param {BigUint64Array} hashes\n   */\n  ignore_hashes(hashes) {\n    const ptr0 = passArray64ToWasm0$1(hashes, wasm$1.__wbindgen_malloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    wasm$1.linter_ignore_hashes(this.__wbg_ptr, ptr0, len0);\n  }\n  /**\n   * @param {string} source_text\n   * @param {Lint[]} lints\n   */\n  ignore_lints(source_text, lints) {\n    const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ptr1 = passArrayJsValueToWasm0$1(lints, wasm$1.__wbindgen_malloc);\n    const len1 = WASM_VECTOR_LEN$1;\n    wasm$1.linter_ignore_lints(this.__wbg_ptr, ptr0, len0, ptr1, len1);\n  }\n  /**\n   * Import into the linter\'s ignored lints from a privacy-respecting JSON list of hashes.\n   * @param {string} json\n   */\n  import_ignored_lints(json) {\n    const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.linter_import_ignored_lints(this.__wbg_ptr, ptr0, len0);\n    if (ret[1]) {\n      throw takeFromExternrefTable0$1(ret[0]);\n    }\n  }\n  /**\n   * @param {string} file\n   */\n  import_stats_file(file) {\n    const ptr0 = passStringToWasm0$1(file, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.linter_import_stats_file(this.__wbg_ptr, ptr0, len0);\n    if (ret[1]) {\n      throw takeFromExternrefTable0$1(ret[0]);\n    }\n  }\n  /**\n   * Load a Weirpack from raw bytes, merging its rules into the current linter.\n   * Returns test failures if any are found, and does not import in that case.\n   * @param {Uint8Array} bytes\n   * @returns {any}\n   */\n  import_weirpack(bytes) {\n    const ptr0 = passArray8ToWasm0$1(bytes, wasm$1.__wbindgen_malloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.linter_import_weirpack(this.__wbg_ptr, ptr0, len0);\n    if (ret[2]) {\n      throw takeFromExternrefTable0$1(ret[1]);\n    }\n    return takeFromExternrefTable0$1(ret[0]);\n  }\n  /**\n   * Import words into the dictionary.\n   * @param {string[]} additional_words\n   */\n  import_words(additional_words) {\n    const ptr0 = passArrayJsValueToWasm0$1(additional_words, wasm$1.__wbindgen_malloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    wasm$1.linter_import_words(this.__wbg_ptr, ptr0, len0);\n  }\n  /**\n   * Helper method to quickly check if a plain string is likely intended to be English\n   * @param {string} text\n   * @returns {boolean}\n   */\n  is_likely_english(text) {\n    const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.linter_is_likely_english(this.__wbg_ptr, ptr0, len0);\n    return ret !== 0;\n  }\n  /**\n   * Helper method to remove non-English text from a plain English document.\n   * @param {string} text\n   * @returns {string}\n   */\n  isolate_english(text) {\n    let deferred2_0;\n    let deferred2_1;\n    try {\n      const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n      const len0 = WASM_VECTOR_LEN$1;\n      const ret = wasm$1.linter_isolate_english(this.__wbg_ptr, ptr0, len0);\n      deferred2_0 = ret[0];\n      deferred2_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred2_0, deferred2_1, 1);\n    }\n  }\n  /**\n   * Perform the configured linting on the provided text.\n   *\n   * If the provided regex mask cannot be parsed, this method will return an empty array.\n   * @param {string} text\n   * @param {Language} language\n   * @param {boolean} all_headings\n   * @param {string | null | undefined} regex_mask\n   * @param {boolean} dedup\n   * @param {boolean} isolate_english\n   * @returns {Lint[]}\n   */\n  lint(text, language, all_headings, regex_mask, dedup, isolate_english) {\n    const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    var ptr1 = isLikeNone$1(regex_mask) ? 0 : passStringToWasm0$1(regex_mask, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    var len1 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.linter_lint(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);\n    var v3 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);\n    wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v3;\n  }\n  /**\n   * Construct a new `Linter`.\n   * Note that this can mean constructing the curated dictionary, which is the most expensive operation\n   * in Harper.\n   * @param {Dialect} dialect\n   * @returns {Linter}\n   */\n  static new(dialect) {\n    const ret = wasm$1.linter_new(dialect);\n    return Linter.__wrap(ret);\n  }\n  /**\n   * @param {string} text\n   * @param {Language} language\n   * @param {boolean} all_headings\n   * @param {string | null | undefined} regex_mask\n   * @param {boolean} dedup\n   * @param {boolean} isolate_english\n   * @returns {OrganizedGroup[]}\n   */\n  organized_lints(text, language, all_headings, regex_mask, dedup, isolate_english) {\n    const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    var ptr1 = isLikeNone$1(regex_mask) ? 0 : passStringToWasm0$1(regex_mask, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    var len1 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.linter_organized_lints(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);\n    var v3 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);\n    wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v3;\n  }\n  /**\n   * @param {string} json\n   */\n  set_lint_config_from_json(json) {\n    const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.linter_set_lint_config_from_json(this.__wbg_ptr, ptr0, len0);\n    if (ret[1]) {\n      throw takeFromExternrefTable0$1(ret[0]);\n    }\n  }\n  /**\n   * @param {any} object\n   */\n  set_lint_config_from_object(object) {\n    const ret = wasm$1.linter_set_lint_config_from_object(this.__wbg_ptr, object);\n    if (ret[1]) {\n      throw takeFromExternrefTable0$1(ret[0]);\n    }\n  }\n  /**\n   * @param {bigint | null} [start_time]\n   * @param {bigint | null} [end_time]\n   * @returns {any}\n   */\n  summarize_stats(start_time, end_time) {\n    const ret = wasm$1.linter_summarize_stats(this.__wbg_ptr, !isLikeNone$1(start_time), isLikeNone$1(start_time) ? BigInt(0) : start_time, !isLikeNone$1(end_time), isLikeNone$1(end_time) ? BigInt(0) : end_time);\n    return ret;\n  }\n};\nif (Symbol.dispose) Linter$1.prototype[Symbol.dispose] = Linter$1.prototype.free;\nlet OrganizedGroup$1 = class OrganizedGroup {\n  static __wrap(ptr) {\n    const obj = Object.create(OrganizedGroup.prototype);\n    obj.__wbg_ptr = ptr;\n    OrganizedGroupFinalization$1.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    OrganizedGroupFinalization$1.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm$1.__wbg_organizedgroup_free(ptr, 0);\n  }\n  /**\n   * @returns {string}\n   */\n  get group() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.__wbg_get_organizedgroup_group(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * @returns {Lint[]}\n   */\n  get lints() {\n    const ret = wasm$1.__wbg_get_organizedgroup_lints(this.__wbg_ptr);\n    var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);\n    wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v1;\n  }\n  /**\n   * @param {string} arg0\n   */\n  set group(arg0) {\n    const ptr0 = passStringToWasm0$1(arg0, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    wasm$1.__wbg_set_organizedgroup_group(this.__wbg_ptr, ptr0, len0);\n  }\n  /**\n   * @param {Lint[]} arg0\n   */\n  set lints(arg0) {\n    const ptr0 = passArrayJsValueToWasm0$1(arg0, wasm$1.__wbindgen_malloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    wasm$1.__wbg_set_organizedgroup_lints(this.__wbg_ptr, ptr0, len0);\n  }\n};\nif (Symbol.dispose) OrganizedGroup$1.prototype[Symbol.dispose] = OrganizedGroup$1.prototype.free;\nlet Span$1 = class Span {\n  static __wrap(ptr) {\n    const obj = Object.create(Span.prototype);\n    obj.__wbg_ptr = ptr;\n    SpanFinalization$1.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    SpanFinalization$1.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm$1.__wbg_span_free(ptr, 0);\n  }\n  /**\n   * @returns {number}\n   */\n  get end() {\n    const ret = wasm$1.__wbg_get_span_end(this.__wbg_ptr);\n    return ret >>> 0;\n  }\n  /**\n   * @returns {number}\n   */\n  get start() {\n    const ret = wasm$1.__wbg_get_span_start(this.__wbg_ptr);\n    return ret >>> 0;\n  }\n  /**\n   * @param {number} arg0\n   */\n  set end(arg0) {\n    wasm$1.__wbg_set_span_end(this.__wbg_ptr, arg0);\n  }\n  /**\n   * @param {number} arg0\n   */\n  set start(arg0) {\n    wasm$1.__wbg_set_span_start(this.__wbg_ptr, arg0);\n  }\n  /**\n   * @param {string} json\n   * @returns {Span}\n   */\n  static from_json(json) {\n    const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.span_from_json(ptr0, len0);\n    if (ret[2]) {\n      throw takeFromExternrefTable0$1(ret[1]);\n    }\n    return Span.__wrap(ret[0]);\n  }\n  /**\n   * @returns {boolean}\n   */\n  is_empty() {\n    const ret = wasm$1.span_is_empty(this.__wbg_ptr);\n    return ret !== 0;\n  }\n  /**\n   * @returns {number}\n   */\n  len() {\n    const ret = wasm$1.span_len(this.__wbg_ptr);\n    return ret >>> 0;\n  }\n  /**\n   * @param {number} start\n   * @param {number} end\n   * @returns {Span}\n   */\n  static new(start, end) {\n    const ret = wasm$1.span_new(start, end);\n    return Span.__wrap(ret);\n  }\n  /**\n   * @returns {string}\n   */\n  to_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.span_to_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n};\nif (Symbol.dispose) Span$1.prototype[Symbol.dispose] = Span$1.prototype.free;\nlet Suggestion$1 = class Suggestion {\n  static __wrap(ptr) {\n    const obj = Object.create(Suggestion.prototype);\n    obj.__wbg_ptr = ptr;\n    SuggestionFinalization$1.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    SuggestionFinalization$1.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm$1.__wbg_suggestion_free(ptr, 0);\n  }\n  /**\n   * @param {string} json\n   * @returns {Suggestion}\n   */\n  static from_json(json) {\n    const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.suggestion_from_json(ptr0, len0);\n    if (ret[2]) {\n      throw takeFromExternrefTable0$1(ret[1]);\n    }\n    return Suggestion.__wrap(ret[0]);\n  }\n  /**\n   * Get the text that is going to replace the problematic section.\n   * If [`Self::kind`] is `SuggestionKind::Remove`, this will return an empty\n   * string.\n   * @returns {string}\n   */\n  get_replacement_text() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.suggestion_get_replacement_text(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * @returns {SuggestionKind}\n   */\n  kind() {\n    const ret = wasm$1.suggestion_kind(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * @returns {string}\n   */\n  to_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm$1.suggestion_to_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0$1(ret[0], ret[1]);\n    } finally {\n      wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n};\nif (Symbol.dispose) Suggestion$1.prototype[Symbol.dispose] = Suggestion$1.prototype.free;\nconst SuggestionKind$1 = Object.freeze({\n  /**\n   * Replace the problematic text.\n   */\n  Replace: 0,\n  "0": "Replace",\n  /**\n   * Remove the problematic text.\n   */\n  Remove: 1,\n  "1": "Remove",\n  /**\n   * Insert additional text after the error.\n   */\n  InsertAfter: 2,\n  "2": "InsertAfter"\n});\nfunction get_default_lint_config$1() {\n  const ret = wasm$1.get_default_lint_config();\n  return ret;\n}\nfunction get_default_lint_config_as_json$1() {\n  let deferred1_0;\n  let deferred1_1;\n  try {\n    const ret = wasm$1.get_default_lint_config_as_json();\n    deferred1_0 = ret[0];\n    deferred1_1 = ret[1];\n    return getStringFromWasm0$1(ret[0], ret[1]);\n  } finally {\n    wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n  }\n}\nfunction setup$1() {\n  wasm$1.setup();\n}\nfunction to_title_case$1(text) {\n  let deferred2_0;\n  let deferred2_1;\n  try {\n    const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN$1;\n    const ret = wasm$1.to_title_case(ptr0, len0);\n    deferred2_0 = ret[0];\n    deferred2_1 = ret[1];\n    return getStringFromWasm0$1(ret[0], ret[1]);\n  } finally {\n    wasm$1.__wbindgen_free(deferred2_0, deferred2_1, 1);\n  }\n}\nfunction __wbg_get_imports$1() {\n  const import0 = {\n    __proto__: null,\n    __wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {\n      const ret = Error(getStringFromWasm0$1(arg0, arg1));\n      return ret;\n    },\n    __wbg_String_8564e559799eccda: function(arg0, arg1) {\n      const ret = String(arg1);\n      const ptr1 = passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n      const len1 = WASM_VECTOR_LEN$1;\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 1, len1, true);\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, ptr1, true);\n    },\n    __wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {\n      const v = arg0;\n      const ret = typeof v === "boolean" ? v : void 0;\n      return isLikeNone$1(ret) ? 16777215 : ret ? 1 : 0;\n    },\n    __wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {\n      const ret = debugString$1(arg1);\n      const ptr1 = passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n      const len1 = WASM_VECTOR_LEN$1;\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 1, len1, true);\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, ptr1, true);\n    },\n    __wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {\n      const ret = typeof arg0 === "function";\n      return ret;\n    },\n    __wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {\n      const val = arg0;\n      const ret = typeof val === "object" && val !== null;\n      return ret;\n    },\n    __wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {\n      const ret = typeof arg0 === "string";\n      return ret;\n    },\n    __wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(arg0, arg1) {\n      const ret = arg0 == arg1;\n      return ret;\n    },\n    __wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {\n      const obj = arg1;\n      const ret = typeof obj === "number" ? obj : void 0;\n      getDataViewMemory0$1().setFloat64(arg0 + 8 * 1, isLikeNone$1(ret) ? 0 : ret, true);\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, !isLikeNone$1(ret), true);\n    },\n    __wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {\n      const obj = arg1;\n      const ret = typeof obj === "string" ? obj : void 0;\n      var ptr1 = isLikeNone$1(ret) ? 0 : passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n      var len1 = WASM_VECTOR_LEN$1;\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 1, len1, true);\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, ptr1, true);\n    },\n    __wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {\n      throw new Error(getStringFromWasm0$1(arg0, arg1));\n    },\n    __wbg_call_6137034ef55c9d0f: function() {\n      return handleError$1(function(arg0, arg1) {\n        const ret = arg0.call(arg1);\n        return ret;\n      }, arguments);\n    },\n    __wbg_done_b41a1d26cdb37fb6: function(arg0) {\n      const ret = arg0.done;\n      return ret;\n    },\n    __wbg_entries_fb6397112b1de25f: function(arg0) {\n      const ret = Object.entries(arg0);\n      return ret;\n    },\n    __wbg_error_757e9472f8410341: function(arg0, arg1) {\n      let deferred0_0;\n      let deferred0_1;\n      try {\n        deferred0_0 = arg0;\n        deferred0_1 = arg1;\n        console.error(getStringFromWasm0$1(arg0, arg1));\n      } finally {\n        wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);\n      }\n    },\n    __wbg_getRandomValues_973dabfb0ad1769f: function() {\n      return handleError$1(function(arg0, arg1) {\n        globalThis.crypto.getRandomValues(getArrayU8FromWasm0$1(arg0, arg1));\n      }, arguments);\n    },\n    __wbg_getRandomValues_a608c4436c19407a: function() {\n      return handleError$1(function(arg0, arg1) {\n        globalThis.crypto.getRandomValues(getArrayU8FromWasm0$1(arg0, arg1));\n      }, arguments);\n    },\n    __wbg_getTime_f5a55efff2585d5d: function(arg0) {\n      const ret = arg0.getTime();\n      return ret;\n    },\n    __wbg_get_658f6698067d9515: function() {\n      return handleError$1(function(arg0, arg1) {\n        const ret = Reflect.get(arg0, arg1);\n        return ret;\n      }, arguments);\n    },\n    __wbg_get_6c896e0571ddae51: function(arg0, arg1) {\n      const ret = arg0[arg1 >>> 0];\n      return ret;\n    },\n    __wbg_get_unchecked_288889d017702237: function(arg0, arg1) {\n      const ret = arg0[arg1 >>> 0];\n      return ret;\n    },\n    __wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {\n      let result;\n      try {\n        result = arg0 instanceof ArrayBuffer;\n      } catch (_) {\n        result = false;\n      }\n      const ret = result;\n      return ret;\n    },\n    __wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {\n      let result;\n      try {\n        result = arg0 instanceof Uint8Array;\n      } catch (_) {\n        result = false;\n      }\n      const ret = result;\n      return ret;\n    },\n    __wbg_iterator_e3c31c892080e444: function() {\n      const ret = Symbol.iterator;\n      return ret;\n    },\n    __wbg_length_7f3c00c40364105e: function(arg0) {\n      const ret = arg0.length;\n      return ret;\n    },\n    __wbg_length_d4bdea10311bd9cf: function(arg0) {\n      const ret = arg0.length;\n      return ret;\n    },\n    __wbg_lint_new: function(arg0) {\n      const ret = Lint$1.__wrap(arg0);\n      return ret;\n    },\n    __wbg_lint_unwrap: function(arg0) {\n      const ret = Lint$1.__unwrap(arg0);\n      return ret;\n    },\n    __wbg_log_1f8cbb01c83d06c2: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {\n      let deferred0_0;\n      let deferred0_1;\n      try {\n        deferred0_0 = arg0;\n        deferred0_1 = arg1;\n        console.log(getStringFromWasm0$1(arg0, arg1), getStringFromWasm0$1(arg2, arg3), getStringFromWasm0$1(arg4, arg5), getStringFromWasm0$1(arg6, arg7));\n      } finally {\n        wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);\n      }\n    },\n    __wbg_log_a54ca6b45e09078a: function(arg0, arg1) {\n      let deferred0_0;\n      let deferred0_1;\n      try {\n        deferred0_0 = arg0;\n        deferred0_1 = arg1;\n        console.log(getStringFromWasm0$1(arg0, arg1));\n      } finally {\n        wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);\n      }\n    },\n    __wbg_mark_6b7f03786f5e4d61: function(arg0, arg1) {\n      performance.mark(getStringFromWasm0$1(arg0, arg1));\n    },\n    __wbg_measure_0e21b33a1c6e3a29: function() {\n      return handleError$1(function(arg0, arg1, arg2, arg3) {\n        let deferred0_0;\n        let deferred0_1;\n        let deferred1_0;\n        let deferred1_1;\n        try {\n          deferred0_0 = arg0;\n          deferred0_1 = arg1;\n          deferred1_0 = arg2;\n          deferred1_1 = arg3;\n          performance.measure(getStringFromWasm0$1(arg0, arg1), getStringFromWasm0$1(arg2, arg3));\n        } finally {\n          wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);\n          wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);\n        }\n      }, arguments);\n    },\n    __wbg_new_0_72d020f0c63443d4: function() {\n      const ret = /* @__PURE__ */ new Date();\n      return ret;\n    },\n    __wbg_new_1dbf7428bba60a42: function(arg0) {\n      const ret = new Uint8Array(arg0);\n      return ret;\n    },\n    __wbg_new_227d7c05414eb861: function() {\n      const ret = new Error();\n      return ret;\n    },\n    __wbg_new_28744009d011f847: function() {\n      const ret = /* @__PURE__ */ new Map();\n      return ret;\n    },\n    __wbg_new_617a8cdb8bb1130e: function() {\n      const ret = new Object();\n      return ret;\n    },\n    __wbg_new_ee2291f50781bf1d: function() {\n      const ret = new Array();\n      return ret;\n    },\n    __wbg_next_33784799010f1bbe: function(arg0) {\n      const ret = arg0.next;\n      return ret;\n    },\n    __wbg_next_f4aac29c42af995c: function() {\n      return handleError$1(function(arg0) {\n        const ret = arg0.next();\n        return ret;\n      }, arguments);\n    },\n    __wbg_organizedgroup_new: function(arg0) {\n      const ret = OrganizedGroup$1.__wrap(arg0);\n      return ret;\n    },\n    __wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {\n      Uint8Array.prototype.set.call(getArrayU8FromWasm0$1(arg0, arg1), arg2);\n    },\n    __wbg_set_6ae97e73113c4f0b: function(arg0, arg1, arg2) {\n      const ret = arg0.set(arg1, arg2);\n      return ret;\n    },\n    __wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {\n      arg0[arg1] = arg2;\n    },\n    __wbg_set_bea140a88be9b277: function(arg0, arg1, arg2) {\n      arg0[arg1 >>> 0] = arg2;\n    },\n    __wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {\n      const ret = arg1.stack;\n      const ptr1 = passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);\n      const len1 = WASM_VECTOR_LEN$1;\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 1, len1, true);\n      getDataViewMemory0$1().setInt32(arg0 + 4 * 0, ptr1, true);\n    },\n    __wbg_suggestion_new: function(arg0) {\n      const ret = Suggestion$1.__wrap(arg0);\n      return ret;\n    },\n    __wbg_value_f3c585ee8f5ba40c: function(arg0) {\n      const ret = arg0.value;\n      return ret;\n    },\n    __wbindgen_generic_0000000000000001: function(arg0) {\n      const ret = arg0;\n      return ret;\n    },\n    __wbindgen_generic_0000000000000002: function(arg0, arg1) {\n      const ret = getStringFromWasm0$1(arg0, arg1);\n      return ret;\n    },\n    __wbindgen_init_externref_table: function() {\n      const table = wasm$1.__wbindgen_externrefs;\n      const offset = table.grow(4);\n      table.set(0, void 0);\n      table.set(offset + 0, void 0);\n      table.set(offset + 1, null);\n      table.set(offset + 2, true);\n      table.set(offset + 3, false);\n    }\n  };\n  return {\n    __proto__: null,\n    "./harper_wasm_slim_bg.js": import0\n  };\n}\nconst LintFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm$1.__wbg_lint_free(ptr, 1));\nconst LinterFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm$1.__wbg_linter_free(ptr, 1));\nconst OrganizedGroupFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm$1.__wbg_organizedgroup_free(ptr, 1));\nconst SpanFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm$1.__wbg_span_free(ptr, 1));\nconst SuggestionFinalization$1 = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm$1.__wbg_suggestion_free(ptr, 1));\nfunction addToExternrefTable0$1(obj) {\n  const idx = wasm$1.__externref_table_alloc();\n  wasm$1.__wbindgen_externrefs.set(idx, obj);\n  return idx;\n}\nfunction _assertClass$1(instance, klass) {\n  if (!(instance instanceof klass)) {\n    throw new Error(`expected instance of ${klass.name}`);\n  }\n}\nfunction debugString$1(val) {\n  const type = typeof val;\n  if (type == "number" || type == "boolean" || val == null) {\n    return `${val}`;\n  }\n  if (type == "string") {\n    return `"${val}"`;\n  }\n  if (type == "symbol") {\n    const description = val.description;\n    if (description == null) {\n      return "Symbol";\n    } else {\n      return `Symbol(${description})`;\n    }\n  }\n  if (type == "function") {\n    const name = val.name;\n    if (typeof name == "string" && name.length > 0) {\n      return `Function(${name})`;\n    } else {\n      return "Function";\n    }\n  }\n  if (Array.isArray(val)) {\n    const length = val.length;\n    let debug = "[";\n    if (length > 0) {\n      debug += debugString$1(val[0]);\n    }\n    for (let i = 1; i < length; i++) {\n      debug += ", " + debugString$1(val[i]);\n    }\n    debug += "]";\n    return debug;\n  }\n  const builtInMatches = /\\[object ([^\\]]+)\\]/.exec(toString.call(val));\n  let className;\n  if (builtInMatches && builtInMatches.length > 1) {\n    className = builtInMatches[1];\n  } else {\n    return toString.call(val);\n  }\n  if (className == "Object") {\n    try {\n      return "Object(" + JSON.stringify(val) + ")";\n    } catch (_) {\n      return "Object";\n    }\n  }\n  if (val instanceof Error) {\n    return `${val.name}: ${val.message}\n${val.stack}`;\n  }\n  return className;\n}\nfunction getArrayJsValueFromWasm0$1(ptr, len) {\n  ptr = ptr >>> 0;\n  const mem = getDataViewMemory0$1();\n  const result = [];\n  for (let i = ptr; i < ptr + 4 * len; i += 4) {\n    result.push(wasm$1.__wbindgen_externrefs.get(mem.getUint32(i, true)));\n  }\n  wasm$1.__externref_drop_slice(ptr, len);\n  return result;\n}\nfunction getArrayU8FromWasm0$1(ptr, len) {\n  ptr = ptr >>> 0;\n  return getUint8ArrayMemory0$1().subarray(ptr / 1, ptr / 1 + len);\n}\nlet cachedBigUint64ArrayMemory0$1 = null;\nfunction getBigUint64ArrayMemory0$1() {\n  if (cachedBigUint64ArrayMemory0$1 === null || cachedBigUint64ArrayMemory0$1.byteLength === 0) {\n    cachedBigUint64ArrayMemory0$1 = new BigUint64Array(wasm$1.memory.buffer);\n  }\n  return cachedBigUint64ArrayMemory0$1;\n}\nlet cachedDataViewMemory0$1 = null;\nfunction getDataViewMemory0$1() {\n  if (cachedDataViewMemory0$1 === null || cachedDataViewMemory0$1.buffer.detached === true || cachedDataViewMemory0$1.buffer.detached === void 0 && cachedDataViewMemory0$1.buffer !== wasm$1.memory.buffer) {\n    cachedDataViewMemory0$1 = new DataView(wasm$1.memory.buffer);\n  }\n  return cachedDataViewMemory0$1;\n}\nfunction getStringFromWasm0$1(ptr, len) {\n  return decodeText$1(ptr >>> 0, len);\n}\nlet cachedUint8ArrayMemory0$1 = null;\nfunction getUint8ArrayMemory0$1() {\n  if (cachedUint8ArrayMemory0$1 === null || cachedUint8ArrayMemory0$1.byteLength === 0) {\n    cachedUint8ArrayMemory0$1 = new Uint8Array(wasm$1.memory.buffer);\n  }\n  return cachedUint8ArrayMemory0$1;\n}\nfunction handleError$1(f, args) {\n  try {\n    return f.apply(this, args);\n  } catch (e) {\n    const idx = addToExternrefTable0$1(e);\n    wasm$1.__wbindgen_exn_store(idx);\n  }\n}\nfunction isLikeNone$1(x) {\n  return x === void 0 || x === null;\n}\nfunction passArray64ToWasm0$1(arg, malloc) {\n  const ptr = malloc(arg.length * 8, 8) >>> 0;\n  getBigUint64ArrayMemory0$1().set(arg, ptr / 8);\n  WASM_VECTOR_LEN$1 = arg.length;\n  return ptr;\n}\nfunction passArray8ToWasm0$1(arg, malloc) {\n  const ptr = malloc(arg.length * 1, 1) >>> 0;\n  getUint8ArrayMemory0$1().set(arg, ptr / 1);\n  WASM_VECTOR_LEN$1 = arg.length;\n  return ptr;\n}\nfunction passArrayJsValueToWasm0$1(array, malloc) {\n  const ptr = malloc(array.length * 4, 4) >>> 0;\n  for (let i = 0; i < array.length; i++) {\n    const add = addToExternrefTable0$1(array[i]);\n    getDataViewMemory0$1().setUint32(ptr + 4 * i, add, true);\n  }\n  WASM_VECTOR_LEN$1 = array.length;\n  return ptr;\n}\nfunction passStringToWasm0$1(arg, malloc, realloc) {\n  if (realloc === void 0) {\n    const buf = cachedTextEncoder$1.encode(arg);\n    const ptr2 = malloc(buf.length, 1) >>> 0;\n    getUint8ArrayMemory0$1().subarray(ptr2, ptr2 + buf.length).set(buf);\n    WASM_VECTOR_LEN$1 = buf.length;\n    return ptr2;\n  }\n  let len = arg.length;\n  let ptr = malloc(len, 1) >>> 0;\n  const mem = getUint8ArrayMemory0$1();\n  let offset = 0;\n  for (; offset < len; offset++) {\n    const code = arg.charCodeAt(offset);\n    if (code > 127) break;\n    mem[ptr + offset] = code;\n  }\n  if (offset !== len) {\n    if (offset !== 0) {\n      arg = arg.slice(offset);\n    }\n    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;\n    const view = getUint8ArrayMemory0$1().subarray(ptr + offset, ptr + len);\n    const ret = cachedTextEncoder$1.encodeInto(arg, view);\n    offset += ret.written;\n    ptr = realloc(ptr, len, offset, 1) >>> 0;\n  }\n  WASM_VECTOR_LEN$1 = offset;\n  return ptr;\n}\nfunction takeFromExternrefTable0$1(idx) {\n  const value = wasm$1.__wbindgen_externrefs.get(idx);\n  wasm$1.__externref_table_dealloc(idx);\n  return value;\n}\nlet cachedTextDecoder$1 = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });\ncachedTextDecoder$1.decode();\nconst MAX_SAFARI_DECODE_BYTES$1 = 2146435072;\nlet numBytesDecoded$1 = 0;\nfunction decodeText$1(ptr, len) {\n  numBytesDecoded$1 += len;\n  if (numBytesDecoded$1 >= MAX_SAFARI_DECODE_BYTES$1) {\n    cachedTextDecoder$1 = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });\n    cachedTextDecoder$1.decode();\n    numBytesDecoded$1 = len;\n  }\n  return cachedTextDecoder$1.decode(getUint8ArrayMemory0$1().subarray(ptr, ptr + len));\n}\nconst cachedTextEncoder$1 = new TextEncoder();\nif (!("encodeInto" in cachedTextEncoder$1)) {\n  cachedTextEncoder$1.encodeInto = function(arg, view) {\n    const buf = cachedTextEncoder$1.encode(arg);\n    view.set(buf);\n    return {\n      read: arg.length,\n      written: buf.length\n    };\n  };\n}\nlet WASM_VECTOR_LEN$1 = 0;\nlet wasm$1;\nfunction __wbg_finalize_init$1(instance, module) {\n  wasm$1 = instance.exports;\n  cachedBigUint64ArrayMemory0$1 = null;\n  cachedDataViewMemory0$1 = null;\n  cachedUint8ArrayMemory0$1 = null;\n  wasm$1.__wbindgen_start();\n  return wasm$1;\n}\nasync function __wbg_load$1(module, imports) {\n  if (typeof Response === "function" && module instanceof Response) {\n    if (!module.ok) {\n      throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching \'${module.url}\'`);\n    }\n    if (typeof WebAssembly.instantiateStreaming === "function") {\n      try {\n        return await WebAssembly.instantiateStreaming(module, imports);\n      } catch (e) {\n        const validResponse = expectedResponseType(module.type);\n        if (validResponse && module.headers.get("Content-Type") !== "application/wasm") {\n          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n", e);\n        } else {\n          throw e;\n        }\n      }\n    }\n    const bytes = await module.arrayBuffer();\n    return await WebAssembly.instantiate(bytes, imports);\n  } else {\n    const instance = await WebAssembly.instantiate(module, imports);\n    if (instance instanceof WebAssembly.Instance) {\n      return { instance, module };\n    } else {\n      return instance;\n    }\n  }\n  function expectedResponseType(type) {\n    switch (type) {\n      case "basic":\n      case "cors":\n      case "default":\n        return true;\n    }\n    return false;\n  }\n}\nfunction initSync$1(module) {\n  if (wasm$1 !== void 0) return wasm$1;\n  if (module !== void 0) {\n    if (Object.getPrototypeOf(module) === Object.prototype) {\n      ({ module } = module);\n    } else {\n      console.warn("using deprecated parameters for `initSync()`; pass a single object instead");\n    }\n  }\n  const imports = __wbg_get_imports$1();\n  if (!(module instanceof WebAssembly.Module)) {\n    module = new WebAssembly.Module(module);\n  }\n  const instance = new WebAssembly.Instance(module, imports);\n  return __wbg_finalize_init$1(instance);\n}\nasync function __wbg_init$1(module_or_path) {\n  if (wasm$1 !== void 0) return wasm$1;\n  if (module_or_path !== void 0) {\n    if (Object.getPrototypeOf(module_or_path) === Object.prototype) {\n      ({ module_or_path } = module_or_path);\n    } else {\n      console.warn("using deprecated parameters for the initialization function; pass a single object instead");\n    }\n  }\n  if (module_or_path === void 0) {\n    module_or_path = new URL();\n  }\n  const imports = __wbg_get_imports$1();\n  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) {\n    module_or_path = fetch(module_or_path);\n  }\n  const { instance, module } = await __wbg_load$1(await module_or_path, imports);\n  return __wbg_finalize_init$1(instance);\n}\nvar defaultGlue = /* @__PURE__ */ Object.freeze({\n  __proto__: null,\n  Dialect: Dialect$1,\n  Language: Language$1,\n  Lint: Lint$1,\n  Linter: Linter$1,\n  OrganizedGroup: OrganizedGroup$1,\n  Span: Span$1,\n  Suggestion: Suggestion$1,\n  SuggestionKind: SuggestionKind$1,\n  default: __wbg_init$1,\n  get_default_lint_config: get_default_lint_config$1,\n  get_default_lint_config_as_json: get_default_lint_config_as_json$1,\n  initSync: initSync$1,\n  setup: setup$1,\n  to_title_case: to_title_case$1\n});\nconst Dialect = Object.freeze({\n  American: 0,\n  "0": "American",\n  British: 1,\n  "1": "British",\n  Australian: 2,\n  "2": "Australian",\n  Canadian: 3,\n  "3": "Canadian",\n  Indian: 4,\n  "4": "Indian"\n});\nconst Language = Object.freeze({\n  Plain: 0,\n  "0": "Plain",\n  Markdown: 1,\n  "1": "Markdown",\n  Typst: 2,\n  "2": "Typst"\n});\nclass Lint2 {\n  static __wrap(ptr) {\n    const obj = Object.create(Lint2.prototype);\n    obj.__wbg_ptr = ptr;\n    LintFinalization.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  static __unwrap(jsValue) {\n    if (!(jsValue instanceof Lint2)) {\n      return 0;\n    }\n    return jsValue.__destroy_into_raw();\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    LintFinalization.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm.__wbg_lint_free(ptr, 0);\n  }\n  /**\n   * @param {string} json\n   * @returns {Lint}\n   */\n  static from_json(json) {\n    const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.lint_from_json(ptr0, len0);\n    if (ret[2]) {\n      throw takeFromExternrefTable0(ret[1]);\n    }\n    return Lint2.__wrap(ret[0]);\n  }\n  /**\n   * Get the content of the source material pointed to by [`Self::span`]\n   * @returns {string}\n   */\n  get_problem_text() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.lint_get_problem_text(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a string representing the general category of the lint.\n   * @returns {string}\n   */\n  lint_kind() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.lint_lint_kind(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a string representing the general category of the lint.\n   * @returns {string}\n   */\n  lint_kind_pretty() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.lint_lint_kind_pretty(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a description of the error.\n   * @returns {string}\n   */\n  message() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.lint_message(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a description of the error as HTML.\n   * @returns {string}\n   */\n  message_html() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.lint_message_html(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get the location of the problematic text.\n   * @returns {Span}\n   */\n  span() {\n    const ret = wasm.lint_span(this.__wbg_ptr);\n    return Span2.__wrap(ret);\n  }\n  /**\n   * Equivalent to calling `.length` on the result of `suggestions()`.\n   * @returns {number}\n   */\n  suggestion_count() {\n    const ret = wasm.lint_suggestion_count(this.__wbg_ptr);\n    return ret >>> 0;\n  }\n  /**\n   * Get an array of any suggestions that may resolve the issue.\n   * @returns {Suggestion[]}\n   */\n  suggestions() {\n    const ret = wasm.lint_suggestions(this.__wbg_ptr);\n    var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);\n    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v1;\n  }\n  /**\n   * @returns {string}\n   */\n  to_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.lint_to_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n}\nif (Symbol.dispose) Lint2.prototype[Symbol.dispose] = Lint2.prototype.free;\nclass Linter2 {\n  static __wrap(ptr) {\n    const obj = Object.create(Linter2.prototype);\n    obj.__wbg_ptr = ptr;\n    LinterFinalization.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    LinterFinalization.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm.__wbg_linter_free(ptr, 0);\n  }\n  /**\n   * Apply a suggestion from a given lint.\n   * This action will be logged to the Linter\'s statistics.\n   * @param {string} source_text\n   * @param {Lint} lint\n   * @param {Suggestion} suggestion\n   * @returns {string}\n   */\n  apply_suggestion(source_text, lint, suggestion) {\n    let deferred3_0;\n    let deferred3_1;\n    try {\n      const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n      const len0 = WASM_VECTOR_LEN;\n      _assertClass(lint, Lint2);\n      _assertClass(suggestion, Suggestion2);\n      const ret = wasm.linter_apply_suggestion(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr, suggestion.__wbg_ptr);\n      var ptr2 = ret[0];\n      var len2 = ret[1];\n      if (ret[3]) {\n        ptr2 = 0;\n        len2 = 0;\n        throw takeFromExternrefTable0(ret[2]);\n      }\n      deferred3_0 = ptr2;\n      deferred3_1 = len2;\n      return getStringFromWasm0(ptr2, len2);\n    } finally {\n      wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);\n    }\n  }\n  clear_ignored_lints() {\n    wasm.linter_clear_ignored_lints(this.__wbg_ptr);\n  }\n  /**\n   * Clear the user dictionary.\n   */\n  clear_words() {\n    wasm.linter_clear_words(this.__wbg_ptr);\n  }\n  /**\n   * Compute the context hash of a given lint.\n   * @param {string} source_text\n   * @param {Lint} lint\n   * @returns {bigint}\n   */\n  context_hash(source_text, lint) {\n    const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    _assertClass(lint, Lint2);\n    const ret = wasm.linter_context_hash(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr);\n    return BigInt.asUintN(64, ret);\n  }\n  /**\n   * Export the linter\'s ignored lints as a privacy-respecting JSON list of hashes.\n   * @returns {string}\n   */\n  export_ignored_lints() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.linter_export_ignored_lints(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Export words from the dictionary.\n   * Note: this will only return words previously added by [`Self::import_words`].\n   * @returns {string[]}\n   */\n  export_words() {\n    const ret = wasm.linter_export_words(this.__wbg_ptr);\n    var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);\n    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v1;\n  }\n  /**\n   * @returns {string}\n   */\n  generate_stats_file() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.linter_generate_stats_file(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get the dialect this struct was constructed for.\n   * @returns {Dialect}\n   */\n  get_dialect() {\n    const ret = wasm.linter_get_dialect(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * @returns {string}\n   */\n  get_lint_config_as_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.linter_get_lint_config_as_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * @returns {any}\n   */\n  get_lint_config_as_object() {\n    const ret = wasm.linter_get_lint_config_as_object(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * Get a JSON map containing the descriptions of all the linting rules, formatted as Markdown.\n   * @returns {string}\n   */\n  get_lint_descriptions_as_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.linter_get_lint_descriptions_as_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a Record containing the descriptions of all the linting rules, formatted as Markdown.\n   * @returns {any}\n   */\n  get_lint_descriptions_as_object() {\n    const ret = wasm.linter_get_lint_descriptions_as_object(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * Get a JSON map containing the descriptions of all the linting rules, formatted as HTML.\n   * @returns {string}\n   */\n  get_lint_descriptions_html_as_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * Get a Record containing the descriptions of all the linting rules, formatted as HTML.\n   * @returns {any}\n   */\n  get_lint_descriptions_html_as_object() {\n    const ret = wasm.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * @returns {string}\n   */\n  get_structured_lint_config_as_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.linter_get_structured_lint_config_as_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * @returns {any}\n   */\n  get_structured_lint_config_as_object() {\n    const ret = wasm.linter_get_structured_lint_config_as_object(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * Add a specific context hash to the ignored lints list.\n   * @param {BigUint64Array} hashes\n   */\n  ignore_hashes(hashes) {\n    const ptr0 = passArray64ToWasm0(hashes, wasm.__wbindgen_malloc);\n    const len0 = WASM_VECTOR_LEN;\n    wasm.linter_ignore_hashes(this.__wbg_ptr, ptr0, len0);\n  }\n  /**\n   * @param {string} source_text\n   * @param {Lint[]} lints\n   */\n  ignore_lints(source_text, lints) {\n    const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ptr1 = passArrayJsValueToWasm0(lints, wasm.__wbindgen_malloc);\n    const len1 = WASM_VECTOR_LEN;\n    wasm.linter_ignore_lints(this.__wbg_ptr, ptr0, len0, ptr1, len1);\n  }\n  /**\n   * Import into the linter\'s ignored lints from a privacy-respecting JSON list of hashes.\n   * @param {string} json\n   */\n  import_ignored_lints(json) {\n    const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.linter_import_ignored_lints(this.__wbg_ptr, ptr0, len0);\n    if (ret[1]) {\n      throw takeFromExternrefTable0(ret[0]);\n    }\n  }\n  /**\n   * @param {string} file\n   */\n  import_stats_file(file) {\n    const ptr0 = passStringToWasm0(file, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.linter_import_stats_file(this.__wbg_ptr, ptr0, len0);\n    if (ret[1]) {\n      throw takeFromExternrefTable0(ret[0]);\n    }\n  }\n  /**\n   * Load a Weirpack from raw bytes, merging its rules into the current linter.\n   * Returns test failures if any are found, and does not import in that case.\n   * @param {Uint8Array} bytes\n   * @returns {any}\n   */\n  import_weirpack(bytes) {\n    const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.linter_import_weirpack(this.__wbg_ptr, ptr0, len0);\n    if (ret[2]) {\n      throw takeFromExternrefTable0(ret[1]);\n    }\n    return takeFromExternrefTable0(ret[0]);\n  }\n  /**\n   * Import words into the dictionary.\n   * @param {string[]} additional_words\n   */\n  import_words(additional_words) {\n    const ptr0 = passArrayJsValueToWasm0(additional_words, wasm.__wbindgen_malloc);\n    const len0 = WASM_VECTOR_LEN;\n    wasm.linter_import_words(this.__wbg_ptr, ptr0, len0);\n  }\n  /**\n   * Helper method to quickly check if a plain string is likely intended to be English\n   * @param {string} text\n   * @returns {boolean}\n   */\n  is_likely_english(text) {\n    const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.linter_is_likely_english(this.__wbg_ptr, ptr0, len0);\n    return ret !== 0;\n  }\n  /**\n   * Helper method to remove non-English text from a plain English document.\n   * @param {string} text\n   * @returns {string}\n   */\n  isolate_english(text) {\n    let deferred2_0;\n    let deferred2_1;\n    try {\n      const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n      const len0 = WASM_VECTOR_LEN;\n      const ret = wasm.linter_isolate_english(this.__wbg_ptr, ptr0, len0);\n      deferred2_0 = ret[0];\n      deferred2_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);\n    }\n  }\n  /**\n   * Perform the configured linting on the provided text.\n   *\n   * If the provided regex mask cannot be parsed, this method will return an empty array.\n   * @param {string} text\n   * @param {Language} language\n   * @param {boolean} all_headings\n   * @param {string | null | undefined} regex_mask\n   * @param {boolean} dedup\n   * @param {boolean} isolate_english\n   * @returns {Lint[]}\n   */\n  lint(text, language, all_headings, regex_mask, dedup, isolate_english) {\n    const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    var ptr1 = isLikeNone(regex_mask) ? 0 : passStringToWasm0(regex_mask, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    var len1 = WASM_VECTOR_LEN;\n    const ret = wasm.linter_lint(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);\n    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);\n    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v3;\n  }\n  /**\n   * Construct a new `Linter`.\n   * Note that this can mean constructing the curated dictionary, which is the most expensive operation\n   * in Harper.\n   * @param {Dialect} dialect\n   * @returns {Linter}\n   */\n  static new(dialect) {\n    const ret = wasm.linter_new(dialect);\n    return Linter2.__wrap(ret);\n  }\n  /**\n   * @param {string} text\n   * @param {Language} language\n   * @param {boolean} all_headings\n   * @param {string | null | undefined} regex_mask\n   * @param {boolean} dedup\n   * @param {boolean} isolate_english\n   * @returns {OrganizedGroup[]}\n   */\n  organized_lints(text, language, all_headings, regex_mask, dedup, isolate_english) {\n    const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    var ptr1 = isLikeNone(regex_mask) ? 0 : passStringToWasm0(regex_mask, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    var len1 = WASM_VECTOR_LEN;\n    const ret = wasm.linter_organized_lints(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);\n    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);\n    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v3;\n  }\n  /**\n   * @param {string} json\n   */\n  set_lint_config_from_json(json) {\n    const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.linter_set_lint_config_from_json(this.__wbg_ptr, ptr0, len0);\n    if (ret[1]) {\n      throw takeFromExternrefTable0(ret[0]);\n    }\n  }\n  /**\n   * @param {any} object\n   */\n  set_lint_config_from_object(object) {\n    const ret = wasm.linter_set_lint_config_from_object(this.__wbg_ptr, object);\n    if (ret[1]) {\n      throw takeFromExternrefTable0(ret[0]);\n    }\n  }\n  /**\n   * @param {bigint | null} [start_time]\n   * @param {bigint | null} [end_time]\n   * @returns {any}\n   */\n  summarize_stats(start_time, end_time) {\n    const ret = wasm.linter_summarize_stats(this.__wbg_ptr, !isLikeNone(start_time), isLikeNone(start_time) ? BigInt(0) : start_time, !isLikeNone(end_time), isLikeNone(end_time) ? BigInt(0) : end_time);\n    return ret;\n  }\n}\nif (Symbol.dispose) Linter2.prototype[Symbol.dispose] = Linter2.prototype.free;\nclass OrganizedGroup2 {\n  static __wrap(ptr) {\n    const obj = Object.create(OrganizedGroup2.prototype);\n    obj.__wbg_ptr = ptr;\n    OrganizedGroupFinalization.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    OrganizedGroupFinalization.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm.__wbg_organizedgroup_free(ptr, 0);\n  }\n  /**\n   * @returns {string}\n   */\n  get group() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.__wbg_get_organizedgroup_group(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * @returns {Lint[]}\n   */\n  get lints() {\n    const ret = wasm.__wbg_get_organizedgroup_lints(this.__wbg_ptr);\n    var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);\n    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);\n    return v1;\n  }\n  /**\n   * @param {string} arg0\n   */\n  set group(arg0) {\n    const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    wasm.__wbg_set_organizedgroup_group(this.__wbg_ptr, ptr0, len0);\n  }\n  /**\n   * @param {Lint[]} arg0\n   */\n  set lints(arg0) {\n    const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);\n    const len0 = WASM_VECTOR_LEN;\n    wasm.__wbg_set_organizedgroup_lints(this.__wbg_ptr, ptr0, len0);\n  }\n}\nif (Symbol.dispose) OrganizedGroup2.prototype[Symbol.dispose] = OrganizedGroup2.prototype.free;\nclass Span2 {\n  static __wrap(ptr) {\n    const obj = Object.create(Span2.prototype);\n    obj.__wbg_ptr = ptr;\n    SpanFinalization.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    SpanFinalization.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm.__wbg_span_free(ptr, 0);\n  }\n  /**\n   * @returns {number}\n   */\n  get end() {\n    const ret = wasm.__wbg_get_span_end(this.__wbg_ptr);\n    return ret >>> 0;\n  }\n  /**\n   * @returns {number}\n   */\n  get start() {\n    const ret = wasm.__wbg_get_span_start(this.__wbg_ptr);\n    return ret >>> 0;\n  }\n  /**\n   * @param {number} arg0\n   */\n  set end(arg0) {\n    wasm.__wbg_set_span_end(this.__wbg_ptr, arg0);\n  }\n  /**\n   * @param {number} arg0\n   */\n  set start(arg0) {\n    wasm.__wbg_set_span_start(this.__wbg_ptr, arg0);\n  }\n  /**\n   * @param {string} json\n   * @returns {Span}\n   */\n  static from_json(json) {\n    const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.span_from_json(ptr0, len0);\n    if (ret[2]) {\n      throw takeFromExternrefTable0(ret[1]);\n    }\n    return Span2.__wrap(ret[0]);\n  }\n  /**\n   * @returns {boolean}\n   */\n  is_empty() {\n    const ret = wasm.span_is_empty(this.__wbg_ptr);\n    return ret !== 0;\n  }\n  /**\n   * @returns {number}\n   */\n  len() {\n    const ret = wasm.span_len(this.__wbg_ptr);\n    return ret >>> 0;\n  }\n  /**\n   * @param {number} start\n   * @param {number} end\n   * @returns {Span}\n   */\n  static new(start, end) {\n    const ret = wasm.span_new(start, end);\n    return Span2.__wrap(ret);\n  }\n  /**\n   * @returns {string}\n   */\n  to_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.span_to_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n}\nif (Symbol.dispose) Span2.prototype[Symbol.dispose] = Span2.prototype.free;\nclass Suggestion2 {\n  static __wrap(ptr) {\n    const obj = Object.create(Suggestion2.prototype);\n    obj.__wbg_ptr = ptr;\n    SuggestionFinalization.register(obj, obj.__wbg_ptr, obj);\n    return obj;\n  }\n  __destroy_into_raw() {\n    const ptr = this.__wbg_ptr;\n    this.__wbg_ptr = 0;\n    SuggestionFinalization.unregister(this);\n    return ptr;\n  }\n  free() {\n    const ptr = this.__destroy_into_raw();\n    wasm.__wbg_suggestion_free(ptr, 0);\n  }\n  /**\n   * @param {string} json\n   * @returns {Suggestion}\n   */\n  static from_json(json) {\n    const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.suggestion_from_json(ptr0, len0);\n    if (ret[2]) {\n      throw takeFromExternrefTable0(ret[1]);\n    }\n    return Suggestion2.__wrap(ret[0]);\n  }\n  /**\n   * Get the text that is going to replace the problematic section.\n   * If [`Self::kind`] is `SuggestionKind::Remove`, this will return an empty\n   * string.\n   * @returns {string}\n   */\n  get_replacement_text() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.suggestion_get_replacement_text(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n  /**\n   * @returns {SuggestionKind}\n   */\n  kind() {\n    const ret = wasm.suggestion_kind(this.__wbg_ptr);\n    return ret;\n  }\n  /**\n   * @returns {string}\n   */\n  to_json() {\n    let deferred1_0;\n    let deferred1_1;\n    try {\n      const ret = wasm.suggestion_to_json(this.__wbg_ptr);\n      deferred1_0 = ret[0];\n      deferred1_1 = ret[1];\n      return getStringFromWasm0(ret[0], ret[1]);\n    } finally {\n      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n    }\n  }\n}\nif (Symbol.dispose) Suggestion2.prototype[Symbol.dispose] = Suggestion2.prototype.free;\nconst SuggestionKind = Object.freeze({\n  /**\n   * Replace the problematic text.\n   */\n  Replace: 0,\n  "0": "Replace",\n  /**\n   * Remove the problematic text.\n   */\n  Remove: 1,\n  "1": "Remove",\n  /**\n   * Insert additional text after the error.\n   */\n  InsertAfter: 2,\n  "2": "InsertAfter"\n});\nfunction get_default_lint_config() {\n  const ret = wasm.get_default_lint_config();\n  return ret;\n}\nfunction get_default_lint_config_as_json() {\n  let deferred1_0;\n  let deferred1_1;\n  try {\n    const ret = wasm.get_default_lint_config_as_json();\n    deferred1_0 = ret[0];\n    deferred1_1 = ret[1];\n    return getStringFromWasm0(ret[0], ret[1]);\n  } finally {\n    wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n  }\n}\nfunction setup() {\n  wasm.setup();\n}\nfunction to_title_case(text) {\n  let deferred2_0;\n  let deferred2_1;\n  try {\n    const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n    const len0 = WASM_VECTOR_LEN;\n    const ret = wasm.to_title_case(ptr0, len0);\n    deferred2_0 = ret[0];\n    deferred2_1 = ret[1];\n    return getStringFromWasm0(ret[0], ret[1]);\n  } finally {\n    wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);\n  }\n}\nfunction __wbg_get_imports() {\n  const import0 = {\n    __proto__: null,\n    __wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {\n      const ret = Error(getStringFromWasm0(arg0, arg1));\n      return ret;\n    },\n    __wbg_String_8564e559799eccda: function(arg0, arg1) {\n      const ret = String(arg1);\n      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n      const len1 = WASM_VECTOR_LEN;\n      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);\n      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);\n    },\n    __wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {\n      const v = arg0;\n      const ret = typeof v === "boolean" ? v : void 0;\n      return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;\n    },\n    __wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {\n      const ret = debugString(arg1);\n      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n      const len1 = WASM_VECTOR_LEN;\n      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);\n      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);\n    },\n    __wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {\n      const ret = typeof arg0 === "function";\n      return ret;\n    },\n    __wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {\n      const val = arg0;\n      const ret = typeof val === "object" && val !== null;\n      return ret;\n    },\n    __wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {\n      const ret = typeof arg0 === "string";\n      return ret;\n    },\n    __wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(arg0, arg1) {\n      const ret = arg0 == arg1;\n      return ret;\n    },\n    __wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {\n      const obj = arg1;\n      const ret = typeof obj === "number" ? obj : void 0;\n      getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);\n      getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);\n    },\n    __wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {\n      const obj = arg1;\n      const ret = typeof obj === "string" ? obj : void 0;\n      var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n      var len1 = WASM_VECTOR_LEN;\n      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);\n      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);\n    },\n    __wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {\n      throw new Error(getStringFromWasm0(arg0, arg1));\n    },\n    __wbg_call_6137034ef55c9d0f: function() {\n      return handleError(function(arg0, arg1) {\n        const ret = arg0.call(arg1);\n        return ret;\n      }, arguments);\n    },\n    __wbg_done_b41a1d26cdb37fb6: function(arg0) {\n      const ret = arg0.done;\n      return ret;\n    },\n    __wbg_entries_fb6397112b1de25f: function(arg0) {\n      const ret = Object.entries(arg0);\n      return ret;\n    },\n    __wbg_error_757e9472f8410341: function(arg0, arg1) {\n      let deferred0_0;\n      let deferred0_1;\n      try {\n        deferred0_0 = arg0;\n        deferred0_1 = arg1;\n        console.error(getStringFromWasm0(arg0, arg1));\n      } finally {\n        wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);\n      }\n    },\n    __wbg_getRandomValues_973dabfb0ad1769f: function() {\n      return handleError(function(arg0, arg1) {\n        globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));\n      }, arguments);\n    },\n    __wbg_getRandomValues_a608c4436c19407a: function() {\n      return handleError(function(arg0, arg1) {\n        globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));\n      }, arguments);\n    },\n    __wbg_getTime_f5a55efff2585d5d: function(arg0) {\n      const ret = arg0.getTime();\n      return ret;\n    },\n    __wbg_get_658f6698067d9515: function() {\n      return handleError(function(arg0, arg1) {\n        const ret = Reflect.get(arg0, arg1);\n        return ret;\n      }, arguments);\n    },\n    __wbg_get_6c896e0571ddae51: function(arg0, arg1) {\n      const ret = arg0[arg1 >>> 0];\n      return ret;\n    },\n    __wbg_get_unchecked_288889d017702237: function(arg0, arg1) {\n      const ret = arg0[arg1 >>> 0];\n      return ret;\n    },\n    __wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {\n      let result;\n      try {\n        result = arg0 instanceof ArrayBuffer;\n      } catch (_) {\n        result = false;\n      }\n      const ret = result;\n      return ret;\n    },\n    __wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {\n      let result;\n      try {\n        result = arg0 instanceof Uint8Array;\n      } catch (_) {\n        result = false;\n      }\n      const ret = result;\n      return ret;\n    },\n    __wbg_iterator_e3c31c892080e444: function() {\n      const ret = Symbol.iterator;\n      return ret;\n    },\n    __wbg_length_7f3c00c40364105e: function(arg0) {\n      const ret = arg0.length;\n      return ret;\n    },\n    __wbg_length_d4bdea10311bd9cf: function(arg0) {\n      const ret = arg0.length;\n      return ret;\n    },\n    __wbg_lint_new: function(arg0) {\n      const ret = Lint2.__wrap(arg0);\n      return ret;\n    },\n    __wbg_lint_unwrap: function(arg0) {\n      const ret = Lint2.__unwrap(arg0);\n      return ret;\n    },\n    __wbg_log_1f8cbb01c83d06c2: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {\n      let deferred0_0;\n      let deferred0_1;\n      try {\n        deferred0_0 = arg0;\n        deferred0_1 = arg1;\n        console.log(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3), getStringFromWasm0(arg4, arg5), getStringFromWasm0(arg6, arg7));\n      } finally {\n        wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);\n      }\n    },\n    __wbg_log_a54ca6b45e09078a: function(arg0, arg1) {\n      let deferred0_0;\n      let deferred0_1;\n      try {\n        deferred0_0 = arg0;\n        deferred0_1 = arg1;\n        console.log(getStringFromWasm0(arg0, arg1));\n      } finally {\n        wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);\n      }\n    },\n    __wbg_mark_6b7f03786f5e4d61: function(arg0, arg1) {\n      performance.mark(getStringFromWasm0(arg0, arg1));\n    },\n    __wbg_measure_0e21b33a1c6e3a29: function() {\n      return handleError(function(arg0, arg1, arg2, arg3) {\n        let deferred0_0;\n        let deferred0_1;\n        let deferred1_0;\n        let deferred1_1;\n        try {\n          deferred0_0 = arg0;\n          deferred0_1 = arg1;\n          deferred1_0 = arg2;\n          deferred1_1 = arg3;\n          performance.measure(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3));\n        } finally {\n          wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);\n          wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);\n        }\n      }, arguments);\n    },\n    __wbg_new_0_72d020f0c63443d4: function() {\n      const ret = /* @__PURE__ */ new Date();\n      return ret;\n    },\n    __wbg_new_1dbf7428bba60a42: function(arg0) {\n      const ret = new Uint8Array(arg0);\n      return ret;\n    },\n    __wbg_new_227d7c05414eb861: function() {\n      const ret = new Error();\n      return ret;\n    },\n    __wbg_new_28744009d011f847: function() {\n      const ret = /* @__PURE__ */ new Map();\n      return ret;\n    },\n    __wbg_new_617a8cdb8bb1130e: function() {\n      const ret = new Object();\n      return ret;\n    },\n    __wbg_new_ee2291f50781bf1d: function() {\n      const ret = new Array();\n      return ret;\n    },\n    __wbg_next_33784799010f1bbe: function(arg0) {\n      const ret = arg0.next;\n      return ret;\n    },\n    __wbg_next_f4aac29c42af995c: function() {\n      return handleError(function(arg0) {\n        const ret = arg0.next();\n        return ret;\n      }, arguments);\n    },\n    __wbg_organizedgroup_new: function(arg0) {\n      const ret = OrganizedGroup2.__wrap(arg0);\n      return ret;\n    },\n    __wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {\n      Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);\n    },\n    __wbg_set_6ae97e73113c4f0b: function(arg0, arg1, arg2) {\n      const ret = arg0.set(arg1, arg2);\n      return ret;\n    },\n    __wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {\n      arg0[arg1] = arg2;\n    },\n    __wbg_set_bea140a88be9b277: function(arg0, arg1, arg2) {\n      arg0[arg1 >>> 0] = arg2;\n    },\n    __wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {\n      const ret = arg1.stack;\n      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);\n      const len1 = WASM_VECTOR_LEN;\n      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);\n      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);\n    },\n    __wbg_suggestion_new: function(arg0) {\n      const ret = Suggestion2.__wrap(arg0);\n      return ret;\n    },\n    __wbg_value_f3c585ee8f5ba40c: function(arg0) {\n      const ret = arg0.value;\n      return ret;\n    },\n    __wbindgen_generic_0000000000000001: function(arg0) {\n      const ret = arg0;\n      return ret;\n    },\n    __wbindgen_generic_0000000000000002: function(arg0, arg1) {\n      const ret = getStringFromWasm0(arg0, arg1);\n      return ret;\n    },\n    __wbindgen_init_externref_table: function() {\n      const table = wasm.__wbindgen_externrefs;\n      const offset = table.grow(4);\n      table.set(0, void 0);\n      table.set(offset + 0, void 0);\n      table.set(offset + 1, null);\n      table.set(offset + 2, true);\n      table.set(offset + 3, false);\n    }\n  };\n  return {\n    __proto__: null,\n    "./harper_wasm_bg.js": import0\n  };\n}\nconst LintFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm.__wbg_lint_free(ptr, 1));\nconst LinterFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm.__wbg_linter_free(ptr, 1));\nconst OrganizedGroupFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm.__wbg_organizedgroup_free(ptr, 1));\nconst SpanFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm.__wbg_span_free(ptr, 1));\nconst SuggestionFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {\n}, unregister: () => {\n} } : new FinalizationRegistry((ptr) => wasm.__wbg_suggestion_free(ptr, 1));\nfunction addToExternrefTable0(obj) {\n  const idx = wasm.__externref_table_alloc();\n  wasm.__wbindgen_externrefs.set(idx, obj);\n  return idx;\n}\nfunction _assertClass(instance, klass) {\n  if (!(instance instanceof klass)) {\n    throw new Error(`expected instance of ${klass.name}`);\n  }\n}\nfunction debugString(val) {\n  const type = typeof val;\n  if (type == "number" || type == "boolean" || val == null) {\n    return `${val}`;\n  }\n  if (type == "string") {\n    return `"${val}"`;\n  }\n  if (type == "symbol") {\n    const description = val.description;\n    if (description == null) {\n      return "Symbol";\n    } else {\n      return `Symbol(${description})`;\n    }\n  }\n  if (type == "function") {\n    const name = val.name;\n    if (typeof name == "string" && name.length > 0) {\n      return `Function(${name})`;\n    } else {\n      return "Function";\n    }\n  }\n  if (Array.isArray(val)) {\n    const length = val.length;\n    let debug = "[";\n    if (length > 0) {\n      debug += debugString(val[0]);\n    }\n    for (let i = 1; i < length; i++) {\n      debug += ", " + debugString(val[i]);\n    }\n    debug += "]";\n    return debug;\n  }\n  const builtInMatches = /\\[object ([^\\]]+)\\]/.exec(toString.call(val));\n  let className;\n  if (builtInMatches && builtInMatches.length > 1) {\n    className = builtInMatches[1];\n  } else {\n    return toString.call(val);\n  }\n  if (className == "Object") {\n    try {\n      return "Object(" + JSON.stringify(val) + ")";\n    } catch (_) {\n      return "Object";\n    }\n  }\n  if (val instanceof Error) {\n    return `${val.name}: ${val.message}\n${val.stack}`;\n  }\n  return className;\n}\nfunction getArrayJsValueFromWasm0(ptr, len) {\n  ptr = ptr >>> 0;\n  const mem = getDataViewMemory0();\n  const result = [];\n  for (let i = ptr; i < ptr + 4 * len; i += 4) {\n    result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));\n  }\n  wasm.__externref_drop_slice(ptr, len);\n  return result;\n}\nfunction getArrayU8FromWasm0(ptr, len) {\n  ptr = ptr >>> 0;\n  return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);\n}\nlet cachedBigUint64ArrayMemory0 = null;\nfunction getBigUint64ArrayMemory0() {\n  if (cachedBigUint64ArrayMemory0 === null || cachedBigUint64ArrayMemory0.byteLength === 0) {\n    cachedBigUint64ArrayMemory0 = new BigUint64Array(wasm.memory.buffer);\n  }\n  return cachedBigUint64ArrayMemory0;\n}\nlet cachedDataViewMemory0 = null;\nfunction getDataViewMemory0() {\n  if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) {\n    cachedDataViewMemory0 = new DataView(wasm.memory.buffer);\n  }\n  return cachedDataViewMemory0;\n}\nfunction getStringFromWasm0(ptr, len) {\n  return decodeText(ptr >>> 0, len);\n}\nlet cachedUint8ArrayMemory0 = null;\nfunction getUint8ArrayMemory0() {\n  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {\n    cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);\n  }\n  return cachedUint8ArrayMemory0;\n}\nfunction handleError(f, args) {\n  try {\n    return f.apply(this, args);\n  } catch (e) {\n    const idx = addToExternrefTable0(e);\n    wasm.__wbindgen_exn_store(idx);\n  }\n}\nfunction isLikeNone(x) {\n  return x === void 0 || x === null;\n}\nfunction passArray64ToWasm0(arg, malloc) {\n  const ptr = malloc(arg.length * 8, 8) >>> 0;\n  getBigUint64ArrayMemory0().set(arg, ptr / 8);\n  WASM_VECTOR_LEN = arg.length;\n  return ptr;\n}\nfunction passArray8ToWasm0(arg, malloc) {\n  const ptr = malloc(arg.length * 1, 1) >>> 0;\n  getUint8ArrayMemory0().set(arg, ptr / 1);\n  WASM_VECTOR_LEN = arg.length;\n  return ptr;\n}\nfunction passArrayJsValueToWasm0(array, malloc) {\n  const ptr = malloc(array.length * 4, 4) >>> 0;\n  for (let i = 0; i < array.length; i++) {\n    const add = addToExternrefTable0(array[i]);\n    getDataViewMemory0().setUint32(ptr + 4 * i, add, true);\n  }\n  WASM_VECTOR_LEN = array.length;\n  return ptr;\n}\nfunction passStringToWasm0(arg, malloc, realloc) {\n  if (realloc === void 0) {\n    const buf = cachedTextEncoder.encode(arg);\n    const ptr2 = malloc(buf.length, 1) >>> 0;\n    getUint8ArrayMemory0().subarray(ptr2, ptr2 + buf.length).set(buf);\n    WASM_VECTOR_LEN = buf.length;\n    return ptr2;\n  }\n  let len = arg.length;\n  let ptr = malloc(len, 1) >>> 0;\n  const mem = getUint8ArrayMemory0();\n  let offset = 0;\n  for (; offset < len; offset++) {\n    const code = arg.charCodeAt(offset);\n    if (code > 127) break;\n    mem[ptr + offset] = code;\n  }\n  if (offset !== len) {\n    if (offset !== 0) {\n      arg = arg.slice(offset);\n    }\n    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;\n    const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);\n    const ret = cachedTextEncoder.encodeInto(arg, view);\n    offset += ret.written;\n    ptr = realloc(ptr, len, offset, 1) >>> 0;\n  }\n  WASM_VECTOR_LEN = offset;\n  return ptr;\n}\nfunction takeFromExternrefTable0(idx) {\n  const value = wasm.__wbindgen_externrefs.get(idx);\n  wasm.__externref_table_dealloc(idx);\n  return value;\n}\nlet cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });\ncachedTextDecoder.decode();\nconst MAX_SAFARI_DECODE_BYTES = 2146435072;\nlet numBytesDecoded = 0;\nfunction decodeText(ptr, len) {\n  numBytesDecoded += len;\n  if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {\n    cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });\n    cachedTextDecoder.decode();\n    numBytesDecoded = len;\n  }\n  return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));\n}\nconst cachedTextEncoder = new TextEncoder();\nif (!("encodeInto" in cachedTextEncoder)) {\n  cachedTextEncoder.encodeInto = function(arg, view) {\n    const buf = cachedTextEncoder.encode(arg);\n    view.set(buf);\n    return {\n      read: arg.length,\n      written: buf.length\n    };\n  };\n}\nlet WASM_VECTOR_LEN = 0;\nlet wasm;\nfunction __wbg_finalize_init(instance, module) {\n  wasm = instance.exports;\n  cachedBigUint64ArrayMemory0 = null;\n  cachedDataViewMemory0 = null;\n  cachedUint8ArrayMemory0 = null;\n  wasm.__wbindgen_start();\n  return wasm;\n}\nasync function __wbg_load(module, imports) {\n  if (typeof Response === "function" && module instanceof Response) {\n    if (!module.ok) {\n      throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching \'${module.url}\'`);\n    }\n    if (typeof WebAssembly.instantiateStreaming === "function") {\n      try {\n        return await WebAssembly.instantiateStreaming(module, imports);\n      } catch (e) {\n        const validResponse = expectedResponseType(module.type);\n        if (validResponse && module.headers.get("Content-Type") !== "application/wasm") {\n          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n", e);\n        } else {\n          throw e;\n        }\n      }\n    }\n    const bytes = await module.arrayBuffer();\n    return await WebAssembly.instantiate(bytes, imports);\n  } else {\n    const instance = await WebAssembly.instantiate(module, imports);\n    if (instance instanceof WebAssembly.Instance) {\n      return { instance, module };\n    } else {\n      return instance;\n    }\n  }\n  function expectedResponseType(type) {\n    switch (type) {\n      case "basic":\n      case "cors":\n      case "default":\n        return true;\n    }\n    return false;\n  }\n}\nfunction initSync(module) {\n  if (wasm !== void 0) return wasm;\n  if (module !== void 0) {\n    if (Object.getPrototypeOf(module) === Object.prototype) {\n      ({ module } = module);\n    } else {\n      console.warn("using deprecated parameters for `initSync()`; pass a single object instead");\n    }\n  }\n  const imports = __wbg_get_imports();\n  if (!(module instanceof WebAssembly.Module)) {\n    module = new WebAssembly.Module(module);\n  }\n  const instance = new WebAssembly.Instance(module, imports);\n  return __wbg_finalize_init(instance);\n}\nasync function __wbg_init(module_or_path) {\n  if (wasm !== void 0) return wasm;\n  if (module_or_path !== void 0) {\n    if (Object.getPrototypeOf(module_or_path) === Object.prototype) {\n      ({ module_or_path } = module_or_path);\n    } else {\n      console.warn("using deprecated parameters for the initialization function; pass a single object instead");\n    }\n  }\n  if (module_or_path === void 0) {\n    module_or_path = new URL();\n  }\n  const imports = __wbg_get_imports();\n  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) {\n    module_or_path = fetch(module_or_path);\n  }\n  const { instance, module } = await __wbg_load(await module_or_path, imports);\n  return __wbg_finalize_init(instance);\n}\nvar fullGlue = /* @__PURE__ */ Object.freeze({\n  __proto__: null,\n  Dialect,\n  Language,\n  Lint: Lint2,\n  Linter: Linter2,\n  OrganizedGroup: OrganizedGroup2,\n  Span: Span2,\n  Suggestion: Suggestion2,\n  SuggestionKind,\n  default: __wbg_init,\n  get_default_lint_config,\n  get_default_lint_config_as_json,\n  initSync,\n  setup,\n  to_title_case\n});\nconst _PLazy = class _PLazy extends Promise {\n  constructor(executor) {\n    super((resolve) => {\n      resolve();\n    });\n    __privateAdd(this, _executor);\n    __privateAdd(this, _promise);\n    __privateSet(this, _executor, executor);\n  }\n  static from(function_) {\n    return new _PLazy((resolve) => {\n      resolve(function_());\n    });\n  }\n  static resolve(value) {\n    return new _PLazy((resolve) => {\n      resolve(value);\n    });\n  }\n  static reject(error) {\n    return new _PLazy((resolve, reject) => {\n      reject(error);\n    });\n  }\n  then(onFulfilled, onRejected) {\n    __privateGet(this, _promise) ?? __privateSet(this, _promise, new Promise(__privateGet(this, _executor)));\n    return __privateGet(this, _promise).then(onFulfilled, onRejected);\n  }\n  catch(onRejected) {\n    __privateGet(this, _promise) ?? __privateSet(this, _promise, new Promise(__privateGet(this, _executor)));\n    return __privateGet(this, _promise).catch(onRejected);\n  }\n  finally(onFinally) {\n    __privateGet(this, _promise) ?? __privateSet(this, _promise, new Promise(__privateGet(this, _executor)));\n    return __privateGet(this, _promise).finally(onFinally);\n  }\n};\n_executor = new WeakMap();\n_promise = new WeakMap();\nlet PLazy = _PLazy;\nconst copyProperty = (to, from, property, ignoreNonConfigurable) => {\n  if (property === "length" || property === "prototype") {\n    return;\n  }\n  if (property === "arguments" || property === "caller") {\n    return;\n  }\n  const toDescriptor = Object.getOwnPropertyDescriptor(to, property);\n  const fromDescriptor = Object.getOwnPropertyDescriptor(from, property);\n  if (!canCopyProperty(toDescriptor, fromDescriptor) && ignoreNonConfigurable) {\n    return;\n  }\n  Object.defineProperty(to, property, fromDescriptor);\n};\nconst canCopyProperty = function(toDescriptor, fromDescriptor) {\n  return toDescriptor === void 0 || toDescriptor.configurable || toDescriptor.writable === fromDescriptor.writable && toDescriptor.enumerable === fromDescriptor.enumerable && toDescriptor.configurable === fromDescriptor.configurable && (toDescriptor.writable || toDescriptor.value === fromDescriptor.value);\n};\nconst changePrototype = (to, from) => {\n  const fromPrototype = Object.getPrototypeOf(from);\n  if (fromPrototype === Object.getPrototypeOf(to)) {\n    return;\n  }\n  Object.setPrototypeOf(to, fromPrototype);\n};\nconst wrappedToString = (withName, fromBody) => `/* Wrapped ${withName}*/\n${fromBody}`;\nconst toStringDescriptor = Object.getOwnPropertyDescriptor(Function.prototype, "toString");\nconst toStringName = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name");\nconst changeToString = (to, from, name) => {\n  const withName = name === "" ? "" : `with ${name.trim()}() `;\n  const newToString = wrappedToString.bind(null, withName, from.toString());\n  Object.defineProperty(newToString, "name", toStringName);\n  Object.defineProperty(to, "toString", { ...toStringDescriptor, value: newToString });\n};\nfunction mimicFunction(to, from, { ignoreNonConfigurable = false } = {}) {\n  const { name } = to;\n  for (const property of Reflect.ownKeys(from)) {\n    copyProperty(to, from, property, ignoreNonConfigurable);\n  }\n  changePrototype(to, from);\n  changeToString(to, from, name);\n  return to;\n}\nconst cacheStore = /* @__PURE__ */ new WeakMap();\nfunction pMemoize(fn, { cacheKey = ([firstArgument]) => firstArgument, cache = /* @__PURE__ */ new Map() } = {}) {\n  const promiseCache = /* @__PURE__ */ new Map();\n  const memoized = function(...arguments_) {\n    const key = cacheKey(arguments_);\n    if (promiseCache.has(key)) {\n      return promiseCache.get(key);\n    }\n    const promise = (async () => {\n      try {\n        if (cache && await cache.has(key)) {\n          return await cache.get(key);\n        }\n        const promise2 = fn.apply(this, arguments_);\n        const result = await promise2;\n        try {\n          return result;\n        } finally {\n          if (cache) {\n            await cache.set(key, result);\n          }\n        }\n      } finally {\n        promiseCache.delete(key);\n      }\n    })();\n    promiseCache.set(key, promise);\n    return promise;\n  };\n  mimicFunction(memoized, fn, {\n    ignoreNonConfigurable: true\n  });\n  cacheStore.set(memoized, cache);\n  return memoized;\n}\nfunction inferGlueFlavor(binary) {\n  return binary.includes("harper_wasm_slim") ? "slim" : "full";\n}\nfunction loadGlue(glueFlavor) {\n  if (glueFlavor === "slim") {\n    return defaultGlue;\n  }\n  return fullGlue;\n}\nfunction getDefaultGlueBinary(binary, glueFlavor) {\n  if (glueFlavor === "slim") {\n    return binary;\n  }\n  if (binary.includes("harper_wasm_bg.wasm")) {\n    return binary.replace("harper_wasm_bg.wasm", "harper_wasm_slim_bg.wasm");\n  }\n  return null;\n}\nfunction getInitInput(binary) {\n  if (typeof process !== "undefined" && binary.startsWith("file://")) {\n    return Promise.resolve().then(function() {\n      return __viteBrowserExternal$1;\n    }).then(\n      (fs) => new Promise((resolve, reject) => {\n        fs.readFile(new URL(binary).pathname, (err, data) => {\n          if (err) reject(err);\n          resolve(data);\n        });\n      })\n    );\n  }\n  return binary;\n}\nasync function loadBinaryUncached(binary, glueFlavor) {\n  const exports = loadGlue(glueFlavor);\n  const defaultGlueBinary = getDefaultGlueBinary(binary, glueFlavor);\n  if (defaultGlueBinary != null) {\n    try {\n      await __wbg_init$1({ module_or_path: getInitInput(defaultGlueBinary) });\n    } catch (err) {\n      if (glueFlavor === "slim") {\n        throw err;\n      }\n    }\n  }\n  await exports.default({ module_or_path: getInitInput(binary) });\n  return exports;\n}\nconst loadBinaryByFlavor = {\n  full: pMemoize((binary) => loadBinaryUncached(binary, "full")),\n  slim: pMemoize((binary) => loadBinaryUncached(binary, "slim"))\n};\nfunction loadBinary(binary, glueFlavor) {\n  return loadBinaryByFlavor[glueFlavor](binary);\n}\nclass BinaryModuleImpl {\n  constructor() {\n    __publicField(this, "url", "");\n    __publicField(this, "glueFlavor", "full");\n    __publicField(this, "inner", null);\n  }\n  /** Load a binary from a specified URL. This is the only recommended way to construct this type. */\n  static create(url, glueFlavor) {\n    const module = new SuperBinaryModule();\n    module.url = url;\n    module.glueFlavor = glueFlavor ?? inferGlueFlavor(typeof url === "string" ? url : url.href);\n    module.inner = PLazy.from(\n      () => loadBinary(typeof module.url === "string" ? module.url : module.url.href, module.glueFlavor)\n    );\n    return module;\n  }\n  async getDefaultLintConfigAsJSON() {\n    const exported = await this.inner;\n    return exported.get_default_lint_config_as_json();\n  }\n  async getDefaultLintConfig() {\n    const exported = await this.inner;\n    return exported.get_default_lint_config();\n  }\n  async toTitleCase(text) {\n    const exported = await this.inner;\n    return exported.to_title_case(text);\n  }\n  async setup() {\n    const exported = await this.inner;\n    exported.setup();\n  }\n}\nclass SuperBinaryModule extends BinaryModuleImpl {\n  async createLinter(dialect) {\n    const exported = await this.getBinaryModule();\n    return exported.Linter.new(dialect ?? Dialect$1.American);\n  }\n  async getBinaryModule() {\n    return await PLazy.from(\n      () => loadBinary(typeof this.url === "string" ? this.url : this.url.href, this.glueFlavor)\n    );\n  }\n}\nfunction toWasmLanguage(language) {\n  switch (language) {\n    case "plaintext":\n      return Language$1.Plain;\n    case "typst":\n      return Language$1.Typst;\n    case "markdown":\n    case void 0:\n      return Language$1.Markdown;\n    default:\n      console.warn(`Unknown Harper language \'${String(language)}\'; using markdown.`);\n      return Language$1.Markdown;\n  }\n}\nfunction toWasmLintArgs(text, options) {\n  return [\n    text,\n    toWasmLanguage(options == null ? void 0 : options.language),\n    (options == null ? void 0 : options.forceAllHeadings) ?? false,\n    options == null ? void 0 : options.regex_mask,\n    (options == null ? void 0 : options.dedup) ?? true,\n    (options == null ? void 0 : options.isolateEnglish) ?? false\n  ];\n}\nclass LocalLinter {\n  constructor(init) {\n    __publicField(this, "binary");\n    __publicField(this, "inner");\n    __publicField(this, "disposed", false);\n    this.binary = init.binary;\n    this.binary.setup();\n    this.inner = this.createInner(init.dialect);\n  }\n  createInner(dialect) {\n    return PLazy.from(async () => {\n      await this.binary.setup();\n      return this.binary.createLinter(dialect);\n    });\n  }\n  async setup() {\n    await this.lint("", { language: "plaintext" });\n    const exported = await this.exportIgnoredLints();\n    await this.importIgnoredLints(exported);\n  }\n  async lint(text, options) {\n    const inner = await this.inner;\n    return inner.lint(...toWasmLintArgs(text, options));\n  }\n  async organizedLints(text, options) {\n    const inner = await this.inner;\n    const lintGroups = inner.organized_lints(...toWasmLintArgs(text, options));\n    const output = {};\n    for (const group of lintGroups) {\n      output[group.group] = group.lints;\n      group.free();\n    }\n    return output;\n  }\n  async applySuggestion(text, lint, suggestion) {\n    const inner = await this.inner;\n    return inner.apply_suggestion(text, lint, suggestion);\n  }\n  async isLikelyEnglish(text) {\n    const inner = await this.inner;\n    return inner.is_likely_english(text);\n  }\n  async isolateEnglish(text) {\n    const inner = await this.inner;\n    return inner.isolate_english(text);\n  }\n  async getLintConfig() {\n    const inner = await this.inner;\n    return inner.get_lint_config_as_object();\n  }\n  async getDefaultLintConfigAsJSON() {\n    return await this.binary.getDefaultLintConfigAsJSON();\n  }\n  async getDefaultLintConfig() {\n    return await this.binary.getDefaultLintConfig();\n  }\n  async getStructuredLintConfig() {\n    const inner = await this.inner;\n    return inner.get_structured_lint_config_as_object();\n  }\n  async getStructuredLintConfigJSON() {\n    const inner = await this.inner;\n    return inner.get_structured_lint_config_as_json();\n  }\n  async setLintConfig(config) {\n    const inner = await this.inner;\n    inner.set_lint_config_from_object(config);\n  }\n  async getLintConfigAsJSON() {\n    const inner = await this.inner;\n    return inner.get_lint_config_as_json();\n  }\n  async setLintConfigWithJSON(config) {\n    const inner = await this.inner;\n    inner.set_lint_config_from_json(config);\n  }\n  async toTitleCase(text) {\n    return await this.binary.toTitleCase(text);\n  }\n  async getLintDescriptions() {\n    const inner = await this.inner;\n    return inner.get_lint_descriptions_as_object();\n  }\n  async getLintDescriptionsAsJSON() {\n    const inner = await this.inner;\n    return inner.get_lint_descriptions_as_json();\n  }\n  async getLintDescriptionsHTML() {\n    const inner = await this.inner;\n    return inner.get_lint_descriptions_html_as_object();\n  }\n  async getLintDescriptionsHTMLAsJSON() {\n    const inner = await this.inner;\n    return inner.get_lint_descriptions_html_as_json();\n  }\n  async ignoreLint(source, lint) {\n    return await this.ignoreLints(source, [lint]);\n  }\n  async ignoreLints(source, lints) {\n    const inner = await this.inner;\n    inner.ignore_lints(source, lints);\n  }\n  async ignoreLintHash(hash) {\n    const inner = await this.inner;\n    inner.ignore_hashes(new BigUint64Array([hash]));\n  }\n  async exportIgnoredLints() {\n    const inner = await this.inner;\n    return inner.export_ignored_lints();\n  }\n  async importIgnoredLints(json) {\n    const inner = await this.inner;\n    inner.import_ignored_lints(json);\n  }\n  async contextHash(source, lint) {\n    const inner = await this.inner;\n    return inner.context_hash(source, lint);\n  }\n  async clearIgnoredLints() {\n    const inner = await this.inner;\n    inner.clear_ignored_lints();\n  }\n  async clearWords() {\n    const inner = await this.inner;\n    return inner.clear_words();\n  }\n  async importWords(words) {\n    const inner = await this.inner;\n    return inner.import_words(words);\n  }\n  async exportWords() {\n    const inner = await this.inner;\n    return inner.export_words();\n  }\n  async getDialect() {\n    const inner = await this.inner;\n    return inner.get_dialect();\n  }\n  async setDialect(dialect) {\n    const inner = await this.inner;\n    if (inner.get_dialect() !== dialect) {\n      inner.free();\n      this.inner = this.createInner(dialect);\n    }\n    return Promise.resolve();\n  }\n  async summarizeStats(start, end) {\n    const inner = await this.inner;\n    return inner.summarize_stats(start, end);\n  }\n  async generateStatsFile() {\n    const inner = await this.inner;\n    return inner.generate_stats_file();\n  }\n  async importStatsFile(statsFile) {\n    const inner = await this.inner;\n    return inner.import_stats_file(statsFile);\n  }\n  /**\n   * Load a Weirpack from a Blob.\n   *\n   * Returns `undefined` if tests pass and rules are imported, otherwise returns\n   * the Weirpack test failures.\n   */\n  async loadWeirpackFromBlob(blob) {\n    const bytes = new Uint8Array(await blob.arrayBuffer());\n    return this.loadWeirpackFromBytes(bytes);\n  }\n  /**\n   * Load a Weirpack from a byte array.\n   *\n   * Returns `undefined` if tests pass and rules are imported, otherwise returns\n   * the Weirpack test failures.\n   */\n  async loadWeirpackFromBytes(bytes) {\n    const inner = await this.inner;\n    const data = bytes instanceof Uint8Array ? bytes : Uint8Array.from(bytes);\n    const result = inner.import_weirpack(data);\n    return result;\n  }\n  async dispose() {\n    if (this.disposed) {\n      return;\n    }\n    this.disposed = true;\n    const inner = await this.inner;\n    inner.free();\n  }\n}\nfunction assert(condition, message) {\n  if (!condition) {\n    throw new Error("Assertion failed");\n  }\n}\nfunction isSerializedRequest(v) {\n  return typeof v === "object" && v !== null && "procName" in v && "args" in v;\n}\nclass Serializer {\n  constructor(binary) {\n    __publicField(this, "binary");\n    this.binary = binary;\n    this.binary.setup();\n  }\n  async serializeArg(arg) {\n    var _a;\n    const { Lint: Lint3, Span: Span3, Suggestion: Suggestion3 } = await this.binary.getBinaryModule();\n    if (Array.isArray(arg)) {\n      return {\n        json: JSON.stringify(await Promise.all(arg.map((a) => this.serializeArg(a)))),\n        type: "Array"\n      };\n    }\n    const argType = typeof arg;\n    switch (argType) {\n      case "string":\n      case "number":\n      case "boolean":\n      case "undefined":\n        return { json: JSON.stringify(arg), type: argType };\n      case "bigint":\n        return { json: arg.toString(), type: argType };\n    }\n    if (arg.to_json !== void 0) {\n      const json = arg.to_json();\n      let type;\n      const constructorName = (_a = arg.constructor) == null ? void 0 : _a.name;\n      if (arg instanceof Lint3 || constructorName === "Lint") {\n        type = "Lint";\n      } else if (arg instanceof Suggestion3 || constructorName === "Suggestion") {\n        type = "Suggestion";\n      } else if (arg instanceof Span3 || constructorName === "Span") {\n        type = "Span";\n      }\n      if (type === void 0) {\n        throw new Error("Unhandled case: type undefined");\n      }\n      return { json, type };\n    }\n    if (argType == "object") {\n      return {\n        json: JSON.stringify(\n          await Promise.all(\n            Object.entries(arg).map(([key, value]) => this.serializeArg([key, value]))\n          )\n        ),\n        type: "object"\n      };\n    }\n    throw new Error(`Unhandled case: ${arg}`);\n  }\n  async serialize(req) {\n    return {\n      procName: req.procName,\n      args: await Promise.all(req.args.map((arg) => this.serializeArg(arg)))\n    };\n  }\n  async deserializeArg(requestArg) {\n    const { Lint: Lint3, Span: Span3, Suggestion: Suggestion3 } = await this.binary.getBinaryModule();\n    switch (requestArg.type) {\n      case "bigint":\n        return BigInt(requestArg.json);\n      case "undefined":\n        return void 0;\n      case "boolean":\n      case "number":\n      case "string":\n        return JSON.parse(requestArg.json);\n      case "Suggestion":\n        return Suggestion3.from_json(requestArg.json);\n      case "Lint":\n        return Lint3.from_json(requestArg.json);\n      case "Span":\n        return Span3.from_json(requestArg.json);\n      case "Array": {\n        const parsed = JSON.parse(requestArg.json);\n        assert(Array.isArray(parsed));\n        return await Promise.all(parsed.map((arg) => this.deserializeArg(arg)));\n      }\n      case "object": {\n        const parsed = JSON.parse(requestArg.json);\n        return Object.fromEntries(\n          await Promise.all(parsed.map((val) => this.deserializeArg(val)))\n        );\n      }\n      default:\n        throw new Error(`Unhandled case: ${requestArg.type}`);\n    }\n  }\n  async deserialize(request) {\n    return {\n      procName: request.procName,\n      args: await Promise.all(request.args.map((arg) => this.deserializeArg(arg)))\n    };\n  }\n}\nself.postMessage("ready");\nself.onmessage = (e) => {\n  const [binaryUrl, dialect, glueFlavor] = e.data;\n  if (typeof binaryUrl !== "string") {\n    throw new TypeError(`Expected binary to be a string of url but got ${typeof binaryUrl}.`);\n  }\n  if (glueFlavor !== void 0 && glueFlavor !== "full" && glueFlavor !== "slim") {\n    throw new TypeError(`Expected glue flavor to be "full" or "slim" but got ${glueFlavor}.`);\n  }\n  const binary = SuperBinaryModule.create(binaryUrl, glueFlavor);\n  const serializer = new Serializer(binary);\n  const linter = new LocalLinter({ binary, dialect });\n  async function processRequest(v) {\n    const { procName, args } = await serializer.deserialize(v);\n    if (procName in linter) {\n      const res = await linter[procName](...args);\n      postMessage(await serializer.serializeArg(res));\n    }\n  }\n  self.onmessage = (e2) => {\n    if (isSerializedRequest(e2.data)) {\n      processRequest(e2.data);\n    }\n  };\n};\nvar __viteBrowserExternal = {};\nvar __viteBrowserExternal$1 = /* @__PURE__ */ Object.freeze({\n  __proto__: null,\n  default: __viteBrowserExternal\n});\n';
    blob = typeof self !== "undefined" && self.Blob && new Blob(["URL.revokeObjectURL(import.meta.url);", jsContent], { type: "text/javascript;charset=utf-8" });
    u8 = Uint8Array;
    u16 = Uint16Array;
    i32 = Int32Array;
    fleb = new u8([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      5,
      5,
      5,
      5,
      0,
      /* unused */
      0,
      0,
      /* impossible */
      0
    ]);
    fdeb = new u8([
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      2,
      3,
      3,
      4,
      4,
      5,
      5,
      6,
      6,
      7,
      7,
      8,
      8,
      9,
      9,
      10,
      10,
      11,
      11,
      12,
      12,
      13,
      13,
      /* unused */
      0,
      0
    ]);
    clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
    freb = function(eb, start) {
      var b = new u16(31);
      for (var i2 = 0; i2 < 31; ++i2) {
        b[i2] = start += 1 << eb[i2 - 1];
      }
      var r = new i32(b[30]);
      for (var i2 = 1; i2 < 30; ++i2) {
        for (var j = b[i2]; j < b[i2 + 1]; ++j) {
          r[j] = j - b[i2] << 5 | i2;
        }
      }
      return { b, r };
    };
    _a = freb(fleb, 2);
    fl = _a.b;
    revfl = _a.r;
    fl[28] = 258, revfl[258] = 28;
    _b = freb(fdeb, 0);
    fd = _b.b;
    revfd = _b.r;
    rev = new u16(32768);
    for (i = 0; i < 32768; ++i) {
      x = (i & 43690) >> 1 | (i & 21845) << 1;
      x = (x & 52428) >> 2 | (x & 13107) << 2;
      x = (x & 61680) >> 4 | (x & 3855) << 4;
      rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
    }
    flt = new u8(288);
    for (i = 0; i < 144; ++i)
      flt[i] = 8;
    for (i = 144; i < 256; ++i)
      flt[i] = 9;
    for (i = 256; i < 280; ++i)
      flt[i] = 7;
    for (i = 280; i < 288; ++i)
      flt[i] = 8;
    fdt = new u8(32);
    for (i = 0; i < 32; ++i)
      fdt[i] = 5;
    et = /* @__PURE__ */ new u8(0);
    td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
    tds = 0;
    try {
      td.decode(et, { stream: true });
      tds = 1;
    } catch (e) {
    }
  }
});

// engine/lint-core.js
var require_lint_core = __commonJS({
  "engine/lint-core.js"(exports2, module2) {
    "use strict";
    var { frontmatterEnd } = require_analyze();
    var KIND = {
      Spelling: ["sl-spell", "spelling"],
      Typo: ["sl-spell", "spelling"],
      Agreement: ["sl-gram", "grammar"],
      Grammar: ["sl-gram", "grammar"],
      Usage: ["sl-gram", "grammar"],
      Punctuation: ["sl-gram", "grammar"],
      BoundaryError: ["sl-gram", "grammar"],
      Capitalization: ["sl-gram", "grammar"],
      Repetition: ["sl-gram", "grammar"],
      WordOrder: ["sl-gram", "grammar"],
      Eggcorn: ["sl-gram", "grammar"],
      Malapropism: ["sl-gram", "grammar"],
      Nonstandard: ["sl-gram", "grammar"]
    };
    var SUGGEST = ["replace", "remove", "insert"];
    var STYLE = ["sl-lint", "style"];
    var LINT_LABEL = { "sl-spell": "Spelling", "sl-gram": "Grammar", "sl-lint": "Proofreading style" };
    var DEFAULT_DISABLED = ["AvoidCurses", "UseEllipsisCharacter", "Dashes", "UseTitleCase", "OxfordComma", "LongSentences", "Gotta", "Gonna", "Regionalisms", "QuantifierNeedsOf", "NoFrenchSpaces", "SplitWords", "CompoundNouns", "DisjointPrefixes"];
    async function configureLinter(linter, opts = {}) {
      await linter.setup();
      const cfg = await linter.getLintConfig();
      for (const r of opts.disable || DEFAULT_DISABLED) if (r in cfg) cfg[r] = false;
      await linter.setLintConfig(cfg);
      if (opts.words && opts.words.length) await linter.importWords(opts.words);
      return linter;
    }
    function personal(linter, words = []) {
      let list = [...words], queue = Promise.resolve();
      const serial = (fn) => {
        const next = queue.then(fn);
        queue = next.catch(() => {
        });
        return next;
      };
      const put = async () => {
        await linter.clearWords();
        if (list.length) await linter.importWords(list);
      };
      return {
        setWords: (next) => serial(async () => {
          list = [...next];
          await put();
        }),
        setDialect: (dialect) => serial(async () => {
          await linter.setDialect(dialect);
          await put();
        })
        // dialect: Harper's Dialect value
      };
    }
    function blankFrontmatter(text) {
      const end = frontmatterEnd(text);
      return end ? text.slice(0, end).replace(/[^\n]/g, " ") + text.slice(end) : text;
    }
    async function lintProse(linter, text, opts = {}) {
      const t = blankFrontmatter(text);
      const out = [];
      const byRule = await linter.organizedLints(t, { language: "markdown" });
      for (const [rule, lints] of Object.entries(byRule)) {
        for (const l of lints) {
          const [cls, category] = KIND[l.lint_kind()] || STYLE;
          const sp = l.span(), from = sp.start, to = sp.end;
          if (cls === "sl-spell" && opts.skipNames !== false && /^\p{Lu}/u.test(t.slice(from, to)) && /[a-z,;:)]\s+$/.test(t.slice(Math.max(0, from - 3), from))) continue;
          out.push({ cls, category, kind: l.lint_kind(), rule, from, to, message: l.message(), suggestions: l.suggestions().map((s) => ({ kind: SUGGEST[s.kind()] || "replace", text: s.get_replacement_text() })) });
        }
      }
      return out.sort((a, b) => a.from - b.from || a.to - b.to);
    }
    module2.exports = { configureLinter, personal, lintProse, KIND, LINT_LABEL, DEFAULT_DISABLED };
  }
});

// src/harper.js
var harper_exports = {};
__export(harper_exports, {
  HarperStore: () => HarperStore,
  VERSION: () => VERSION
});
var import_obsidian, import_lint_core, VERSION, URL_WASM, SHA256, FILE, hex, HarperStore;
var init_harper = __esm({
  "src/harper.js"() {
    import_obsidian = require("obsidian");
    init_dist();
    import_lint_core = __toESM(require_lint_core());
    VERSION = "3.0.0";
    URL_WASM = `https://cdn.jsdelivr.net/npm/harper.js@${VERSION}/dist/harper_wasm_bg.wasm`;
    SHA256 = "cb8aaa2a8618ffe770e4f1fb2a6b19f16c6c7ac7815dced8c2ff44cbfda48440";
    FILE = "harper.wasm";
    hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    HarperStore = class {
      constructor(plugin) {
        this.plugin = plugin;
        this.linter = null;
        this.loading = null;
      }
      get path() {
        return this.plugin.manifest.dir + "/" + FILE;
      }
      get adapter() {
        return this.plugin.app.vault.adapter;
      }
      installed() {
        return this.adapter.exists(this.path);
      }
      async download(onStatus = () => {
      }) {
        onStatus("Downloading\u2026");
        const res = await (0, import_obsidian.requestUrl)({ url: URL_WASM });
        const buf = res.arrayBuffer;
        if (hex(await crypto.subtle.digest("SHA-256", buf)) !== SHA256) throw new Error("The downloaded file does not match the expected checksum, so it was not saved.");
        await this.adapter.writeBinary(this.path, buf);
        this.linter = null;
        this.loading = null;
      }
      async remove() {
        this.linter = null;
        this.loading = null;
        if (await this.installed()) await this.adapter.remove(this.path);
      }
      // The configured linter, loaded once. Rejects when the module is not installed.
      load(words, dialect) {
        if (!this.loading) {
          this.loading = (async () => {
            const bytes = await this.adapter.readBinary(this.path);
            const url = URL.createObjectURL(new Blob([bytes], { type: "application/wasm" }));
            this.linter = await import_lint_core.default.configureLinter(new LocalLinter({ binary: createBinaryModuleFromUrl(url), dialect: Dialect$1[dialect] }), { words });
            this.personal = import_lint_core.default.personal(this.linter, words);
            return this.linter;
          })().catch((e) => {
            this.loading = null;
            throw e;
          });
        }
        return this.loading;
      }
      async lint(text, words, dialect) {
        return import_lint_core.default.lintProse(await this.load(words, dialect), text);
      }
      // A change made while the checker is still starting waits for it, so it isn't lost.
      async started() {
        if (this.loading) await this.loading.catch(() => {
        });
        return !!this.linter;
      }
      async setWords(words) {
        if (await this.started()) await this.personal.setWords(words);
      }
      async setDialect(name) {
        if (await this.started()) await this.personal.setDialect(Dialect$1[name]);
      }
    };
  }
});

// src/plugin.js
var { Plugin, ItemView, PluginSettingTab, Setting, Notice, MarkdownView, Modal, AbstractInputSuggest, TFolder, debounce } = require("obsidian");
var E2 = require_engine();
var { proofExtension: proofExtension2, applySuggestion: applySuggestion2, refresh: refresh2 } = (init_marks(), __toCommonJS(marks_exports));
var { Store, cleanPath, lines } = require_store();
var { HarperStore: HarperStore2 } = (init_harper(), __toCommonJS(harper_exports));
var VIEW_TYPE = "syntax-lens-panel";
var OLD_MAP_TYPE = "marginalia-map";
var CATS = [["spelling", "Spelling"], ["grammar", "Grammar"], ["style", "Editor"]];
var MAX_SUGGESTIONS = 5;
var DEFAULT_OPTS = { cats: { spelling: false, grammar: false, style: false }, resume: { spelling: true, grammar: true, style: true }, off: [], muted: [], ignored: [], dialect: "American", minRate: E2.MIN_RATE, folder: "", words: [] };
var suggestionLabel = (s) => s.kind === "remove" ? "Delete" : s.kind === "insert" ? "Insert \u201C" + s.text.trim() + "\u201D" : s.text || "Delete";
var clip = (t, n = 48) => (t.length > n ? t.slice(0, n - 1).trimEnd() + "\u2026" : t).replace(/\s+/g, " ");
var ProofView = class extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "Blue Pencil";
  }
  getIcon() {
    return "highlighter";
  }
  async onOpen() {
    this.contentEl.addClass("bp-panel");
    this.render();
  }
  render() {
    const p = this.plugin, o = p.opts, el = this.contentEl, scroll = el.scrollTop;
    el.empty();
    const res = p.current();
    const head = el.createDiv({ cls: "bp-head" });
    head.createDiv({ cls: "bp-title", text: res ? res.title : "No note open" });
    if ((o.cats.spelling || o.cats.grammar) && !p.harperInstalled) {
      const msg = el.createDiv({ cls: "bp-note-text" });
      msg.appendText("Spelling and grammar are off until you download the checker (about 20 MB, once). ");
      msg.createEl("a", { text: "Open settings", href: "#" }).onclick = (e) => {
        e.preventDefault();
        p.openSettings();
      };
    }
    const cats = el.createDiv({ cls: "bp-cats" });
    for (const [k, label] of CATS) {
      const chip = cats.createDiv({ cls: "bp-chip bp-cat" + (o.cats[k] ? " bp-chip-on" : "") });
      chip.createSpan({ cls: "bp-dot " + k });
      chip.createSpan({ text: label + (o.cats[k] && res ? " " + res.summary[k] : "") });
      chip.title = (o.cats[k] ? "Hide " : "Show ") + label.toLowerCase() + " marks";
      chip.onclick = () => p.setCat(k, !o.cats[k]);
    }
    if (!p.active()) {
      el.createEl("p", { cls: "bp-note-text", text: "Marks are off. Tap a category to turn them on." });
      return;
    }
    if (res && res.checking) el.createEl("p", { cls: "bp-note-text", text: "Starting the spelling and grammar checker\u2026" });
    if (res && o.cats.style) {
      const muted = new Set(o.muted);
      for (const [group, rows] of E2.CHECKS) {
        const have = rows.filter(([cls]) => res.counts[cls]);
        if (!have.length) continue;
        const g = el.createDiv({ cls: "bp-group" });
        g.createDiv({ cls: "bp-group-name", text: group });
        const row = g.createDiv({ cls: "bp-checks" });
        for (const [cls, name, help] of have) {
          const chip = row.createDiv({ cls: "bp-chip" + (muted.has(cls) ? "" : " bp-chip-on") });
          chip.createSpan({ text: name + " " + res.counts[cls] });
          chip.title = help + (muted.has(cls) ? " (hidden for now)" : "");
          chip.onclick = () => p.toggleMuted(cls);
        }
      }
    }
    const list = el.createDiv({ cls: "bp-list" });
    if (!res || !res.items.length) list.createEl("p", { cls: "bp-note-text", text: res ? "Nothing to show in this note." : "Open a note to see its marks." });
    else for (const item of res.items) this.row(list, item, res.cm);
    el.scrollTop = scroll;
  }
  row(list, item, cm) {
    const p = this.plugin, r = list.createDiv({ cls: "bp-row" });
    const top = r.createDiv({ cls: "bp-row-top" });
    top.createSpan({ cls: "bp-dot " + item.cat });
    top.createSpan({ cls: "bp-row-label", text: item.label.split(" (")[0] }).title = item.label;
    top.createSpan({ cls: "bp-row-text", text: "\u201C" + clip(item.text) + "\u201D" });
    top.onclick = () => p.reveal(cm, item);
    r.createDiv({ cls: "bp-row-msg", text: item.message });
    p.actions(r.createDiv({ cls: "bp-actions" }), cm, item, () => {
    });
  }
};
var BluePencil = class extends Plugin {
  async onload() {
    const saved = await this.loadData() || {};
    this.opts = Object.assign({}, DEFAULT_OPTS, saved, { cats: Object.assign({}, DEFAULT_OPTS.cats, saved.cats), resume: Object.assign({}, DEFAULT_OPTS.resume, saved.resume) });
    for (const k of ["off", "muted", "ignored", "words"]) if (!Array.isArray(this.opts[k])) this.opts[k] = [];
    for (const k of ["colors", "tab", "hidden", "mapOpened", "mode", "modeVersion", "on", "folders"]) delete this.opts[k];
    if ("on" in saved) {
      if (saved.on !== true) for (const k of Object.keys(this.opts.cats)) this.opts.cats[k] = false;
      await this.save();
    }
    this.results = /* @__PURE__ */ new WeakMap();
    this.harper = new HarperStore2(this);
    this.harperInstalled = await this.harper.installed().catch(() => false);
    this.store = new Store(this.app.vault.adapter, this.opts, () => this.save());
    try {
      await this.store.migrate();
      await this.store.load();
    } catch (e) {
      this.logError("shared files", e);
      new Notice("Blue Pencil: " + (e && e.message || e));
    }
    const changed = (f, oldPath) => {
      if (this.store.owns(f.path) || this.store.owns(oldPath)) this.queueReload();
    };
    this.queueReload = debounce(() => this.reload(), 300, true);
    this.app.workspace.onLayoutReady(() => {
      for (const ev of ["create", "modify", "delete", "rename"]) this.registerEvent(this.app.vault.on(ev, changed));
    });
    this.registerEditorExtension(proofExtension2({
      config: () => ({ on: this.active(), cats: this.opts.cats, off: this.opts.off, muted: this.opts.muted, ignored: this.opts.ignored, minRate: this.opts.minRate }),
      linter: () => this.harperInstalled ? (text) => this.harper.lint(text, this.store.words, this.opts.dialect) : null,
      onResult: (view, result) => this.onMarks(view, result),
      onTap: (view, item, rect) => this.showCard(view, item, rect),
      onError: (where, e) => this.logError(where, e)
    }).extension);
    this.registerView(VIEW_TYPE, (leaf) => new ProofView(leaf, this));
    this.addSettingTab(new BluePencilSettings(this.app, this));
    this.addRibbonIcon("highlighter", "Blue Pencil: marks on or off", () => this.toggleAll(true));
    this.addCommand({ id: "toggle-marks", name: "Turn marks on or off", callback: () => this.toggleAll(true) });
    this.addCommand({ id: "open-panel", name: "Open the Proof panel", callback: () => this.openPanel() });
    this.queuePanel = debounce(() => this.renderPanels(), 200, true);
    this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf) => {
      if (leaf && leaf.view instanceof MarkdownView) this.md = leaf.view;
      this.hideCard();
      this.queuePanel();
    }));
    this.registerDomEvent(document, "mousedown", (e) => {
      if (this.card && !this.card.contains(e.target)) this.hideCard();
    });
    this.registerDomEvent(document, "keydown", (e) => {
      if (e.key === "Escape") this.hideCard();
    });
    this.registerDomEvent(window, "error", (ev) => {
      if (String(ev.error && ev.error.stack || "").includes("marginalia")) this.logError("window error", ev.error);
    });
    this.registerDomEvent(window, "unhandledrejection", (ev) => {
      if (String(ev.reason && ev.reason.stack || "").includes("marginalia")) this.logError("unhandled rejection", ev.reason);
    });
    this.app.workspace.onLayoutReady(() => {
      this.md = this.app.workspace.getActiveViewOfType(MarkdownView) || null;
      try {
        this.app.workspace.detachLeavesOfType(OLD_MAP_TYPE);
      } catch (e) {
        this.logError("old map cleanup", e);
      }
      this.trace("layout ready: panel leaves " + this.app.workspace.getLeavesOfType(VIEW_TYPE).length);
    });
    this.app.vault.adapter.stat(this.manifest.dir + "/error.log").then((st) => {
      if (st && st.size > 5e4) return this.app.vault.adapter.write(this.manifest.dir + "/error.log", "");
    }).catch(() => {
    }).finally(() => this.trace("loaded"));
  }
  onunload() {
    this.hideCard();
    if (this.queuePanel && this.queuePanel.cancel) this.queuePanel.cancel();
  }
  // Errors go to console and to error.log in the plugin folder, so they can be read without devtools.
  logError(where, e) {
    console.error("Blue Pencil", where, e);
    this.app.vault.adapter.append(this.manifest.dir + "/error.log", `${(/* @__PURE__ */ new Date()).toISOString()} ${where}: ${e && e.stack || e}
`).catch(() => {
    });
  }
  trace(msg) {
    this.app.vault.adapter.append(this.manifest.dir + "/error.log", `${(/* @__PURE__ */ new Date()).toISOString()} ${msg}
`).catch(() => {
    });
  }
  save() {
    return this.saveData(this.opts);
  }
  // ----- what cm/marks.js asks of us -----
  onMarks(view, result) {
    this.results.set(view, { ...result, cm: view });
    if (this.md && this.md.editor && this.md.editor.cm === view) this.queuePanel();
  }
  // The active note's marks, with its title.
  current() {
    const md = this.md;
    if (!md || !md.editor || !md.file) return null;
    const r = this.results.get(md.editor.cm);
    return { items: [], counts: {}, summary: { spelling: 0, grammar: 0, style: 0 }, ...r, cm: md.editor.cm, title: md.file.basename };
  }
  repaint() {
    this.app.workspace.iterateAllLeaves((l) => {
      const cm = l.view && l.view.editor && l.view.editor.cm;
      if (cm) cm.dispatch({ effects: refresh2.of(null) });
    });
  }
  renderPanels() {
    for (const l of this.app.workspace.getLeavesOfType(VIEW_TYPE)) if (l.view.render) l.view.render();
  }
  // ----- settings the panel and the settings tab share -----
  // Marks run while at least one category is on; with all three off the engine does nothing.
  active() {
    return Object.values(this.opts.cats).some(Boolean);
  }
  // The ribbon and the command: switch every category off (remembering which were on), or back on.
  async toggleAll(openPanel = false) {
    const o = this.opts;
    if (this.active()) {
      o.resume = { ...o.cats };
      for (const k of Object.keys(o.cats)) o.cats[k] = false;
    } else {
      o.cats = { ...o.resume };
      if (!this.active()) for (const k of Object.keys(o.cats)) o.cats[k] = true;
    }
    await this.save();
    this.repaint();
    if (this.active() && openPanel) await this.openPanel();
    this.renderPanels();
  }
  async setCat(k, v) {
    this.opts.cats[k] = v;
    await this.save();
    this.repaint();
    this.renderPanels();
  }
  async toggleMuted(cls) {
    const m = new Set(this.opts.muted);
    if (m.has(cls)) m.delete(cls);
    else m.add(cls);
    this.opts.muted = [...m];
    await this.save();
    this.repaint();
  }
  async ignore(item) {
    await this.attempt("could not dismiss the mark", () => this.store.ignore(item.cat === "style" ? item.cls : item.rule + "|" + item.text));
    this.repaint();
  }
  async clearIgnored() {
    await this.attempt("could not clear the dismissed marks", () => this.store.clearIgnored());
    this.repaint();
  }
  async setShared(key, value) {
    if (!await this.attempt("could not save the setting", () => this.store.set(key, value))) return;
    if (key === "dialect") await this.harper.setDialect(value);
    this.repaint();
  }
  // Runs a change to the writer's data, saying so when it fails.
  async attempt(what, fn) {
    try {
      await fn();
      return true;
    } catch (e) {
      this.logError(what, e);
      new Notice(`Blue Pencil: ${what}. ${e && e.message || ""}`);
      return false;
    }
  }
  openSettings() {
    try {
      this.app.setting.open();
      this.app.setting.openTabById(this.manifest.id);
    } catch (e) {
      new Notice("Blue Pencil: open Settings, then Blue Pencil Marginalia.");
    }
  }
  async openPanel() {
    const ws = this.app.workspace;
    this.md = ws.getActiveViewOfType(MarkdownView) || this.md;
    let leaf = ws.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      leaf = ws.getRightLeaf(false);
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    ws.revealLeaf(leaf);
    this.renderPanels();
  }
  // ----- the word list and shared settings (src/store.js) -----
  async reload() {
    await this.attempt("could not read the Blue Pencil folder", () => this.store.load());
    await this.harper.setWords(this.store.words);
    await this.harper.setDialect(this.opts.dialect);
    this.repaint();
    this.renderPanels();
  }
  async addWord(word) {
    if (await this.attempt("could not save the word", () => this.store.addWord(word))) await this.reload();
  }
  async setFolder(path) {
    let moved = false;
    await this.attempt("could not use that folder", async () => {
      moved = await this.store.setFolder(path);
    });
    if (!moved) return false;
    await this.reload();
    new Notice(this.store.folder ? `Blue Pencil: using ${this.store.folder}, ${this.store.words.length} words.` : "Blue Pencil: keeping everything inside the plugin.");
    return true;
  }
  // ----- acting on a mark (shared by the card and the panel rows) -----
  actions(box, cm, item, done) {
    for (const s of item.suggestions.slice(0, MAX_SUGGESTIONS)) {
      const b = box.createEl("button", { cls: "bp-btn bp-suggest", text: suggestionLabel(s) });
      b.onclick = () => {
        if (!applySuggestion2(cm, item, s)) new Notice("Blue Pencil: that text has changed since, so nothing was touched.");
        done();
      };
    }
    if (item.cat === "spelling") box.createEl("button", { cls: "bp-btn", text: "Add to dictionary" }).onclick = () => {
      this.addWord(item.text);
      done();
    };
    if (item.cat !== "style" || !item.suggestions.length) box.createEl("button", { cls: "bp-btn", text: "Ignore" }).onclick = () => {
      this.ignore(item);
      done();
    };
  }
  reveal(cm, item) {
    const md = this.md;
    if (!md || !md.editor || md.editor.cm !== cm) return;
    const from = md.editor.offsetToPos(item.from), to = md.editor.offsetToPos(item.to);
    this.app.workspace.setActiveLeaf(md.leaf, { focus: true });
    md.editor.setSelection(from, to);
    md.editor.scrollIntoView({ from, to }, true);
  }
  showCard(cm, item, rect) {
    this.hideCard();
    const card = document.body.createDiv({ cls: "bp-card" });
    card.createDiv({ cls: "bp-card-label" }).append(Object.assign(document.createElement("span"), { className: "bp-dot " + item.cat }), item.label);
    card.createDiv({ cls: "bp-card-msg", text: item.message });
    this.actions(card.createDiv({ cls: "bp-actions" }), cm, item, () => this.hideCard());
    const w = card.offsetWidth, h = card.offsetHeight;
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - w - 8));
    const below = rect.bottom + 6 + h <= window.innerHeight;
    card.style.left = left + "px";
    card.style.top = (below ? rect.bottom + 6 : Math.max(8, rect.top - h - 6)) + "px";
    this.card = card;
  }
  hideCard() {
    if (this.card) {
      this.card.remove();
      this.card = null;
    }
  }
};
var FolderSuggest = class extends AbstractInputSuggest {
  constructor(app, inputEl, pick) {
    super(app, inputEl);
    this.pick = pick;
  }
  getSuggestions(query) {
    const q = cleanPath(query).toLowerCase();
    return this.app.vault.getAllLoadedFiles().filter((f) => f instanceof TFolder).map((f) => cleanPath(f.path)).filter((path) => path && path.toLowerCase().includes(q)).slice(0, 50);
  }
  renderSuggestion(path, el) {
    el.setText(path);
  }
  selectSuggestion(path) {
    this.pick(path);
    this.close();
  }
};
var WordsModal = class extends Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.words = [...plugin.store.words];
  }
  onOpen() {
    const store = this.plugin.store;
    this.titleEl.setText("Dictionary words");
    this.contentEl.createEl("p", { cls: "setting-item-description", text: "One word per line. Saved to " + (store.folder ? store.path("words") : "the plugin") + "." });
    const box = this.contentEl.createEl("textarea", { cls: "bp-words" });
    box.value = this.words.join("\n");
    new Setting(this.contentEl).addButton((b) => b.setButtonText("Cancel").onClick(() => this.close())).addButton((b) => b.setButtonText("Save").setCta().onClick(async () => {
      const saved = await this.plugin.attempt("could not save the words", async () => {
        await store.load();
        const added = store.words.filter((w) => !this.words.includes(w));
        await store.writeWords([...lines(box.value), ...added]);
      });
      if (!saved) return;
      await this.plugin.reload();
      this.close();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var BluePencilSettings = class extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const p = this.plugin, o = p.opts, el = this.containerEl;
    el.empty();
    el.createEl("p", { cls: "setting-item-description", text: "Marks show in the editor while any category below is on. Nothing is ever changed unless you tap a suggestion." });
    for (const [k, label, desc] of [["spelling", "Spelling (red)", "Misspelled words."], ["grammar", "Grammar (green)", "Grammar and usage."], ["style", "Editor (blue)", "Rhythm, flow, structure, wording, dialogue and detail, shown for patterns that pass the threshold below."]]) {
      new Setting(el).setName(label).setDesc(desc).addToggle((t) => t.setValue(o.cats[k]).onChange((v) => p.setCat(k, v)));
    }
    new Setting(el).setName("Editor mark threshold").setDesc("A pattern needs 3 or more hits and at least this many per 1,000 words. Higher means fewer blue marks; it matters most in longer notes.").addSlider((s) => s.setLimits(0, 20, 1).setValue(o.minRate).setDynamicTooltip().onChange((v) => p.setShared("minRate", v)));
    new Setting(el).setName("Spelling and grammar").setHeading();
    const status = new Setting(el).setName("Checker").setDesc("Checking\u2026");
    const refreshStatus = async () => {
      p.harperInstalled = await p.harper.installed().catch(() => false);
      status.setDesc(p.harperInstalled ? "Installed. Runs offline on your device." : "Not installed. Spelling and grammar need a one-time download of Harper (about 20 MB, from cdn.jsdelivr.net). This is the only time Blue Pencil uses the network, and only when you press the button.");
    };
    status.addButton((b) => {
      const sync = async () => {
        await refreshStatus();
        b.setButtonText(p.harperInstalled ? "Remove" : "Download (20 MB)");
        b.setDisabled(false);
      };
      b.onClick(async () => {
        b.setDisabled(true);
        try {
          if (p.harperInstalled) await p.harper.remove();
          else await p.harper.download((m) => b.setButtonText(m));
        } catch (e) {
          p.logError("harper", e);
          new Notice("Blue Pencil: " + (e && e.message || e));
        }
        await sync();
        p.repaint();
        p.renderPanels();
      });
      sync();
    });
    new Setting(el).setName("Spelling").setDesc("Which spelling rules apply.").addDropdown((d) => {
      for (const n of ["American", "Canadian", "British", "Australian"]) d.addOption(n, n);
      d.setValue(o.dialect).onChange((v) => p.setShared("dialect", v));
    });
    new Setting(el).setName("Words and shared settings").setHeading();
    let input;
    const commit = async () => {
      if (await p.setFolder(input.getValue())) this.display();
      else input.setValue(o.folder);
    };
    new Setting(el).setName("Blue Pencil folder").setDesc("A folder in your vault for your word list (dictionary.txt), dismissed marks (ignored.txt) and the spelling and threshold settings (settings.json), so they sync and other tools can use them. Leave blank to keep them inside this plugin.").addText((t) => {
      input = t;
      t.setPlaceholder("folder/in/vault").setValue(o.folder);
      t.inputEl.addEventListener("blur", () => {
        if (cleanPath(t.getValue()) !== p.store.folder) commit();
      });
      t.inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") t.inputEl.blur();
      });
      new FolderSuggest(this.app, t.inputEl, (path) => {
        t.setValue(path);
        commit();
      });
    });
    new Setting(el).setName("Dictionary words").setDesc("Add or remove words.").addButton((b) => b.setButtonText("Edit words").onClick(() => new WordsModal(this.app, p).open()));
    new Setting(el).setName("Ignored marks").setDesc(`${o.ignored.length} dismissed.`).addButton((b) => b.setButtonText("Clear").setDisabled(!o.ignored.length).onClick(async () => {
      await p.clearIgnored();
      this.display();
    }));
  }
};
module.exports = BluePencil;
module.exports.ProofView = ProofView;
