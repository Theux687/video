'use strict';
/**
 * src/worker.js
 * Processo filho persistente: recebe 'init' (plano) e varios 'job' ([first,last)),
 * renderizando cada quadro em PNG. O pai distribui os lotes dinamicamente.
 * Mensagens -> pai: { type: 'progress', n } | { type: 'done' } | { type: 'error', message }
 */
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');
const F = require('./flat');
const { renderFrame, useEpisode } = require('./frames');

let cfg = null;
let canvas = null;
let ctx = null;

process.on('message', (msg) => {
  try {
    if (msg.type === 'init') {
      cfg = msg;
      useEpisode(cfg.episode);
      F.ensureFonts();
      canvas = createCanvas(F.W, F.H);
      ctx = canvas.getContext('2d');
      return;
    }
    if (msg.type === 'exit') {
      process.exit(0);
    }
    if (msg.type === 'job') {
      let pend = 0;
      for (let g = msg.first; g < msg.last; g++) {
        const file = path.join(cfg.framesDir, `f_${String(g + 1).padStart(5, '0')}.png`);
        const pronto = cfg.resume && fs.existsSync(file) && fs.statSync(file).size > 3000;
        if (!pronto) {
          // save/restore garante que nenhum clip/transform/alpha vaze de um quadro para o proximo
          ctx.save();
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          try { renderFrame(ctx, cfg.plan, g); } finally { ctx.restore(); }
          fs.writeFileSync(file, canvas.toBuffer('image/png', { compressionLevel: 2 }));
        }
        pend++;
        if (pend >= 30) { process.send({ type: 'progress', n: pend }); pend = 0; }
      }
      if (pend) process.send({ type: 'progress', n: pend });
      process.send({ type: 'done' });
    }
  } catch (e) {
    process.send({ type: 'error', message: e && e.stack ? e.stack : String(e) });
    setImmediate(() => process.exit(1));
  }
});
