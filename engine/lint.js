"use strict";
// Node entry for spelling and grammar: loads Harper (ESM only, so a dynamic import) and its WebAssembly module from disk. Optional: the style analysis never needs it.
const core = require("./lint-core");

async function createLinter(opts = {}) {
  const { LocalLinter, Dialect } = await import("harper.js");
  const { binary } = await import("harper.js/binary");
  return core.configureLinter(new LocalLinter({ binary, dialect: Dialect[opts.dialect || "American"] }), opts);
}

module.exports = { ...core, createLinter };
