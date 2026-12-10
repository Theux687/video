'use strict';
/**
 * src/scenes_bestfriend.js
 * "Best Friend" (Rex Orange County) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_bestfriend');
const {
  FY, INK, YEL, S, MARI, kid, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, brokenHeart, chat,
  matheus, mari, makeCaption,
} = require('./chibi');
const { W } = F;
const caption = makeCaption(highlight);
const TITLE = 'Best Friend';
const ARTIST = 'REX ORANGE COUNTY';
const withPhone = (c, hx, hy) => phone(c, hx + 8, hy, false);

function silhouette(ctx, x, gy, s, lt) {
  ctx.save(); ctx.translate(x, gy + Math.sin(lt * 4) * 4); ctx.scale(s, s);
  F.rrect(ctx, -52, -250, 104, 160, 30, '#2a2a35', INK, 6);
  F.rrect(ctx, -34, -110, 24, 110, 8, '#2a2a35', INK, 5);
  F.rrect(ctx, 10, -110, 24, 110, 8, '#2a2a35', INK, 5);
  F.circle(ctx, 0, -310, 62, '#2a2a35', INK, 6);
  ctx.restore();
}

const render = {
  gancho(ctx, lt) {
    const tE = ctx.__cue('entende');
    const tN = ctx.__cue('nunca');
    nightCity(ctx, lt, { lampX: 380, dim: 0.1 });
    matheus(ctx, 370, { t: lt, face: lt > tN ? 'sad' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'happy', look: 0, armR: 0.95, holdR: withPhone });
    brokenHeart(ctx, 540, 640, 90, lt, tN);
    titleLines(ctx, 'E SE QUEM MAIS TE ENTENDE', 'NUNCA TE AMAR IGUAL?', lt);
  },

  musica(ctx, lt) {
    const tS = ctx.__cue('silêncio');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 261);
    matheus(ctx, 370, { t: lt, face: 'shy', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'AMAR EM SILÊNCIO', lt, tS - 0.1, 400);
  },

  amigos(ctx, lt) {
    const tF = ctx.__cue('fones');
    const tS = ctx.__cue('segredos');
    sunsetPark(ctx, lt);
    floatingNotes(ctx, lt, 200, 880, 450, 900, 5, 263);
    matheus(ctx, 400, { t: lt, face: lt > tS ? 'shy' : 'happy', look: 1 });
    mari(ctx, 680, { t: lt, face: 'happy', look: -1 });
    if (lt > tS) heartPop(ctx, 400, 640, 70, lt, tS);
    topTag(ctx, lt > tS ? 'UM SEGREDO GUARDADO' : 'MELHORES AMIGOS', lt, lt > tS ? tS - 0.1 : tF - 0.4, 240);
  },

  novidade(ctx, lt) {
    const tC = ctx.__cue('conheci');
    const tQ = ctx.__cue('quebrou');
    nightCity(ctx, lt, { lampX: 540, dim: 0.12 });
    matheus(ctx, 370, { t: lt, face: lt > tQ ? 'sad' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'happy', look: -1, armR: 0.95, holdR: withPhone });
    if (lt > tC - 0.9 && lt < tQ) K.speech(ctx, 700, 560, 640, 150, ['CONHECI ALGUÉM!'], tC - 0.9, lt, ['#d94a6a'], 54);
    brokenHeart(ctx, 370, headY - 170, 60, lt, tQ);
    topTag(ctx, 'ELA CONHECEU ALGUÉM', lt, tC - 0.9, 240);
  },

  fingir(ctx, lt) {
    const tF = ctx.__cue('feliz');
    const tA = ctx.__cue('aperto');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: lt > tA - 0.3 ? 'sad' : 'smile', look: 1 });
    mari(ctx, 810, { t: lt, face: 'happy', look: -1 });
    if (lt > tF - 0.9 && lt < tA - 0.3) K.speech(ctx, 400, 560, 700, 150, ['FICO FELIZ POR VOCÊ.'], tF - 0.9, lt, ['#3b82f6'], 50);
    topTag(ctx, lt > tA - 0.3 ? 'O APERTO NO PEITO' : 'SORRINDO POR FORA', lt, lt > tA - 0.3 ? tA - 0.3 : tF - 0.9, 240);
  },

  festa(ctx, lt) {
    const tF = ctx.__cue('festa');
    const tS = ctx.__cue('sozinho');
    F.skyGradient(ctx, '#1b1240', '#3b2a6e', 0, FY);
    for (let k = 0; k < 7; k++) {
      const x = 80 + k * 150;
      F.circle(ctx, x, 180 + Math.sin(lt * 2 + k) * 24, 30, ['#ff5c7a', '#ffd24a', '#7fc4ff'][k % 3], INK, 4);
    }
    ctx.fillStyle = '#231c47'; ctx.fillRect(0, FY - 20, W, 700);
    kid(ctx, MARI, 880, FY - 10, 0.55, { t: lt, face: 'laugh', look: 0, seed: 1.3 });
    silhouette(ctx, 770, FY - 10, 0.58, lt);
    matheus(ctx, 300, { t: lt, face: lt > tS ? 'sad' : 'worried', look: 1 });
    topTag(ctx, lt > tS - 0.3 ? 'SOZINHO NO MEIO DE TODOS' : 'A FESTA', lt, lt > tS - 0.3 ? tS - 0.3 : tF - 0.1, 240);
  },

  celular(ctx, lt) {
    const tC = ctx.__cue('celular');
    const tA = ctx.__cue('antes');
    room(ctx, lt);
    matheus(ctx, 540, { t: lt, face: 'sad', look: 0, armR: 0.95, holdR: withPhone });
    chat(ctx, [], lt, { x: 230, y: 330, w: 620, h: 200, name: 'Mari' });
    if (lt > tA - 1.4) K.speech(ctx, 540, 640, 640, 130, ['DEVIA TER DITO ANTES.'], tA - 1.4, lt, ['#8a84a8'], 46);
    topTag(ctx, 'NENHUMA MENSAGEM NOVA', lt, tC - 0.1, 240);
  },

  entendeu(ctx, lt) {
    const tE = ctx.__cue('entendeu');
    const tC = ctx.__cue('culpa');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 4, 265);
    matheus(ctx, 380, { t: lt, face: lt > tE ? 'neutral' : 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: 0 });
    topTag(ctx, lt > tC - 0.3 ? 'NÃO É CULPA DE NINGUÉM' : 'NÃO ERA PARA SER', lt, lt > tC - 0.3 ? tC - 0.3 : tE - 0.1);
  },

  passo(ctx, lt) {
    const tP = ctx.__cue('passo');
    const tT = ctx.__cue('torcendo');
    sunsetPark(ctx, lt);
    kid(ctx, MARI, 880, FY - 20, 0.55, { t: lt, face: 'happy', look: -1, seed: 1.3 });
    const u = F.easeInOut((lt - tP + 0.1) / 1.6);
    matheus(ctx, F.lerp(520, 260, u), { t: lt, face: lt > tT ? 'smile' : 'neutral', look: lt > tT ? 1 : -1, walk: u > 0 && u < 1 });
    if (lt > tT) heartPop(ctx, 600, 660, 80, lt, tT);
    topTag(ctx, lt > tT ? 'TORCENDO POR ELA' : 'UM PASSO ATRÁS', lt, lt > tT ? tT - 0.1 : tP - 0.1, 240);
  },

  fim(ctx, lt) {
    const tA = ctx.__cue('aceitar');
    const tI = ctx.__cue('inteiro');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 267);
    matheus(ctx, 540, { t: lt, face: lt > tI ? 'happy' : 'smile', look: 0 });
    heartPop(ctx, 540, 620, 100, lt, tI);
    if (lt > tI) floatingHearts(ctx, lt, 6, 269);
    topTag(ctx, lt > tI ? 'INTEIRO DE NOVO' : 'ACEITAR A VERDADE', lt, lt > tI ? tI - 0.1 : tA - 0.1);
  },
};

module.exports = { render, caption };
