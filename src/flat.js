'use strict';
/**
 * src/flat.js
 * Primitivas de desenho (1080x1920): formas, texto, legenda, paineis, ceu,
 * nuvens, estrelas e coracao. Tudo desenhado por codigo (node-canvas).
 */
const fs = require('fs');
const { registerFont } = require('canvas');

const W = 1080;
const H = 1920;
const CAP_Y = 1400; // centro da legenda (acima da area coberta pela UI do TikTok)

// --- Fontes -----------------------------------------------------------------
let fontsReady = false;
function ensureFonts() {
  if (fontsReady) return;
  const reg = (file, family) => {
    if (fs.existsSync(file)) {
      try { registerFont(file, { family }); } catch (_) { /* usa fallback */ }
    }
  };
  reg('C:/Windows/Fonts/impact.ttf', 'VideoImpact');
  reg('C:/Windows/Fonts/arialbd.ttf', 'VideoBold');
  fontsReady = true;
}
const F_IMPACT = 'VideoImpact, Impact, sans-serif';
const F_BOLD = 'VideoBold, Arial, sans-serif';

// --- Paleta -----------------------------------------------------------------
const C = {
  ink: '#16161c',
  paper: '#eceef3',
  grayLine: '#d3d6de',
  orange: '#f2a63b',
  red: '#d9573b',
  blue: '#7fb0e0',
  navy: '#1c2547',
  brown: '#7a5636',
  earth: '#9a6b45',
  olive: '#6b7a4a',
};

// --- Matematica -------------------------------------------------------------
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeIn = (t) => Math.pow(clamp(t, 0, 1), 2.2);
const easeInOut = (t) => {
  t = clamp(t, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
// overshoot (efeito "pop")
const easeOutBack = (t) => {
  t = clamp(t, 0, 1);
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
// ruido deterministico 0..1
const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// --- Formas -----------------------------------------------------------------
function rrPath(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function rrect(ctx, x, y, w, h, r, fill, stroke, lw) {
  rrPath(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw || 5; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); }
}
function circle(ctx, x, y, r, fill, stroke, lw) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw || 5; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function line(ctx, x1, y1, x2, y2, color, lw) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = lw || 5;
  ctx.strokeStyle = color || C.ink;
  ctx.lineCap = 'round';
  ctx.stroke();
}
function poly(ctx, pts, fill, stroke, lw) {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw || 5; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); }
}

// --- Texto ------------------------------------------------------------------
function text(ctx, str, x, y, o = {}) {
  const { size = 60, fill = C.ink, stroke = null, lw = 10, align = 'center', font = F_IMPACT } = o;
  ctx.save();
  ctx.font = `${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.strokeText(str, x, y); }
  ctx.fillStyle = fill;
  ctx.fillText(str, x, y);
  ctx.restore();
}
function wrapLines(ctx, str, maxWidth) {
  const words = String(str).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && cur) { lines.push(cur); cur = w; } else { cur = test; }
  }
  if (cur) lines.push(cur);
  return lines;
}
// Legenda padrao: 2-4 palavras, branca com contorno preto, "pop" ao entrar.
function captionChunk(ctx, str, age) {
  const size = 98;
  ctx.save();
  ctx.font = `${size}px ${F_IMPACT}`;
  const up = String(str).toUpperCase();
  const lines = wrapLines(ctx, up, W - 130);
  const lh = size * 1.06;
  const pop = 1 + 0.16 * Math.max(0, 1 - age / 0.11);
  ctx.translate(W / 2, CAP_Y);
  ctx.scale(pop, pop);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  lines.forEach((ln, i) => {
    const y = (i - (lines.length - 1) / 2) * lh;
    ctx.lineWidth = 20;
    ctx.strokeStyle = '#000';
    ctx.strokeText(ln, 0, y);
    ctx.fillStyle = '#fff';
    ctx.fillText(ln, 0, y);
  });
  ctx.restore();
}
// Caixa de titulo colorida (1+ linhas)
function panel(ctx, lines, cx, cy, o = {}) {
  const { size = 96, fill = C.orange, color = C.ink, alpha = 1, scale = 1, padX = 46, padY = 26 } = o;
  // escala <= 0 deixa a matriz do canvas invalida (erro permanente no cairo): ignora
  if (!(scale > 0.01) || !(alpha > 0)) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.font = `${size}px ${F_IMPACT}`;
  let wMax = 0;
  for (const l of lines) wMax = Math.max(wMax, ctx.measureText(l).width);
  const lh = size * 1.1;
  const w = wMax + padX * 2;
  const h = lines.length * lh + padY * 2;
  rrect(ctx, -w / 2, -h / 2, w, h, 24, fill, C.ink, 6);
  lines.forEach((l, i) => text(ctx, l, 0, (i - (lines.length - 1) / 2) * lh + 3, { size, fill: color }));
  ctx.restore();
}

// --- Cenario ----------------------------------------------------------------
function skyGradient(ctx, top, bottom, y0 = 0, y1 = H) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, y0, W, y1 - y0);
}
function cloud(ctx, x, y, s, alpha = 1, color = '#ffffff') {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 46 * s, 0, Math.PI * 2);
  ctx.arc(x + 54 * s, y - 22 * s, 58 * s, 0, Math.PI * 2);
  ctx.arc(x + 118 * s, y, 48 * s, 0, Math.PI * 2);
  ctx.rect(x, y, 118 * s, 48 * s);
  ctx.fill();
  ctx.restore();
}
function stars(ctx, n, seed, t, maxY) {
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = hash(i + seed) * W;
    const y = hash(i * 3 + seed + 9) * maxY;
    const r = 1.5 + hash(i + seed + 5) * 2.4;
    const a = 0.55 + 0.45 * Math.sin(t * 2 + i);
    ctx.fillStyle = `rgba(255,255,255,${(0.35 + a * 0.6).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
function heart(ctx, x, y, size, fill, stroke, lw) {
  ctx.save();
  ctx.translate(x, y);
  const k = size / 110;
  ctx.scale(k, k);
  ctx.beginPath();
  ctx.moveTo(0, 46);
  ctx.bezierCurveTo(-96, -16, -58, -86, 0, -34);
  ctx.bezierCurveTo(58, -86, 96, -16, 0, 46);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = (lw || 6) / k; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); }
  ctx.restore();
}

module.exports = {
  W, H, CAP_Y, C, F_IMPACT, F_BOLD,
  ensureFonts,
  clamp, lerp, easeOut, easeIn, easeInOut, easeOutBack, hash,
  rrPath, rrect, circle, line, poly,
  text, wrapLines, captionChunk, panel,
  skyGradient, cloud, stars, heart,
};
