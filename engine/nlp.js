"use strict";
// compromise (MIT, vendored in ../vendor) does the part-of-speech tagging. Offline, no network.
const nlp = require("../vendor/compromise.js");
module.exports = nlp.default || nlp;
