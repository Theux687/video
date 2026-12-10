'use strict';
/**
 * src/scenes_cry.js
 * "Cry" (Cigarettes After Sex) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_cry');
const {
  INK, YEL, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, phone, clockBadge, brokenHeart, chat,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Cry';
const ARTIST = 'CIGARETTES AFTER SEX';
const withPhone = (c, hx, hy) => phone(c, hx + 8, hy, false);

function tears(ctx, lt, t0, xs) {
  if (lt < t0) return;
  xs.forEach((x, i) => {
    const ph = ((lt - t0) * 0.9 + i * 0.5) % 1;
    F.circle(ctx, x, headY + 100 + ph * 90, 8, '#7fc4ff', INK, 3);
  });
}
function bubbleDots(ctx, x) {
  F.circle(ctx, x, headY - 170, 16, '#ffffff', INK, 5);
  F.circle(ctx, x + 50, headY - 230, 24, '#ffffff', INK, 5);
}

const render = {
  gancho(ctx, lt) {
    const tM = ctx.__cue('machucar');
    const tF = ctx.__cue('medo');
    nightCity(ctx, lt, { lampX: 380, dim: 0.15 });
    matheus(ctx, 370, { t: lt, face: lt > tF ? 'worried' : 'neutral', look: -1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    brokenHeart(ctx, 540, 640, 90, lt, tM);
    titleLines(ctx, 'E SE VOCÊ SOUBESSE', 'QUE VAI MACHUCAR QUEM AMA?', lt);
  },

  musica(ctx, lt) {
    const tA = ctx.__cue('admitir');
    nightCity(ctx, lt, { lampX: 160, dim: 0.15 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 171);
    matheus(ctx, 370, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'ADMITIR OS PRÓPRIOS LIMITES', lt, tA - 0.1, 400);
  },

  mari(ctx, lt) {
    const tM = ctx.__cue('mensagem');
    const tE = ctx.__cue('esperava');
    sunsetPark(ctx, lt);
    matheus(ctx, 370, { t: lt, face: 'neutral', look: 0 });
    mari(ctx, 710, { t: lt, face: 'happy', look: -1, armR: 0.95, holdR: withPhone });
    chat(ctx, [{ t0: tM, side: 'her', text: 'Bom dia, amor' }], lt, { x: 230, y: 330, w: 620, h: 200, name: 'Mari' });
    heartPop(ctx, 540, 720, 90, lt, tE);
    topTag(ctx, 'ELA AMAVA DE VERDADE', lt, 0.3, 240);
  },

  distante(ctx, lt) {
    const tD = ctx.__cue('distante');
    const tS = ctx.__cue('sumia');
    nightCity(ctx, lt, { lampX: 700, dim: 0.28 });
    mari(ctx, 300, { t: lt, face: 'sad', look: 1, armR: 0.95, holdR: withPhone });
    const u = F.easeInOut((lt - tD) / 2.2);
    matheus(ctx, F.lerp(520, 920, u), {
      t: lt, face: 'neutral', look: 1, walk: u > 0 && u < 1,
      alpha: 1 - 0.7 * F.clamp((lt - tS) / 1.2, 0, 1),
    });
    topTag(ctx, lt > tS ? 'SUMIA POR DIAS' : 'MUITO DISTANTE', lt, lt > tS ? tS - 0.1 : tD - 0.1, 240);
  },

  culpa(ctx, lt) {
    const tC = ctx.__cue('chorava');
    const tP = ctx.__cue('prometia');
    room(ctx, lt);
    matheus(ctx, 370, { t: lt, face: 'worried', look: 1 });
    mari(ctx, 710, { t: lt, face: 'sad', look: -1 });
    tears(ctx, lt, tC, [675, 745]);
    if (lt > tP - 0.1) K.speech(ctx, 400, 560, 560, 140, ['PROMETO MUDAR.'], tP - 0.1, lt, ['#d94a6a'], 50);
    topTag(ctx, lt > tP ? 'PROMESSAS DE NOVO' : 'ELA CHORAVA', lt, lt > tP ? tP - 0.1 : tC - 0.1, 240);
  },

  percebeu(ctx, lt) {
    const tP = ctx.__cue('percebeu');
    const tM = ctx.__cue('medo');
    room(ctx, lt);
    clockBadge(ctx, '02:15');
    matheus(ctx, 400, { t: lt, face: 'sad', look: 1 });
    if (lt > tP - 0.1) {
      bubbleDots(ctx, 450);
      thought(ctx, 680, 520, 540, 330, lt, tP - 0.1);
    }
    if (lt > tM - 0.1) F.text(ctx, 'MEDO', 680, 520, { size: 110 * pop(tM - 0.1, lt), fill: YEL, stroke: INK, lw: 12 });
    topTag(ctx, 'A VERDADE', lt, tP - 0.1, 240);
  },

  conversa(ctx, lt) {
    const tS = ctx.__cue('sincero');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 810, { t: lt, face: 'neutral', look: -1 });
    if (lt > tS + 0.2) K.speech(ctx, 400, 560, 640, 150, ['NÃO SEI SE CONSIGO.'], tS + 0.2, lt, ['#8a84a8'], 52);
    topTag(ctx, 'ELE FOI SINCERO', lt, tS - 0.1, 240);
  },

  chorou(ctx, lt) {
    const tC = ctx.__cue('chorou');
    const tP = ctx.__cue('prometeu');
    nightCity(ctx, lt, { lampX: 540, dim: 0.22 });
    matheus(ctx, 370, { t: lt, face: 'worried', look: 1 });
    mari(ctx, 710, { t: lt, face: 'sad', look: -1 });
    tears(ctx, lt, tC, [675, 745]);
    brokenHeart(ctx, 540, 640, 70, lt, tC);
    topTag(ctx, lt > tP ? 'SEM PROMESSAS FALSAS' : 'ELA CHOROU EM SILÊNCIO', lt, lt > tP ? tP - 0.1 : tC - 0.1, 240);
  },

  depois(ctx, lt) {
    const tC = ctx.__cue('cuidar');
    const tA = ctx.__cue('alegria');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 4, 173);
    matheus(ctx, 290, { t: lt, face: lt > tC ? 'smile' : 'sad', look: 1 });
    mari(ctx, 800, { t: lt, face: lt > tA ? 'happy' : 'smile', look: -1 });
    topTag(ctx, lt > tA ? 'ELA ACHOU A ALEGRIA' : 'ELE FOI SE CUIDAR', lt, lt > tA ? tA - 0.1 : tC - 0.1);
  },

  fim(ctx, lt) {
    const tH = ctx.__cue('honesto');
    const tM = ctx.__cue('mentir');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 177);
    matheus(ctx, 540, { t: lt, face: 'smile', look: 0 });
    heartPop(ctx, 540, 600, 100, lt, tH);
    topTag(ctx, lt > tM ? 'MENTIR MACHUCA MAIS' : 'SER HONESTO', lt, lt > tM ? tM - 0.1 : tH - 0.1);
  },
};

module.exports = { render, caption };
