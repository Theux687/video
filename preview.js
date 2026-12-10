'use strict';
/**
 * preview.js — folha de previa (18 quadros) SEM gastar creditos do ElevenLabs.
 *   node preview.js sweetboy  ->  .preview_<ep>.png
 * Usa tempos estimados (16 caracteres/s) e confere se todos os cues existem.
 */
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');
const F = require('./src/flat');
const { renderFrame, useEpisode, FPS } = require('./src/frames');
const { buildTiming } = require('./src/timing');
const EPS = require('./src/episodes');

const EP = process.argv[2];
if (!EPS[EP]) { console.error(`Episodio "${EP}" nao existe.`); process.exit(1); }
const { scenes } = require(EPS[EP].script);
F.ensureFonts();
useEpisode(EP);

const plan = [];
let cum = 0;
for (const sc of scenes) {
  const d = sc.narration.length / 16;
  const tm = buildTiming(sc.narration, d, null);
  const start = Math.round(cum * FPS);
  cum += d + 0.45;
  plan.push({ id: sc.id, start, end: Math.round(cum * FPS), words: tm.words, chunks: tm.chunks });
}
const tw = 270, th = 480, picks = [];
for (const p of plan) { const n = p.end - p.start; picks.push(p.start + Math.round(n * 0.45), p.start + Math.round(n * 0.92)); }
const cols = Math.ceil(picks.length / 2);
const sheet = createCanvas(tw * cols, th * 2);
const sctx = sheet.getContext('2d');
const cv = createCanvas(F.W, F.H);
const ctx = cv.getContext('2d');
const missing = [];
picks.forEach((g, i) => { renderFrame(ctx, plan, g, missing); sctx.drawImage(cv, (i % cols) * tw, Math.floor(i / cols) * th, tw, th); });
const out = path.join(__dirname, `.preview_${EP}.png`);
fs.writeFileSync(out, sheet.toBuffer('image/png'));
const chars = scenes.reduce((a, c) => a + c.narration.length, 0);
console.log(`${EP}: cues faltando: ${missing.length ? [...new Set(missing)].join(', ') : 'nenhum'} | ${chars} caracteres | ~${cum.toFixed(0)}s | ${out}`);
