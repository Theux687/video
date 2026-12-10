'use strict';
/**
 * src/scenes_loose.js
 * "Loose" (Daniel Caesar) — mesmo estilo dos anteriores (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_loose');
const {
  FY, INK, YEL, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, clockBadge, brokenHeart,
  matheus, mari, chat, makeCaption, thought,
} = require('./chibi');
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Loose';
const ARTIST = 'DANIEL CAESAR';

const render = {
  // 1) GANCHO
  gancho(ctx, lt) {
    const tM = ctx.__cue('machucando');
    nightCity(ctx, lt, { lampX: 380, dim: 0.1 });
    matheus(ctx, 370, { t: lt, face: lt > tM ? 'sad' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: -1 });
    brokenHeart(ctx, 540, 640, 90, lt, tM);
    titleLines(ctx, 'E SE AMAR ALGUÉM', 'ESTIVER TE MACHUCANDO?', lt);
  },

  // 2) MUSICA
  musica(ctx, lt) {
    const tC = ctx.__cue('coragem');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 91);
    matheus(ctx, 370, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: 'sad', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'A CORAGEM DE SOLTAR', lt, tC - 0.1, 400);
  },

  // 3) INICIO
  inicio(ctx, lt) {
    const tA = ctx.__cue('amava');
    const tI = ctx.__cue('intensa');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 810, { t: lt, face: lt > tI ? 'laugh' : 'happy', look: -1 });
    floatingNotes(ctx, lt, 300, 800, 480, 900, 4, 93);
    heartPop(ctx, 540, 700, 90, lt, tA);
    topTag(ctx, 'ELE AMAVA DE VERDADE', lt, tA - 0.1, 240);
  },

  // 4) ALTOS E BAIXOS
  altos(ctx, lt) {
    const tB = ctx.__cue('brigas');
    const tC = ctx.__cue('ciúme');
    if (lt < tB - 0.2) {
      sunsetPark(ctx, lt);
      matheus(ctx, 370, { t: lt, face: 'laugh', look: 1 });
      mari(ctx, 710, { t: lt, face: 'laugh', look: -1 });
      topTag(ctx, 'MONTANHA-RUSSA', lt, 0.3, 240);
    } else {
      room(ctx, lt);
      matheus(ctx, 540, {
        t: lt, face: 'sad', look: 0, armR: 0.95,
        holdR: (c, hx, hy) => phone(c, hx + 8, hy, false),
      });
      chat(ctx, [
        { t0: tB, side: 'me', text: 'Tá onde?', seen: tB + 1.0 },
        { t0: tC - 0.2, side: 'me', text: 'Me responde', seen: tC + 0.8 },
      ], lt, { x: 230, y: 340, w: 620, h: 300, name: 'Mari' });
      topTag(ctx, 'BRIGAS E CIÚME', lt, tB - 0.1, 240);
    }
  },

  // 5) CANSACO
  cansaco(ctx, lt) {
    const tD = ctx.__cue('desculpa');
    const tC = ctx.__cue('cansado');
    room(ctx, lt);
    clockBadge(ctx, '03:20');
    matheus(ctx, 360, { t: lt, face: lt > tC ? 'sad' : 'worried', look: 1 });
    mari(ctx, 740, { t: lt, face: 'neutral', look: -1 });
    if (lt > tD - 0.1) K.speech(ctx, 460, 560, 480, 140, ['DESCULPA...'], tD - 0.1, lt, ['#8a84a8'], 54);
    topTag(ctx, lt > tC ? 'CANSADO DE TENTAR' : 'PEDINDO DESCULPA', lt, tD - 0.1, 240);
  },

  // 6) PAZ
  paz(ctx, lt) {
    const tP = ctx.__cue('paz');
    const tN = ctx.__cue('noite');
    nightCity(ctx, lt, { lampX: 540, dim: 0.2 });
    matheus(ctx, 400, { t: lt, face: lt > tN ? 'neutral' : 'sad', look: 1 });
    if (lt > tP - 0.1) {
      F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 640, 520, 520, 320, lt, tP - 0.1);
      F.text(ctx, 'PAZ', 640, 520, { size: 110 * pop(tP - 0.1, lt), fill: YEL, stroke: INK, lw: 12 });
    }
    topTag(ctx, 'VOCÊ MERECE PAZ', lt, tP - 0.1, 240);
  },

  // 7) CONVERSA
  conversa(ctx, lt) {
    const tC = ctx.__cue('conversar');
    const tS = ctx.__cue('soltar');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 810, { t: lt, face: lt > tS ? 'sad' : 'neutral', look: -1 });
    if (lt > tS - 0.2) K.speech(ctx, 400, 560, 640, 150, ['PRECISO ME SOLTAR.'], tS - 0.2, lt, ['#d94a6a'], 52);
    topTag(ctx, 'A CONVERSA', lt, tC - 0.1, 240);
  },

  // 8) ADEUS
  adeus(ctx, lt) {
    const tC = ctx.__cue('chorou');
    const tA = ctx.__cue('abraço');
    const tF = ctx.__cue('acabou');
    pastelSky(ctx, lt);
    const u = F.easeInOut((lt - tA + 0.2) / 1.0);
    matheus(ctx, F.lerp(370, 470, u), { t: lt, face: 'sad', look: 1 });
    mari(ctx, F.lerp(710, 620, u), { t: lt, face: 'sad', look: -1 });
    if (lt > tC) {
      for (const [x, d] of [[430, 0], [650, 0.5]]) {
        const ph = ((lt - tC) * 0.8 + d) % 1;
        F.circle(ctx, F.lerp(x, x + 6, ph) + (x < 540 ? -u * 100 : u * 100) * 0, headY + 110 + ph * 80, 8, '#7fc4ff', INK, 3);
      }
    }
    brokenHeart(ctx, 540, 640, 80, lt, tF);
    topTag(ctx, 'SEM GRITOS, SÓ UM ABRAÇO', lt, tC - 0.1);
  },

  // 9) DEPOIS
  depois(ctx, lt) {
    const tD = ctx.__cue('doía');
    const tL = ctx.__cue('leve');
    const tP = ctx.__cue('paz');
    const day = F.clamp((lt - tL + 0.3) / 0.8, 0, 1);
    nightCity(ctx, lt, { lampX: 300, dim: 0.15 });
    if (day > 0) {
      ctx.save(); ctx.globalAlpha = day;
      sunsetPark(ctx, lt);
      F.circle(ctx, 860, 300, 70, '#ffd24a', INK, 6);
      ctx.restore();
    }
    matheus(ctx, 540, { t: lt, face: lt > tP ? 'happy' : (lt > tL ? 'smile' : 'sad'), look: 0 });
    if (lt > tP) floatingNotes(ctx, lt, 200, 880, 450, 900, 5, 95);
    topTag(ctx, lt > tL ? 'O AR FICOU MAIS LEVE' : 'O PEITO DOÍA', lt, lt > tL ? tL - 0.1 : tD - 0.1, 240);
  },

  // 10) FIM
  fim(ctx, lt) {
    const tS = ctx.__cue('soltar');
    const tP = ctx.__cue('paz');
    const tA = ctx.__cue('saudade');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 97);
    matheus(ctx, 540, { t: lt, face: 'smile', look: 0 });
    heartPop(ctx, 540, 600, 100, lt, tS);
    if (lt > tA) floatingHearts(ctx, lt, 6, 99);
    topTag(ctx, lt > tP ? 'ESCOLHER A SUA PAZ' : 'SOLTAR NÃO É DEIXAR DE AMAR', lt, lt > tP ? tP - 0.1 : tS - 0.1);
  },
};

module.exports = { render, caption };
