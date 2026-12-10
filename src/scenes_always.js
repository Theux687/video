'use strict';
/**
 * src/scenes_always.js
 * "Always" (Daniel Caesar) — mesmo estilo dos anteriores (src/chibi.js).
 * render[id](ctx, lt, dur, D): D = src/flat.js ; ctx.__cue(palavra[, n]) = tempo (s).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_always');
const {
  FY, INK, MARI, kid, matheus, mari, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, phone, clockBadge, brokenHeart,
  makeCaption, thought,
} = require('./chibi');
const { W } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Always';
const ARTIST = 'DANIEL CAESAR';

const render = {
  // 1) GANCHO — ele olha ela se afastar, ainda sorrindo
  gancho(ctx, lt) {
    const tA = ctx.__cue('amasse');
    const tM = ctx.__cue('melhor');
    nightCity(ctx, lt, { lampX: 380, dim: 0.12 });
    const u = F.easeInOut((lt - tA) / 2.2);
    mari(ctx, F.lerp(720, 930, u), { t: lt, face: 'neutral', look: 1, walk: u > 0 && u < 1, alpha: 1 - 0.5 * u });
    matheus(ctx, 360, { t: lt, face: lt > tM ? 'smile' : 'sad', look: 1 });
    titleLines(ctx, 'E SE VOCÊ AINDA AMASSE', 'QUEM JÁ SEGUIU EM FRENTE?', lt);
  },

  // 2) MUSICA — cartao da musica
  musica(ctx, lt) {
    const tA = ctx.__cue('acabou');
    const tV = ctx.__cue('vivo');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 71);
    matheus(ctx, 370, { t: lt, face: lt > tA ? 'sad' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'O AMOR ACABOU, MAS FICOU', lt, tV - 0.1, 400);
  },

  // 3) INICIO — cafe, namoro feliz
  inicio(ctx, lt) {
    const tA = ctx.__cue('anos');
    const tP = ctx.__cue('playlist');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 810, { t: lt, face: 'happy', look: -1 });
    floatingNotes(ctx, lt, 300, 800, 480, 900, 5, 73);
    heartPop(ctx, 540, 700, 90, lt, tA);
    topTag(ctx, 'TRÊS ANOS JUNTOS', lt, tA - 0.1, 240);
    if (lt > tP) topTag(ctx, 'A PLAYLIST DELES', lt, tP - 0.1, 330);
  },

  // 4) BRIGAS — de costas, balao de discussao
  brigas(ctx, lt) {
    const tB = ctx.__cue('brigas');
    const tS = ctx.__cue('silêncio');
    room(ctx, lt);
    matheus(ctx, 330, { t: lt, face: 'sad', look: -1 });
    mari(ctx, 750, { t: lt, face: 'sad', look: 1 });
    if (lt > tB - 0.1 && lt < tS) K.speech(ctx, 540, 560, 560, 140, ['VOCÊ NUNCA ESCUTA!'], tB - 0.1, lt, ['#d94a6a'], 50);
    if (lt > tS - 0.1) K.speech(ctx, 540, 560, 360, 140, ['...'], tS - 0.1, lt, ['#8a84a8'], 70);
    topTag(ctx, lt > tS - 0.1 ? 'SÓ SILÊNCIO' : 'AS BRIGAS', lt, tB - 0.1, 240);
  },

  // 5) ADEUS — ela vai embora, ele parado
  adeus(ctx, lt) {
    const tD = ctx.__cue('disse');
    const tE = ctx.__cue('embora');
    nightCity(ctx, lt, { lampX: 540, dim: 0.18 });
    matheus(ctx, 360, { t: lt, face: 'sad', look: 1 });
    const u = F.easeInOut((lt - tE + 0.2) / 2.4);
    mari(ctx, F.lerp(720, 1150, u), { t: lt, face: 'sad', look: 1, walk: u > 0 && u < 1 });
    if (lt > tD - 0.1 && lt < tE) K.speech(ctx, 640, 560, 600, 140, ['NÃO DÁ MAIS.'], tD - 0.1, lt, ['#d94a6a'], 54);
    topTag(ctx, 'ELA FOI EMBORA', lt, tE - 0.1, 240);
  },

  // 6) OUTRA — celular com coracao partido, sem raiva
  outra(ctx, lt) {
    const tO = ctx.__cue('outra');
    const tR = ctx.__cue('raiva');
    room(ctx, lt);
    matheus(ctx, 540, {
      t: lt, face: lt > tR ? 'smile' : 'sad', look: 0, armR: 0.95,
      holdR: (c, hx, hy) => phone(c, hx + 8, hy, lt > tO),
    });
    brokenHeart(ctx, 800, 640, 90, lt, tO);
    topTag(ctx, lt > tR ? 'SEM RAIVA' : 'ELA SEGUIU EM FRENTE', lt, lt > tR ? tR - 0.1 : tO - 0.1, 240);
  },

  // 7) NOITE — relembrando
  noite(ctx, lt) {
    const tN = ctx.__cue('noite');
    const tR = ctx.__cue('ria');
    const tP = ctx.__cue('planos');
    room(ctx, lt);
    clockBadge(ctx, '01:12');
    matheus(ctx, 400, { t: lt, face: 'sad', look: 1 });
    if (lt > tN - 0.1) {
      F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 640, 520, 520, 320, lt, tN - 0.1);
      ctx.save(); ctx.beginPath(); ctx.ellipse(640, 520, 190, 120, 0, 0, Math.PI * 2); ctx.clip();
      kid(ctx, MARI, 640, 700, 0.5, { t: lt, face: lt > tP ? 'neutral' : (lt > tR - 0.2 ? 'laugh' : 'smile'), look: 0 });
      ctx.restore();
    }
    topTag(ctx, lt > tP ? 'OS PLANOS QUE FICARAM' : 'RELEMBRANDO TUDO', lt, tN - 0.1, 240);
  },

  // 8) RUA — se cruzam
  rua(ctx, lt) {
    const tC = ctx.__cue('cruzaram');
    const tS = ctx.__cue('sorriso');
    const tK = ctx.__cue('caminho');
    sunsetPark(ctx, lt);
    const a = F.easeInOut((lt - tC + 0.6) / 2.0);
    const b = F.easeInOut((lt - tK) / 2.4);
    const mx = a < 1 ? F.lerp(120, 460, a) : F.lerp(460, 120, b);
    const rx = a < 1 ? F.lerp(960, 620, a) : F.lerp(620, 960, b);
    const mv = (a > 0 && a < 1) || (b > 0 && b < 1);
    matheus(ctx, mx, { t: lt, face: lt > tS ? 'smile' : 'neutral', look: 1, walk: mv });
    mari(ctx, rx, { t: lt, face: lt > tS ? 'smile' : 'neutral', look: -1, walk: mv });
    topTag(ctx, 'UM OI TÍMIDO', lt, tC - 0.1, 240);
  },

  // 9) ENTENDEU — torcer pela felicidade dela
  entendeu(ctx, lt) {
    const tE = ctx.__cue('entendeu');
    const tF = ctx.__cue('feliz');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 4, 77);
    matheus(ctx, 340, { t: lt, face: lt > tF ? 'happy' : 'smile', look: 1 });
    mari(ctx, 800, { t: lt, face: lt > tF ? 'happy' : 'smile', look: 0, alpha: 0.85 });
    heartPop(ctx, 570, 640, 90, lt, tF);
    topTag(ctx, 'TORCER PELA FELICIDADE DELA', lt, tE - 0.1);
  },

  // 10) FIM — o carinho fica
  fim(ctx, lt) {
    const tC = ctx.__cue('carinho');
    const tS = ctx.__cue('sempre');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 79);
    matheus(ctx, 540, { t: lt, face: 'smile', look: 0 });
    heartPop(ctx, 540, 600, 100, lt, tC);
    topTag(ctx, 'O CARINHO FICA', lt, tS - 0.3);
  },
};

module.exports = { render, caption };
