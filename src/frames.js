'use strict';
/**
 * src/frames.js
 * Desenha UM quadro (indice global g) a partir do plano de cenas.
 * Compartilhado pelo render principal e pelos workers paralelos.
 *
 * plan[i] = { id, start, end, words:[{n,t0,t1}], chunks:[{text,t0,t1}] }
 *           (start/end em quadros; end exclusivo)
 */
const F = require('./flat');
const EPISODES = require('./episodes');
const { norm } = require('./timing');

const FPS = 30;
let SCENES = null;
let CAPTION = null;

function useEpisode(ep) {
  const cfg = EPISODES[String(ep)];
  if (!cfg) throw new Error(`Episodio "${ep}" nao existe em src/episodes.js`);
  const mod = require(cfg.scenes);
  SCENES = mod.render;
  CAPTION = typeof mod.caption === 'function' ? mod.caption : null; // legenda propria (opcional)
}

function makeCue(words, dur, missing) {
  return (q, nth = 0) => {
    const n = norm(q);
    let k = 0;
    for (const w of words) {
      if (w.n === n) {
        if (k === nth) return w.t0;
        k++;
      }
    }
    if (missing) missing.push(q);
    return dur * 0.5;
  };
}

function renderFrame(ctx, plan, g, missing) {
  if (!SCENES) throw new Error('Chame useEpisode(ep) antes de renderFrame.');
  // ctx.scale(0, 0) (ex.: animacao pop() no instante 0) deixa o canvas travado: todos os quadros seguintes saem iguais.
  // Este reparo evita escala zero em qualquer cena.
  if (!ctx.__scaleGuard) {
    const orig = ctx.scale.bind(ctx);
    const safe = (v) => (Math.abs(v) < 0.001 ? 0.001 : v);
    ctx.scale = (x, y) => orig(safe(x), safe(y));
    ctx.__scaleGuard = true;
  }
  let i = 0;
  while (i < plan.length - 1 && g >= plan[i].end) i++;
  const sc = plan[i];
  const lt = (g - sc.start) / FPS;
  const dur = (sc.end - sc.start) / FPS;

  // fundo solido SEMPRE (evita transparencia no PNG)
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, F.W, F.H);

  ctx.__cue = makeCue(sc.words, dur, missing);
  const fn = SCENES[sc.id];
  if (typeof fn !== 'function') throw new Error(`Cena "${sc.id}" sem renderer`);
  fn(ctx, lt, dur, F);

  // legenda (2-4 palavras)
  const ch = sc.chunks.find((c) => lt >= c.t0 && lt < c.t1);
  if (ch) (CAPTION || F.captionChunk)(ctx, ch.text, lt - ch.t0);

  // fade-in no 1o quadro do video, fade-out no final do ultimo
  if (i === 0 && lt < 0.5) {
    ctx.fillStyle = `rgba(0,0,0,${(1 - lt / 0.5).toFixed(3)})`;
    ctx.fillRect(0, 0, F.W, F.H);
  }
  if (i === plan.length - 1 && lt > dur - 0.8) {
    ctx.fillStyle = `rgba(0,0,0,${F.clamp((lt - (dur - 0.8)) / 0.8, 0, 1).toFixed(3)})`;
    ctx.fillRect(0, 0, F.W, F.H);
  }
}

module.exports = { FPS, useEpisode, renderFrame, makeCue };
