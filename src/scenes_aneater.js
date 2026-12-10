'use strict';
/**
 * src/scenes_aneater.js
 * "An Eater" (Matt Martians) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_aneater');
const {
  INK, YEL, headY,
  nightCity, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'An Eater';
const ARTIST = 'MATT MARTIANS';

function steam(ctx, x, y, lt) {
  for (let k = 0; k < 2; k++) {
    const ph = (lt * 0.7 + k * 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
    F.line(ctx, x - 8 + k * 16 + Math.sin(lt * 3 + k) * 5, y - ph * 50, x - 8 + k * 16 + Math.sin(lt * 3 + k + 1) * 5, y - 20 - ph * 50, '#ffffff', 6);
    ctx.restore();
  }
}
function bowl(lt) {
  return (ctx, hx, hy) => {
    F.rrect(ctx, hx - 38, hy - 34, 76, 46, 16, '#fdf6ec', INK, 5);
    F.rrect(ctx, hx - 30, hy - 40, 60, 14, 6, '#f2b632', INK, 4);
    steam(ctx, hx, hy - 50, lt);
  };
}
function cup(lt) {
  return (ctx, hx, hy) => {
    F.rrect(ctx, hx - 26, hy - 40, 52, 50, 10, '#ffffff', INK, 5);
    ctx.beginPath(); ctx.arc(hx + 28, hy - 16, 13, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    steam(ctx, hx, hy - 50, lt);
  };
}
function candle(ctx, x, y, lt) {
  F.rrect(ctx, x - 18, y - 70, 36, 90, 8, '#fdf6ec', INK, 5);
  const fl = 1 + Math.sin(lt * 9) * 0.1;
  ctx.save(); ctx.translate(x, y - 90); ctx.scale(fl, fl);
  ctx.beginPath(); ctx.ellipse(0, 0, 12, 22, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffd24a'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.18; F.circle(ctx, x, y - 90, 90, '#ffd24a'); ctx.restore();
}
function tears(ctx, lt, t0, xs) {
  if (lt < t0) return;
  xs.forEach((x, i) => {
    const ph = ((lt - t0) * 0.9 + i * 0.5) % 1;
    F.circle(ctx, x, headY + 100 + ph * 90, 8, '#7fc4ff', INK, 3);
  });
}

const render = {
  gancho(ctx, lt) {
    const tC = ctx.__cue('cuidar');
    room(ctx, lt);
    matheus(ctx, 370, { t: lt, face: lt > tC ? 'smile' : 'neutral', look: 1 });
    mari(ctx, 710, { t: lt, face: 'sad', look: 0 });
    heartPop(ctx, 540, 640, 90, lt, tC);
    titleLines(ctx, 'E SE AMAR FOSSE CUIDAR', 'NOS DIAS DIFÍCEIS DELA?', lt);
  },

  musica(ctx, lt) {
    const tS = ctx.__cue('seguro');
    room(ctx, lt);
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 181);
    matheus(ctx, 370, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'O LUGAR SEGURO DELA', lt, tS - 0.1, 400);
  },

  terrivel(ctx, lt) {
    const tT = ctx.__cue('terrível');
    const tF = ctx.__cue('forças');
    nightCity(ctx, lt, { lampX: 700, dim: 0.28 });
    mari(ctx, 540, { t: lt, face: 'sad', look: 0 });
    tears(ctx, lt, tF, [505, 575]);
    topTag(ctx, 'UM DIA TERRÍVEL', lt, tT - 0.1, 240);
  },

  abraco(ctx, lt) {
    const tA = ctx.__cue('abraçou');
    const tR = ctx.__cue('respirar');
    room(ctx, lt);
    const u = F.easeInOut((lt - tA + 0.3) / 0.9);
    matheus(ctx, F.lerp(320, 470, u), { t: lt, face: 'smile', look: 1 });
    mari(ctx, F.lerp(760, 610, u), { t: lt, face: lt > tR ? 'smile' : 'sad', look: -1 });
    if (u > 0.9) heartPop(ctx, 540, 640, 90, lt, tA + 0.8);
    topTag(ctx, 'HOJE EU CUIDO DE TUDO', lt, tA - 0.1, 240);
  },

  jantar(ctx, lt) {
    const tJ = ctx.__cue('jantar');
    cafe(ctx, lt);
    matheus(ctx, 330, { t: lt, face: 'happy', look: 1, armR: 1.1, holdR: bowl(lt) });
    mari(ctx, 780, { t: lt, face: 'smile', look: -1 });
    topTag(ctx, 'O JANTAR FAVORITO DELA', lt, tJ - 0.1, 240);
  },

  cha(ctx, lt) {
    const tC = ctx.__cue('chá');
    const tS = ctx.__cue('segura');
    room(ctx, lt);
    candle(ctx, 860, 1100, lt);
    floatingNotes(ctx, lt, 200, 700, 480, 900, 4, 183);
    matheus(ctx, 370, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 700, { t: lt, face: lt > tS ? 'smile' : 'neutral', look: -1, armR: 1.1, holdR: cup(lt) });
    topTag(ctx, lt > tS ? 'VOCÊ ESTÁ SEGURA AQUI' : 'UM CHÁ E UMA VELA', lt, lt > tS ? tS - 0.1 : tC - 0.1, 240);
  },

  conversa(ctx, lt) {
    const tC = ctx.__cue('contou');
    const tE = ctx.__cue('escutava');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 810, { t: lt, face: 'neutral', look: -1 });
    if (lt > tC - 0.1) K.speech(ctx, 700, 560, 380, 140, ['...'], tC - 0.1, lt, ['#8a84a8'], 70);
    topTag(ctx, lt > tE ? 'ELE SÓ ESCUTAVA' : 'ELA DESABAFOU', lt, lt > tE ? tE - 0.1 : tC - 0.1, 240);
  },

  calma(ctx, lt) {
    const tA = ctx.__cue('acalmando');
    const tR = ctx.__cue('rir');
    room(ctx, lt);
    matheus(ctx, 370, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: lt > tR ? 'laugh' : (lt > tA ? 'smile' : 'neutral'), look: -1 });
    if (lt > tR) floatingHearts(ctx, lt, 6, 187);
    topTag(ctx, lt > tR ? 'ELA VOLTOU A RIR' : 'O PESO FOI EMBORA', lt, lt > tR ? tR - 0.1 : tA - 0.1, 240);
  },

  sofa(ctx, lt) {
    const tO = ctx.__cue('ombro');
    const tD = ctx.__cue('descanso');
    room(ctx, lt);
    matheus(ctx, 470, { t: lt, face: 'happy', look: 0 });
    mari(ctx, 640, { t: lt, face: 'happy', look: 0 });
    if (lt > tD - 1.2) K.speech(ctx, 700, 400, 560, 140, ['OBRIGADA.'], tD - 1.2, lt, ['#d94a6a'], 60);
    heartPop(ctx, 555, 700, 90, lt, tO);
    topTag(ctx, 'LUGAR DE DESCANSO', lt, tO - 0.1, 240);
  },

  fim(ctx, lt) {
    const tP = ctx.__cue('presente');
    const tA = ctx.__cue('aqui');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 189);
    matheus(ctx, 390, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 700, { t: lt, face: 'happy', look: -1 });
    if (lt > tA - 0.6) K.speech(ctx, 400, 560, 640, 140, ['EU ESTOU AQUI.'], tA - 0.6, lt, ['#3b82f6'], 54);
    floatingHearts(ctx, lt, 6, 191);
    topTag(ctx, 'ESTAR PRESENTE', lt, tP - 0.1);
  },
};

module.exports = { render, caption };
