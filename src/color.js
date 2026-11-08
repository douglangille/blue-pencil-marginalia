"use strict";
// ---------- color fitting: keep every mark readable on the editor background ----------
const toRgb = (h) => [1, 3, 5].map((i) => parseInt(h.replace("#", "").slice(i - 1, i + 1), 16) / 255);
const lumOf = (rgb) => { const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]); };
const contrastOf = (a, b) => { const x = lumOf(toRgb(a)), y = lumOf(toRgb(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
function toHsl([r, g, b]) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const sat = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, sat, l];
}
function fromHsl(h, sat, l) {
  const c = (1 - Math.abs(2 * l - 1)) * sat, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + [r + m, g + m, b + m].map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");
}
// Nudge a color's lightness, keeping its hue, until it reads at 4.5:1 or better on the background.
function fitColor(hex, bg, min = 4.5) {
  const [h, sat, l0] = toHsl(toRgb(hex));
  const darkBg = lumOf(toRgb(bg)) < 0.4;
  let l = l0, out = hex;
  for (let i = 0; i < 40 && contrastOf(out, bg) < min; i++) {
    l = darkBg ? Math.min(0.92, l + 0.02) : Math.max(0.08, l - 0.02);
    out = fromHsl(h, sat, l);
  }
  return out;
}


module.exports = { toRgb, lumOf, contrastOf, toHsl, fromHsl, fitColor };
