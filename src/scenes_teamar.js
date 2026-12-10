'use strict';
/**
 * src/scenes_teamar.js
 * "Te Amar Demais" (Sodre) — abertura (geladeira x amar demais) + historia. Protagonista: Matheus.
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_teamar');
const {
  FY, INK, YEL, S, MATHEUS, MARI, kid, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, flowers,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Te Amar Demais';
const ARTIST = 'SODRÉ';

function fridge(ctx, x, bottom, w = 190, h = 330) {
  F.rrect(ctx, x - w / 2, bottom - h, w, h, 14, '#eef2f7', INK, 7);
  F.line(ctx, x - w / 2, bottom - h * 0.66, x + w / 2, bottom - h * 0.66, INK, 6);
  F.rrect(ctx, x + w / 2 - 34, bottom - h * 0.9, 10, 60, 5, '#8a8fa0', INK, 3);
  F.rrect(ctx, x + w / 2 - 34, bottom - h * 0.5, 10, 80, 5, '#8a8fa0', INK, 3);
}
function sweat(ctx, x, y, lt) {
  for (let k = 0; k < 3; k++) {
    const ph = (lt * 1.2 + k * 0.33) % 1;
    F.circle(ctx, x + (k - 1) * 46, y + ph * 50, 8, '#7fc4ff', INK, 3);
  }
}
const stepY = (k) => FY - k * 52;
function stairs(ctx) {
  for (let k = 0; k < 9; k++) {
    const x = 120 + k * 100;
    F.rrect(ctx, x, stepY(k), 140, H - stepY(k), 0, k % 2 ? '#4a3d86' : '#3b2f78', INK, 4);
  }
  F.line(ctx, 140, FY - 200, 1000, stepY(8) - 200, '#8a8fa0', 10);
}
function balance(ctx, lt, tilt) {
  const px = 540, py = 640;
  const c = Math.cos(tilt), s = Math.sin(tilt);
  const L = [px - 320 * c, py - 320 * s];
  const R = [px + 320 * c, py + 320 * s];
  F.rrect(ctx, px - 14, py, 28, 560, 8, '#8a8fa0', INK, 6);
  F.rrect(ctx, px - 150, py + 540, 300, 36, 10, '#8a8fa0', INK, 6);
  F.line(ctx, L[0], L[1], R[0], R[1], '#b8bcc6', 18);
  F.circle(ctx, px, py, 26, YEL, INK, 6);
  for (const [P, which] of [[L, 'L'], [R, 'R']]) {
    F.line(ctx, P[0], P[1], P[0] - 90, P[1] + 190, INK, 5);
    F.line(ctx, P[0], P[1], P[0] + 90, P[1] + 190, INK, 5);
    F.rrect(ctx, P[0] - 120, P[1] + 185, 240, 26, 12, '#d9573b', INK, 6);
    if (which === 'L') fridge(ctx, P[0], P[1] + 185, 110, 190);
    else {
      const beat = 1 + Math.abs(Math.sin(lt * 4)) * 0.06;
      ctx.save(); ctx.translate(P[0], P[1] + 90); ctx.scale(beat, beat);
      F.heart(ctx, 0, 0, 190, '#ff5c7a', INK, 8);
      ctx.restore();
    }
  }
}
function heartBack(ctx, x, gy, lt, size = 220) {
  const beat = 1 + Math.abs(Math.sin(lt * 3.5)) * 0.05;
  ctx.save(); ctx.translate(x - 20, gy - 300); ctx.scale(beat, beat);
  F.heart(ctx, 0, 0, size, '#ff5c7a', INK, 8);
  ctx.restore();
}

const render = {
  // ---- ABERTURA 1: sobe a escada com a geladeira nas costas
  geladeira(ctx, lt, dur) {
    const tG = ctx.__cue('geladeira');
    const tA = ctx.__cue('andar');
    F.skyGradient(ctx, '#2a2150', '#3b2f78', 0, H);
    stairs(ctx);
    const u = F.clamp((lt - tG + 0.2) / (dur - tG + 0.1), 0, 1);
    const k = u * 7;
    const x = 160 + k * 100;
    const gy = stepY(k) + 4;
    ctx.save();
    // geladeira atras dele
    fridge(ctx, x + 20, gy - 20, 200, 340);
    ctx.restore();
    kid(ctx, MATHEUS, x, gy, S, { t: lt, face: 'worried', look: 1, walk: u > 0 && u < 1 });
    F.line(ctx, x - 55, gy - 190, x + 55, gy - 130, '#d9573b', 12);
    sweat(ctx, x - 30, gy - 330, lt);
    topTag(ctx, lt > tA - 0.2 ? '3º ANDAR, SEM ELEVADOR' : 'UMA GELADEIRA', lt, lt > tA - 0.2 ? tA - 0.2 : tG - 0.1, 260);
  },

  // ---- ABERTURA 2: a balanca pende para o coracao
  demais(ctx, lt) {
    const tA = ctx.__cue('amar');
    const tN = ctx.__cue('ninguém');
    F.skyGradient(ctx, '#211a4a', '#352b68', 0, H);
    F.stars(ctx, 40, 9, lt, 700);
    const tilt = -0.14 + (0.14 + 0.3) * F.easeInOut((lt - tA + 0.1) / 1.0);
    balance(ctx, lt, tilt);
    topTag(ctx, lt > tN - 0.2 ? 'O PESO QUE NINGUÉM VÊ' : 'O QUE PESA MAIS?', lt, lt > tN - 0.2 ? tN - 0.2 : 0.2, 260);
  },

  // ---- ABERTURA 3: Matheus carregou os dois, so um pesa
  dois(ctx, lt) {
    const tD = ctx.__cue('dois');
    const tP = ctx.__cue('pesa');
    room(ctx, lt);
    fridge(ctx, 250, FY, 130, 230);
    ctx.save(); ctx.globalAlpha = lt > tP ? 0.35 : 1; ctx.restore();
    heartBack(ctx, 640, FY, lt, 190);
    matheus(ctx, 540, { t: lt, face: lt > tP ? 'sad' : 'neutral', look: 0 });
    topTag(ctx, lt > tP ? 'SÓ UM AINDA PESA' : 'ELE JÁ CARREGOU OS DOIS', lt, lt > tP ? tP - 0.1 : tD - 0.1, 260);
  },

  // ---- A MUSICA COMECA
  musica(ctx, lt) {
    const tS = ctx.__cue('sodré');
    const tP = ctx.__cue('peso');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 221);
    matheus(ctx, 370, { t: lt, face: lt > tP ? 'sad' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'AMAR TANTO QUE PESA', lt, tP - 0.1, 400);
  },

  entrega(ctx, lt) {
    const tE = ctx.__cue('entregou');
    const tS = ctx.__cue('surpresas');
    sunsetPark(ctx, lt);
    matheus(ctx, 370, { t: lt, face: 'happy', look: 1, armR: 1.1, holdR: flowers });
    mari(ctx, 710, { t: lt, face: lt > tS ? 'happy' : 'smile', look: -1 });
    heartPop(ctx, 540, 660, 90, lt, tS);
    topTag(ctx, 'ELE SE ENTREGOU INTEIRO', lt, tE - 0.1, 240);
  },

  tudo(ctx, lt) {
    const tP = ctx.__cue('pediu');
    const tG = ctx.__cue('guardar');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 810, { t: lt, face: 'smile', look: -1 });
    floatingHearts(ctx, lt, 5, 223);
    topTag(ctx, lt > tG ? 'SEM GUARDAR NADA PARA SI' : 'NUNCA PEDIU NADA', lt, lt > tG ? tG - 0.1 : tP - 0.1, 240);
  },

  embora(ctx, lt) {
    const tE = ctx.__cue('embora');
    const tS = ctx.__cue('sufocada');
    nightCity(ctx, lt, { lampX: 540, dim: 0.22 });
    matheus(ctx, 330, { t: lt, face: 'sad', look: 1 });
    const u = F.easeInOut((lt - tS - 0.4) / 2.2);
    mari(ctx, F.lerp(740, 1180, u), { t: lt, face: 'sad', look: 1, walk: u > 0 && u < 1 });
    if (lt > tS - 0.1 && u < 0.2) K.speech(ctx, 700, 560, 640, 150, ['ESTOU SUFOCADA.'], tS - 0.1, lt, ['#d94a6a'], 54);
    topTag(ctx, 'ELA FOI EMBORA', lt, tE - 0.1, 240);
  },

  lembra(ctx, lt) {
    const tC = ctx.__cue('café');
    const tS = ctx.__cue('saudade');
    room(ctx, lt);
    matheus(ctx, 400, { t: lt, face: 'sad', look: 1 });
    if (lt > tC - 0.1) {
      F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 680, 520, 560, 340, lt, tC - 0.1);
      ctx.save(); ctx.beginPath(); ctx.ellipse(680, 520, 200, 130, 0, 0, Math.PI * 2); ctx.clip();
      kid(ctx, MARI, 680, 700, 0.5, { t: lt, face: 'smile', look: 0 });
      ctx.restore();
    }
    topTag(ctx, lt > tS ? 'A SAUDADE PESAVA' : 'TUDO LEMBRAVA ELA', lt, lt > tS ? tS - 0.1 : tC - 0.1, 240);
  },

  peso(ctx, lt) {
    const tP = ctx.__cue('peso');
    const tG = ctx.__cue('geladeira');
    const tS = ctx.__cue('sozinho');
    room(ctx, lt);
    if (lt > tG - 0.1) {
      ctx.save(); ctx.globalAlpha = 0.9 * pop(tG - 0.1, lt);
      fridge(ctx, 220, FY, 120, 210);
      ctx.restore();
    }
    heartBack(ctx, 560, FY, lt, lt > tS - 0.3 ? 280 : 200);
    matheus(ctx, 540, { t: lt, face: 'sad', look: 0 });
    topTag(ctx, lt > tS - 0.3 ? 'CARREGAR O AMOR SOZINHO' : 'O PESO DE VERDADE', lt, lt > tS - 0.3 ? tS - 0.3 : tP - 0.1, 240);
  },

  entendeu(ctx, lt) {
    const tE = ctx.__cue('entendeu');
    const tQ = ctx.__cue('esquecer');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 4, 225);
    matheus(ctx, 540, { t: lt, face: lt > tQ ? 'neutral' : 'smile', look: 0 });
    heartPop(ctx, 540, 600, 100, lt, tE);
    topTag(ctx, lt > tQ ? 'NÃO SE ESQUECER DE SI' : 'AMAR DEMAIS NÃO É ERRADO', lt, lt > tQ ? tQ - 0.1 : tE - 0.1);
  },

  fim(ctx, lt) {
    const tP = ctx.__cue('pedaço');
    const tE = ctx.__cue('pese');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 227);
    matheus(ctx, 540, { t: lt, face: lt > tE ? 'happy' : 'smile', look: 0 });
    heartPop(ctx, 540, 620, lt > tE ? 70 : 110, lt, tP);
    if (lt > tE) floatingHearts(ctx, lt, 6, 229);
    topTag(ctx, lt > tE ? 'O AMOR PESA MENOS' : 'UM PEDAÇO PARA VOCÊ', lt, lt > tE ? tE - 0.1 : tP - 0.1);
  },
};

module.exports = { render, caption };
