'use strict';
/**
 * src/kit.js
 * Pecas reutilizaveis: animacao de entrada (pop), texto com pop, balao de fala.
 * Nunca usa scale(0).
 */
const F = require('./flat');
const { C } = F;

function pop(t0, lt, dur = 0.3) {
  return lt < t0 ? 0 : Math.max(0.01, F.easeOutBack((lt - t0) / dur));
}
function popText(ctx, str, x, y, t0, lt, o = {}) {
  const a = pop(t0, lt);
  if (a <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(a, a);
  F.text(ctx, str, 0, 0, o);
  ctx.restore();
}
// Balao de fala com rabinho para baixo
function speech(ctx, cx, cy, w, h, lines, t0, lt, fills, size = 70) {
  if (lt < t0) return;
  const a = pop(t0, lt);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(a, a);
  F.rrect(ctx, -w / 2, -h / 2, w, h, 44, '#ffffff', C.ink, 8);
  F.poly(ctx, [[-40, h / 2 - 4], [30, h / 2 - 4], [-10, h / 2 + 60]], '#ffffff', C.ink, 8);
  F.rrect(ctx, -44, h / 2 - 12, 80, 14, 4, '#ffffff');
  const lh = size * 1.1;
  lines.forEach((ln, i) => F.text(ctx, ln, 0, (i - (lines.length - 1) / 2) * lh + 4, { size, fill: (fills && fills[i]) || C.ink }));
  ctx.restore();
}

module.exports = { pop, popText, speech };
