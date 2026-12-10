'use strict';
/**
 * src/scenes_confidence.js
 * "Confidence" (Kim) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_confidence');
const {
  INK, YEL, headY,
  nightCity, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, clockBadge, brokenHeart,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Confidence';
const ARTIST = 'KIM';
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
  // 1) GANCHO — ela no celular, ele calado
  gancho(ctx, lt) {
    const tC = ctx.__cue('coragem');
    nightCity(ctx, lt, { lampX: 380, dim: 0.12 });
    matheus(ctx, 370, { t: lt, face: lt > tC ? 'sad' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'happy', look: 0, armR: 0.95, holdR: withPhone });
    titleLines(ctx, 'E SE ELA SÓ FALA DE OUTRO', 'E VOCÊ NÃO TEM CORAGEM?', lt);
  },

  // 2) MUSICA
  musica(ctx, lt) {
    const tS = ctx.__cue('silêncio');
    nightCity(ctx, lt, { lampX: 160, dim: 0.12 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 151);
    matheus(ctx, 370, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: 0, armR: 0.95, holdR: withPhone });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'UM AMOR EM SILÊNCIO', lt, tS - 0.1, 400);
  },

  // 3) AMIGA — cafe (amigos) -> ligacao noturna
  amiga(ctx, lt) {
    const tA = ctx.__cue('amigos');
    const tL = ctx.__cue('ligava');
    if (lt < tL - 0.2) {
      cafe(ctx, lt);
      matheus(ctx, 270, { t: lt, face: 'happy', look: 1 });
      mari(ctx, 810, { t: lt, face: 'happy', look: -1 });
      topTag(ctx, 'MELHORES AMIGOS', lt, tA - 0.1, 240);
    } else {
      room(ctx, lt);
      clockBadge(ctx, '23:40');
      matheus(ctx, 540, { t: lt, face: 'smile', look: 0, armR: 0.95, holdR: withPhone });
      floatingNotes(ctx, lt, 200, 880, 450, 900, 4, 153);
      topTag(ctx, 'ELA LIGAVA TODA NOITE', lt, tL - 0.1, 240);
    }
  },

  // 4) NAMORADO — ela chora, celular quebrado
  namorado(ctx, lt) {
    const tC = ctx.__cue('chorava');
    const tK = ctx.__cue('cancelava');
    nightCity(ctx, lt, { lampX: 700, dim: 0.22 });
    matheus(ctx, 370, { t: lt, face: 'worried', look: 1 });
    const broken = lt > tK;
    mari(ctx, 710, {
      t: lt, face: 'sad', look: 0, armR: 0.95,
      holdR: (c, hx, hy) => phone(c, hx + 8, hy, broken),
    });
    tears(ctx, lt, tC, [675, 745]);
    topTag(ctx, broken ? 'ENCONTROS CANCELADOS' : 'ELA CHORAVA', lt, broken ? tK - 0.1 : tC - 0.1, 240);
  },

  // 5) OUVE — consola, coracao apertado
  ouve(ctx, lt) {
    const tC = ctx.__cue('consolar');
    const tA = ctx.__cue('apertar');
    room(ctx, lt);
    const u = F.easeInOut((lt - tC) / 1.0);
    matheus(ctx, F.lerp(360, 400, u), { t: lt, face: lt > tA ? 'sad' : 'worried', look: 1 });
    mari(ctx, F.lerp(720, 690, u), { t: lt, face: 'sad', look: -1 });
    brokenHeart(ctx, 440, headY - 180, 60, lt, tA);
    topTag(ctx, lt > tA ? 'O CORAÇÃO APERTAVA' : 'ELE SÓ CONSOLAVA', lt, lt > tA ? tA - 0.1 : tC - 0.1, 240);
  },

  // 6) SEGREDO — ensaia no espelho
  segredo(ctx, lt) {
    const tE = ctx.__cue('espelho');
    const tS = ctx.__cue('sumia');
    room(ctx, lt);
    F.rrect(ctx, 620, 380, 340, 520, 24, '#b8d0e8', INK, 8);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.moveTo(650, 420); ctx.lineTo(740, 400); ctx.lineTo(650, 600); ctx.closePath(); ctx.fill();
    matheus(ctx, 380, { t: lt, face: lt > tS ? 'sad' : 'smile', look: 1 });
    if (lt > tE - 0.1 && lt < tS) K.speech(ctx, 540, 560, 640, 150, ['EU GOSTO DE VOCÊ...'], tE - 0.1, lt, ['#d94a6a'], 50);
    if (lt > tS) K.speech(ctx, 540, 560, 640, 150, ['TÁ TUDO BEM.'], tS, lt, ['#8a84a8'], 54);
    topTag(ctx, lt > tS ? 'A CORAGEM SUMIA' : 'ENSAIANDO A CONFISSÃO', lt, lt > tS ? tS - 0.1 : tE - 0.1, 240);
  },

  // 7) DILEMA — falar ou calar
  dilema(ctx, lt) {
    const tS = ctx.__cue('sincero');
    const tC = ctx.__cue('calado');
    nightCity(ctx, lt, { lampX: 900, dim: 0.25 });
    matheus(ctx, 400, { t: lt, face: 'worried', look: 1 });
    if (lt > tS - 0.2) {
      bubbleDots(ctx, 450);
      thought(ctx, 680, 520, 640, 360, lt, tS - 0.2);
      F.text(ctx, 'FALAR', 680, 470, { size: 80 * pop(tS - 0.2, lt), fill: YEL, stroke: INK, lw: 10 });
      if (lt > tC - 0.2) F.text(ctx, 'CALAR', 680, 570, { size: 80 * pop(tC - 0.2, lt), fill: '#8a84a8', stroke: INK, lw: 10 });
    }
    topTag(ctx, 'FALAR OU CALAR?', lt, tS - 0.2, 240);
  },

  // 8) CORAGEM — respira e fala
  coragem(ctx, lt) {
    const tC = ctx.__cue('chorou');
    const tT = ctx.__cue('contar');
    nightCity(ctx, lt, { lampX: 540, dim: 0.15 });
    matheus(ctx, 370, { t: lt, face: lt > tT - 1.0 ? 'neutral' : 'worried', look: 1 });
    mari(ctx, 710, { t: lt, face: 'sad', look: -1 });
    tears(ctx, lt, tC, [675, 745]);
    if (lt > tT - 1.4) K.speech(ctx, 540, 560, 780, 150, ['EU PRECISO TE CONTAR'], tT - 1.4, lt, ['#d94a6a'], 48);
    topTag(ctx, 'ELE RESPIROU FUNDO', lt, tC - 0.1, 240);
  },

  // 9) CONFISSAO — ela fica quieta
  confissao(ctx, lt) {
    const tA = ctx.__cue('amava');
    const tP = ctx.__cue('pensar');
    nightCity(ctx, lt, { lampX: 540, dim: 0.1 });
    matheus(ctx, 370, { t: lt, face: 'worried', look: 1 });
    mari(ctx, 710, { t: lt, face: lt > tA + 0.8 ? 'worried' : 'neutral', look: -1 });
    heartPop(ctx, 540, 640, 100, lt, tA);
    if (lt > tA + 0.8) tears(ctx, lt, tA + 0.8, [675, 745]);
    topTag(ctx, lt > tP - 0.2 ? 'ELA PRECISA PENSAR' : 'A CONFISSÃO', lt, lt > tP - 0.2 ? tP - 0.2 : tA - 0.1, 240);
  },

  // 10) FIM — sentir alivio por falar
  fim(ctx, lt) {
    const tC = ctx.__cue('calar');
    const tG = ctx.__cue('guardar');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 157);
    matheus(ctx, 380, { t: lt, face: lt > tG ? 'smile' : 'neutral', look: 1 });
    mari(ctx, 700, { t: lt, face: 'smile', look: -1 });
    heartPop(ctx, 540, 620, 100, lt, tG);
    if (lt > tG) floatingHearts(ctx, lt, 6, 159);
    topTag(ctx, lt > tG ? 'GUARDAR CUSTA MAIS' : 'CALAR TAMBÉM MACHUCA', lt, lt > tG ? tG - 0.1 : tC - 0.1);
  },
};

module.exports = { render, caption };
