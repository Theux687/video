'use strict';
/**
 * src/scenes_noonenoticed.js
 * "No One Noticed" (The Marias) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_noonenoticed');
const {
  INK, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, clockBadge,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const caption = makeCaption(highlight);
const TITLE = 'No One Noticed';
const ARTIST = 'THE MARÍAS';
const withPhone = (c, hx, hy) => phone(c, hx + 8, hy, false);

const render = {
  // 1) GANCHO — ele desmorona, ela no celular
  gancho(ctx, lt) {
    const tD = ctx.__cue('desmoronando');
    nightCity(ctx, lt, { lampX: 380, dim: 0.15 });
    matheus(ctx, 370, { t: lt, face: lt > tD ? 'sad' : 'neutral', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: 0, armR: 0.95, holdR: withPhone });
    titleLines(ctx, 'E SE NINGUÉM NOTASSE', 'QUE VOCÊ ESTÁ CAINDO?', lt);
  },

  // 2) MUSICA
  musica(ctx, lt) {
    const tI = ctx.__cue('invisível');
    nightCity(ctx, lt, { lampX: 160, dim: 0.12 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 111);
    const fade = F.clamp(1 - (lt - tI) / 1.2, 0.35, 1);
    matheus(ctx, 370, { t: lt, face: 'sad', look: 1, alpha: lt > tI ? fade : 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: 0, armR: 0.95, holdR: withPhone });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'INVISÍVEL ATÉ ACOMPANHADO', lt, tI - 0.1, 400);
  },

  // 3) INICIO — juntos mas longe
  inicio(ctx, lt) {
    const tD = ctx.__cue('distância');
    const tC = ctx.__cue('celular');
    sunsetPark(ctx, lt);
    matheus(ctx, 370, { t: lt, face: 'smile', look: 1 });
    mari(ctx, lt > tC - 0.3 ? 760 : 710, { t: lt, face: 'neutral', look: 0, armR: lt > tC - 0.3 ? 0.95 : 0.2, holdR: lt > tC - 0.3 ? withPhone : undefined });
    topTag(ctx, 'JUNTOS, MAS LONGE', lt, tD - 0.1, 240);
  },

  // 4) JANTAR — ele conta, ela "aham"
  jantar(ctx, lt) {
    const tA = ctx.__cue('aham');
    const tF = ctx.__cue('fingia');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: lt > tF ? 'sad' : 'happy', look: 1 });
    mari(ctx, 810, { t: lt, face: 'neutral', look: 0, armR: 0.95, holdR: withPhone });
    if (lt > tA - 0.1) K.speech(ctx, 700, 560, 340, 140, ['AHAM.'], tA - 0.1, lt, ['#8a84a8'], 60);
    topTag(ctx, lt > tF ? 'FINGINDO ESTAR BEM' : 'ELE CONTA, ELA NÃO OUVE', lt, lt > tF ? tF - 0.1 : 0.3, 240);
  },

  // 5) SOZINHO — pode sumir e ninguem notar
  sozinho(ctx, lt) {
    const tE = ctx.__cue('escuro');
    const tS = ctx.__cue('sumir');
    room(ctx, lt);
    clockBadge(ctx, '03:07');
    const fade = F.clamp(1 - (lt - tS) / 1.4, 0.25, 1);
    matheus(ctx, 420, { t: lt, face: 'sad', look: 1, alpha: lt > tS ? fade : 1 });
    if (lt > tS - 0.1) {
      F.circle(ctx, 470, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 520, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 660, 520, 520, 320, lt, tS - 0.1);
      F.text(ctx, '...', 660, 520, { size: 120, fill: '#8a84a8', stroke: INK, lw: 10 });
    }
    topTag(ctx, lt > tS ? 'E SE EU SUMISSE?' : 'NO ESCURO', lt, lt > tS ? tS - 0.1 : tE - 0.1, 240);
  },

  // 6) AMIGOS — sorriso por cima do cansaco
  amigos(ctx, lt) {
    const tA = ctx.__cue('animado');
    const tS = ctx.__cue('sorriso');
    nightCity(ctx, lt, { lampX: 700, dim: 0.05 });
    floatingNotes(ctx, lt, 160, 920, 480, 980, 6, 113);
    matheus(ctx, 540, { t: lt, face: lt > tS ? 'sad' : 'laugh', look: 0 });
    topTag(ctx, lt > tS ? 'NINGUÉM PERCEBIA' : 'O MAIS ANIMADO', lt, lt > tS ? tS - 0.1 : tA - 0.1, 240);
  },

  // 7) CORAGEM — pede para ser visto
  coragem(ctx, lt) {
    const tC = ctx.__cue('cansou');
    const tE = ctx.__cue('enxergue');
    room(ctx, lt);
    matheus(ctx, 380, { t: lt, face: 'neutral', look: 1 });
    mari(ctx, 760, { t: lt, face: 'neutral', look: 0, armR: 0.95, holdR: withPhone });
    if (lt > tE - 1.6) K.speech(ctx, 400, 560, 680, 150, ['ME ENXERGUE.'], tE - 1.6, lt, ['#d94a6a'], 58);
    topTag(ctx, 'CANSOU DE FINGIR', lt, tC - 0.1, 240);
  },

  // 8) NOTOU — ela larga o celular
  notou(ctx, lt) {
    const tL = ctx.__cue('largou');
    const tO = ctx.__cue('olhos');
    nightCity(ctx, lt, { lampX: 540, dim: 0.1 });
    matheus(ctx, 380, { t: lt, face: lt > tO ? 'smile' : 'sad', look: 1 });
    const dropped = lt > tL;
    mari(ctx, 740, {
      t: lt, face: dropped ? 'worried' : 'neutral', look: dropped ? -1 : 0,
      armR: dropped ? 0.2 : 0.95, holdR: dropped ? undefined : withPhone,
    });
    heartPop(ctx, 560, 640, 90, lt, tO);
    topTag(ctx, 'ELA OLHOU PARA ELE', lt, tL - 0.1, 240);
  },

  // 9) ABRACO
  abraco(ctx, lt) {
    const tD = ctx.__cue('desculpa');
    const tP = ctx.__cue('presença');
    pastelSky(ctx, lt);
    const u = F.easeInOut((lt - tD) / 1.0);
    matheus(ctx, F.lerp(370, 440, u), { t: lt, face: 'happy', look: 1 });
    mari(ctx, F.lerp(710, 670, u), { t: lt, face: lt > tP ? 'happy' : 'sad', look: -1 });
    if (u > 0.9) floatingHearts(ctx, lt, 7, 117);
    topTag(ctx, 'AMOR PEDE PRESENÇA', lt, tP - 0.1);
  },

  // 10) FIM
  fim(ctx, lt) {
    const tV = ctx.__cue('visto');
    const tS = ctx.__cue('silêncio');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 119);
    matheus(ctx, 420, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 680, { t: lt, face: 'happy', look: -1 });
    heartPop(ctx, 555, 600, 100, lt, tV);
    topTag(ctx, lt > tS ? 'FALE ANTES DO SILÊNCIO' : 'SER VISTO É SER AMADO', lt, lt > tS ? tS - 0.1 : tV - 0.1);
  },
};

module.exports = { render, caption };
