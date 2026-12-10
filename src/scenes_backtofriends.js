'use strict';
/**
 * src/scenes_backtofriends.js
 * "back to friends" (sombr) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_backtofriends');
const {
  FY, INK, YEL, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, chat,
  matheus, mari, makeCaption, thought, sparkle,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'back to friends';
const ARTIST = 'SOMBR';
const withPhone = (c, hx, hy) => phone(c, hx + 8, hy, false);

function dashedLine(ctx, x, y0, y1, lt) {
  for (let y = y0; y < y1; y += 46) F.line(ctx, x, y, x, y + 26, '#ffffff', 8);
}
function rain(ctx, lt) {
  ctx.save();
  ctx.strokeStyle = 'rgba(190,210,255,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let k = 0; k < 70; k++) {
    const x = ((k * 53 + lt * 160) % (W + 100)) - 50;
    const y = ((k * 97 + lt * 1400) % (H + 100)) - 50;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 44); ctx.stroke();
  }
  ctx.restore();
}
function popcorn(ctx, x, y) {
  F.rrect(ctx, x - 50, y - 10, 100, 80, 12, '#d9573b', INK, 5);
  for (let k = 0; k < 6; k++) F.circle(ctx, x - 36 + k * 14, y - 14 - (k % 2) * 10, 16, '#fff3c4', INK, 3);
  F.line(ctx, x - 20, y, x - 20, y + 66, '#ffffff', 6);
  F.line(ctx, x + 20, y, x + 20, y + 66, '#ffffff', 6);
}

const render = {
  gancho(ctx, lt) {
    const tV = ctx.__cue('voltar');
    const tS = ctx.__cue('sentido');
    nightCity(ctx, lt, { lampX: 380, dim: 0.1 });
    matheus(ctx, 370, { t: lt, face: lt > tS ? 'shy' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    heartPop(ctx, 540, 640, 90, lt, tS);
    titleLines(ctx, 'E SE VOCÊ PUDESSE VOLTAR', 'A SER SÓ AMIGO?', lt);
  },

  musica(ctx, lt) {
    const tS = ctx.__cue('sombr');
    const tL = ctx.__cue('linha');
    nightCity(ctx, lt, { lampX: 160, dim: 0.12 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 281);
    matheus(ctx, 370, { t: lt, face: 'shy', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    if (lt > tL - 0.2) dashedLine(ctx, 540, 1050, 1250, lt);
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'A LINHA ENTRE AMIGOS E AMOR', lt, tL - 0.1, 400);
  },

  amigos(ctx, lt) {
    const tS = ctx.__cue('séries');
    const tM = ctx.__cue('mudaria');
    room(ctx, lt);
    popcorn(ctx, 540, FY - 180);
    matheus(ctx, 330, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 750, { t: lt, face: 'happy', look: -1 });
    floatingNotes(ctx, lt, 200, 880, 450, 900, 4, 283);
    topTag(ctx, lt > tM - 0.2 ? 'NUNCA IMAGINARAM' : 'AMIGOS HÁ ANOS', lt, lt > tM - 0.2 ? tM - 0.2 : tS - 0.5, 240);
  },

  noite(ctx, lt) {
    const tC = ctx.__cue('chuva');
    const tB = ctx.__cue('beijaram');
    nightCity(ctx, lt, { lampX: 540, dim: 0.28 });
    rain(ctx, lt);
    const u = F.easeInOut((lt - tB + 1.0) / 1.0);
    matheus(ctx, F.lerp(380, 470, u), { t: lt, face: lt > tB ? 'shy' : 'smile', look: 1 });
    mari(ctx, F.lerp(700, 610, u), { t: lt, face: lt > tB ? 'shy' : 'smile', look: -1 });
    if (lt > tB) {
      heartPop(ctx, 540, 640, 110, lt, tB);
      sparkle(ctx, 540, 540 + Math.sin(lt * 5) * 8, 50, '#ffffff');
    }
    topTag(ctx, 'UMA NOITE DE CHUVA', lt, tC - 0.1, 240);
  },

  manha(ctx, lt) {
    const tM = ctx.__cue('mensagem');
    const tA = ctx.__cue('antes');
    pastelSky(ctx, lt);
    matheus(ctx, 540, { t: lt, face: lt > tA ? 'worried' : 'neutral', look: 0, armR: 0.95, holdR: withPhone });
    chat(ctx, [{ t0: tM, side: 'her', text: 'Podemos voltar ao normal?' }], lt, { x: 190, y: 330, w: 700, h: 200, name: 'Mari' });
    topTag(ctx, 'A MENSAGEM DELA', lt, tM - 0.1, 240);
  },

  fingiu(ctx, lt) {
    const tR = ctx.__cue('respondeu');
    const tB = ctx.__cue('beijou');
    room(ctx, lt);
    matheus(ctx, 400, { t: lt, face: lt > tB ? 'worried' : 'smile', look: 1 });
    if (lt > tR - 0.1 && lt < tB - 1.2) K.speech(ctx, 540, 560, 560, 140, ['SIM, CLARO.'], tR - 0.1, lt, ['#3b82f6'], 54);
    if (lt > tB - 1.2) {
      F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 680, 520, 520, 320, lt, tB - 1.2);
      F.text(ctx, '?', 680, 520, { size: 150 * pop(tB - 1.0, lt), fill: YEL, stroke: INK, lw: 12 });
    }
    topTag(ctx, 'FINGINDO ESTAR BEM', lt, tR - 0.1, 240);
  },

  dificil(ctx, lt) {
    const tA = ctx.__cue('abraço');
    const tS = ctx.__cue('silêncio');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: 'worried', look: 1 });
    mari(ctx, 810, { t: lt, face: 'neutral', look: -1 });
    if (lt > tS) K.speech(ctx, 540, 560, 360, 140, ['...'], tS, lt, ['#8a84a8'], 70);
    topTag(ctx, lt > tS ? 'O SILÊNCIO PESAVA' : 'TUDO ESTRANHO', lt, lt > tS ? tS - 0.1 : tA - 0.8, 240);
  },

  conversa(ctx, lt) {
    const tA = ctx.__cue('aguentou');
    const tF = ctx.__cue('fingir');
    nightCity(ctx, lt, { lampX: 700, dim: 0.2 });
    matheus(ctx, 370, { t: lt, face: 'worried', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: -1 });
    if (lt > tF - 1.6) K.speech(ctx, 400, 560, 740, 150, ['NÃO CONSIGO FINGIR.'], tF - 1.6, lt, ['#d94a6a'], 54);
    topTag(ctx, 'ELE FOI SINCERO', lt, tA - 0.1, 240);
  },

  ela(ctx, lt) {
    const tC = ctx.__cue('calada');
    const tM = ctx.__cue('medo');
    pastelSky(ctx, lt);
    matheus(ctx, 380, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: lt > tM ? 'worried' : 'sad', look: -1 });
    heartPop(ctx, 545, 650, 80, lt, tM);
    topTag(ctx, lt > tM - 0.2 ? 'ELA TAMBÉM TINHA MEDO' : 'ELA FICOU CALADA', lt, lt > tM - 0.2 ? tM - 0.2 : tC - 0.1);
  },

  fim(ctx, lt) {
    const tL = ctx.__cue('linhas');
    const tV = ctx.__cue('verdade');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 285);
    dashedLine(ctx, 540, 1000, 1280, lt);
    const u = F.easeInOut((lt - tV) / 1.4);
    matheus(ctx, F.lerp(380, 450, u), { t: lt, face: 'smile', look: 1 });
    mari(ctx, F.lerp(700, 630, u), { t: lt, face: 'smile', look: -1 });
    if (u > 0.9) floatingHearts(ctx, lt, 5, 287);
    topTag(ctx, lt > tV - 0.3 ? 'FALAR A VERDADE' : 'ALGUMAS LINHAS NÃO VOLTAM', lt, lt > tV - 0.3 ? tV - 0.3 : tL - 0.1);
  },
};

module.exports = { render, caption };
